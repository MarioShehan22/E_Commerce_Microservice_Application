package com.ecom.userserviceapi.service;

import com.ecom.userserviceapi.dto.paginate.PaginateUsersResponseDto;
import com.ecom.userserviceapi.dto.request.RequestUserDto;
import com.ecom.userserviceapi.dto.response.ResponseUserDto;

import java.util.Map;

public interface UserService {
    public void createUser(RequestUserDto dto);
    public void updateUser(RequestUserDto dto, String userId);
    public ResponseUserDto findUser(String userId);
    public void deleteUser(String userId);
    public PaginateUsersResponseDto findAllUsers(int page, int size, String searchText);
    public Map<String, Object> login(String usernameOrEmail, String password);
}
