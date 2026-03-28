package com.ecom.userserviceapi.dto.request;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class RequestLoginDto {
    private String email;
    private String password;
}