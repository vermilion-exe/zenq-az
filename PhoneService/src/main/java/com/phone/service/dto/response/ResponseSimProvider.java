package com.phone.service.dto.response;

import lombok.*;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Builder
public class ResponseSimProvider {

    private Long id;
    private String name;
    private String imageUrl;

}
