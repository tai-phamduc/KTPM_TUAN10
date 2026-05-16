package com.food.orderservice.controller;

import com.food.orderservice.model.Order;
import com.food.orderservice.model.OrderItem;
import com.food.orderservice.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/orders")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private RestTemplate restTemplate;

    private static final String USER_SERVICE_URL = "http://localhost:8081/users/";
    private static final String FOOD_SERVICE_URL = "http://localhost:8082/foods/";

    @PostMapping
    public ResponseEntity<Order> createOrder(@RequestBody Map<String, Object> payload) {
        Long userId = Long.valueOf(payload.get("userId").toString());
        List<Map<String, Object>> itemsList = (List<Map<String, Object>>) payload.get("items");

        // 1. Validate User
        try {
            restTemplate.getForEntity(USER_SERVICE_URL + userId, Object.class);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build(); // User not found
        }

        Order order = new Order();
        order.setUserId(userId);
        order.setStatus("PENDING");
        order.setCreatedAt(LocalDateTime.now());
        
        List<OrderItem> orderItems = new ArrayList<>();
        double total = 0;

        for (Map<String, Object> itemMap : itemsList) {
            Long foodId = Long.valueOf(itemMap.get("foodId").toString());
            int quantity = Integer.parseInt(itemMap.get("quantity").toString());

            // 2. Get Food Info
            Map<String, Object> food = restTemplate.getForObject(FOOD_SERVICE_URL + foodId, Map.class);
            if (food == null) continue;

            OrderItem item = new OrderItem();
            item.setFoodId(foodId);
            item.setFoodName(food.get("name").toString());
            item.setPrice(Double.parseDouble(food.get("price").toString()));
            item.setQuantity(quantity);
            item.setOrder(order);
            
            orderItems.add(item);
            total += item.getPrice() * quantity;
        }

        order.setItems(orderItems);
        order.setTotalPrice(total);

        return ResponseEntity.ok(orderRepository.save(order));
    }

    @GetMapping
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        return orderRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Order> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> statusMap) {
        return orderRepository.findById(id).map(order -> {
            order.setStatus(statusMap.get("status"));
            return ResponseEntity.ok(orderRepository.save(order));
        }).orElse(ResponseEntity.notFound().build());
    }
}
