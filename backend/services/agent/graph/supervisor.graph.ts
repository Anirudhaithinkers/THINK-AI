import { StateGraph, END, START } from "@langchain/langgraph";
import { AgentState } from "./state.js";
import { routerNode } from "./router.node.js";
import { chatAgent } from "../agents/chat.agent.js";
import { codingAgent } from "../agents/coding.agent.js";
import { searchAgent } from "../agents/search.agent.js";
import { pdfAgent } from "../agents/pdf.agent.js";
import { pptAgent } from "../agents/ppt.agent.js";
import { imageAgent } from "../agents/imageGen.agent.js";
import { visionAgent } from "../agents/vision.agent.js";
import { pdfRagAgent } from "../agents/pdfRag.agent.js";
import type { AgentStateType } from "./state.js";

const workflow = new StateGraph(AgentState);

type GraphBuilder = {
  addNode: (_name: string, _action: unknown) => void;
  addEdge: (_source: string, _target: string) => void;
  addConditionalEdges: (
    _source: string,
    _path: (_state: AgentStateType) => string,
    _pathMap: Record<string, string>
  ) => void;
  compile: () => ReturnType<StateGraph<typeof AgentState>["compile"]>;
};

const graphBuilder = workflow as unknown as GraphBuilder;

graphBuilder.addNode("router", routerNode);
graphBuilder.addNode("chat", chatAgent);
graphBuilder.addNode("coding", codingAgent);
graphBuilder.addNode("search", searchAgent);
graphBuilder.addNode("pdf", pdfAgent);
graphBuilder.addNode("ppt", pptAgent);
graphBuilder.addNode("image", imageAgent);
graphBuilder.addNode("vision", visionAgent);
graphBuilder.addNode("pdf_rag", pdfRagAgent);

graphBuilder.addEdge(START, "router");

graphBuilder.addConditionalEdges(
  "router",
  (state: AgentStateType) => {
    switch (state.agent) {
      case "search":
        return "search";
      case "coding":
        return "coding";
      case "pdf":
        return "pdf";
      case "ppt":
        return "ppt";
      case "image":
        return "image";
      case "vision":
        return "vision";
      case "pdf_rag":
        return "pdf_rag";
      default:
        return "chat";
    }
  },
  {
    chat: "chat",
    search: "search",
    coding: "coding",
    pdf: "pdf",
    ppt: "ppt",
    image: "image",
    vision: "vision",
    pdf_rag: "pdf_rag",
  }
);

graphBuilder.addEdge("coding", END);
graphBuilder.addEdge("image", END);
graphBuilder.addEdge("search", "chat");
graphBuilder.addEdge("pdf", END);
graphBuilder.addEdge("ppt", END);
graphBuilder.addEdge("chat", END);
graphBuilder.addEdge("vision", END);
graphBuilder.addEdge("pdf_rag", END);

export const graph = graphBuilder.compile();
