package com.phone.service.service.impl;

import com.phone.service.dto.response.ResponseSortBy;
import com.phone.service.repository.SortByRepository;
import com.phone.service.service.SortByService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SortByServiceImpl implements SortByService {

    private final SortByRepository sortByRepository;

    @Override
    public List<ResponseSortBy> getAllSorts() {
        return sortByRepository.findAll().stream().map(sortBy -> ResponseSortBy.builder()
                .id(sortBy.getId())
                .name(sortBy.getName())
                .type(sortBy.getType().toString())
                .build()).collect(Collectors.toList());
    }

}
