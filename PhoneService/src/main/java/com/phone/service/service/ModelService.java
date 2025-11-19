package com.phone.service.service;

import com.phone.service.dto.response.ResponseModel;

import java.util.List;

public interface ModelService {

    List<ResponseModel> getAllModelsByBrandId(Long brandId);

}
