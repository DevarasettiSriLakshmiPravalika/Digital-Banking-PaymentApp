package com.banking.paymentapp.service;

import com.banking.paymentapp.entity.Transaction;
import com.banking.paymentapp.entity.User;
import com.banking.paymentapp.repository.TransactionRepository;
import com.banking.paymentapp.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AdminService {
    
    private final UserRepository userRepository;
    private final TransactionRepository transactionRepository;
    
    public AdminService(UserRepository userRepository, TransactionRepository transactionRepository) {
        this.userRepository = userRepository;
        this.transactionRepository = transactionRepository;
    }
    
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
    
    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }
    
    public String blockUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setIsBlocked(true);
        userRepository.save(user);
        return "User blocked successfully";
    }
    
    public String unblockUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setIsBlocked(false);
        userRepository.save(user);
        return "User unblocked successfully";
    }
    
    public Map<String, Object> getSystemStats() {
        List<User> users = userRepository.findAll();
        double totalBalance = users.stream().mapToDouble(User::getBalance).sum();
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", users.size());
        stats.put("totalBalance", totalBalance);
        stats.put("totalTransactions", transactionRepository.count());
        
        return stats;
    }
}
