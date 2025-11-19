package com.phone.service.controller;

import com.phone.service.dto.request.RequestStore;
import com.phone.service.dto.response.ResponseStore;
import com.phone.service.service.StoreService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/zeng/store")
@RequiredArgsConstructor
public class StoreController {

    private final StoreService storeService;

    @GetMapping
    public List<ResponseStore> getAllStores() {
        return storeService.getAllStores();
    }

    @GetMapping("/{id}")
    public ResponseStore getStoreById(@PathVariable UUID id) {
        return storeService.getStoreById(id);
    }

    @PostMapping
    public ResponseStore createStore(@RequestHeader("Authorization") String token, @RequestBody RequestStore store) {
        return storeService.createStore(token, store);
    }

}
