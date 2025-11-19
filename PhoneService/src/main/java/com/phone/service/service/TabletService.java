package com.phone.service.service;

import com.phone.service.dto.request.RequestTablet;
import com.phone.service.dto.response.ResponseCreate;
import com.phone.service.dto.response.ResponseTablet;
import com.phone.service.dto.response.ResponseTabletPage;
import com.phone.service.enums.AdvertState;
import com.sun.jdi.LongType;

import java.util.List;
import java.util.UUID;

public interface TabletService {

    ResponseTabletPage getAllTablets(List<Long> brandIds, List<Long> modelIds, List<Long> ramSizeIds, List<Long> storageSizeIds, List<Long> displayIds, Long districtId, Double minPrice, Double maxPrice, String sortByType, String searchQuery, Integer limit, Integer page);
    ResponseTabletPage getAllTabletsToday(Integer limit, Integer page);
    List<ResponseTablet> mapTabletsToDto(List<Long> ids);
    ResponseTablet getById(String token, Long id);
    ResponseTabletPage getAllAdminTablets(String token, Integer limit, Integer page);
    ResponseTablet getByIdAdmin(String token, Long id);
    ResponseCreate createTablet(String token, RequestTablet requestTablet);
    void deleteTabletById(String token, Long id);
    void approveTablet(String token, Long id);
    void rejectTablet(String token, Long id);
    //void toggleStatus(String token, Long id);
    ResponseTabletPage getUserTabletsByState(UUID userId, AdvertState state);

}
