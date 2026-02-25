package com.banking.paymentapp.service;

import com.banking.paymentapp.dto.AuthResponse;
import com.banking.paymentapp.dto.LoginRequest;
import com.banking.paymentapp.dto.RegisterRequest;
import com.banking.paymentapp.entity.User;
import com.banking.paymentapp.repository.UserRepository;
import com.banking.paymentapp.security.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Random;

@Service
public class AuthService {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    
    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }
    
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setAccountNumber(generateAccountNumber());
        user.setPaymentId(generatePaymentId());
        user.setBalance(0.0);
        user.setRole("USER");
        user.setIsBlocked(false);
        
        userRepository.save(user);
        
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole());
        return new AuthResponse(token, user.getRole(), user.getName(), user.getPaymentId());
    }
    
    public AuthResponse login(LoginRequest request) {
        if (request.getEmail().equals("admin") && request.getPassword().equals("admin123")) {
            String token = jwtUtil.generateToken("admin", "ADMIN");
            return new AuthResponse(token, "ADMIN", "Admin", null);
        }
        
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));
        
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }
        
        if (user.getIsBlocked()) {
            throw new RuntimeException("Account is blocked");
        }
        
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole());
        return new AuthResponse(token, user.getRole(), user.getName(), user.getPaymentId());
    }
    
    private String generateAccountNumber() {
        return "ACC" + System.currentTimeMillis();
    }
    
    private String generatePaymentId() {
        int counter = (int) (userRepository.count() + 10001);
        return "PAY" + counter;
    }
}
