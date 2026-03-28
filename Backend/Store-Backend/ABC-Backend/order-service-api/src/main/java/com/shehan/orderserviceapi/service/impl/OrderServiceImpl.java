package com.shehan.orderserviceapi.service.impl;

import com.shehan.orderserviceapi.dto.request.RequestOrderDto;
import com.shehan.orderserviceapi.dto.response.OrderItemResponseDto;
import com.shehan.orderserviceapi.dto.response.PaymentResponseDto;
import com.shehan.orderserviceapi.dto.response.ResponseOrderDto;
import com.shehan.orderserviceapi.entity.OrderItem;
import com.shehan.orderserviceapi.entity.Orders;
import com.shehan.orderserviceapi.entity.Payment;
import com.shehan.orderserviceapi.repo.OrderRepo;
import com.shehan.orderserviceapi.service.OrderService;
import com.shehan.orderserviceapi.enume.OrderStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderRepo orderRepo;

    // ✅ ENTITY → DTO MAPPER
    private ResponseOrderDto mapToResponseDto(Orders order) {
        ResponseOrderDto dto = new ResponseOrderDto();
        dto.setOrderId(order.getOrderId());
        dto.setUserId(order.getUserId());
        dto.setTotalAmount(order.getTotalAmount());
        dto.setStatus(order.getOrderStatus().name());
        dto.setDate(order.getDate());

        // Map items
        List<OrderItemResponseDto> items = order.getOrderItems().stream().map(item -> {
            OrderItemResponseDto i = new OrderItemResponseDto();
            i.setOrderItemId(item.getOrderItemId());
            i.setProductId(item.getProductId());
            i.setQty(item.getQty());
            i.setUnitPrice(item.getUnitPrice());
            i.setSubTotal(item.getSubTotal());
            return i;
        }).collect(Collectors.toList());

        dto.setOrderItems(items);

        if (order.getPayment() != null) {
            Payment payment = order.getPayment();
            PaymentResponseDto p = new PaymentResponseDto();

            p.setPayId(payment.getPayId());
            p.setOrderId(order.getOrderId());
            p.setAmount(payment.getAmount());
            p.setCurrency(payment.getCurrency());
            p.setPaymentMethod(String.valueOf(payment.getPaymentMethod()));
            p.setPaymentStatus(String.valueOf(payment.getPaymentStatus()));
            p.setTransactionId(payment.getTransactionId());
            p.setCreatedAt(payment.getCreatedAt());
            p.setPaidAt(payment.getPaidAt());
            p.setRefundedAmount(payment.getRefundedAmount());

            dto.setPayment(p);
        }

        return dto;
    }

    // ✅ CREATE ORDER
    @Override
    public ResponseOrderDto saveOrder(RequestOrderDto dto, String userId) {

        Orders order = Orders.builder()
                .userId(userId)
                .orderStatus(OrderStatus.PENDING)
                .date(dto.getDate() != null ? dto.getDate() : new Date())
                .totalAmount(0)
                .build();

        List<OrderItem> items = dto.getOrderItems().stream().map(itemDto -> {
            double subTotal = itemDto.getQty() * itemDto.getUnitPrice();

            return OrderItem.builder()
                    .productId(itemDto.getProductId())
                    .qty(itemDto.getQty())
                    .unitPrice(itemDto.getUnitPrice())
                    .subTotal(subTotal)
                    .orders(order)
                    .build();
        }).collect(Collectors.toList());

        double total = items.stream()
                .mapToDouble(OrderItem::getSubTotal)
                .sum();

        order.setOrderItems(items);
        order.setTotalAmount(total);

        Orders saved = orderRepo.save(order);
        return mapToResponseDto(saved);
    }

    // ✅ UPDATE ORDER
    @Override
    public ResponseOrderDto updateOrder(Long id, RequestOrderDto dto) {

        Orders order = orderRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found: " + id));

        // Remove old items
        order.getOrderItems().clear();

        // Add new items
        List<OrderItem> newItems = dto.getOrderItems().stream().map(itemDto -> {
            double subTotal = itemDto.getQty() * itemDto.getUnitPrice();

            return OrderItem.builder()
                    .productId(itemDto.getProductId())
                    .qty(itemDto.getQty())
                    .unitPrice(itemDto.getUnitPrice())
                    .subTotal(subTotal)
                    .orders(order)
                    .build();
        }).collect(Collectors.toList());

        double total = newItems.stream()
                .mapToDouble(OrderItem::getSubTotal)
                .sum();

        order.getOrderItems().addAll(newItems);
        order.setTotalAmount(total);
        order.setDate(dto.getDate() != null ? dto.getDate() : new Date());

        Orders updated = orderRepo.save(order);
        return mapToResponseDto(updated);
    }

    // ✅ DELETE
    @Override
    public void deleteOrder(Long id) {
        Orders order = orderRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found: " + id));
        orderRepo.delete(order);
    }

    // ✅ GET BY ID
    @Override
    public ResponseOrderDto getOrderById(Long id) {
        Orders order = orderRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found: " + id));
        return mapToResponseDto(order);
    }

    // ✅ GET ALL
    @Override
    public List<ResponseOrderDto> getAllOrders(int page, int size) {
        Page<Orders> orders = orderRepo.findAll(PageRequest.of(page, size));
        return orders.stream()
                .map(this::mapToResponseDto)
                .collect(Collectors.toList());
    }

    // ✅ GET BY USER
    @Override
    public List<ResponseOrderDto> getOrdersByUserId(String userId, int page, int size) {
        Page<Orders> orders = orderRepo.findByUserId(userId, PageRequest.of(page, size));
        return orders.stream()
                .map(this::mapToResponseDto)
                .collect(Collectors.toList());
    }
}