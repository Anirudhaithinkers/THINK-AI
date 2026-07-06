import { Annotation } from "@langchain/langgraph";
import type { Artifact, AgentType } from "../../../shared/types/agent.js";

export const AgentState = Annotation.Root({
  prompt: Annotation<string>(),
  conversationId: Annotation<string>(),
  userId: Annotation<string>(),
  agent: Annotation<AgentType>(),
  response: Annotation<string>(),
  images: Annotation<string[]>(),
  model: Annotation<unknown>(),
  file: Annotation<Express.Multer.File | undefined>(),
  artifacts: Annotation<Artifact[]>(),
  searchResults: Annotation<unknown>(),
  codeContext: Annotation<string>(),
  pdfContext: Annotation<string>(),
});

export type AgentStateType = typeof AgentState.State;
