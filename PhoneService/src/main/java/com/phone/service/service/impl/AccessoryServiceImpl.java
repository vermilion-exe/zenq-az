package com.phone.service.service.impl;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.phone.service.client.MessagingClientExternal;
import com.phone.service.config.JwtService;
import com.phone.service.dto.request.RequestAccessory;
import com.phone.service.dto.response.ResponseAccessory;
import com.phone.service.dto.response.ResponseAccessoryPage;
import com.phone.service.dto.response.ResponseCreate;
import com.phone.service.entity.Accessory;
import com.phone.service.entity.User;
import com.phone.service.enums.AccessoryType;
import com.phone.service.enums.AdvertState;
import com.phone.service.enums.Role;
import com.phone.service.enums.SortByType;
import com.phone.service.repository.AccessoryRepository;
import com.phone.service.repository.DistrictRepository;
import com.phone.service.repository.UserRepository;
import com.phone.service.service.AccessoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AccessoryServiceImpl implements AccessoryService {

    private final AccessoryRepository accessoryRepository;
    private final JwtService jwtService;
    private final UserRepository userRepository;
    private final DistrictRepository districtRepository;
    private final MessagingClientExternal messagingClientExternal;

    @Override
    @Cacheable(value = "accessories", key = "#root.methodName + '-' + #limit + '-' + #page + '-' + #searchQuery + '-' + #type + '-' + #districtId + '-' + #sortByType + '-' + #minPrice + '-' + #maxPrice")
    public ResponseAccessoryPage getAllAccessories(String type, Long districtId, Double minPrice, Double maxPrice, String sortByType, int limit, int page, String searchQuery) {
        List<Long> ids = accessoryRepository.findAllIds(type != null ? AccessoryType.valueOf(type) : null, districtId, minPrice, maxPrice);

        ObjectMapper mapper = new ObjectMapper();
        List<ResponseAccessory> responseAccessories = ids.stream()
                .map(id -> {
                    String json = accessoryRepository.mapAccessoryToDto(id);
                    try {
                        return mapper.readValue(json, ResponseAccessory.class);
                    } catch (Exception e) {
                        return null;
                    }
                }).filter(Objects::nonNull).toList();

        if (searchQuery != null)
            responseAccessories = applySearchQuery(responseAccessories, searchQuery);

        if (sortByType != null)
            responseAccessories = sortAccessories(responseAccessories, sortByType);

        int offset = (page - 1) * limit;
        int lastPage = (int) Math.ceil((double) responseAccessories.size() / limit);
        responseAccessories = responseAccessories.stream().skip(offset).limit(limit).toList();
        Integer nextCursor = lastPage > page ? page + 1 : null;

        return new ResponseAccessoryPage(responseAccessories, responseAccessories.size(), nextCursor);
    }

    private List<ResponseAccessory> applySearchQuery(List<ResponseAccessory> responseAccessories, String searchQuery) {
        return responseAccessories.stream()
                .filter(accessory -> accessory.getName().toLowerCase().contains(searchQuery.toLowerCase()))
                .toList();
    }

    private List<ResponseAccessory> sortAccessories(List<ResponseAccessory> responseAccessories, String sortByType) {
        return switch (SortByType.valueOf(sortByType)) {
            case PRICE_ASC ->
                    responseAccessories.stream().sorted(Comparator.comparing(ResponseAccessory::getPrice)).toList();
            case PRICE_DESC ->
                    responseAccessories.stream().sorted(Comparator.comparing(ResponseAccessory::getPrice).reversed()).toList();
            case DATE_ASC ->
                    responseAccessories.stream().sorted(Comparator.comparing(ResponseAccessory::getDateCreated)).toList();
            case DATE_DESC ->
                    responseAccessories.stream().sorted(Comparator.comparing(ResponseAccessory::getDateCreated).reversed()).toList();
        };
    }

    @Override
    public List<ResponseAccessory> mapAccessoriesToDto(List<Long> ids) {
        ObjectMapper mapper = new ObjectMapper();
        return ids.stream()
                .map(id -> {
                    String json = accessoryRepository.mapAccessoryToDto(id);
                    try {
                        return mapper.readValue(json, ResponseAccessory.class);
                    } catch (Exception e) {
                        return null;
                    }
                }).filter(Objects::nonNull).toList();
    }

    @Override
    public ResponseAccessoryPage getAllAccessoriesToday(int limit, int page) {
        List<Long> ids = accessoryRepository.findAllTodayIds();

        List<ResponseAccessory> responseAccessories = mapAccessoriesToDto(ids);

        int offset = (page - 1) * limit;
        int lastPage = (int) Math.ceil((double) responseAccessories.size() / limit);
        responseAccessories = responseAccessories.stream().skip(offset).limit(limit).toList();
        Integer nextCursor = lastPage > page ? page + 1 : null;

        return new ResponseAccessoryPage(responseAccessories, responseAccessories.size(), nextCursor);
    }

    @Override
    //@Cacheable(value = "accessories", key = "#root.methodName + '-' + #token + '-' + #id")
    public ResponseAccessory getAccessoryById(String token, Long id) {
        Accessory accessory = accessoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Accessory not found"));

        if (token == null && !accessory.getState().equals(AdvertState.APPROVED))
            throw new RuntimeException("Cannot view this advert!");
        else if (token != null) {
            User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            if (!accessory.getState().equals(AdvertState.APPROVED) &&
                    !accessory.getUserId().equals(user.getId()))
                throw new RuntimeException("Cannot view this advert!");
        }

        String json = accessoryRepository.mapAccessoryToDto(id);
        ObjectMapper mapper = new ObjectMapper();
        try {
            return mapper.readValue(json, ResponseAccessory.class);
        } catch (Exception e) {
            return null;
        }
    }

    @Override
    @Cacheable(value = "accessories", key = "#root.methodName + '-' + #token + '-' + #limit + '-' + #page")
    public ResponseAccessoryPage getAllAdminAccessories(String token, int limit, int page) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if(!user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("Unauthorized access!");

        List<Long> ids = accessoryRepository.findAllPendingIds();

        ObjectMapper mapper = new ObjectMapper();
        List<ResponseAccessory> responseAccessories = ids.stream()
                .map(id -> {
                    String json = accessoryRepository.mapAccessoryToDto(id);
                    try {
                        return mapper.readValue(json, ResponseAccessory.class);
                    } catch (Exception e) {
                        return null;
                    }
                }).filter(Objects::nonNull).toList();

        int offset = (page - 1) * limit;
        int lastPage = (int) Math.ceil((double) responseAccessories.size() / limit);
        responseAccessories = responseAccessories.stream().skip(offset).limit(limit).toList();
        Integer nextCursor = lastPage > page ? page + 1 : null;

        return new ResponseAccessoryPage(responseAccessories, responseAccessories.size(), nextCursor);
    }

    @Override
    //@Cacheable(value = "accessories", key = "#root.methodName + '-' + #token + '-' + #id")
    public ResponseAccessory getAccessoryByIdAdmin(String token, Long id) {
        if (!accessoryRepository.existsById(id))
            throw new RuntimeException("Accessory not found");

        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if(!user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("Unauthorized access!");

        String json = accessoryRepository.mapAccessoryToDto(id);
        ObjectMapper mapper = new ObjectMapper();
        try {
            return mapper.readValue(json, ResponseAccessory.class);
        } catch (Exception e) {
            return null;
        }
    }

    @Override
    public List<String> getAllAccessoryTypes() {
        return AccessoryType.getAllValues();
    }

    @Override
    @CacheEvict(value = "accessories", allEntries = true)
    public ResponseCreate createAccessory(String token, RequestAccessory requestAccessory) {
        UUID userId = jwtService.getTokenInfo(token).getUserId();

        Accessory accessory = new Accessory();
        if (requestAccessory.getId() != null) {
            accessory = accessoryRepository.findById(requestAccessory.getId())
                    .orElseThrow(() -> new RuntimeException("Accessory not found"));
            if (!accessory.getUserId().equals(userId))
                throw new RuntimeException("You are not allowed to perform this action");
        }

        accessory.setName(requestAccessory.getName());
        accessory.setComment(requestAccessory.getComment());
        accessory.setPrice(requestAccessory.getPrice());
        accessory.setDistrict(districtRepository.findById(requestAccessory.getDistrictId())
                .orElseThrow(() -> new RuntimeException("District not found")));
        accessory.setType(AccessoryType.valueOf(requestAccessory.getType()));
        accessory.setImageUrls(requestAccessory.getImageUrls());
        accessory.setUserId(userId);
        accessory.setState(AdvertState.PENDING);

        Accessory savedAccessory = accessoryRepository.save(accessory);

        return new ResponseCreate(savedAccessory.getId());
    }

    @Override
    @CacheEvict(value = "accessories", allEntries = true)
    public void deleteAccessoryById(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Accessory accessory = accessoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Accessory not found"));

        if (!accessory.getUserId().equals(user.getId()) && !user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("You are not allowed to perform this action");

        accessoryRepository.delete(accessory);
    }

    @Override
    @CacheEvict(value = "accessories", allEntries = true)
    public void approveAccessory(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Accessory accessory = fetchAccessoryAdmin(user, id);

        accessory.setState(AdvertState.APPROVED);
        accessoryRepository.save(accessory);

        User accessoryOwner = userRepository.findById(accessory.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        messagingClientExternal.sendPostResult(accessoryOwner.getPhoneNumber(), accessory.getId(), true);
    }

    @Override
    @CacheEvict(value = "accessories", allEntries = true)
    public void rejectAccessory(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Accessory accessory = fetchAccessoryAdmin(user, id);

        accessory.setState(AdvertState.REJECTED);
        accessoryRepository.save(accessory);

        User accessoryOwner = userRepository.findById(accessory.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        messagingClientExternal.sendPostResult(accessoryOwner.getPhoneNumber(), accessory.getId(), false);
    }

    private Accessory fetchAccessoryAdmin(User user, Long id) {
        if(!user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("You are not allowed to perform this action");

        return accessoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Accessory not found"));
    }

//    @Override
//    public void toggleStatus(String token, Long id) {
//        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
//                .orElseThrow(() -> new RuntimeException("User not found"));
//
//        if(!user.getRole().equals(Role.ADMIN))
//            throw new RuntimeException("You are not allowed to perform this action");
//
//        Accessory accessory = accessoryRepository.findById(id)
//                .orElseThrow(() -> new RuntimeException("Accessory not found"));
//
//        accessory.setIsActive(!accessory.getIsActive());
//        accessoryRepository.save(accessory);
//    }

    @Override
    @Cacheable(value = "accessories", key = "#root.methodName + '-' + #userId + '-' + #state")
    public ResponseAccessoryPage getUserAccessoriesByState(UUID userId, AdvertState state) {
        List<Long> ids = accessoryRepository.findAllIdsByUserIdAndState(userId, state);

        ObjectMapper mapper = new ObjectMapper();
        return new ResponseAccessoryPage(ids.stream()
                .map(id -> {
                    String json = accessoryRepository.mapAccessoryToDto(id);
                    try {
                        return mapper.readValue(json, ResponseAccessory.class);
                    } catch (Exception e) {
                        return null;
                    }
                }).filter(Objects::nonNull).toList(), 0, 0);
    }

}
