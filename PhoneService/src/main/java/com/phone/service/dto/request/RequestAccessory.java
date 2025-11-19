package com.phone.service.dto.request;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class RequestAccessory {

    private Long id;
    private Long districtId;
    private String name;
    private List<String> imageUrls;
    private Double price;
    private String type;
    private String comment;

}
