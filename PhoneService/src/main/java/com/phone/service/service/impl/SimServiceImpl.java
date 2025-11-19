package com.phone.service.service.impl;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.phone.service.client.MessagingClientExternal;
import com.phone.service.config.JwtService;
import com.phone.service.dto.request.RequestSim;
import com.phone.service.dto.response.ResponseSim;
import com.phone.service.dto.response.ResponseSimPage;
import com.phone.service.dto.response.ResponseSimProvider;
import com.phone.service.entity.Sim;
import com.phone.service.entity.User;
import com.phone.service.enums.AdvertState;
import com.phone.service.enums.Role;
import com.phone.service.enums.SortByType;
import com.phone.service.repository.DistrictRepository;
import com.phone.service.repository.SimProviderRepository;
import com.phone.service.repository.SimRepository;
import com.phone.service.repository.UserRepository;
import com.phone.service.service.SimService;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class SimServiceImpl implements SimService {

    private final SimRepository simRepository;
    private final SimProviderRepository simProviderRepository;
    private final UserRepository userRepository;
    private final DistrictRepository districtRepository;
    private final JwtService jwtService;
    private final MessagingClientExternal messagingClientExternal;

    @Override
    @Cacheable(value = "sims", key = "#root.methodName + '-' + #providerId + '-' + #districtId + '-' + #minPrice + '-' + #maxPrice + '-' + #searchQuery + '-' + #sortByType + '-' + #limit + '-' + #page")
    public ResponseSimPage getAllSims(Long providerId, Long districtId, Double minPrice, Double maxPrice, String searchQuery, String sortByType, Integer limit, Integer page) {
        List<Long> ids = simRepository.findAllIds(providerId, districtId, minPrice, maxPrice);

        List<ResponseSim> responseSims = fetchResponseSims(ids);

        if (searchQuery != null)
            responseSims = applySearchQuery(responseSims, searchQuery);

        if (sortByType != null)
            responseSims = sortSims(responseSims, sortByType);

        int totalCount = responseSims.size();

        int offset = (page - 1) * limit;
        int lastPage = (int) Math.ceil((double) responseSims.size() / limit);
        responseSims = responseSims.stream().skip(offset).limit(limit).toList();
        Integer nextCursor = lastPage > page ? page + 1 : null;

        return ResponseSimPage.builder().sims(responseSims)
                .totalCount(totalCount)
                .nextPage(nextCursor).build();
    }

    private List<ResponseSim> applySearchQuery(List<ResponseSim> sims, String searchQuery) {
        return sims.stream().filter(sim -> sim.getNumber().contains(searchQuery) ||
                sim.getSimProvider().getName().contains(searchQuery)).toList();
    }

    private List<ResponseSim> sortSims(List<ResponseSim> sims, String sortByType) {
        return switch (SortByType.valueOf(sortByType)) {
            case PRICE_ASC -> sims.stream().sorted(Comparator.comparing(ResponseSim::getPrice)).toList();
            case PRICE_DESC -> sims.stream().sorted(Comparator.comparing(ResponseSim::getPrice).reversed()).toList();
            case DATE_ASC -> sims.stream().sorted(Comparator.comparing(ResponseSim::getDateCreated)).toList();
            case DATE_DESC -> sims.stream().sorted(Comparator.comparing(ResponseSim::getDateCreated).reversed()).toList();
        };
    }

    private List<ResponseSim> fetchResponseSims(List<Long> simIds) {
        ObjectMapper mapper = new ObjectMapper();
        return simIds.stream().map(id -> {
            try {
                return mapper.readValue(simRepository.mapSimToDto(id), ResponseSim.class);
            } catch (Exception e) {
                throw new RuntimeException("Error while fetching SIMs");
            }
        }).toList();
    }

    @Override
    public List<ResponseSim> mapSimsToDto(List<Long> ids) {
        return fetchResponseSims(ids);
    }

    @Override public ResponseSimPage getAllSimsToday(Integer limit, Integer page) {
        List<Long> ids = simRepository.findAllTodayIds();

        List<ResponseSim> sims = fetchResponseSims(ids);

        int totalCount = sims.size();
        int offset = (page - 1) * limit;
        int lastPage = (int) Math.ceil((double) sims.size() / limit);
        sims = sims.stream().skip(offset).limit(limit).toList();
        Integer nextCursor = lastPage > page ? page + 1 : null;

        return ResponseSimPage.builder().sims(sims)
                .totalCount(totalCount)
                .nextPage(nextCursor).build();
    }

    @Override
    public List<ResponseSimProvider> getAllSimProviders() {
        return simProviderRepository.findAll().stream()
                .map(simProvider -> ResponseSimProvider.builder()
                .id(simProvider.getId())
                .name(simProvider.getName())
                .imageUrl(simProvider.getImageUrl())
                .build()).toList();
    }

    @Override
    //@Cacheable(value = "sims", key = "#root.methodName + '-' + #token + '-' + #id")
    public ResponseSim getSimById(String token, Long id) {
        Sim sim = simRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("SIM not found"));

        if (token == null && !sim.getState().equals(AdvertState.APPROVED))
            throw new RuntimeException("Cannot view this advert!");
        else if (token != null) {
            User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            if (!sim.getState().equals(AdvertState.APPROVED)&&
                    !sim.getUserId().equals(user.getId()))
                throw new RuntimeException("Cannot view this advert!");
        }

        ObjectMapper mapper = new ObjectMapper();
        try {
            return mapper.readValue(simRepository.mapSimToDto(id), ResponseSim.class);
        } catch (Exception e) {
            throw new RuntimeException("Error while fetching SIMs");
        }
    }

    @Override
    @Cacheable(value = "sims", key = "#root.methodName + '-' + #token + '-' + #limit + '-' + #page")
    public ResponseSimPage getAllAdminSims(String token, Integer limit, Integer page) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if(!user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("Unauthorized access!");

        List<Long> ids = simRepository.findAllPendingIds();

        List<ResponseSim> sims = fetchResponseSims(ids);

        int totalCount = sims.size();

        int offset = (page - 1) * limit;
        int lastPage = (int) Math.ceil((double) sims.size() / limit);
        sims = sims.stream().skip(offset).limit(limit).toList();
        Integer nextCursor = lastPage > page ? page + 1 : null;

        return ResponseSimPage.builder().sims(sims).totalCount(totalCount).nextPage(nextCursor).build();
    }

    @Override
    //@Cacheable(value = "sims", key = "#root.methodName + '-' + #token + '-' + #id")
    public ResponseSim getSimByIdAdmin(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if(!user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("You can't view this SIM");

        if(!simRepository.existsById(id))
            throw new RuntimeException("SIM not found");

        ObjectMapper mapper = new ObjectMapper();
        try {
            return mapper.readValue(simRepository.mapSimToDto(id), ResponseSim.class);
        } catch (Exception e) {
            throw new RuntimeException("Error while fetching SIMs");
        }
    }

    @Override
    @CacheEvict(value = "sims", allEntries = true)
    public void addSim(String token, RequestSim requestSim) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));
        if (requestSim.getId() != null) {
            Sim storedSim = simRepository.findById(requestSim.getId())
                    .orElseThrow(() -> new RuntimeException("Sim not found"));
            if (!storedSim.getUserId().equals(user.getId())) {
                throw new RuntimeException("You can't update this SIM");
            }
        }
        Sim sim = new Sim();
        sim.setId(requestSim.getId());
        sim.setUserId(user.getId());
        sim.setNumber(requestSim.getNumber());
        sim.setPrice(requestSim.getPrice());
        sim.setDistrict(districtRepository.findById(requestSim.getDistrictId())
                .orElseThrow(() -> new RuntimeException("District not found")));
        sim.setComment(requestSim.getComment());
        sim.setState(AdvertState.PENDING);
        sim.setSimProvider(simProviderRepository.findById(requestSim.getSimProviderId())
                .orElseThrow(() -> new RuntimeException("Sim provider not found")));
        simRepository.save(sim);
    }

    @Override
    @CacheEvict(value = "sims", allEntries = true)
    public void deleteSimById(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Sim sim = simRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("SIM not found"));

        if (!sim.getUserId().equals(user.getId()) && !user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("You can't delete this SIM");

        simRepository.delete(sim);
    }

    @Override
    @CacheEvict(value = "sims", allEntries = true)
    public void approveSim(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Sim sim = fetchSimAdmin(user, id);

        sim.setState(AdvertState.APPROVED);
        simRepository.save(sim);

        User simOwner = userRepository.findById(sim.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        messagingClientExternal.sendPostResult(simOwner.getPhoneNumber(), sim.getId(), true);
    }

    @Override
    @CacheEvict(value = "sims", allEntries = true)
    public void rejectSim(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Sim sim = fetchSimAdmin(user, id);

        sim.setState(AdvertState.REJECTED);
        simRepository.save(sim);

        User simOwner = userRepository.findById(sim.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        messagingClientExternal.sendPostResult(simOwner.getPhoneNumber(), sim.getId(), false);
    }

    private Sim fetchSimAdmin(User user, Long id) {
        if(!user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("You can't update this SIM");

        return simRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("SIM not found"));
    }

    @Override
    @Cacheable(value = "sims", key = "#root.methodName + '-' + #userId + '-' + #state")
    public ResponseSimPage getUserSimsByState(UUID userId, AdvertState state) {
        List<Long> ids = simRepository.findAllIdsByUserIdAndState(userId, state);

        return ResponseSimPage.builder().sims(fetchResponseSims(ids)).build();
    }

}
