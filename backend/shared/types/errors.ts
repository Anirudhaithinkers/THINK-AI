export interface AppError extends Error {
  status?: number;
  data?: Record<string, unknown>;
}

export function isAppError(error: unknown): error is AppError {
  return error instanceof Error && ("status" in error || "data" in error);
}
