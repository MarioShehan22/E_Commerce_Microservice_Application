package com.shehan.orderserviceapi.api;

import com.shehan.orderserviceapi.dto.request.RequestOrderDto;
import com.shehan.orderserviceapi.dto.response.ResponseOrderDto;
import com.shehan.orderserviceapi.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderService orderService;

    // POST /api/v1/orders/save
    @PostMapping("/save")
    public ResponseEntity<ResponseOrderDto> saveOrder(
            @RequestBody RequestOrderDto dto,
            @RequestHeader("X-User-Id") String userId) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(orderService.saveOrder(dto, userId));
    }

    // GET /api/v1/orders/find-all?page=0&size=10
    @GetMapping("/find-all")
    public ResponseEntity<?> getAllOrders(
            @RequestHeader("X-User-Id") String userId,      // ✅ from Keycloak via gateway
            @RequestHeader("X-User-Role") String role,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        if (role.equals("ROLE_ADMIN")) {
            // ✅ Admin sees ALL orders
            return ResponseEntity.ok(orderService.getAllOrders(page, size));
        } else {
            // ✅ User sees only THEIR orders
            return ResponseEntity.ok(orderService.getOrdersByUserId(userId, page, size));
        }
    }

    // GET /api/v1/orders/find-by-id/1
    @GetMapping("/find-by-id/{id}")
    public ResponseEntity<ResponseOrderDto> getOrderById(
            @PathVariable Long id,
            @RequestHeader("X-User-Id") String userId,
            @RequestHeader("X-User-Role") String role) {

        ResponseOrderDto order = orderService.getOrderById(id);

        // ✅ User can only see their own order
        if (!role.equals("ROLE_ADMIN") && !order.getUserId().toString().equals(userId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        return ResponseEntity.ok(order);
    }

    // GET /api/v1/orders/find-by-user/{userId}
    @GetMapping("/find-by-user/{userId}")
    public ResponseEntity<List<ResponseOrderDto>> getOrdersByUserId(
            @PathVariable String userId,
            @RequestParam(defaultValue = "0")  int page,  // ✅ add page
            @RequestParam(defaultValue = "10") int size) { // ✅ add size

        return ResponseEntity.ok(orderService.getOrdersByUserId(userId, page, size)); // ✅ pass all 3
    }

    // PUT /api/v1/orders/update/1
    @PutMapping("/update/{id}")
    public ResponseEntity<ResponseOrderDto> updateOrder(
            @PathVariable Long id,
            @RequestBody RequestOrderDto requestOrderDto) {
        return ResponseEntity.ok(orderService.updateOrder(id, requestOrderDto));
    }

    // DELETE /api/v1/orders/delete/1
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteOrder(@PathVariable Long id) {
        orderService.deleteOrder(id);
        return ResponseEntity.ok("Order deleted successfully");
    }
}