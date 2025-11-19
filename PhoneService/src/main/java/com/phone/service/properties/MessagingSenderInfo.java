package com.phone.service.properties;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

@Getter
@Setter
@Configuration
@ConfigurationProperties(prefix = "smsplus.sender-info")
public class MessagingSenderInfo {

    private String senderName;
    private String token;
    private String otpTemplate;
    private String postSuccessTemplate;
    private String postFailTemplate;

}
