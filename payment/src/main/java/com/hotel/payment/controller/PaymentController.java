package com.hotel.payment.controller;

import com.hotel.payment.model.Payment;
import com.hotel.payment.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "*") // Allow frontend access
@RequestMapping("/api/payments")
public class PaymentController {

    @Autowired
    private PaymentRepository repo;

    @PostMapping
    public Payment makePayment(@RequestBody Payment payment) {
        return repo.save(payment);
    }
}

