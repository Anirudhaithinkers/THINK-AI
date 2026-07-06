export type AgentId =
  | "auto"
  | "chat"
  | "coding"
  | "pdf"
  | "ppt"
  | "image"
  | "search";

export interface User {
  _id: string;
  name: string;
  email?: string;
  avatar?: string;
  plan?: string;
  credits?: number;
  totalCredits?: number;
}

export interface Conversation {
  _id: string;
  title: string;
}

export interface ArtifactFile {
  name: string;
  content: string;
}

export interface Artifact {
  title: string;
  files: ArtifactFile[];
}

export interface Message {
  role: "user" | "assistant";
  content: string;
  images?: string[];
  artifacts?: Artifact[];
}

export interface BannerState {
  open: boolean;
  title: string;
  message: string;
}

export interface AgentChatResponse {
  answer: string;
  images?: string[];
  artifacts?: Artifact[];
}

export interface BillingOrderResponse {
  order: {
    id: string;
    amount: number;
    currency: string;
  };
  plan: {
    name: string;
  };
}
