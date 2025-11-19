package com.phone.service.controller;

import com.phone.service.dto.request.RequestAccessory;
import com.phone.service.dto.response.ResponseAccessory;
import com.phone.service.dto.response.ResponseAccessoryPage;
import com.phone.service.dto.response.ResponseCreate;
import com.phone.service.service.AccessoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/zeng/accessory")
public class AccessoryController {

    private final AccessoryService accessoryService;

    @GetMapping
    public ResponseAccessoryPage getAllAccessories(@RequestParam(required = false) String type,
                                                   @RequestParam(required = false) Long districtId,
                                                   @RequestParam(defaultValue = "0") Double minPrice,
                                                   @RequestParam(defaultValue = "10000") Double maxPrice,
                                                   @RequestParam(required = false) String sortByType,
                                                   @RequestParam(defaultValue = "10") int limit,
                                                   @RequestParam(defaultValue = "1") int page,
                                                   @RequestParam(required = false) String searchQuery) {
        return accessoryService.getAllAccessories(type, districtId, minPrice, maxPrice, sortByType, limit, page, searchQuery);
    }

    @GetMapping("/today")
    public ResponseAccessoryPage getAllAccessoriesToday(@RequestParam(defaultValue = "10") int limit,
                                                        @RequestParam(defaultValue = "1") int page) {
        return accessoryService.getAllAccessoriesToday(limit, page);
    }

    @GetMapping("/{id}")
    public ResponseAccessory getAccessoryById(@RequestHeader(value = "Authorization", required = false) String token,
                                              @PathVariable Long id) {
        return accessoryService.getAccessoryById(token, id);
    }

    @GetMapping("/admin")
    public ResponseAccessoryPage getAllAdminAccessories(@RequestHeader("Authorization") String token,
                                                        @RequestParam(defaultValue = "10") int limit,
                                                        @RequestParam(defaultValue = "1") int page) {
        return accessoryService.getAllAdminAccessories(token, limit, page);
    }

    @GetMapping("/admin/{id}")
    public ResponseAccessory getAccessoryByIdAdmin(@RequestHeader("Authorization") String token,
                                                   @PathVariable Long id) {
        return accessoryService.getAccessoryByIdAdmin(token, id);
    }

    @GetMapping("/type")
    public List<String> getAllAccessoryTypes() {
        return accessoryService.getAllAccessoryTypes();
    }

    @PostMapping
    public ResponseCreate createAccessory(@RequestHeader("Authorization") String token,
                                          @RequestBody RequestAccessory request) {
        return accessoryService.createAccessory(token, request);
    }

    @DeleteMapping("/{id}")
    public void deleteAccessoryById(@RequestHeader("Authorization") String token,
                                    @PathVariable Long id) {
        accessoryService.deleteAccessoryById(token, id);
    }

    @PutMapping("/approve/{id}")
    public void toggleStatus(@RequestHeader("Authorization") String token, @PathVariable Long id) {
        accessoryService.approveAccessory(token, id);
    }

    @PutMapping("/reject/{id}")
    public void rejectAccessory(@RequestHeader("Authorization") String token, @PathVariable Long id) {
        accessoryService.rejectAccessory(token, id);
    }

}
