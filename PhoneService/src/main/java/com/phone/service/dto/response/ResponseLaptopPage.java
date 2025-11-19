package com.phone.service.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Builder
@Data
public class ResponseLaptopPage {

    private List<ResponseLaptop> laptops;
    private Integer totalCount;
    private Integer nextPage;

}
