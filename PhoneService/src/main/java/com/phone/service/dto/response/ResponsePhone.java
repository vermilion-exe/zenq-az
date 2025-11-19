package com.phone.service.dto.response;

import com.phone.service.dto.request.*;
import lombok.*;

import java.util.Date;
import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Builder
public class ResponsePhone {

    private Long id;
    private ResponseBrand brand;
    private ResponseModel model;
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
    private ResponseDistrict district;
    private String condition;
    private Double price;
    private Date dateCreated;
    private String comment;
    private ResponseUser user;

}