package com.phone.service.service;

import com.phone.service.dto.request.RequestData;
import com.phone.service.dto.request.RequestPhone;
import com.phone.service.dto.response.ResponseCreate;
import com.phone.service.dto.response.ResponsePage;
import com.phone.service.dto.response.ResponsePhone;
import com.phone.service.enums.AdvertState;

import java.util.List;
import java.util.UUID;

public interface PhoneService {

    ResponsePage getAllPhones(List<Long> brandIds, List<Long> modelIds, List<Long> ramSizeIds, List<Long> storageSizeIds, List<Long> displayIds, Long districtId, Double minPrice, Double maxPrice, String sortByType, String searchQuery, Integer limit, Integer page);
    ResponsePage getAllPhonesToday(Integer limit, Integer page);
    List<ResponsePhone> mapPhonesToDto(List<Long> ids);
    ResponsePhone getById(String token, Long id);
    ResponsePage getAllAdminPhones(String token, Integer limit, Integer page);
    ResponsePhone getByIdAdmin(String token, Long id);
    ResponseCreate createPhone(String token, RequestPhone requestPhone);
    void deletePhoneById(String token, Long id);
    void approvePhone(String token, Long id);
    void rejectPhone(String token, Long id);
    //void toggleStatus(String token, Long id);
    void parseData(RequestData data);
    ResponsePage getUserPhonesByState(UUID userId, AdvertState state);
}
