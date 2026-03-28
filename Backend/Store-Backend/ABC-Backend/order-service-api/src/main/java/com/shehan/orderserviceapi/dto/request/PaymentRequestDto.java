package com.shehan.orderserviceapi.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Date;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class PaymentRequestDto {
    private Long orderId;
    private String paymentMethod;   // CARD, PAYPAL, CASH_ON_DELIVERY
    private String currency;        // USD, LKR
}