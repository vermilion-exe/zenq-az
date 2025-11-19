package com.phone.service.dto.response;

import lombok.*;

import java.util.UUID;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Builder
public class ResponseTokenInfo {

    private String firstName;
    private String lastName;
    private String phoneNumber;
    private UUID userId;

}
