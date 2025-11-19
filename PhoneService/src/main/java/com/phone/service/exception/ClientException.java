package com.phone.service.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

@Getter
public class ClientException extends RuntimeException {

    private final HttpStatus code;
    private final String message;

    public ClientException(){
        this.code = HttpStatus.INTERNAL_SERVER_ERROR;
        this.message = "Client exception";
    }

}
