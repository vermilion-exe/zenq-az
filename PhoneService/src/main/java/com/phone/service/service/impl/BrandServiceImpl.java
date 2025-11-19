package com.phone.service.service.impl;

import com.phone.service.dto.response.ResponseBrand;
import com.phone.service.enums.BrandType;
import com.phone.service.repository.BrandRepository;
import com.phone.service.service.BrandService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BrandServiceImpl implements BrandService {

    private final BrandRepository brandRepository;

    @Override
    public List<ResponseBrand> getAllPhoneBrands() {
        return brandRepository.findAllByType(BrandType.PHONE).stream()
                .map(brand -> ResponseBrand.builder()
                        .id(brand.getId())
                        .name(brand.getName())
                        .logoUrl(brand.getLogoUrl())
                        .build())
                .collect(Collectors.toList());
    }

    @Override
    public List<ResponseBrand> getAllTabletBrands() {
        return brandRepository.findAllByType(BrandType.TABLET).stream()
                .map(brand -> ResponseBrand.builder()
                        .id(brand.getId())
                        .name(brand.getName())
                        .logoUrl(brand.getLogoUrl())
                        .build())
                .collect(Collectors.toList());
    }

    @Override
    public List<ResponseBrand> getAllLaptopBrands() {
        return brandRepository.findAllByType(BrandType.LAPTOP).stream()
                .map(brand -> ResponseBrand.builder()
                        .id(brand.getId())
                        .name(brand.getName())
                        .logoUrl(brand.getLogoUrl())
                        .build())
                .collect(Collectors.toList());
    }

//    @Override
//    public List<ResponseBrand> getAllHeadphoneBrands() {
//        return brandRepository.findAllByType(BrandType.HEADPHONES).stream()
//                .map(brand -> ResponseBrand.builder()
//                        .id(brand.getId())
//                        .name(brand.getName())
//                        .build())
//                .collect(Collectors.toList());
//    }

}
