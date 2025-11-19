package com.phone.service.dto.response;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ResponseSmsResult {

    private String success;
    private String code;
    private String message;

}
