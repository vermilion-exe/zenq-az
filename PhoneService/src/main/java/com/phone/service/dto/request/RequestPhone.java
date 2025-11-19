package com.phone.service.dto.request;

import lombok.*;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class RequestPhone {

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
    private String simType;
    private String condition;
    private String comment;
    private Double price;

}
