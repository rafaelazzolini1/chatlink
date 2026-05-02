'use client';

import { useChat } from '@/lib/context';
import LoginScreen from '@/components/LoginScreen';
import Sidebar from '@/components/Sidebar';
import ChatArea from '@/components/ChatArea';

export default function Home() {
  const { myUserId } = useChat();

  if (!myUserId) {
    return <LoginScreen />;
  }

  return (
    <div className="flex h-screen">
      <Sidebar />
      <ChatArea />
    </div>
  );
}
