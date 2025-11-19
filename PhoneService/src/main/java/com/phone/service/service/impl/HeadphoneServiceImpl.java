package com.phone.service.service.impl;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.phone.service.config.JwtService;
import com.phone.service.dto.request.RequestHeadphones;
import com.phone.service.dto.response.ResponseCreate;
import com.phone.service.dto.response.ResponseHeadphonePage;
import com.phone.service.dto.response.ResponseHeadphones;
import com.phone.service.entity.Headphones;
import com.phone.service.entity.User;
import com.phone.service.enums.Role;
import com.phone.service.repository.HeadphoneRepository;
import com.phone.service.repository.ModelRepository;
import com.phone.service.repository.UserRepository;
import com.phone.service.service.HeadphoneService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class HeadphoneServiceImpl implements HeadphoneService {

    private final HeadphoneRepository headphoneRepository;
    private final ModelRepository modelRepository;
    private final JwtService jwtService;
    private final UserRepository userRepository;

    @Override
    public ResponseHeadphonePage getAllHeadphones(int limit, int page) {
        List<Long> ids = headphoneRepository.findAllIds();

        ObjectMapper mapper = new ObjectMapper();
        List<ResponseHeadphones> responseHeadphones = ids.stream()
                .map(id -> {
                    String json = headphoneRepository.mapHeadphoneToDto(id);
                    try {
                        return mapper.readValue(json, ResponseHeadphones.class);
                    } catch (Exception e) {
                        return null;
                    }
                }).filter(Objects::nonNull).toList();

        int offset = (page - 1) * limit;
        int lastPage = (int) Math.ceil((double) responseHeadphones.size() / limit);
        responseHeadphones = responseHeadphones.stream().skip(offset).limit(limit).toList();
        Integer nextCursor = lastPage > page ? page + 1 : null;

        return new ResponseHeadphonePage(responseHeadphones, responseHeadphones.size(), nextCursor);
    }

    @Override
    public ResponseHeadphones getHeadphoneById(Long id) {
        String json = headphoneRepository.mapHeadphoneToDto(id);
        ObjectMapper mapper = new ObjectMapper();
        try {
            return mapper.readValue(json, ResponseHeadphones.class);
        } catch (Exception e) {
            return null;
        }
    }

    @Override
    public ResponseCreate createHeadphone(String token, RequestHeadphones request) {
        UUID userId = jwtService.getTokenInfo(token).getUserId();

        Headphones headphones = new Headphones();
        if(request.getId() != null) {
            headphones = headphoneRepository.findById(request.getId())
                    .orElseThrow(() -> new RuntimeException("Headphone not found"));
        }

        headphones.setColor(request.getColor());
        headphones.setConnectionType(request.getConnectionType());
        headphones.setBluetoothVersion(request.getBluetoothVersion());
        headphones.setModel(modelRepository.findById(request.getModelId())
                .orElseThrow(() -> new RuntimeException("Model not found")));
        headphones.setPrice(request.getPrice());
        headphones.setUserId(userId);
        headphones.setIsActive(false);

        Headphones savedHeadphones = headphoneRepository.save(headphones);

        return new ResponseCreate(savedHeadphones.getId());
    }

    @Override
    public void toggleStatus(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if(!user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("You are not authorized to perform this action");

        Headphones headphones = headphoneRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Headphone not found"));

        headphones.setIsActive(!headphones.getIsActive());
        headphoneRepository.save(headphones);
    }

}
