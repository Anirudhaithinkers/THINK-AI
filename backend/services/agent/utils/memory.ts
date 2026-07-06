import redis from "../../../shared/redis/redis.js";
import { getConversationHistory } from "./getConv.js";
import type { ChatMessage } from "../../../shared/types/agent.js";

export const getMemory = async (conversationId: string): Promise<ChatMessage[]> => {
  const key = `conversation:${conversationId}`;

  const cached = await redis.get(key);

  if (cached) {
    return JSON.parse(cached) as ChatMessage[];
  }

  const messages = await getConversationHistory(conversationId);

  await redis.set(key, JSON.stringify(messages), "EX", 86400);

  return messages;
};

export const addMessage = async (
  conversationId: string,
  role: ChatMessage["role"],
  content: string
): Promise<void> => {
  const key = `conversation:${conversationId}`;

  const existing = await redis.get(key);

  const messages: ChatMessage[] = existing ? JSON.parse(existing) : [];

  messages.push({
    role,
    content,
  });

  if (messages.length > 20) {
    messages.shift();
  }

  await redis.set(key, JSON.stringify(messages), "EX", 86400);
};
