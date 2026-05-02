'use client';

import { createContext, useContext, useEffect, useState, useCallback, useRef, type ReactNode } from 'react';
import { MessageData, fetchMessages, sendMessage as apiSend, WsManager } from '@/lib/ws';

interface ChatState {
  myUserId: number | null;
  currentConvo: { id: number; name: string } | null;
  messages: MessageData[];
  setUserId: (id: number) => void;
  openConvo: (convo: { id: number; name: string }) => void;
}

const ChatContext = createContext<ChatState>({
  myUserId: null,
  currentConvo: null,
  messages: [],
  setUserId: () => {},
  openConvo: () => {},
});

const wsManager = new WsManager();

export function ChatProvider({ children }: { children: ReactNode }) {
  const [myUserId, setMyUserId] = useState<number | null>(null);
  const [currentConvo, setCurrentConvo] = useState<ChatState['currentConvo']>(null);
  const [messages, setMessages] = useState<MessageData[]>([]);
  const messagesRef = useRef<MessageData[]>([]);

  const handleWsMessage = useCallback((msg: MessageData) => {
    setMessages(prev => {
      if (prev.some(m => m.id === msg.id)) return prev;
      messagesRef.current = [...prev, msg];
      return [...prev, msg];
    });
  }, []);

  useEffect(() => {
    wsManager.connect(handleWsMessage);
    return () => {
      wsManager.disconnect();
    };
  }, [handleWsMessage]);

  const openConvo = useCallback(async (convo: { id: number; name: string }) => {
    setCurrentConvo(convo);
    wsManager.subscribe(String(convo.id));
    const msgs = await fetchMessages(convo.id);
    messagesRef.current = msgs;
    setMessages(msgs);
  }, []);

  const setUserId = useCallback((id: number) => setMyUserId(id), []);

  return (
    <ChatContext.Provider value={{ myUserId, currentConvo, messages, setUserId, openConvo }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  return useContext(ChatContext);
}
