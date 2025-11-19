package com.phone.service.client;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.phone.service.dto.request.RequestSms;
import com.phone.service.dto.response.ResponseSmsResult;
import com.phone.service.properties.MessagingApi;
import com.phone.service.properties.MessagingClient;
import com.phone.service.properties.MessagingSenderInfo;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.BodyInserters;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

@Slf4j
@Component
public class MessagingClientExternal {

    private final WebClient webClient;
    private final MessagingApi messagingApi;
    private final MessagingSenderInfo senderInfo;

    public MessagingClientExternal(WebClient.Builder webClientBuilder,
                                   MessagingClient messagingClient,
                                   MessagingApi messagingApi,
                                   MessagingSenderInfo senderInfo) {
        webClient = webClientBuilder.baseUrl(messagingClient.getBaseUrl()).build();
        this.messagingApi = messagingApi;
        this.senderInfo = senderInfo;
    }

    public ResponseSmsResult sendOTP(String phoneNumber, Long otp) {
        RequestSms requestSms = new RequestSms();
        requestSms.setSender_name(senderInfo.getSenderName());
        requestSms.setMessage_template_id(Integer.valueOf(senderInfo.getOtpTemplate()));
        requestSms.setMobile_numbers(new String[] {phoneNumber});
        requestSms.setFirst_parameters(new String[] {String.valueOf(otp)});

        return webClient.post()
                .uri(messagingApi.getSendMessage())
                .header("Authorization", "Bearer ".concat(senderInfo.getToken()))
                .body(BodyInserters.fromValue(requestSms))
                .retrieve()
                .bodyToMono(ResponseSmsResult.class)
                .onErrorResume(throwable -> Mono.empty())
                .block();
    }

    public ResponseSmsResult sendPostResult(String phoneNumber, Long advertId, boolean success) {
        RequestSms requestSms = new RequestSms();
        requestSms.setSender_name(senderInfo.getSenderName());
        requestSms.setMessage_template_id(success ?
                Integer.valueOf(senderInfo.getPostSuccessTemplate()) :
                Integer.valueOf(senderInfo.getPostFailTemplate()));
        requestSms.setMobile_numbers(new String[] {phoneNumber});
        requestSms.setFirst_parameters(new String[] {String.valueOf(advertId)});

        return webClient.post()
                .uri(messagingApi.getSendMessage())
                .header("Authorization", "Bearer "+senderInfo.getToken())
                .body(BodyInserters.fromValue(requestSms))
                .retrieve()
                .bodyToMono(ResponseSmsResult.class)
                .onErrorResume(throwable -> Mono.empty())
                .block();
    }

}
