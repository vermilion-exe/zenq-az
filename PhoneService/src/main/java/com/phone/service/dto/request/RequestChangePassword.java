package com.phone.service.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RequestChangePassword {

    private String phoneNumber;
    private String newPassword;
    private String confirmPassword;
    private Long confirmCode;

}
