package com.chatlink.chat_service.controller;

import com.chatlink.chat_service.dto.MessageResponse;
import com.chatlink.chat_service.dto.SendMessageRequest;
import com.chatlink.chat_service.service.MessageService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;
    private final SimpMessagingTemplate messagingTemplate;

    @GetMapping("/conversation/{conversationId}")
    public Page<MessageResponse> getMessages(
            @PathVariable Long conversationId,
            Pageable pageable) {
        return messageService.getConversationMessages(conversationId, pageable);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MessageResponse sendMessage(
            @RequestHeader("X-User-Id") Long senderId,
            @Valid @RequestBody SendMessageRequest request) {
        var response = messageService.sendMessage(senderId, request);
        messagingTemplate.convertAndSend(
                "/topic/conversation/" + request.conversationId(), response);
        return response;
    }

    // WebSocket endpoint — STOMP messages land here
    @MessageMapping("chat.send")
    public MessageResponse sendMessageWs(
            @Payload @Valid SendMessageRequest request) {
        var senderId = 0L; // TODO: extract from JWT token
        var response = messageService.sendMessage(senderId, request);
        messagingTemplate.convertAndSend(
                "/topic/conversation/" + request.conversationId(), response);
        return response;
    }
}
