package com.ecom.userserviceapi.service.impl;

import com.ecom.userserviceapi.dto.paginate.PaginateUsersResponseDto;
import com.ecom.userserviceapi.dto.request.RequestUserDto;
import com.ecom.userserviceapi.dto.response.ResponseUserDto;
import com.ecom.userserviceapi.entity.User;
import com.ecom.userserviceapi.repo.UserRepo;
import com.ecom.userserviceapi.service.UserService;
import com.ecom.userserviceapi.util.KeyManager;
import jakarta.transaction.Transactional;
import jakarta.ws.rs.NotFoundException;
import jakarta.ws.rs.core.Response;
import org.keycloak.OAuth2Constants;
import org.keycloak.admin.client.Keycloak;
import org.keycloak.admin.client.KeycloakBuilder;
import org.keycloak.representations.idm.CredentialRepresentation;
import org.keycloak.representations.idm.RoleRepresentation;
import org.keycloak.representations.idm.UserRepresentation;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.*;

@Service
@Transactional
public class UserServiceImpl implements UserService {

    private static final Logger logger = LoggerFactory.getLogger(UserServiceImpl.class);

    private final UserRepo userRepo;
    private final KeyManager keyManager;

    @Value("${keycloak.realm}")
    private String realm;

    @Value("${keycloak.server-url}")
    private String serverUrl;

    @Value("${keycloak.client-id}")
    private String clientId;

    @Value("${keycloak.client-secret}")
    private String clientSecret;

    @Value("${keycloak.admin-username}")
    private String adminUsername;

    @Value("${keycloak.admin-password}")
    private String adminPassword;

    private String userId;

    public UserServiceImpl(UserRepo userRepo, KeyManager keyManager) {
        this.userRepo = userRepo;
        this.keyManager = keyManager;
    }

    // -------------------- LOGIN --------------------
    @Override
    public Map login(String usernameOrEmail, String password) {
        MultiValueMap<String, String> requestBody = new LinkedMultiValueMap<>();
        requestBody.add("grant_type", OAuth2Constants.PASSWORD);
        requestBody.add("client_id", clientId);
        requestBody.add("client_secret", clientSecret);
        requestBody.add("username", usernameOrEmail);
        requestBody.add("password", password);

        String tokenUrl = serverUrl + "/realms/" + realm + "/protocol/openid-connect/token";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

        HttpEntity<MultiValueMap<String, String>> requestEntity = new HttpEntity<>(requestBody, headers);
        RestTemplate restTemplate = new RestTemplate();

        try {
            ResponseEntity<Map> response = restTemplate.exchange(
                    tokenUrl,
                    HttpMethod.POST,
                    requestEntity,
                    Map.class
            );
            return response.getBody();
        } catch (HttpClientErrorException e) {
            logger.error("Login failed: {} - {}", e.getStatusCode(), e.getResponseBodyAsString());
            throw new RuntimeException("Login failed: " + e.getStatusCode());
        } catch (Exception e) {
            logger.error("Login failed: {}", e.getMessage());
            throw new RuntimeException("Login failed: " + e.getMessage());
        }
    }

    // -------------------- CREATE USER --------------------
    @Override
    public void createUser(RequestUserDto dto) {
        // 1️⃣ Save in local DB
        User user = User.builder()
                .userId(keyManager.generateKey(16))
                .firstName(dto.getFirstName())
                .lastName(dto.getLastName())
                .email(dto.getEmail())
                .status(true)
                .avatarUrl(dto.getAvatarUrl() != null ? dto.getAvatarUrl().getBytes(StandardCharsets.UTF_8) : null)
                .build();
        userRepo.save(user);

        userId = user.getUserId();

        // 2️⃣ Map to Keycloak UserRepresentation
        UserRepresentation userRep = mapUser(dto);
        System.out.println("UserRepresentation: " + userRep);

        // 3️⃣ Get Keycloak instance
        Keycloak keycloak = getKeycloakInstance();
        System.out.println("Keycloak instance: " + keycloak);

        // 4️⃣ Create user in Keycloak
        Response response = keycloak.realm(realm).users().create(userRep);
        System.out.println("Keycloak response status: " + response.getStatus());

        if (response.getStatus() != Response.Status.CREATED.getStatusCode()) {
            logger.error("Failed to create Keycloak user: {}", response.getStatus());
            throw new RuntimeException("Failed to create Keycloak user: " + response.getStatus());
        }

        // 5️⃣ Extract Keycloak User ID safely
        URI location = response.getLocation();
        if (location == null) {
            logger.error("Keycloak returned null location URI for the created user.");
            throw new RuntimeException("Keycloak returned null location URI for the created user.");
        }
        String keycloakUserId = location.getPath().replaceAll(".*/([^/]+)$", "$1");
        System.out.println("Keycloak User ID: " + keycloakUserId);

        // 6️⃣ Ensure role exists
        RoleRepresentation userRole;
        try {
            userRole = keycloak.realm(realm).roles().get("ROLE_USER").toRepresentation();
        } catch (NotFoundException e) {
            logger.error("Role 'user' not found in realm '{}'", realm);
            throw new RuntimeException("Role 'user' not found in Keycloak realm: " + realm);
        }

        // 7️⃣ Assign "user" role to the newly created user
        try {
            keycloak.realm(realm).users().get(keycloakUserId)
                    .roles().realmLevel().add(Collections.singletonList(userRole));
        } catch (NotFoundException e) {
            logger.error("Failed to assign role. Keycloak user not found: {}", keycloakUserId);
            throw new RuntimeException("Failed to assign role. Keycloak user not found: " + keycloakUserId);
        }

        logger.info("User created successfully: {} with Keycloak ID: {}", dto.getEmail(), keycloakUserId);
    }

    private UserRepresentation mapUser(RequestUserDto dto) {
        UserRepresentation ur = new UserRepresentation();

        // ✅ Remove: ur.setuser_id(dto.getEmail()); — this method doesn't exist

        ur.setUsername(dto.getEmail());
        ur.setEmail(dto.getEmail());
        ur.setFirstName(dto.getFirstName());
        ur.setLastName(dto.getLastName());
        ur.setEnabled(true);
        ur.setEmailVerified(true);

        // ✅ Set user_id as a custom attribute — this appears in the JWT token
        Map<String, List<String>> attributes = new HashMap<>();
        attributes.put("user_id", Collections.singletonList(userId)); // ← your local DB userId
        ur.setAttributes(attributes);

        // ✅ Set password
        if (dto.getPassword() != null && !dto.getPassword().isEmpty()) {
            CredentialRepresentation credential = new CredentialRepresentation();
            credential.setTemporary(false);
            credential.setType(CredentialRepresentation.PASSWORD);
            credential.setValue(dto.getPassword());
            ur.setCredentials(List.of(credential));
        }

        return ur;
    }

    private Keycloak getKeycloakInstance() {
        return KeycloakBuilder.builder()
                .serverUrl(serverUrl)
                .realm(realm)
                .username(adminUsername)
                .password(adminPassword)
                .clientId(clientId)
                .clientSecret(clientSecret)
                .build();
    }

    // -------------------- OTHER USER METHODS --------------------
    @Override
    public ResponseUserDto findUser(String userId) {
        User user = userRepo.findUserByUserId(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return new ResponseUserDto(user.getUserId(), user.getFirstName(), user.getLastName(),user.getEmail(),
                user.getAvatarUrl() != null ? new String(user.getAvatarUrl(), StandardCharsets.UTF_8) : null,
                user.isStatus());
    }

    @Override
    public void updateUser(RequestUserDto dto, String userId) {
        User user = userRepo.findUserByUserId(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setFirstName(dto.getFirstName());
        user.setLastName(dto.getLastName());
        user.setEmail(dto.getEmail());
        user.setAvatarUrl(dto.getAvatarUrl() != null ? dto.getAvatarUrl().getBytes(StandardCharsets.UTF_8) : null);
        user.setStatus(dto.isStatus());
        userRepo.save(user);
    }

    @Override
    public void deleteUser(String userId) {
        User user = userRepo.findUserByUserId(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        userRepo.delete(user);
    }

    @Override
    public PaginateUsersResponseDto findAllUsers(int page, int size, String searchText) {
        List<User> allUsers = userRepo.findAllUsers(searchText, org.springframework.data.domain.PageRequest.of(page, size));
        Long count = userRepo.findAllUserCount(searchText);

        List<ResponseUserDto> dtos = new ArrayList<>();
        allUsers.forEach(u -> dtos.add(new ResponseUserDto(
                u.getUserId(),
                u.getFirstName(),
                u.getLastName(),
                u.getEmail(),
                u.getAvatarUrl() != null ? new String(u.getAvatarUrl(), StandardCharsets.UTF_8) : null,
                u.isStatus()
        )));
        return new PaginateUsersResponseDto(count, dtos);
    }
}