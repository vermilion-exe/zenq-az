package com.phone.service.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RequestSim {

    private Long id;
    private Long districtId;
    private String number;
    private String comment;
    private Double price;
    private Long simProviderId;

}
