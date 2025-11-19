package com.phone.service.controller;

import com.phone.service.dto.request.RequestSim;
import com.phone.service.dto.response.ResponseSim;
import com.phone.service.dto.response.ResponseSimPage;
import com.phone.service.dto.response.ResponseSimProvider;
import com.phone.service.service.SimService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/zeng/sim")
@RequiredArgsConstructor
public class SimController {

    private final SimService simService;

    @GetMapping
    public ResponseSimPage getAllSims(
            @RequestParam(required = false) Long providerId,
            @RequestParam(required = false) Long districtId,
            @RequestParam(defaultValue = "0") Double minPrice,
            @RequestParam(defaultValue = "10000") Double maxPrice,
            @RequestParam(required = false) String searchQuery,
            @RequestParam(required = false) String sortByType,
            @RequestParam(defaultValue = "10") Integer limit,
            @RequestParam(defaultValue = "1") Integer page
    ) {
        return simService.getAllSims(providerId, districtId, minPrice, maxPrice, searchQuery, sortByType, limit, page);
    }

    @GetMapping("/today")
    public ResponseSimPage getAllSimsToday(@RequestParam(defaultValue = "10") Integer limit,
                                           @RequestParam(defaultValue = "1") Integer page) {
        return simService.getAllSimsToday(limit, page);
    }

    @GetMapping("/providers")
    public List<ResponseSimProvider> getAllSimProviders() {
        return simService.getAllSimProviders();
    }

    @GetMapping("/{id}")
    public ResponseSim getSimById(@RequestHeader(value = "Authorization", required = false) String token,
                                  @PathVariable Long id) {
        return simService.getSimById(token, id);
    }

    @GetMapping("/admin")
    public ResponseSimPage getAllAdminSims(@RequestHeader("Authorization") String token,
                                           @RequestParam(defaultValue = "10") Integer limit,
                                           @RequestParam(defaultValue = "1") Integer page) {
        return simService.getAllAdminSims(token, limit, page);
    }

    @GetMapping("/admin/{id}")
    public ResponseSim getSimByIdAdmin(@RequestHeader("Authorization") String token, @PathVariable Long id) {
        return simService.getSimByIdAdmin(token, id);
    }

    @PostMapping
    public void addSim(@RequestHeader("Authorization") String token,
                       @RequestBody RequestSim requestSim) {
        simService.addSim(token, requestSim);
    }

    @DeleteMapping("/{id}")
    public void deleteSimById(@RequestHeader("Authorization") String token, @PathVariable Long id) {
        simService.deleteSimById(token, id);
    }

    @PutMapping("/approve/{id}")
    public void approveSim(@RequestHeader("Authorization") String token, @PathVariable Long id) {
        simService.approveSim(token, id);
    }

    @PutMapping("/reject/{id}")
    public void rejectSim(@RequestHeader("Authorization") String token, @PathVariable Long id) {
        simService.rejectSim(token, id);
    }

}
