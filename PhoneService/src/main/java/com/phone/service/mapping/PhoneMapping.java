package com.phone.service.mapping;

import com.phone.service.dto.request.RequestPhone;
import com.phone.service.entity.Phone;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface PhoneMapping {

    @Mapping(target = "userId", ignore = true)
    @Mapping(target = "subscription", ignore = true)
    @Mapping(target = "model", ignore = true)
    @Mapping(target = "state", ignore = true)
    @Mapping(target = "district", ignore = true)
    @Mapping(target = "dateUpdated", ignore = true)
    @Mapping(target = "dateCreated", ignore = true)
    @Mapping(target = "id", source = "id")
    @Mapping(target = "imageUrls", source = "imageUrls")
    @Mapping(target = "color", source = "color")
    @Mapping(target = "os", source = "os")
    @Mapping(target = "cpu", source = "cpu")
    @Mapping(target = "display", source = "display")
    @Mapping(target = "battery", source = "battery")
    @Mapping(target = "camera", source = "camera")
    @Mapping(target = "mainMemory", source = "mainMemory")
    @Mapping(target = "ram", source = "ram")
    @Mapping(target = "simType", source = "simType")
    @Mapping(target = "condition", source = "condition")
    @Mapping(target = "comment", source = "comment")
    @Mapping(target = "price", source = "price")
    Phone toEntity(RequestPhone request);

}
