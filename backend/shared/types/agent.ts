export type AgentType =
  | "auto"
  | "chat"
  | "search"
  | "coding"
  | "pdf"
  | "ppt"
  | "image"
  | "vision"
  | "pdf_rag"
  | "router"
  | "pdf-rag";

export interface ArtifactFile {
  name: string;
  content: string;
}

export interface Artifact {
  id: number;
  type: string;
  title: string;
  files: ArtifactFile[];
  createdAt: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}
