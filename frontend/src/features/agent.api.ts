import type { AgentChatResponse } from "../types";
import api from "../utils/axios";

export const sendPrompt = async (payload: FormData): Promise<AgentChatResponse> => {
  const { data } = await api.post<AgentChatResponse>("/api/agent/chat", payload);
  console.log(data);
  return data;
};
