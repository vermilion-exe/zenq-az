package com.phone.service.controller;

import com.phone.service.dto.response.ResponseBrand;
import com.phone.service.service.BrandService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/zeng/brand")
@RequiredArgsConstructor
public class BrandController {

    private final BrandService brandService;

    @GetMapping("/phone")
    public List<ResponseBrand> getAllPhoneBrands() {
        return brandService.getAllPhoneBrands();
    }

    @GetMapping("/tablet")
    public List<ResponseBrand> getAllTabletBrands() {
        return brandService.getAllTabletBrands();
    }

    @GetMapping("/laptop")
    public List<ResponseBrand> getAllLaptopBrands() {
        return brandService.getAllLaptopBrands();
    }

//    @GetMapping("/headphone")
//    public List<ResponseBrand> getAllHeadphoneBrands() {
//        return brandService.getAllHeadphoneBrands();
//    }

}
