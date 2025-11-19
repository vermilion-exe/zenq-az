package com.phone.service.dto.response;

import com.phone.service.dto.request.*;
import lombok.*;

import java.util.Date;
import java.util.List;

@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Data
public class ResponseLaptop {

    private Long id;
    private ResponseBrand brand;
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
    private ResponseDistrict district;
    private String condition;
    private Double price;
    private Date dateCreated;
    private String comment;
    private ResponseUser user;

}
