package com.chatlink.chat_service.dto;

import java.time.Instant;

public record MessageResponse(
        Long id,
        Long conversationId,
        Long senderId,
        String content,
        String messageType,
        Instant createdAt
) {
}
