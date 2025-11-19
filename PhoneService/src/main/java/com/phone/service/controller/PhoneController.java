package com.phone.service.controller;

import com.phone.service.dto.request.RequestPhone;
import com.phone.service.dto.response.ResponseCreate;
import com.phone.service.dto.response.ResponsePage;
import com.phone.service.dto.response.ResponsePhone;
import com.phone.service.service.PhoneService;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/zeng/phone")
@RequiredArgsConstructor
public class PhoneController {

    private final PhoneService service;

    @GetMapping
    public ResponsePage getAllPhones(@RequestParam(required = false) List<Long> brandIds,
                                     @RequestParam(required = false) List<Long> modelIds,
                                     @RequestParam(required = false) List<Long> ramSizeIds,
                                     @RequestParam(required = false) List<Long> storageSizeIds,
                                     @RequestParam(required = false) List<Long> displayIds,
                                     @RequestParam(required = false) Long districtId,
                                     @RequestParam(defaultValue = "0") Double minPrice,
                                     @RequestParam(defaultValue = "10000") Double maxPrice,
                                     @RequestParam(required = false) String sortByType,
                                     @RequestParam(required = false) String searchQuery,
                                     @RequestParam(defaultValue = "10") Integer limit,
                                     @RequestParam(defaultValue = "1") Integer page) {
        return service.getAllPhones(brandIds, modelIds, ramSizeIds, storageSizeIds, displayIds, districtId, minPrice, maxPrice, sortByType, searchQuery, limit, page);
    }

    @GetMapping("/today")
    public ResponsePage getAllPhonesToday(@RequestParam(defaultValue = "10") Integer limit,
                                          @RequestParam(defaultValue = "1") Integer page) {
        return service.getAllPhonesToday(limit, page);
    }

    @GetMapping("/{id}")
    public ResponsePhone getById(@RequestHeader(value = "Authorization", required = false) String token,
                                 @PathVariable Long id) {
        return service.getById(token, id);
    }

    @GetMapping("/admin")
    public ResponsePage getAllAdminPhones(@RequestHeader("Authorization") String token,
                                          @RequestParam(defaultValue = "10") Integer limit,
                                          @RequestParam(defaultValue = "1") Integer page) {
        return service.getAllAdminPhones(token, limit, page);
    }

    @GetMapping("/admin/{id}")
    public ResponsePhone getByIdAdmin(@RequestHeader("Authorization") String token, @PathVariable Long id) {
        return service.getByIdAdmin(token, id);
    }

    @PostMapping
    public ResponseCreate createPhone(@RequestHeader("Authorization") String token, @RequestBody RequestPhone requestPhone) {
        return service.createPhone(token, requestPhone);
    }

    @DeleteMapping("/{id}")
    public void deletePhoneById(@RequestHeader("Authorization") String token, @PathVariable Long id) {
        service.deletePhoneById(token, id);
    }

    @PutMapping("/approve/{id}")
    public void approvePhone(@RequestHeader("Authorization") String token, @PathVariable Long id) {
        service.approvePhone(token, id);
    }

    @PutMapping("/reject/{id}")
    public void rejectPhone(@RequestHeader("Authorization") String token, @PathVariable Long id) {
        service.rejectPhone(token, id);
    }

//    @PostMapping("/parse")
//    public void parseData(@RequestBody RequestData data) {
//        service.parseData(data);
//    }

}
