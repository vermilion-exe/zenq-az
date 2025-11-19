package com.phone.service.service;

import com.phone.service.dto.request.RequestLaptop;
import com.phone.service.dto.response.ResponseCreate;
import com.phone.service.dto.response.ResponseLaptop;
import com.phone.service.dto.response.ResponseLaptopPage;
import com.phone.service.enums.AdvertState;
import com.phone.service.enums.SortByType;

import java.util.List;
import java.util.UUID;

public interface LaptopService {

    ResponseLaptopPage getAllLaptops(Long districtId,
                                      List<Long> brandIds,
                                      List<Long> ramSizeIds,
                                      List<Long> storageSizeIds,
                                      List<Long> displayIds,
                                      List<Long> cpuIds,
                                      List<Long> gpuIds,
                                      Double minPrice,
                                      Double maxPrice,
                                      String sortByType,
                                      int limit,
                                      int page,
                                      String searchQuery);

    ResponseLaptopPage getAllLaptopsToday(int limit, int page);

    ResponseLaptop getLaptopById(String token, Long id);

    ResponseLaptopPage getAllAdminLaptops(String token, int limit, int page);

    ResponseLaptop getLaptopByIdAdmin(String token, Long id);

    ResponseLaptopPage getUserLaptopsByState(UUID userId, AdvertState state);

    List<ResponseLaptop> mapLaptopsToDto(List<Long> ids);

    ResponseCreate createLaptop(String token, RequestLaptop request);

    void deleteLaptop(String token, Long id);

    void approveLaptop(String token, Long id);

    void rejectLaptop(String token, Long id);

}
