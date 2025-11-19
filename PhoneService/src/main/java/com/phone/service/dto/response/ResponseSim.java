package com.phone.service.dto.response;

import lombok.*;

import java.util.Date;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Builder
public class ResponseSim {

    private Long id;
    private String number;
    private String comment;
    private Double price;
    private ResponseDistrict district;
    private Date dateCreated;
    private ResponseSimProvider simProvider;
    private ResponseUser user;

}
