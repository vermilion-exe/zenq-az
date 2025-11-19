package com.phone.service.controller;

import com.phone.service.dto.request.RequestLaptop;
import com.phone.service.dto.response.ResponseCreate;
import com.phone.service.dto.response.ResponseLaptop;
import com.phone.service.dto.response.ResponseLaptopPage;
import com.phone.service.service.LaptopService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/zeng/laptop")
public class LaptopController {

    private final LaptopService laptopService;

    @GetMapping
    public ResponseLaptopPage getAllLaptops(@RequestParam(required = false) Long districtId,
                                            @RequestParam(required = false) List<Long> brandIds,
                                            @RequestParam(required = false) List<Long> ramSizeIds,
                                            @RequestParam(required = false) List<Long> storageSizeIds,
                                            @RequestParam(required = false) List<Long> displayIds,
                                            @RequestParam(required = false) List<Long> cpuIds,
                                            @RequestParam(required = false) List<Long> gpuIds,
                                            @RequestParam(defaultValue = "0") Double minPrice,
                                            @RequestParam(defaultValue = "10000") Double maxPrice,
                                            @RequestParam(required = false) String sortByType,
                                            @RequestParam(defaultValue = "10") int limit,
                                            @RequestParam(defaultValue = "1") int page,
                                            @RequestParam(required = false) String searchQuery) {
        return laptopService.getAllLaptops(districtId, brandIds, ramSizeIds, storageSizeIds, displayIds, cpuIds, gpuIds, minPrice, maxPrice, sortByType, limit, page, searchQuery);
    }

    @GetMapping("/today")
    public ResponseLaptopPage getAllLaptopsToday(@RequestParam(defaultValue = "10") int limit,
                                                 @RequestParam(defaultValue = "1") int page) {
        return laptopService.getAllLaptopsToday(limit, page);
    }

    @GetMapping("/{id}")
    public ResponseLaptop getLaptopById(@RequestHeader(value = "Authorization", required = false) String token,
                                        @PathVariable Long id){
        return laptopService.getLaptopById(token, id);
    }

    @GetMapping("/admin")
    public ResponseLaptopPage getAllAdminLaptops(@RequestHeader("Authorization") String token,
                                                     @RequestParam(defaultValue = "10") int limit,
                                                     @RequestParam(defaultValue = "1") int page) {
        return laptopService.getAllAdminLaptops(token, limit, page);
    }

    @GetMapping("/admin/{id}")
    public ResponseLaptop getLaptopByIdAdmin(@RequestHeader("Authorization") String token,
                                            @PathVariable Long id) {
        return laptopService.getLaptopByIdAdmin(token, id);
    }

    @PostMapping
    public ResponseCreate createLaptop(@RequestHeader("Authorization") String token,
                                       @RequestBody RequestLaptop request) {
        return laptopService.createLaptop(token, request);
    }

    @DeleteMapping("/{id}")
    public void deleteLaptop(@RequestHeader("Authorization") String token,
                             @PathVariable Long id) {
        laptopService.deleteLaptop(token, id);
    }

    @PutMapping("/approve/{id}")
    public void approveLaptop(@RequestHeader("Authorization") String token,
                              @PathVariable Long id) {
        laptopService.approveLaptop(token, id);
    }

    @PutMapping("/reject/{id}")
    public void rejectLaptop(@RequestHeader("Authorization") String token,
                             @PathVariable Long id) {
        laptopService.rejectLaptop(token, id);
    }

}

