package com.abcbackend.gateway.filter;

import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.security.core.context.ReactiveSecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

@Component
public class KeycloakUserFilter implements GlobalFilter, Ordered {

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        return ReactiveSecurityContextHolder.getContext()
                .map(ctx -> ctx.getAuthentication())
                .filter(auth -> auth instanceof JwtAuthenticationToken)
                .cast(JwtAuthenticationToken.class)
                .map(auth -> {
                    Jwt jwt = auth.getToken();

                    // ✅ Extract user_id from Keycloak token custom attribute
                    String userId = jwt.getClaimAsString("user_id");
                    String username = jwt.getClaimAsString("preferred_username");
                    String email = jwt.getClaimAsString("email");
                    String role = auth.getAuthorities().stream()
                            .map(Object::toString)
                            .filter(r -> r.startsWith("ROLE_"))
                            .findFirst()
                            .orElse("ROLE_USER");

                    // ✅ Pass user info as headers to downstream services
                    return exchange.mutate()
                            .request(r -> r
                                    .header("X-User-Id", userId)       // ← user_id from Keycloak
                                    .header("X-User-Name", username)
                                    .header("X-User-Email", email)
                                    .header("X-User-Role", role)
                            )
                            .build();
                })
                .defaultIfEmpty(exchange)
                .flatMap(chain::filter);
    }

    @Override
    public int getOrder() {
        return -1;
    }
}