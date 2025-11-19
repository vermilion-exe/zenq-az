package com.phone.service.dto.response;

import lombok.*;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Builder
@Getter
@Setter
public class ResponseSimPage {

    List<ResponseSim> sims;
    Integer totalCount;
    Integer nextPage;

}
