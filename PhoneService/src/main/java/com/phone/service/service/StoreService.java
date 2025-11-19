package com.phone.service.service;

import com.phone.service.dto.request.RequestStore;
import com.phone.service.dto.response.ResponseStore;

import java.util.List;
import java.util.UUID;

public interface StoreService {

    List<ResponseStore> getAllStores();
    ResponseStore getStoreById(UUID id);
    ResponseStore createStore(String token, RequestStore store);

}
