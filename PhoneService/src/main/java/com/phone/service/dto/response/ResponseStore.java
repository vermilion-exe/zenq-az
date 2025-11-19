package com.phone.service.dto.response;

import lombok.*;

import java.util.UUID;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Builder
public class ResponseStore {

    private UUID id;
    private String name;
    private String description;
    private String address;
    private String profileImageUrl;

}
