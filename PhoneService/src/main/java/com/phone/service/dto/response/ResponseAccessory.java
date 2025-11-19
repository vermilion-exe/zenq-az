package com.phone.service.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Date;
import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class ResponseAccessory {

    private Long id;
    private String name;
    private List<String> imageUrls;
    private Double price;
    private ResponseDistrict district;
    private String accessoryType;
    private String comment;
    private Date dateCreated;
    private ResponseUser user;

}
