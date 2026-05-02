import SockJS from 'sockjs-client';
import { Client, IMessage } from '@stomp/stompjs';

const API_BASE = 'http://localhost:8083/api/messages';
const WS_URL = 'http://localhost:8083/ws';

export interface MessageData {
  id: number;
  conversationId: number;
  senderId: number;
  content: string;
  messageType: string;
  createdAt: string;
}

export async function fetchMessages(convoId: number) {
  const res = await fetch(`${API_BASE}/conversation/${convoId}?page=0&size=50`);
  if (!res.ok) return [];
  const json = await res.json();
  return (json.content || []) as MessageData[];
}

export async function sendMessage(userId: number, convoId: number, content: string) {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-User-Id': String(userId) },
    body: JSON.stringify({ conversationId: convoId, content }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as MessageData;
}

export class WsManager {
  private client: Client | null = null;
  private currentSub: any = null;
  private onMessage: (msg: MessageData) => void = () => {};

  connect(onMessage: (msg: MessageData) => void) {
    this.onMessage = onMessage;
    this.client = new Client({
      webSocketFactory: () => new SockJS(WS_URL) as any,
      onConnect: () => {
        // Re-subscribe after reconnect if we had a conversation
        if (this.currentTopic) this.subscribe(this.currentTopic);
      },
      reconnectDelay: 3000,
    });
    this.client.activate();
  }

  private currentTopic: string | null = null;
  private isConnected = false;

  subscribe(topic: string) {
    if (!this.client) return;
    this.currentTopic = `/topic/conversation/${topic}`;
    // Unsubscribe from previous
    if (this.currentSub) {
      this.currentSub.unsubscribe();
      this.currentSub = null;
    }
    this.currentSub = this.client.subscribe(this.currentTopic, (frame: IMessage) => {
      this.onMessage(JSON.parse(frame.body) as MessageData);
    });
  }

  disconnect() {
    this.client?.deactivate();
    this.client = null;
    this.currentSub = null;
    this.currentTopic = null;
    this.isConnected = false;
  }

  get connected() {
    return this.isConnected;
  }
}
