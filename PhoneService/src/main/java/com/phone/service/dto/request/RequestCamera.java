package com.phone.service.dto.request;

import lombok.*;

@AllArgsConstructor
@NoArgsConstructor
@Builder
@Getter
@Setter
public class RequestCamera {

    private Long id;
    private String resolution;

}
