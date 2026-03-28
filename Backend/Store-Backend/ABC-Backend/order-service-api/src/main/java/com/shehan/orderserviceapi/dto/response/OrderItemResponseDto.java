package com.shehan.orderserviceapi.dto.response;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class OrderItemResponseDto {
    private Long orderItemId;
    private Long productId;
    private int qty;
    private double unitPrice;
    private double subTotal;  // ✅ qty × unitPrice
}