package com.ecom.userserviceapi.api;

import com.ecom.userserviceapi.dto.request.RequestLoginDto;
import com.ecom.userserviceapi.dto.request.RequestUserDto;
import com.ecom.userserviceapi.service.UserService;
import com.ecom.userserviceapi.util.StandardResponseDto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/users")
@CrossOrigin
public class UserController {

    private final UserService userService;

    @Autowired
    public UserController(UserService userService) {
        this.userService = userService;
    }

    // -------------------- CREATE USER --------------------
    @PostMapping("/create")
    public ResponseEntity<StandardResponseDto> createUser(@RequestBody RequestUserDto dto) {
        userService.createUser(dto);
        return new ResponseEntity<>(
                new StandardResponseDto(dto.getEmail() + " was saved!", 201, null),
                HttpStatus.CREATED
        );
    }

    // -------------------- LOGIN USER --------------------
    @PostMapping("/login")
    public ResponseEntity<StandardResponseDto> loginUser(
            @RequestBody RequestLoginDto loginRequest
    ) {
        Map<String, Object> tokenResponse = userService.login(loginRequest.getEmail(), loginRequest.getPassword());
        return new ResponseEntity<>(
                new StandardResponseDto("Login successful", 200, tokenResponse),
                HttpStatus.OK
        );
    }

    // -------------------- GET USER --------------------
    @GetMapping("/{userId}")
    public ResponseEntity<StandardResponseDto> findUser(@PathVariable String userId) {
        return new ResponseEntity<>(
                new StandardResponseDto("User data", 200, userService.findUser(userId)),
                HttpStatus.OK
        );
    }

    // -------------------- UPDATE USER --------------------
    @PutMapping("/{userId}")
    public ResponseEntity<StandardResponseDto> updateUser(@RequestBody RequestUserDto dto, @PathVariable String userId) {
        userService.updateUser(dto, userId);
        return new ResponseEntity<>(
                new StandardResponseDto(dto.getEmail() + " was updated!", 201, null),
                HttpStatus.CREATED
        );
    }

    // -------------------- DELETE USER --------------------
    @DeleteMapping("/{userId}")
    public ResponseEntity<StandardResponseDto> deleteUser(@PathVariable String userId) {
        userService.deleteUser(userId);
        return new ResponseEntity<>(
                new StandardResponseDto(userId + " was deleted!", 204, null),
                HttpStatus.NO_CONTENT
        );
    }

    // -------------------- LIST USERS WITH PAGINATION --------------------
    @GetMapping(value = "/list", params = {"page", "size", "searchText"})
    public ResponseEntity<StandardResponseDto> findAllUsers(
            @RequestParam int page,
            @RequestParam int size,
            @RequestParam String searchText
    ) {
        return new ResponseEntity<>(
                new StandardResponseDto("All user data", 200, userService.findAllUsers(page, size, searchText)),
                HttpStatus.OK
        );
    }
}