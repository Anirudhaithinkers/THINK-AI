import fs from "fs/promises";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { getModel } from "../utils/model.js";
import { checkAgentLimit } from "../config/agentRateLimit.js";
import { deductCredits } from "../utils/deductCredits.js";
import type { AgentStateType } from "../graph/state.js";

export const visionAgent = async (state: AgentStateType): Promise<AgentStateType> => {
  try {
    await checkAgentLimit(state.userId, "image");
    await deductCredits(state.userId, "image");

    const llm = getModel("vision");

    if (!state.file) {
      return {
        ...state,
        response: "No image file provided.",
      };
    }

    const imageBuffer = await fs.readFile(state.file.path);

    const base64Image = imageBuffer.toString("base64");

    const messages = [
      new SystemMessage(`
You are THINK-AI Vision Agent.

Rules:

- Analyze only the uploaded image.
- Answer the user's question accurately.
- If text exists in the image, extract it.
- If charts or tables exist, explain them.
- If something is unclear, say so.
- Use Markdown when helpful.
- Do not hallucinate.

`),
      new HumanMessage({
        content: [
          {
            type: "text",
            text: state.prompt || "Describe this image.",
          },
          {
            type: "image_url",
            image_url: {
              url: `data:${state.file.mimetype};base64,${base64Image}`,
            },
          },
        ],
      }),
    ];

    const response = await llm.invoke(messages);

    return {
      ...state,
      response: response.content.toString(),
    };
  } finally {
    if (state.file) {
      try {
        await fs.unlink(state.file.path);
        console.log("Deleted:", state.file.path);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        console.log(message);
      }
    }
  }
};
