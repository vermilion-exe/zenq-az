package com.phone.service.service.impl;

import com.phone.service.dto.response.ResponseModel;
import com.phone.service.repository.ModelRepository;
import com.phone.service.service.ModelService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ModelServiceImpl implements ModelService {

    private final ModelRepository modelRepository;

    @Override
    public List<ResponseModel> getAllModelsByBrandId(Long brandId) {
        return modelRepository.findAllByBrandId(brandId).stream()
                .map(model -> ResponseModel.builder()
                        .id(model.getId())
                        .name(model.getName())
                        .build())
                .collect(Collectors.toList());
    }

}
