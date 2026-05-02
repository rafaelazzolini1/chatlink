package com.chatlink.chat_service.service;

import com.chatlink.chat_service.dto.MessageResponse;
import com.chatlink.chat_service.dto.SendMessageRequest;
import com.chatlink.chat_service.model.Message;
import com.chatlink.chat_service.repository.MessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class MessageService {

    private final MessageRepository messageRepository;

    @Transactional
    public MessageResponse sendMessage(Long senderId, SendMessageRequest request) {
        var message = Message.builder()
                .conversationId(request.conversationId())
                .senderId(senderId)
                .content(request.content())
                .messageType(Message.MessageType.TEXT)
                .build();

        var saved = messageRepository.save(message);
        return toResponse(saved);
    }

    @Transactional(readOnly = true)
    public Page<MessageResponse> getConversationMessages(Long conversationId, Pageable pageable) {
        return messageRepository
                .findByConversationIdOrderByCreatedAtDesc(conversationId, pageable)
                .map(this::toResponse);
    }

    private MessageResponse toResponse(Message m) {
        return new MessageResponse(m.getId(), m.getConversationId(), m.getSenderId(),
                m.getContent(), m.getMessageType().name(), m.getCreatedAt());
    }
}
