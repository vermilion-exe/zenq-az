package com.phone.service.dto.response;

import lombok.*;

import java.util.UUID;

@Getter
@Setter
@ToString
@NoArgsConstructor
@AllArgsConstructor
public class ResponseUserPrincipal {
    private final String transactionNumber = UUID.randomUUID().toString();
    private String token;
}
