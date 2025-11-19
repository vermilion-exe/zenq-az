package com.phone.service.controller;

import com.phone.service.dto.request.RequestTablet;
import com.phone.service.dto.response.ResponseCreate;
import com.phone.service.dto.response.ResponseTablet;
import com.phone.service.dto.response.ResponseTabletPage;
import com.phone.service.service.TabletService;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/zeng/tablet")
@RequiredArgsConstructor
public class TabletController {

    private final TabletService service;

    @GetMapping
    public ResponseTabletPage getAllTablets(@RequestParam(required = false) List<Long> brandIds,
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
        return service.getAllTablets(brandIds, modelIds, ramSizeIds, storageSizeIds, displayIds, districtId, minPrice, maxPrice, sortByType, searchQuery, limit, page);
    }

    @GetMapping("/today")
    public ResponseTabletPage getAllTabletsToday(@RequestParam(defaultValue = "10") Integer limit,
                                           @RequestParam(defaultValue = "1") Integer page) {
        return service.getAllTabletsToday(limit, page);
    }

    @GetMapping("/{id}")
    public ResponseTablet getById(@RequestHeader(value = "Authorization", required = false) String token,
                                  @PathVariable Long id) {
        return service.getById(token, id);
    }

    @GetMapping("/admin")
    public ResponseTabletPage getAllAdminTablets(@RequestHeader("Authorization") String token,
                                                 @RequestParam(defaultValue = "10") Integer limit,
                                                 @RequestParam(defaultValue = "1") Integer page) {
        return service.getAllAdminTablets(token, limit, page);
    }

    @GetMapping("/admin/{id}")
    public ResponseTablet getByIdAdmin(@RequestHeader("Authorization") String token, @PathVariable Long id) {
        return service.getByIdAdmin(token, id);
    }

    @PostMapping
    public ResponseCreate createTablet(@RequestHeader("Authorization") String token, @RequestBody RequestTablet requestTablet) {
        return service.createTablet(token, requestTablet);
    }

    @DeleteMapping("/{id}")
    public void deleteTabletById(@RequestHeader("Authorization") String token, @PathVariable Long id) {
        service.deleteTabletById(token, id);
    }

    @PutMapping("/approve/{id}")
    public void approveTablet(@RequestHeader("Authorization") String token, @PathVariable Long id) {
        service.approveTablet(token, id);
    }

    @PutMapping("/reject/{id}")
    public void rejectTablet(@RequestHeader("Authorization") String token, @PathVariable Long id) {
        service.rejectTablet(token, id);
    }

}
