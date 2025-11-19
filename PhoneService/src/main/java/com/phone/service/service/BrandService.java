package com.phone.service.service;

import com.phone.service.dto.response.ResponseBrand;

import java.util.List;

public interface BrandService {

    List<ResponseBrand> getAllPhoneBrands();
    List<ResponseBrand> getAllTabletBrands();
    List<ResponseBrand> getAllLaptopBrands();
//    List<ResponseBrand> getAllHeadphoneBrands();

}
