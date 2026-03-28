package com.ecom.userserviceapi.repo;

import com.ecom.userserviceapi.entity.BillingAddress;
import com.ecom.userserviceapi.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

import java.util.Optional;

@EnableJpaRepositories
public interface BillingRepo extends JpaRepository<BillingAddress, Long> {
    public Optional<BillingAddress> findBillingAddressByUser(User user);
}
