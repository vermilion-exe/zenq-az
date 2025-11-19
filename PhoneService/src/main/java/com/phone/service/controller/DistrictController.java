package com.phone.service.controller;

import com.phone.service.dto.response.ResponseDistrict;
import com.phone.service.service.DistrictService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/zeng/district")
@RequiredArgsConstructor
public class DistrictController {

    private final DistrictService districtService;

    @GetMapping
    public List<ResponseDistrict> getAllDistricts() {
        return districtService.getAllDistricts();
    }

}
