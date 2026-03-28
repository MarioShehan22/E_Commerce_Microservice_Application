package com.shehan.orderserviceapi.dto.request;

import com.shehan.orderserviceapi.dto.response.OrderItemResponseDto;
import lombok.*;

import java.util.Date;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class RequestOrderDto {

    private Date date;

    // ✅ List of products in this order
    private List<OrderItemResponseDto> orderItems;

    // ✅ userId set from token — NOT from request body
    // ✅ totalAmount calculated in service — NOT from request body
}