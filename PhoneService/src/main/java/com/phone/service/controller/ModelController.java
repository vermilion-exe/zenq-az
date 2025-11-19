package com.phone.service.controller;

import com.phone.service.dto.response.ResponseModel;
import com.phone.service.service.ModelService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/zeng/model")
@RequiredArgsConstructor
public class ModelController {

    private final ModelService modelService;

    @GetMapping("/{brandId}")
    public List<ResponseModel> getAllModelsByBrandId(@PathVariable Long brandId) {
        return modelService.getAllModelsByBrandId(brandId);
    }

}
