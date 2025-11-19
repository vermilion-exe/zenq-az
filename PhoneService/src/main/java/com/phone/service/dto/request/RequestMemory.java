package com.phone.service.dto.request;

import lombok.*;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Builder
public class RequestMemory {

    private Long id;
    private String type;
    private String capacity;

}
