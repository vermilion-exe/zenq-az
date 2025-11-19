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
public class ResponseUserAdverts {

    private List<ResponsePhone> phones;
    private List<ResponseTablet> tablets;
    private List<ResponseSim> sims;
    private List<ResponseAccessory> accessories;
    private List<ResponseLaptop> laptops;

}
