package com.ecom.userserviceapi.dto.response;

import lombok.*;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@ToString
public class ResponseUserDto {
    private String userId;
    private String firstName;
    private String lastName;
    private String email;
    private String avatarUrl;
    private boolean status;
}
