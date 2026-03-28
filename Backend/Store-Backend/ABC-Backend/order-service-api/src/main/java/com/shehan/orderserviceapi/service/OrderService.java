package com.shehan.orderserviceapi.service;

import com.shehan.orderserviceapi.dto.request.RequestOrderDto;
import com.shehan.orderserviceapi.dto.response.ResponseOrderDto;

import java.util.List;

public interface OrderService {
    public ResponseOrderDto saveOrder(RequestOrderDto dto, String userId);
    ResponseOrderDto updateOrder(Long id, RequestOrderDto requestOrderDto);
    void deleteOrder(Long id);
    ResponseOrderDto getOrderById(Long id);
    List<ResponseOrderDto> getAllOrders(int page, int size);
    List<ResponseOrderDto> getOrdersByUserId(String userId, int page, int size);
}