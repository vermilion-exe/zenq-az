package com.phone.service.enums;

import java.util.Arrays;
import java.util.List;

public enum AdvertType {
    PHONE,
    TABLET,
    ACCESSORY,
    SIM,
    LAPTOP;

    public static List<String> getAllValues() {
        return Arrays.stream(AdvertType.values())
                .map(Enum::name)
                .toList();
    }
}
