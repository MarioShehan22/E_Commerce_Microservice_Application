package com.ecom.userserviceapi.service;

import com.ecom.userserviceapi.dto.common.BillingAddressDto;


public interface BillingAddressService {
    public void saveAddress(BillingAddressDto dto, String userId);
    public void updateAddress(BillingAddressDto dto, String userId);
    public BillingAddressDto findAddress(String userId);
    public void deleteAddress(String userId);
}
