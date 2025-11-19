package com.phone.service.controller;

import com.phone.service.dto.request.RequestHeadphones;
import com.phone.service.dto.response.ResponseCreate;
import com.phone.service.dto.response.ResponseHeadphonePage;
import com.phone.service.dto.response.ResponseHeadphones;
import com.phone.service.service.HeadphoneService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/zeng/headphone")
public class HeadphoneController {

    private final HeadphoneService headphoneService;

    @GetMapping
    public ResponseHeadphonePage getAllHeadphones(@RequestParam(defaultValue = "1") int limit, @RequestParam("10") int page) {
        return headphoneService.getAllHeadphones(limit, page);
    }

    @GetMapping("/{id}")
    public ResponseHeadphones getHeadphoneById(@PathVariable Long id) {
        return headphoneService.getHeadphoneById(id);
    }

    @PostMapping
    public ResponseCreate createHeadphone(@RequestHeader("Authorization") String token, @RequestBody RequestHeadphones request) {
        return headphoneService.createHeadphone(token, request);
    }

    @PutMapping("/toggle-status")
    public void toggleStatus(@RequestHeader("Authorization") String token, @RequestParam Long id) {
        headphoneService.toggleStatus(token, id);
    }

}
