package com.phone.service.service.impl;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.phone.service.client.MessagingClientExternal;
import com.phone.service.config.JwtService;
import com.phone.service.dto.request.RequestTablet;
import com.phone.service.dto.response.*;
import com.phone.service.entity.Brand;
import com.phone.service.entity.Model;
import com.phone.service.entity.Tablet;
import com.phone.service.entity.User;
import com.phone.service.enums.AdvertState;
import com.phone.service.enums.Role;
import com.phone.service.enums.SortByType;
import com.phone.service.mapping.TabletMapping;
import com.phone.service.repository.*;
import com.phone.service.service.TabletService;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@RequiredArgsConstructor
public class TabletServiceImpl implements TabletService {

    private final TabletRepository tabletRepository;
    private final BrandRepository brandRepository;
    private final ModelRepository modelRepository;
    private final TabletMapping tabletMapping;
    private final JwtService jwtService;
    private final UserRepository userRepository;
    private final DistrictRepository districtRepository;
    private final MessagingClientExternal messagingClientExternal;

    @Override
    @Cacheable(value = "tablets", key = "#root.methodName + '-' + #brandIds + '-' + #modelIds + '-' + #ramSizeIds + '-' + #storageSizeIds + '-' + #displayIds + '-' + #districtId + '-' + #minPrice + '-' + #maxPrice + '-' + #sortByType + '-' + #searchQuery + '-' + #limit + '-' + #page")
    public ResponseTabletPage getAllTablets(List<Long> brandIds, List<Long> modelIds, List<Long> ramSizeIds, List<Long> storageSizeIds, List<Long> displayIds, Long districtId, Double minPrice, Double maxPrice, String sortByType, String searchQuery, Integer limit, Integer page) {
        List<Long> tabletIds = tabletRepository.findAllIdsWithFilter(brandIds, modelIds, ramSizeIds, storageSizeIds, displayIds, districtId, minPrice, maxPrice);

        ObjectMapper mapper = new ObjectMapper();
        List<ResponseTablet> responseTablets = tabletIds.stream().map(id -> {
            String json = tabletRepository.mapTabletToDto(id);
            try {
                return mapper.readValue(json, ResponseTablet.class);
            } catch (Exception e) {
                return null;
            }
        }).filter(Objects::nonNull).toList();

        int totalCount = responseTablets.size();

        if(sortByType!=null)
            responseTablets = sortTablets(responseTablets, sortByType);

        if(searchQuery!=null)
            responseTablets = applySearchQuery(responseTablets, searchQuery);

        int offset = (page - 1) * limit;
        int lastPage = (int) Math.ceil((double) responseTablets.size() / limit);
        responseTablets = responseTablets.stream().skip(offset).limit(limit).toList();
        Integer nextCursor = lastPage > page ? page + 1 : null;

        return ResponseTabletPage.builder().tablets(responseTablets).totalCount(totalCount).nextCursor(nextCursor).build();
    }

    private List<ResponseTablet> sortTablets(List<ResponseTablet> tablets, String sortByType) {
        List<ResponseTablet> result = new ArrayList<>(tablets);

        switch (SortByType.valueOf(sortByType)) {
            case PRICE_ASC:
                result.sort(Comparator.comparing(ResponseTablet::getPrice));
                break;
            case PRICE_DESC:
                result.sort(Comparator.comparing(ResponseTablet::getPrice).reversed());
                break;
            case DATE_ASC:
                result.sort(Comparator.comparing(ResponseTablet::getDateCreated));
                break;
            case DATE_DESC:
                result.sort(Comparator.comparing(ResponseTablet::getDateCreated).reversed());
                break;
            default:
                break;
        }

        return result;
    }

    public List<ResponseTablet> applySearchQuery(List<ResponseTablet> tablets, String searchQuery) {
        return tablets.stream().filter(tablet ->
                tablet.getModel().getName().toLowerCase().contains(searchQuery.toLowerCase()) ||
                tablet.getBrand().getName().toLowerCase().contains(searchQuery.toLowerCase())
        ).toList();
    }

    @Override
    public List<ResponseTablet> mapTabletsToDto(List<Long> ids) {
        ObjectMapper mapper = new ObjectMapper();
        return ids.stream().map(id -> {
            String json = tabletRepository.mapTabletToDto(id);
            try {
                return mapper.readValue(json, ResponseTablet.class);
            } catch (Exception e) {
                return null;
            }
        }).filter(Objects::nonNull).toList();
    }

    @Override
    public ResponseTabletPage getAllTabletsToday(Integer limit, Integer page) {
        List<Long> tabletIds = tabletRepository.findAllTodayIds();

        List<ResponseTablet> responseTablets = mapTabletsToDto(tabletIds);

        int totalCount = responseTablets.size();

        int offset = (page - 1) * limit;
        int lastPage = (int) Math.ceil((double) responseTablets.size() / limit);
        responseTablets = responseTablets.stream().skip(offset).limit(limit).toList();
        Integer nextCursor = lastPage > page ? page + 1 : null;

        return ResponseTabletPage.builder()
                .tablets(responseTablets)
                .totalCount(totalCount)
                .nextCursor(nextCursor).build();
    }

    @Override
    //@Cacheable(value = "tablets", key = "#root.methodName + '-' + #token + '-' + #id")
    public ResponseTablet getById(String token, Long id) {
        Tablet tablet = tabletRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tablet not found"));

        if (token == null && !tablet.getState().equals(AdvertState.APPROVED))
            throw new RuntimeException("Cannot view this advert!");
        else if (token != null) {
            User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            if (!tablet.getState().equals(AdvertState.APPROVED) &&
                    !tablet.getUserId().equals(user.getId()))
                throw new RuntimeException("Cannot view this advert!");
        }

        String json = tabletRepository.mapTabletToDto(id);
        ObjectMapper mapper = new ObjectMapper();
        try {
            return mapper.readValue(json, ResponseTablet.class);
        } catch (Exception e) {
            return null;
        }
    }

    @Override
    @Cacheable(value = "tablets", key = "#root.methodName + '-' + #token + '-' + #limit + '-' + #page")
    public ResponseTabletPage getAllAdminTablets(String token, Integer limit, Integer page) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if(!user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("You can't view this page");

        List<Long> tabletIds = tabletRepository.findAllPendingIds();

        ObjectMapper mapper = new ObjectMapper();
        List<ResponseTablet> responseTablets = tabletIds.stream().map(id -> {
            String json = tabletRepository.mapTabletToDto(id);
            try {
                return mapper.readValue(json, ResponseTablet.class);
            } catch (Exception e) {
                return null;
            }
        }).filter(Objects::nonNull).toList();

        int totalCount = responseTablets.size();

        int offset = (page - 1) * limit;
        int lastPage = (int) Math.ceil((double) responseTablets.size() / limit);
        responseTablets = responseTablets.stream().skip(offset).limit(limit).toList();
        Integer nextCursor = lastPage > page ? page + 1 : null;

        return ResponseTabletPage.builder()
                .tablets(responseTablets)
                .totalCount(totalCount)
                .nextCursor(nextCursor).build();
    }

    @Override
    //@Cacheable(value = "tablets", key = "#root.methodName + '-' + #token + '-' + #id")
    public ResponseTablet getByIdAdmin(String token, Long id) {
        if(!tabletRepository.existsById(id))
            throw new RuntimeException("Tablet not found");

        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if(!user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("You can't view this page");

        String json = tabletRepository.mapTabletToDto(id);
        ObjectMapper mapper = new ObjectMapper();
        try {
            return mapper.readValue(json, ResponseTablet.class);
        } catch (Exception e) {
            return null;
        }
    }

    @Override
    @CacheEvict(value = "tablets", allEntries = true)
    public ResponseCreate createTablet(String token, RequestTablet request) {
        UUID userId = jwtService.getTokenInfo(token).getUserId();
        Tablet mappedTablet = tabletMapping.toEntity(request);

        if(mappedTablet.getId() != null) {
            Tablet oldTablet = tabletRepository.findById(mappedTablet.getId()).orElse(null);
            if(oldTablet != null && oldTablet.getUserId().equals(userId)) {
                mappedTablet.setDateCreated(oldTablet.getDateCreated());
                mappedTablet.setDateUpdated(new Date());
            }
            else {
                throw new RuntimeException("You can't update this tablet");
            }
        }

        mappedTablet.setUserId(userId);
        Optional<Brand> brand = brandRepository.findById(request.getBrandId());
        if(brand.isEmpty())
            throw new RuntimeException("Brand not found");
        Optional<Model> model = modelRepository.findById(request.getModelId());
        if(model.isEmpty())
            throw new RuntimeException("Model not found");
        else if(!model.get().getBrand().getId().equals(brand.get().getId()))
            throw new RuntimeException("Model not found for this brand");

        mappedTablet.setDistrict(districtRepository.findById(request.getDistrictId())
                .orElseThrow(() -> new RuntimeException("District not found")));

        mappedTablet.setModel(model.get());

        mappedTablet.setState(AdvertState.PENDING);

        Tablet savedTablet = tabletRepository.save(mappedTablet);

        return new ResponseCreate(savedTablet.getId());
    }

    @Override
    @CacheEvict(value = "tablets", allEntries = true)
    public void deleteTabletById(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Tablet tablet = tabletRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tablet not found"));

        if(!tablet.getUserId().equals(user.getId()) && !user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("You can't delete this tablet");

        tabletRepository.delete(tablet);
    }

    @Override
    @CacheEvict(value = "tablets", allEntries = true)
    public void approveTablet(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Tablet tablet = fetchTabletAdmin(user, id);

        tablet.setState(AdvertState.APPROVED);
        tabletRepository.save(tablet);

        User tabletOwner = userRepository.findById(tablet.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        messagingClientExternal.sendPostResult(tabletOwner.getPhoneNumber(), tablet.getId(), true);
    }

    @Override
    @CacheEvict(value = "tablets", allEntries = true)
    public void rejectTablet(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Tablet tablet = fetchTabletAdmin(user, id);

        tablet.setState(AdvertState.REJECTED);
        tabletRepository.save(tablet);

        User tabletOwner = userRepository.findById(tablet.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        messagingClientExternal.sendPostResult(tabletOwner.getPhoneNumber(), tablet.getId(), false);
    }

    private Tablet fetchTabletAdmin(User user, Long id) {
        if(!user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("You can't update this tablet");

        return tabletRepository.findById(id).orElseThrow(() -> new RuntimeException("Tablet not found"));
    }

//    @Override
//    public void toggleStatus(String token, Long id) {
//        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
//                .orElseThrow(() -> new RuntimeException("User not found"));
//
//        if(!user.getRole().equals(Role.ADMIN))
//            throw new RuntimeException("You can't update this tablet");
//
//        Tablet tablet = tabletRepository.findById(id).orElseThrow(() -> new RuntimeException("Tablet not found"));
//
//        tablet.setIsActive(!tablet.getIsActive());
//        tabletRepository.save(tablet);
//    }

    @Override
    @Cacheable(value = "tablets", key = "#root.methodName + '-' + #userId + '-' + #state")
    public ResponseTabletPage getUserTabletsByState(UUID userId, AdvertState state) {
        List<Long> tabletIds = tabletRepository.findAllIdsByUserIdAndState(userId, state);

        ObjectMapper mapper = new ObjectMapper();
        return new ResponseTabletPage(tabletIds.stream().map(id -> {
            String json = tabletRepository.mapTabletToDto(id);
            try {
                return mapper.readValue(json, ResponseTablet.class);
            } catch (Exception e) {
                return null;
            }
        }).filter(Objects::nonNull).toList(), 0, 0);
    }

}
