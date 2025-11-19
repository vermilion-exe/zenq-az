package com.phone.service.enums;

import java.util.Arrays;
import java.util.List;

public enum AccessoryType {
    HEADPHONES,
    CASE,
    SCREEN_PROTECTOR,
    CABLE,
    POWER_BANK,
    ADAPTER,
    SELFIE_STICK,
    MAGSAFE,
    SD_CARD,
    TRIPOD,
    GAMEPAD;

    public static List<String> getAllValues() {
        return Arrays.stream(AccessoryType.values()).map(Enum::name).toList();
    }
}
