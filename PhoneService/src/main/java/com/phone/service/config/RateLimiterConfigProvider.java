package com.phone.service.config;

import io.github.resilience4j.ratelimiter.RateLimiter;
import io.github.resilience4j.ratelimiter.RateLimiterConfig;
import io.github.resilience4j.ratelimiter.RateLimiterRegistry;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.Duration;
import java.util.concurrent.ConcurrentHashMap;

@Configuration
public class RateLimiterConfigProvider {

    private final RateLimiterRegistry rateLimiterRegistry = RateLimiterRegistry.of(
            RateLimiterConfig.custom()
                    .limitForPeriod(5000)
                    .limitRefreshPeriod(Duration.ofMinutes(1))
                    .timeoutDuration(Duration.ofMillis(100))
                    .build()
    );

    private final ConcurrentHashMap<String, RateLimiter> userRateLimiters = new ConcurrentHashMap<>();

    public RateLimiter getUserRateLimiter(String userId) {
        return userRateLimiters.computeIfAbsent(userId, rateLimiterRegistry::rateLimiter);
    }

    @Bean
    public RateLimiterFilter rateLimiterFilter() {
        return new RateLimiterFilter(this::getUserRateLimiter);
    }
}
