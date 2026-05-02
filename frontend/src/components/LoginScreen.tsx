'use client';

import { useState } from 'react';
import { useChat } from '@/lib/context';

export default function LoginScreen() {
  const { setUserId } = useChat();
  const [id, setId] = useState('1');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!id || isNaN(Number(id))) return;
    setLoading(true);
    setUserId(Number(id));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-4">
      <div className="w-full max-w-sm">
        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600/20 mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 text-indigo-500"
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
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Chat<span className="text-indigo-500">Link</span>
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Entre para conversar
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
          <div>
            <label
              htmlFor="userId"
              className="block text-sm font-medium text-zinc-300 mb-1.5"
            >
              ID do usuario
            </label>
            <input
              id="userId"
              type="number"
              value={id}
              onChange={(e) => setId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              className="w-full h-11 px-3.5 bg-zinc-800 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 text-sm
                         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              placeholder="Digite seu ID..."
            />
          </div>

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full h-11 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50
                       text-white font-medium text-sm rounded-xl transition-colors cursor-pointer"
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-zinc-500">
          Use o mesmo ID em abas diferentes para testar a conversa
        </p>
      </div>
    </div>
  );
}
