package com.banking.paymentapp.service;

import com.banking.paymentapp.dto.DepositRequest;
import com.banking.paymentapp.dto.TransferRequest;
import com.banking.paymentapp.entity.Transaction;
import com.banking.paymentapp.entity.User;
import com.banking.paymentapp.repository.TransactionRepository;
import com.banking.paymentapp.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class UserService {
    
    private final UserRepository userRepository;
    private final TransactionRepository transactionRepository;
    
    public UserService(UserRepository userRepository, TransactionRepository transactionRepository) {
        this.userRepository = userRepository;
        this.transactionRepository = transactionRepository;
    }
    
    public User getProfile(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
    
    @Transactional
    public String deposit(String email, DepositRequest request) {
        if (request.getAmount() <= 0) {
            throw new RuntimeException("Amount must be greater than 0");
        }
        
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        user.setBalance(user.getBalance() + request.getAmount());
        userRepository.save(user);
        
        return "Deposit successful";
    }
    
    @Transactional
    public String transfer(String senderEmail, TransferRequest request) {
        if (request.getAmount() <= 0) {
            throw new RuntimeException("Amount must be greater than 0");
        }
        
        User sender = userRepository.findByEmail(senderEmail)
                .orElseThrow(() -> new RuntimeException("Sender not found"));
        
        if (sender.getIsBlocked()) {
            throw new RuntimeException("Your account is blocked");
        }
        
        if (sender.getPaymentId().equals(request.getReceiverPaymentId())) {
            throw new RuntimeException("Cannot transfer to yourself");
        }
        
        User receiver = userRepository.findByPaymentId(request.getReceiverPaymentId())
                .orElseThrow(() -> new RuntimeException("Receiver payment ID not found"));
        
        if (sender.getBalance() < request.getAmount()) {
            Transaction failedTransaction = new Transaction();
            failedTransaction.setSenderId(sender.getId());
            failedTransaction.setReceiverId(receiver.getId());
            failedTransaction.setAmount(request.getAmount());
            failedTransaction.setStatus("FAILED");
            failedTransaction.setCreatedAt(LocalDateTime.now());
            transactionRepository.save(failedTransaction);
            
            throw new RuntimeException("Insufficient balance");
        }
        
        sender.setBalance(sender.getBalance() - request.getAmount());
        receiver.setBalance(receiver.getBalance() + request.getAmount());
        
        userRepository.save(sender);
        userRepository.save(receiver);
        
        Transaction transaction = new Transaction();
        transaction.setSenderId(sender.getId());
        transaction.setReceiverId(receiver.getId());
        transaction.setAmount(request.getAmount());
        transaction.setStatus("SUCCESS");
        transaction.setCreatedAt(LocalDateTime.now());
        transactionRepository.save(transaction);
        
        return "Transfer successful";
    }
    
    public List<Transaction> getTransactions(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        List<Transaction> sent = transactionRepository.findBySenderId(user.getId());
        List<Transaction> received = transactionRepository.findByReceiverId(user.getId());
        
        sent.addAll(received);
        return sent;
    }
}
