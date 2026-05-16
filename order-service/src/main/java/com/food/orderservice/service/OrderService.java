package com.food.orderservice.service;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class OrderService {

    @Autowired
    private RestTemplate restTemplate;

    private static final String USER_SERVICE_URL = "http://localhost:8081/users/";
    private static final String FOOD_SERVICE_URL = "http://localhost:8082/foods/";

    // ---- User Service Call ----
    @CircuitBreaker(name = "userService", fallbackMethod = "userFallback")
    public Map<String, Object> validateUser(Long userId) {
        return restTemplate.getForObject(USER_SERVICE_URL + userId, Map.class);
    }

    public Map<String, Object> userFallback(Long userId, Throwable t) {
        System.err.println("⚠️ CIRCUIT BREAKER: User Service is DOWN or unreachable! " + t.getMessage());
        return null; // Signals failure in validation
    }

    // ---- Food Service Call ----
    @CircuitBreaker(name = "foodService", fallbackMethod = "foodFallback")
    public Map<String, Object> getFoodById(Long foodId) {
        return restTemplate.getForObject(FOOD_SERVICE_URL + foodId, Map.class);
    }

    public Map<String, Object> foodFallback(Long foodId, Throwable t) {
        System.err.println("⚠️ CIRCUIT BREAKER: Food Service is DOWN or unreachable! " + t.getMessage());
        // Return a default fallback object
        Map<String, Object> fallback = new HashMap<>();
        fallback.put("id", foodId);
        fallback.put("name", "Món ăn tạm thời không khả dụng");
        fallback.put("price", 0.0);
        return fallback;
    }
}
