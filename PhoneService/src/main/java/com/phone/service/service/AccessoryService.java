package com.phone.service.service;

import com.phone.service.dto.request.RequestAccessory;
import com.phone.service.dto.response.ResponseAccessory;
import com.phone.service.dto.response.ResponseAccessoryPage;
import com.phone.service.dto.response.ResponseCreate;
import com.phone.service.enums.AccessoryType;
import com.phone.service.enums.AdvertState;
import com.sun.jdi.LongValue;

import java.util.List;
import java.util.UUID;

public interface AccessoryService {

    ResponseAccessoryPage getAllAccessories(String type, Long districtId, Double minPrice, Double maxPrice, String sortByType, int limit, int page, String searchQuery);
    ResponseAccessoryPage getAllAccessoriesToday(int limit, int page);
    List<ResponseAccessory> mapAccessoriesToDto(List<Long> ids);
    ResponseAccessory getAccessoryById(String token, Long id);
    ResponseAccessoryPage getAllAdminAccessories(String token, int limit, int page);
    ResponseAccessory getAccessoryByIdAdmin(String token, Long id);
    List<String> getAllAccessoryTypes();
    ResponseCreate createAccessory(String token, RequestAccessory requestAccessory);
    void deleteAccessoryById(String token, Long id);
    void approveAccessory(String token, Long id);
    void rejectAccessory(String token, Long id);
    //void toggleStatus(String token, Long id);
    ResponseAccessoryPage getUserAccessoriesByState(UUID userId, AdvertState state);

}
