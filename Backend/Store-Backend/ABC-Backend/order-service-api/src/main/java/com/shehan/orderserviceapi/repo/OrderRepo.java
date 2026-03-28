package com.shehan.orderserviceapi.repo;

import com.shehan.orderserviceapi.entity.Orders;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@EnableJpaRepositories
public interface OrderRepo extends JpaRepository<Orders,Long> {
}
