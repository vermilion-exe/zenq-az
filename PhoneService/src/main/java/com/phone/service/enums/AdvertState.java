package com.phone.service.enums;

import java.util.Arrays;
import java.util.List;

public enum AdvertState {
    APPROVED,
    REJECTED,
    PENDING,
    EXPIRED;

    public static List<String> getAllValues() {
        return Arrays.stream(AdvertState.values())
                .map(Enum::name)
                .toList();
    }
}
