package com.phone.service.service;

import com.phone.service.dto.request.RequestHeadphones;
import com.phone.service.dto.response.ResponseCreate;
import com.phone.service.dto.response.ResponseHeadphonePage;
import com.phone.service.dto.response.ResponseHeadphones;

public interface HeadphoneService {

    ResponseHeadphonePage getAllHeadphones(int limit, int page);
    ResponseHeadphones getHeadphoneById(Long id);
    ResponseCreate createHeadphone(String token, RequestHeadphones request);
    void toggleStatus(String token, Long id);

}
