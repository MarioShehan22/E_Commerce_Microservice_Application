package com.shehan.orderserviceapi.api;

import com.shehan.orderserviceapi.dto.request.PaymentRequestDto;
import com.shehan.orderserviceapi.dto.response.PaymentResponseDto;
import com.shehan.orderserviceapi.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/payments")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/initiate")
    public ResponseEntity<PaymentResponseDto> initiatePayment(
            @RequestBody PaymentRequestDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(paymentService.initiatePayment(dto));
    }

    @GetMapping("/find-all")
    public ResponseEntity<List<PaymentResponseDto>> getAllPayments(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(paymentService.getAllPayments(page, size));
    }

    @GetMapping("/find-by-id/{id}")
    public ResponseEntity<PaymentResponseDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(paymentService.getPaymentById(id));
    }

    @GetMapping("/find-by-order/{orderId}")
    public ResponseEntity<PaymentResponseDto> getByOrder(@PathVariable Long orderId) {
        return ResponseEntity.ok(paymentService.getPaymentByOrderId(orderId));
    }

    @PutMapping("/update-status/{id}")
    public ResponseEntity<PaymentResponseDto> updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        return ResponseEntity.ok(paymentService.updatePaymentStatus(id, status));
    }

    @PostMapping("/webhook/success/{transactionId}")
    public ResponseEntity<String> paymentSuccess(@PathVariable String transactionId) {
        paymentService.handlePaymentSuccess(transactionId);
        return ResponseEntity.ok("Payment confirmed");
    }

    @PostMapping("/webhook/failure/{transactionId}")
    public ResponseEntity<String> paymentFailure(@PathVariable String transactionId) {
        paymentService.handlePaymentFailure(transactionId);
        return ResponseEntity.ok("Payment failure recorded");
    }

    @PostMapping("/refund/{payId}")
    public ResponseEntity<PaymentResponseDto> refund(
            @PathVariable Long payId,
            @RequestParam double amount) {
        return ResponseEntity.ok(paymentService.refundPayment(payId, amount));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        paymentService.deletePayment(id);
        return ResponseEntity.ok("Payment deleted successfully");
    }
}