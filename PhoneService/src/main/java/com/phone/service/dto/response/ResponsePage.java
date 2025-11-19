package com.phone.service.dto.response;

import lombok.*;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Builder
public class ResponsePage {

    private List<ResponsePhone> phones;
    private Integer totalCount;
    private Integer nextCursor;

}
