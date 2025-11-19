package com.phone.service.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class ResponseAccessoryPage {

    private List<ResponseAccessory> accessories;
    private Integer totalCount;
    private Integer nextPage;

}
