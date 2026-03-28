package com.shehan.orderserviceapi.entity;

import com.shehan.orderserviceapi.enume.PaymentMethod;
import com.shehan.orderserviceapi.enume.PaymentStatus;
import jakarta.persistence.*;
import lombok.*;

import java.util.Date;

@Entity
@Table(name = "payment")
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Builder
public class Payment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long payId;

    @Column(nullable = false, columnDefinition = "DOUBLE DEFAULT 0.0")
    private double amount;

    @Column(nullable = true)
    private String currency;            // USD, LKR, EUR

    @Enumerated(EnumType.STRING)
    @Column(nullable = true)
    private PaymentMethod paymentMethod; // CARD, PAYPAL, BANK_TRANSFER

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PaymentStatus paymentStatus; // PENDING, PROCESSING, PAID, FAILED, REFUNDED

    @Column(nullable = true)
    private String transactionId;       // ID from Stripe/PayPal

    @Column(nullable = true)
    private String paymentIntentId;     // Stripe payment intent ID

    @Column(nullable = true)
    private String gatewayResponse;     // raw response from gateway

    @Temporal(TemporalType.TIMESTAMP)
    private Date createdAt;

    @Temporal(TemporalType.TIMESTAMP)
    private Date paidAt;               // when payment was confirmed

    @Column(nullable = false, columnDefinition = "DOUBLE DEFAULT 0.0")
    private double refundedAmount;

    @Temporal(TemporalType.TIMESTAMP)
    private Date refundedAt;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = true, unique = true)
    private Orders orders;
}