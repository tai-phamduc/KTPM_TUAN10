package com.food.paymentservice.controller;

import com.food.paymentservice.model.Payment;
import com.food.paymentservice.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.Map;

@RestController
@RequestMapping("/payments")
public class PaymentController {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private RestTemplate restTemplate;

    private static final String ORDER_SERVICE_URL = "http://localhost:8083/orders/";

    @PostMapping
    public ResponseEntity<Payment> processPayment(@RequestBody Map<String, Object> payload) {
        Long orderId = Long.valueOf(payload.get("orderId").toString());
        String method = payload.get("method").toString();

        // 1. Simulate Payment Logic
        Payment payment = new Payment();
        payment.setOrderId(orderId);
        payment.setMethod(method);
        payment.setStatus("SUCCESS");
        payment.setPaidAt(LocalDateTime.now());
        paymentRepository.save(payment);

        // 2. Update Order Status to PAID
        try {
            restTemplate.put(ORDER_SERVICE_URL + orderId + "/status", Map.of("status", "PAID"));
        } catch (Exception e) {
            System.err.println("Failed to update order status: " + e.getMessage());
        }

        // 3. Send Notification (Console Log)
        System.out.println("============================================");
        System.out.println("📢 NOTIFICATION: Đơn hàng #" + orderId + " đã thanh toán thành công qua " + method + "!");
        System.out.println("============================================");

        return ResponseEntity.ok(payment);
    }

    @GetMapping
    public java.util.List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }
}
