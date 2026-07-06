import type { Conversation } from "../types";
import api from "../utils/axios";

export const getConversations = async (): Promise<Conversation[]> => {
  const response = await api.get<Conversation[]>("/api/chat/get-conversations");
  return response.data;
};

export const updateConversations = async (
  conversationId: string,
  title: string
): Promise<Conversation> => {
  const response = await api.post<Conversation>("/api/chat/update-conversation", {
    conversationId,
    title,
  });
  return response.data;
};

export const createConversation = async (): Promise<Conversation> => {
  const response = await api.post<Conversation>("/api/chat/create-conversation", {});
  return response.data;
};
