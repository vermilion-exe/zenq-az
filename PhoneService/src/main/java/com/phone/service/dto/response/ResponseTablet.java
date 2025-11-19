package com.phone.service.dto.response;

import com.phone.service.dto.request.*;
import lombok.*;

import java.util.Date;
import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Builder
@Getter
@Setter
public class ResponseTablet {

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
    private String condition;
    private Double price;
    private ResponseDistrict district;
    private Date dateCreated;
    private String comment;
    private ResponseUser user;

}
