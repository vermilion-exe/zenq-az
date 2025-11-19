package com.phone.service.dto.request;

import lombok.*;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Builder
public class RequestBattery {

    private Long id;
    private String capacity;

}
