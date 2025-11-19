package com.phone.service.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class ResponseHeadphones {

    private Long id;
    private String color;
    private String model;
    private String brand;
    private String connectionType;
    private String bluetoothVersion;
    private Double price;

}
