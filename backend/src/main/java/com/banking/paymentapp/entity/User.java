package com.banking.paymentapp.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "users")
@Data
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;
    
    @Column(unique = true, nullable = false)
    private String email;
    
    @Column(nullable = false)
    private String password;
    
    @Column(name = "account_number", unique = true)
    private String accountNumber;
    
    @Column(name = "payment_id", unique = true)
    private String paymentId;
    
    @Column(nullable = false)
    private Double balance = 0.0;
    
    @Column(nullable = false)
    private String role = "USER";
    
    @Column(name = "is_blocked")
    private Boolean isBlocked = false;
}
