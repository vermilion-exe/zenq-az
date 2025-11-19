package com.phone.service.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

@Getter
public class NotFoundException extends RuntimeException {

    private final HttpStatus code;
    private final String message;

    public NotFoundException(String message) {
        this.code = HttpStatus.NOT_FOUND;
        this.message = message;
    }

}
