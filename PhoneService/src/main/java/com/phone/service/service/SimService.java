package com.phone.service.service;

import com.phone.service.dto.request.RequestSim;
import com.phone.service.dto.response.ResponseSim;
import com.phone.service.dto.response.ResponseSimPage;
import com.phone.service.dto.response.ResponseSimProvider;
import com.phone.service.enums.AdvertState;

import java.util.List;
import java.util.UUID;

public interface SimService {

    ResponseSimPage getAllSims(Long providerId, Long districtId, Double minPrice, Double maxPrice, String searchQuery, String sortByType, Integer limit, Integer page);

    ResponseSimPage getAllSimsToday(Integer limit, Integer page);

    List<ResponseSim> mapSimsToDto(List<Long> ids);

    List<ResponseSimProvider> getAllSimProviders();

    ResponseSim getSimById(String token, Long id);

    ResponseSimPage getAllAdminSims(String token, Integer limit, Integer page);

    ResponseSim getSimByIdAdmin(String token, Long id);

    void addSim(String token, RequestSim requestSim);

    void deleteSimById(String token, Long id);

    void approveSim(String token, Long id);

    void rejectSim(String token, Long id);

    ResponseSimPage getUserSimsByState(UUID userId, AdvertState state);

}
