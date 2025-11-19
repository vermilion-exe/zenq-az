package com.phone.service.service.impl;

import com.phone.service.dto.response.ResponseDistrict;
import com.phone.service.entity.District;
import com.phone.service.repository.DistrictRepository;
import com.phone.service.service.DistrictService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DistrictServiceImpl implements DistrictService {

    private final DistrictRepository districtRepository;

    public List<ResponseDistrict> getAllDistricts() {
        return districtRepository.findAll()
                .stream().map(d -> new ResponseDistrict(d.getId(), d.getName()))
                .toList();
    }

}
