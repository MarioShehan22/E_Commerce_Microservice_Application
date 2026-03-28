package com.shehan.orderserviceapi.dto.response;

import lombok.*;
import java.util.Date;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class PaymentResponseDto {
    private Long payId;
    private Long orderId;
    private double amount;
    private String currency;
    private String paymentMethod;
    private String paymentStatus;
    private String transactionId;
    private String checkoutUrl;     // ✅ redirect URL for card payments
    private Date createdAt;
    private Date paidAt;
    private double refundedAmount;
}