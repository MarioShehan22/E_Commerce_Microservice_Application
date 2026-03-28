package com.ecom.userserviceapi.dto.request;

import lombok.*;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@ToString
@Builder
public class RequestUserDto {
    private String firstName;
    private String lastName;
    private String email;
    private String avatarUrl;
    private String password;
    private boolean status;
}
