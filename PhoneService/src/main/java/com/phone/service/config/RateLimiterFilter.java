package com.phone.service.config;

import io.github.resilience4j.ratelimiter.RateLimiter;
import io.github.resilience4j.ratelimiter.RequestNotPermitted;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.function.Function;

public class RateLimiterFilter extends OncePerRequestFilter {

    private final Function<String, RateLimiter> rateLimiterProvider;

    public RateLimiterFilter(Function<String, RateLimiter> rateLimiterProvider) {
        this.rateLimiterProvider = rateLimiterProvider;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {
        String sessionId = request.getRemoteAddr();

        if (sessionId == null) {
            response.setStatus(400);
            response.getWriter().write("Missing user IP");
            return;
        }

        RateLimiter rateLimiter = rateLimiterProvider.apply(sessionId);

        try {
            if (!rateLimiter.acquirePermission()) {
                response.setStatus(429);
                response.getWriter().write("Too many requests");
                return;
            }
            filterChain.doFilter(request, response);
        } catch (RequestNotPermitted e) {
            response.setStatus(429);
            response.getWriter().write("Rate limit exceeded. Please try again later.");
        }
    }
}
