package com.ecom.userserviceapi.api;

import com.ecom.userserviceapi.dto.common.ShippingAddressDto;
import com.ecom.userserviceapi.service.ShippingAddressService;
import com.ecom.userserviceapi.util.StandardResponseDto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

public class ShippingAddressController {
    private final ShippingAddressService shippingAddressService;

    @Autowired
    public ShippingAddressController(ShippingAddressService shippingAddressService) {
        this.shippingAddressService = shippingAddressService;
    }

    @PostMapping(params = "userId")
    public ResponseEntity<StandardResponseDto> createUser(@RequestBody ShippingAddressDto dto,
                                                          @RequestParam String userId) {
        shippingAddressService.saveAddress(dto, userId);
        return new ResponseEntity<>(
                new StandardResponseDto("Address was Saved!",201,null),
                HttpStatus.CREATED
        );
    }

    @PutMapping(params = "userid")
    public ResponseEntity<StandardResponseDto> updateUser(@RequestBody ShippingAddressDto dto,
                                                          @RequestParam String userId) {
        shippingAddressService.updateAddress(dto, userId);
        return new ResponseEntity<>(
                new StandardResponseDto("Address was updated!",201,null),
                HttpStatus.CREATED
        );
    }

    @GetMapping("/{userId}")
    public ResponseEntity<StandardResponseDto> findUser(@PathVariable String userId) {
        return new ResponseEntity<>(
                new StandardResponseDto("Address data",200,shippingAddressService.findAddress(userId)),
                HttpStatus.OK
        );
    }

    @DeleteMapping("/{userId}")
    public ResponseEntity<StandardResponseDto> deleteUser(@PathVariable String userId) {
        shippingAddressService.deleteAddress(userId);
        return new ResponseEntity<>(
                new StandardResponseDto(  "Address was Deleted!",204,null),
                HttpStatus.NO_CONTENT
        );
    }
}
