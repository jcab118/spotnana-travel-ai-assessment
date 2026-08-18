import { ChatItem } from "@/types/chat";

const STORAGE_KEY = "spotnana-travel-ai-history";

export function getStoredChats(): ChatItem[] {
  if (typeof window === "undefined") return [];

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as ChatItem[];
  } catch {
    return [];
  }
}

export function saveStoredChats(chats: ChatItem[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
}

export function clearStoredChats() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}