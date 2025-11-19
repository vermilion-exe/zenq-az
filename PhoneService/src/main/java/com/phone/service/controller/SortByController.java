package com.phone.service.controller;

import com.phone.service.dto.response.ResponseSortBy;
import com.phone.service.service.SortByService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/zeng/sort")
@RequiredArgsConstructor
public class SortByController {

    private final SortByService sortByService;

    @GetMapping
    public List<ResponseSortBy> getAllSorts() {
        return sortByService.getAllSorts();
    }

}
