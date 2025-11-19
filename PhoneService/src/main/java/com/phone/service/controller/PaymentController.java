package com.phone.service.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/zeng/payment")
@RequiredArgsConstructor
public class PaymentController {

    @PostMapping
    public void makePayment() {
        // make payment
    }

}
