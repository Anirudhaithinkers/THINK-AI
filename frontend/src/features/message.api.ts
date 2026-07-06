import type { Message } from "../types";
import api from "../utils/axios";

export const getMessages = async (conversationId: string): Promise<Message[]> => {
  const { data } = await api.get<Message[]>(
    `/api/chat/get-messages/${conversationId}`
  );
  console.log(data);
  return data;
};
