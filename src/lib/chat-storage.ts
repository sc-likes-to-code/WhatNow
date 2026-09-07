import { ChatMessage } from '@/types/chat';

const CHAT_STORAGE_KEY = 'whatnow_chat';

export function getStoredChatMessages(): ChatMessage[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.messages)) {
      return parsed.messages;
    }
    return [];
  } catch (e) {
    console.warn('Failed to parse chat storage:', e);
    return [];
  }
}

export function saveChatMessages(messages: ChatMessage[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify({ messages }));
  } catch (e) {
    console.warn('Failed to save chat messages to storage:', e);
  }
}

export function clearChatStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(CHAT_STORAGE_KEY);
  } catch (e) {
    console.warn('Failed to clear chat storage:', e);
  }
}
