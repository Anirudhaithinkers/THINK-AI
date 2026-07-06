import { checkAgentLimit } from "../config/agentRateLimit.js";
import { deductCredits } from "../utils/deductCredits.js";
import { searchTool } from "../utils/tavily.js";
import type { AgentStateType } from "../graph/state.js";

export const searchAgent = async (state: AgentStateType): Promise<AgentStateType> => {
  await checkAgentLimit(state.userId, "search");
  await deductCredits(state.userId, "search");

  try {
    const results = await searchTool.invoke({
      query: state.prompt,
    });

    console.log(results);

    return {
      ...state,
      searchResults: results,
    };
  } catch (error) {
    console.log(error);

    return {
      ...state,
      searchResults: [],
    };
  }
};
