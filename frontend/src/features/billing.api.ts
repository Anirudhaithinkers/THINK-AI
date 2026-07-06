import type { BillingOrderResponse } from "../types";
import api from "../utils/axios";

export const createOrder = async (plan: string): Promise<BillingOrderResponse> => {
  const { data } = await api.post<BillingOrderResponse>("/api/billing/create-order", {
    plan,
  });
  return data;
};
