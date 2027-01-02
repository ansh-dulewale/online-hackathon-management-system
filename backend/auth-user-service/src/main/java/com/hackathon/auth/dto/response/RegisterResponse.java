package com.hackathon.auth.dto.response;

import com.hackathon.auth.enums.Role;

public record RegisterResponse(
        Long userId,
        String name,
        String email,
        Role role
) {
}
