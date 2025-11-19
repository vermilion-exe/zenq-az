package com.phone.service.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RequestHeadphones {

    private Long id;
    private Long modelId;
    private String color;
    private Double price;
    private String connectionType;
    private String bluetoothVersion;

}
