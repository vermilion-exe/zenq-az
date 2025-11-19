package com.phone.service.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class RequestSms {

    private String sender_name;
    private Integer message_template_id;
    private String[] mobile_numbers;
    private String[] first_parameters;

}
