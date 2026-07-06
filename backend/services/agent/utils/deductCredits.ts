import axios from "axios";
import type { AppError } from "../../../shared/types/errors.js";
import type { AgentType } from "../../../shared/types/agent.js";
import { isAxiosError } from "axios";

export const deductCredits = async (userId: string, agent: AgentType): Promise<void> => {
  try {
    await axios.patch(`${process.env.AUTH_SERVICE}/internal/deduct-credits`, {
      userId,
      agent,
    });
  } catch (error) {
    const response = isAxiosError(error) ? error.response?.data : undefined;

    const err = new Error(
      (response as { message?: string } | undefined)?.message || "Failed to deduct credits."
    ) as AppError;

    err.status = (isAxiosError(error) ? error.response?.status : undefined) || 500;

    err.data = {
      success: false,
      title: (response as { title?: string } | undefined)?.title || "Insufficient Credits",
      message:
        (response as { message?: string } | undefined)?.message ||
        "You don't have enough credits. Please upgrade your plan.",
    };

    throw err;
  }
};
