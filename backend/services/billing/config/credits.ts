import type { AgentType } from "../../../shared/types/agent.js";

export const CREDIT_COST: Partial<Record<AgentType, number>> = {
  chat: 1,
  search: 5,
  coding: 10,
  pdf: 10,
  ppt: 10,
  image: 10,
};
