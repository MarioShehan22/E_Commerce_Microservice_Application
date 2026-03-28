package com.shehan.orderserviceapi.repo;

import com.shehan.orderserviceapi.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PaymentRepo extends JpaRepository<Payment, Long> {
    Optional<Payment> findByOrders_OrderId(Long orderId);
    Optional<Payment> findByTransactionId(String transactionId); // ✅ for webhooks
}