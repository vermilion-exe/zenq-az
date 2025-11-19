package com.phone.service.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class RequestLaptop {

    private Long id;
    private Long brandId;
    private Long districtId;
    private String model;
    private List<String> imageUrls;
    private String color;
    private String os;
    private RequestCpu cpu;
    private RequestGpu gpu;
    private RequestDisplay display;
    private RequestBattery battery;
    private RequestMemory mainMemory;
    private RequestMemory ram;
    private String condition;
    private String comment;
    private Double price;

}
