package com.phone.service.utils;

import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.Date;

public class DateUtils {

    public static Date toBakuTimezone(Date date) {
        ZoneId zoneId = ZoneId.of("Asia/Baku");
        ZonedDateTime zonedDateTime = date.toInstant().atZone(zoneId);
        return Date.from(zonedDateTime.toInstant());
    }

}
