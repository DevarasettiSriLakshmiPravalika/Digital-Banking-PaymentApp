package com.banking.paymentapp.dto;

import lombok.Data;

@Data
public class TransferRequest {
    private String receiverPaymentId;
    private Double amount;
}
