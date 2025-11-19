package com.phone.service.service.impl;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.phone.service.config.JwtService;
import com.phone.service.dto.request.RequestStore;
import com.phone.service.dto.response.ResponseStore;
import com.phone.service.entity.Store;
import com.phone.service.repository.StoreRepository;
import com.phone.service.service.StoreService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class StoreServiceImpl implements StoreService {

    private final StoreRepository storeRepository;
    private final JwtService jwtService;

    @Override
    public List<ResponseStore> getAllStores() {
        List<UUID> storeIds = storeRepository.findAllStoreIds();

        ObjectMapper objectMapper = new ObjectMapper();

        return storeIds.stream().map(id -> {
            String storeDto = storeRepository.mapStoreToDto(id);
            try {
                return objectMapper.readValue(storeDto, ResponseStore.class);
            } catch (Exception e) {
                throw new RuntimeException(e);
            }
        }).toList();
    }

    @Override
    public ResponseStore getStoreById(UUID id) {
        String storeDto = storeRepository.mapStoreToDto(id);

        ObjectMapper objectMapper = new ObjectMapper();

        try {
            return objectMapper.readValue(storeDto, ResponseStore.class);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseStore createStore(String token, RequestStore request) {
        UUID userId = jwtService.getTokenInfo(token).getUserId();
        Store store = new Store();

        if(request.getId()!=null) {
            store = storeRepository.findById(request.getId()).orElseThrow();
            if(!store.getUserId().equals(userId)) {
                throw new RuntimeException("Unauthorized");
            }
        }

        store.setName(request.getName());
        store.setDescription(request.getDescription());
        store.setAddress(request.getAddress());
        store.setProfileImageUrl(request.getProfileImageUrl());
        store.setUserId(userId);

        Store savedStore = storeRepository.save(store);
        return getStoreById(savedStore.getId());
    }

}
