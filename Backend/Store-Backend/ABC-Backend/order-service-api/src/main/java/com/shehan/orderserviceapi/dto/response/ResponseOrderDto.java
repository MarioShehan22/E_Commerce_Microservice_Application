package com.shehan.orderserviceapi.dto.response;

import lombok.*;

import java.util.Date;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ResponseOrderDto {
    private Long orderId;
    private String userId;
    private double totalAmount;
    private String status;
    private Date date;
    private List<OrderItemResponseDto> orderItems; // ✅ list of items
    private PaymentResponseDto payment;
}