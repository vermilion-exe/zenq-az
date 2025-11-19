package com.phone.service.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RequestConfirmCode {

    private String phoneNumber;
    private Long confirmCode;

}
