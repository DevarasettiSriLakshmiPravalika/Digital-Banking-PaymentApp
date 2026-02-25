-- Create Database
CREATE DATABASE IF NOT EXISTS banking_db;
USE banking_db;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    account_number VARCHAR(255) UNIQUE,
    payment_id VARCHAR(255) UNIQUE,
    balance DOUBLE NOT NULL DEFAULT 0.0,
    role VARCHAR(50) NOT NULL DEFAULT 'USER',
    is_blocked BOOLEAN DEFAULT FALSE
);

-- Transactions Table
CREATE TABLE IF NOT EXISTS transactions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    sender_id BIGINT,
    receiver_id BIGINT,
    amount DOUBLE NOT NULL,
    status VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id),
    FOREIGN KEY (receiver_id) REFERENCES users(id)
);

-- Indexes for better performance
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_user_payment_id ON users(payment_id);
CREATE INDEX idx_transaction_sender ON transactions(sender_id);
CREATE INDEX idx_transaction_receiver ON transactions(receiver_id);
