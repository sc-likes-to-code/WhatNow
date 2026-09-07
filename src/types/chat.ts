export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  source?: 'gemini' | 'deterministic_fallback';
}

export interface ChatState {
  messages: ChatMessage[];
}
