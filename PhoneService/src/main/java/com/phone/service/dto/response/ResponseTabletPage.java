package com.phone.service.dto.response;

import lombok.*;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Builder
@Getter
@Setter
public class ResponseTabletPage {

    private List<ResponseTablet> tablets;
    private Integer totalCount;
    private Integer nextCursor;

}
