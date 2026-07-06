import type { Request, Response } from "express";

export const getCurrentUser = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    return res.status(200).json({
      success: true,
      user: req.user,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return res.status(500).json({
      success: false,
      message,
    });
  }
};
