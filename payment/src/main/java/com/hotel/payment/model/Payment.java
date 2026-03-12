package com.hotel.payment.model;
import jakarta.persistence.*;
@Entity
public class Payment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nameOnCard;
    private String cardNumber;
    private String expiry;
    private String cvv;

    // Getters and Setters
}

