package com.shehan.orderserviceapi.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "order_items")
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Builder
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long orderItemId;

    private Long productId;

    private int qty;

    private double unitPrice;

    private double subTotal;

    @ManyToOne
    @JoinColumn(name = "order_id")
    private Orders orders;
}