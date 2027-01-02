package com.hackathon.auth.dto.response;

public record ErrorResponse(
        int status,
        String error,
        String message,
        String path
) {
}
