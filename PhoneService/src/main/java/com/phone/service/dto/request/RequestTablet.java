package com.phone.service.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class RequestTablet {

    private Long id;
    private Long brandId;
    private Long modelId;
    private Long districtId;
    private List<String> imageUrls;
    private String color;
    private String os;
    private RequestCpu cpu;
    private RequestDisplay display;
    private RequestBattery battery;
    private RequestCamera camera;
    private RequestMemory mainMemory;
    private RequestMemory ram;
    private String condition;
    private String comment;
    private Double price;

}
