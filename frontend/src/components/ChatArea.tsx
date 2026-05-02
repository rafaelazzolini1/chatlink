'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useChat } from '@/lib/context';
import { sendMessage } from '@/lib/ws';

export default function ChatArea() {
  const { myUserId, currentConvo, messages } = useChat();
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (currentConvo) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [currentConvo]);

  const handleSend = useCallback(async () => {
    const content = input.trim();
    if (!content || !currentConvo || !myUserId || sending) return;
    setSending(true);
    setInput('');
    try {
      await sendMessage(myUserId, currentConvo.id, content);
    } catch (e) {
      console.error('Failed to send:', e);
    } finally {
      setSending(false);
    }
  }, [input, currentConvo, myUserId, sending]);

  if (!currentConvo) {
    return (
      <div className="flex-1 flex items-center justify-center bg-zinc-950">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-zinc-900 flex items-center justify-center mx-auto mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 text-zinc-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <p className="text-sm text-zinc-500">Selecione uma conversa para comecar</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-zinc-950">
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-zinc-800 flex items-center gap-3">
        <div className="relative">
          <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center">
            <span className="text-xs font-medium text-zinc-400">{currentConvo.id}</span>
          </div>
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-zinc-950" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">{currentConvo.name}</h3>
          <p className="text-xs text-zinc-500">Conversa ativa</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-1">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-zinc-500 text-sm">
            Nenhuma mensagem ainda. Envie a primeira!
          </div>
        ) : (
          messages.map((m) => {
            const isMe = m.senderId === myUserId;
            return (
              <div key={m.id} className={`flex msg-animate ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[min(480px,70%)] px-3.5 py-2 rounded-2xl ${
                    isMe
                      ? 'bg-indigo-600 text-white rounded-br-md'
                      : 'bg-zinc-800 text-zinc-100 border border-zinc-700/50 rounded-bl-md'
                  }`}
                >
                  <p className="text-sm break-words leading-relaxed">{m.content}</p>
                  <p
                    className={`text-[10px] mt-1 ${isMe ? 'text-indigo-200/60' : 'text-zinc-500'} flex items-center gap-1`}
                  >
                    User {m.senderId}
                    <span> - </span>
                    {new Date(m.createdAt).toLocaleTimeString('pt-BR', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-zinc-800">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Digite sua mensagem..."
            disabled={sending}
            className="flex-1 h-10 px-4 bg-zinc-800 border border-zinc-700/50 rounded-xl text-sm text-white
                       placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 disabled:opacity-50 transition"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || sending}
            className="h-10 w-10 flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30
                       rounded-xl transition-colors disabled:cursor-not-allowed flex-shrink-0"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m22 2-7 20-4-9-9-4z" />
              <path d="m22 2-11 11" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
