package com.phone.service.config;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonTypeInfo;
import com.fasterxml.jackson.databind.DeserializationConfig;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.cfg.BaseSettings;
import com.fasterxml.jackson.databind.deser.DefaultDeserializationContext;
import com.fasterxml.jackson.databind.deser.impl.TypeWrappedDeserializer;
import com.fasterxml.jackson.databind.jsontype.PolymorphicTypeValidator;
import com.fasterxml.jackson.databind.jsontype.impl.AsArrayTypeDeserializer;
import com.fasterxml.jackson.databind.jsontype.impl.LaissezFaireSubTypeValidator;
import com.fasterxml.jackson.databind.ser.impl.SimpleBeanPropertyFilter;
import com.fasterxml.jackson.databind.ser.impl.SimpleFilterProvider;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.cache.RedisCacheConfiguration;
import org.springframework.data.redis.cache.RedisCacheWriter;
import org.springframework.data.redis.cache.RedisCacheWriter.*;
import org.springframework.data.redis.serializer.GenericJackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.RedisSerializationContext;
import org.springframework.http.converter.json.MappingJackson2HttpMessageConverter;

import java.time.Duration;

@Configuration
public class CacheConfig {

    @Bean
    public ObjectMapper objectMapper() {
        return new ObjectMapper()
                .activateDefaultTyping(LaissezFaireSubTypeValidator.instance,
                ObjectMapper.DefaultTyping.NON_FINAL,
                JsonTypeInfo.As.PROPERTY);
    }

    @Bean
    public ObjectMapper objectMapperWithoutClassAttribute() {
        return new ObjectMapper().setSerializationInclusion(JsonInclude.Include.NON_NULL)
                .setFilterProvider(new SimpleFilterProvider()
                        .addFilter("ignoreClassAttribute",
                                SimpleBeanPropertyFilter.serializeAllExcept(
                                        "@class")));
    }

    @Bean
    public MappingJackson2HttpMessageConverter mappingJackson2HttpMessageConverter() {
        return new MappingJackson2HttpMessageConverter(objectMapperWithoutClassAttribute());
    }

    @Bean
    RedisCacheConfiguration cacheConfiguration(TtlFunction ttlFunction) {
        return RedisCacheConfiguration.defaultCacheConfig()
                .entryTtl(ttlFunction)
                .disableCachingNullValues()
                .serializeValuesWith(
                        RedisSerializationContext.SerializationPair.fromSerializer(
                                new GenericJackson2JsonRedisSerializer(objectMapper())))
                .prefixCacheNameWith("Zeng::");
    }

    @Bean
    RedisCacheWriter.TtlFunction ttlFunction() {
        return (key, value) -> {
            String keyString = key.toString();
            if (keyString.startsWith("getAllPhones") || keyString.startsWith("getAllStores")) {
                return Duration.ofDays(1);
            } else {
                return Duration.ofHours(1);
            }
        };
    }

}
