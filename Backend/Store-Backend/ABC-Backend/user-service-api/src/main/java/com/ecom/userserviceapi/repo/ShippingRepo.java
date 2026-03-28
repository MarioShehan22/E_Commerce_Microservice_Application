package com.ecom.userserviceapi.repo;

import com.ecom.userserviceapi.entity.ShippingAddress;
import com.ecom.userserviceapi.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

import java.util.Optional;

@EnableJpaRepositories
public interface ShippingRepo extends JpaRepository<ShippingAddress, Long> {
    public Optional<ShippingAddress> findShippingAddressByUser(User user);
}
