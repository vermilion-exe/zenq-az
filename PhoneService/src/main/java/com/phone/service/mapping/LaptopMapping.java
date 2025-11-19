package com.phone.service.mapping;

import com.phone.service.dto.request.RequestLaptop;
import com.phone.service.entity.Laptop;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface LaptopMapping {

    @Mapping(target = "userId", ignore = true)
    @Mapping(target = "brand", ignore = true)
    @Mapping(target = "subscription", ignore = true)
    @Mapping(target = "state", ignore = true)
    @Mapping(target = "district", ignore = true)
    @Mapping(target = "dateUpdated", ignore = true)
    @Mapping(target = "dateCreated", ignore = true)
    @Mapping(target = "model", source = "model")
    @Mapping(target = "id", source = "id")
    @Mapping(target = "imageUrls", source = "imageUrls")
    @Mapping(target = "color", source = "color")
    @Mapping(target = "os", source = "os")
    @Mapping(target = "cpu", source = "cpu")
    @Mapping(target = "display", source = "display")
    @Mapping(target = "battery", source = "battery")
    @Mapping(target = "mainMemory", source = "mainMemory")
    @Mapping(target = "ram", source = "ram")
    @Mapping(target = "condition", source = "condition")
    @Mapping(target = "comment", source = "comment")
    @Mapping(target = "price", source = "price")
    Laptop toEntity(RequestLaptop request);

}
