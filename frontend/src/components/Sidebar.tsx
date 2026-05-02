'use client';

import { useState } from 'react';
import { useChat } from '@/lib/context';

const demoConvos = [
  { id: 1, name: 'Conversa Geral' },
  { id: 2, name: 'Equipe Dev' },
  { id: 3, name: 'Suporte' },
];

export default function Sidebar() {
  const { myUserId, currentConvo, openConvo } = useChat();
  const [search, setSearch] = useState('');

  const filtered = demoConvos.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex flex-col h-full bg-zinc-900 border-r border-zinc-800 w-72 min-w-[18rem]">
      {/* Header */}
      <div className="px-4 py-4 border-b border-zinc-800">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600/20 flex items-center justify-center flex-shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-indigo-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">ChatLink</h2>
            <p className="text-[11px] text-zinc-500">User {myUserId}</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 text-zinc-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar conversas..."
            className="w-full h-8 pl-8 pr-3 bg-zinc-800 border border-zinc-700/50 rounded-lg text-xs text-white
                       placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition"
          />
        </div>
      </div>

      {/* Conversation list */}
      <ul className="flex-1 overflow-y-auto">
        {filtered.map((convo) => {
          const active = currentConvo?.id === convo.id;
          return (
            <li key={convo.id}>
              <button
                onClick={() => openConvo(convo)}
                className={`w-full px-4 py-3 flex items-start gap-3 border-b border-zinc-800/50 transition-colors text-left cursor-pointer
                  ${active ? 'bg-indigo-600/10 border-l-2 border-l-indigo-500' : 'hover:bg-zinc-800/50 border-l-2 border-l-transparent'}`}
              >
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-medium text-zinc-400">
                    {convo.id}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className={`text-sm font-medium truncate ${active ? 'text-indigo-300' : 'text-zinc-200'}`}>
                    {convo.name}
                  </p>
                  <p className="text-xs text-zinc-500 truncate">
                    Clique para abrir
                  </p>
                </div>
              </button>
            </li>
          );
        })}

        {filtered.length === 0 && (
          <div className="px-4 py-8 text-center">
            <p className="text-sm text-zinc-500">Nenhuma conversa encontrada</p>
          </div>
        )}
      </ul>
    </div>
  );
}
