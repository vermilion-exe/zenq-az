package com.phone.service.dto.response;

import lombok.*;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Builder
public class ResponseUser {

    private String firstName;
    private String lastName;
    private String phoneNumber;

}
