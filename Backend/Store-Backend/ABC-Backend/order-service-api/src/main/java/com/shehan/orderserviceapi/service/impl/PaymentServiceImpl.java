package com.shehan.orderserviceapi.service.impl;

import com.shehan.orderserviceapi.dto.request.PaymentRequestDto;
import com.shehan.orderserviceapi.dto.response.PaymentResponseDto;
import com.shehan.orderserviceapi.entity.Orders;
import com.shehan.orderserviceapi.entity.Payment;
import com.shehan.orderserviceapi.enume.OrderStatus;
import com.shehan.orderserviceapi.enume.PaymentMethod;
import com.shehan.orderserviceapi.enume.PaymentStatus;
import com.shehan.orderserviceapi.repo.OrderRepo;
import com.shehan.orderserviceapi.repo.PaymentRepo;
import com.shehan.orderserviceapi.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepo paymentRepo;
    private final OrderRepo orderRepo;

    // ✅ Map entity to response DTO
    private PaymentResponseDto mapToResponseDto(Payment payment) {
        PaymentResponseDto dto = new PaymentResponseDto();
        dto.setPayId(payment.getPayId());
        dto.setOrderId(payment.getOrders() != null ? payment.getOrders().getOrderId() : null);
        dto.setAmount(payment.getAmount());
        dto.setCurrency(payment.getCurrency());
        dto.setPaymentMethod(payment.getPaymentMethod() != null ?
                payment.getPaymentMethod().name() : null);
        dto.setPaymentStatus(payment.getPaymentStatus().name());
        dto.setTransactionId(payment.getTransactionId());
        dto.setCreatedAt(payment.getCreatedAt());
        dto.setPaidAt(payment.getPaidAt());
        dto.setRefundedAmount(payment.getRefundedAmount());
        return dto;
    }

    // ==========================================
    // INITIATE PAYMENT
    // ==========================================
    @Override
    public PaymentResponseDto initiatePayment(PaymentRequestDto dto) {

        // Step 1 — Find order
        Orders order = orderRepo.findById(dto.getOrderId())
                .orElseThrow(() -> new RuntimeException("Order not found: " + dto.getOrderId()));

        // Step 2 — Validate order state
        if (order.getOrderStatus() != OrderStatus.PENDING) {
            throw new RuntimeException("Order is not in PENDING state");
        }

        // Step 3 — Create payment
        Payment payment = Payment.builder()
                .orders(order)
                .amount(order.getTotalAmount())
                .currency(dto.getCurrency() != null ? dto.getCurrency() : "USD")
                .paymentMethod(PaymentMethod.valueOf(dto.getPaymentMethod()))
                .paymentStatus(PaymentStatus.PENDING)
                .createdAt(new Date())
                .refundedAmount(0.0)
                .build();

        // Step 4 — Handle by payment method
        PaymentResponseDto response = new PaymentResponseDto();

        switch (dto.getPaymentMethod()) {
            case "CARD":
                payment.setPaymentStatus(PaymentStatus.PROCESSING);
                payment.setTransactionId("pi_simulated_" + System.currentTimeMillis());
                response.setCheckoutUrl("https://checkout.stripe.com/simulated");
                break;

            case "PAYPAL":
                payment.setPaymentStatus(PaymentStatus.PROCESSING);
                payment.setTransactionId("pp_simulated_" + System.currentTimeMillis());
                response.setCheckoutUrl("https://paypal.com/simulated");
                break;

            case "CASH_ON_DELIVERY":
                payment.setPaymentStatus(PaymentStatus.PENDING);
                payment.setTransactionId("COD_" + System.currentTimeMillis());
                order.setOrderStatus(OrderStatus.CONFIRMED);
                orderRepo.save(order);
                break;

            default:
                throw new RuntimeException("Unsupported payment method: " + dto.getPaymentMethod());
        }

        Payment saved = paymentRepo.save(payment);

        // Build response
        response.setPayId(saved.getPayId());
        response.setOrderId(order.getOrderId());
        response.setAmount(saved.getAmount());
        response.setCurrency(saved.getCurrency());
        response.setPaymentMethod(saved.getPaymentMethod().name());
        response.setPaymentStatus(saved.getPaymentStatus().name());
        response.setTransactionId(saved.getTransactionId());
        response.setCreatedAt(saved.getCreatedAt());

        return response;
    }

    // ==========================================
    // WEBHOOK HANDLERS
    // ==========================================
    @Override
    public void handlePaymentSuccess(String transactionId) {
        Payment payment = paymentRepo.findByTransactionId(transactionId)
                .orElseThrow(() -> new RuntimeException("Payment not found: " + transactionId));

        payment.setPaymentStatus(PaymentStatus.PAID);
        payment.setPaidAt(new Date());
        paymentRepo.save(payment);

        Orders order = payment.getOrders();
        order.setOrderStatus(OrderStatus.CONFIRMED);
        orderRepo.save(order);
    }

    @Override
    public void handlePaymentFailure(String transactionId) {
        Payment payment = paymentRepo.findByTransactionId(transactionId)
                .orElseThrow(() -> new RuntimeException("Payment not found: " + transactionId));

        payment.setPaymentStatus(PaymentStatus.FAILED);
        paymentRepo.save(payment);

        Orders order = payment.getOrders();
        order.setOrderStatus(OrderStatus.CANCELLED);
        orderRepo.save(order);
    }

    // ==========================================
    // REFUND
    // ==========================================
    @Override
    public PaymentResponseDto refundPayment(Long payId, double refundAmount) {
        Payment payment = paymentRepo.findById(payId)
                .orElseThrow(() -> new RuntimeException("Payment not found: " + payId));

        if (payment.getPaymentStatus() != PaymentStatus.PAID) {
            throw new RuntimeException("Only PAID payments can be refunded");
        }
        if (refundAmount > payment.getAmount()) {
            throw new RuntimeException("Refund amount exceeds payment amount");
        }

        payment.setRefundedAmount(refundAmount);
        payment.setRefundedAt(new Date());
        payment.setPaymentStatus(
                refundAmount == payment.getAmount()
                        ? PaymentStatus.REFUNDED
                        : PaymentStatus.PARTIALLY_REFUNDED
        );

        return mapToResponseDto(paymentRepo.save(payment));
    }

    // ==========================================
    // READ OPERATIONS
    // ==========================================
    @Override
    public PaymentResponseDto getPaymentById(Long id) {
        Payment payment = paymentRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found: " + id));
        return mapToResponseDto(payment);
    }

    @Override
    public PaymentResponseDto getPaymentByOrderId(Long orderId) {
        Payment payment = paymentRepo.findByOrders_OrderId(orderId)
                .orElseThrow(() -> new RuntimeException("Payment not found for order: " + orderId));
        return mapToResponseDto(payment);
    }

    @Override
    public List<PaymentResponseDto> getAllPayments(int page, int size) {
        Page<Payment> payments = paymentRepo.findAll(PageRequest.of(page, size));
        return payments.stream()
                .map(this::mapToResponseDto)
                .collect(Collectors.toList());
    }

    // ==========================================
    // UPDATE STATUS (Admin)
    // ==========================================
    @Override
    public PaymentResponseDto updatePaymentStatus(Long id, String status) {
        Payment payment = paymentRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found: " + id));

        try {
            payment.setPaymentStatus(PaymentStatus.valueOf(status));
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Invalid payment status: " + status);
        }

        return mapToResponseDto(paymentRepo.save(payment));
    }

    // ==========================================
    // DELETE (Admin)
    // ==========================================
    @Override
    public void deletePayment(Long id) {
        Payment payment = paymentRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found: " + id));
        paymentRepo.delete(payment);
    }
}