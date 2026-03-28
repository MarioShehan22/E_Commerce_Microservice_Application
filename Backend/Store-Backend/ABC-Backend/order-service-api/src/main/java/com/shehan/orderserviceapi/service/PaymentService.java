package com.shehan.orderserviceapi.service;

import com.shehan.orderserviceapi.dto.request.PaymentRequestDto;
import com.shehan.orderserviceapi.dto.response.PaymentResponseDto;

import java.util.List;

public interface PaymentService {

    // ✅ Initiate payment (renamed from savePayment)
    PaymentResponseDto initiatePayment(PaymentRequestDto dto);

    // ✅ Webhook handlers
    void handlePaymentSuccess(String transactionId);
    void handlePaymentFailure(String transactionId);

    // ✅ Refund
    PaymentResponseDto refundPayment(Long payId, double refundAmount);

    // ✅ Read operations
    PaymentResponseDto getPaymentById(Long id);
    PaymentResponseDto getPaymentByOrderId(Long orderId);
    List<PaymentResponseDto> getAllPayments(int page, int size);

    // ✅ Update status manually (admin use)
    PaymentResponseDto updatePaymentStatus(Long id, String status);

    // ✅ Delete (admin use)
    void deletePayment(Long id);
}