import type { Request, Response } from "express";
import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";

export const createConversation = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.headers["x-user-id"] as string;
    console.log("userId", userId);
    const conversation = await Conversation.create({
      userId,
    });

    res.json(conversation);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    res.status(500).json({
      message,
    });
  }
};

export const getConversations = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.headers["x-user-id"] as string;
    const conversations = await Conversation.find({
      userId,
    }).sort({
      updatedAt: -1,
    });

    res.json(conversations);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    res.status(500).json({
      message,
    });
  }
};

export const saveMessage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { conversationId, role, content, images, artifacts } = req.body;

    const message = await Message.create({
      conversationId,
      role,
      images,
      content,
      artifacts: artifacts || [],
    });

    res.json(message);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    res.status(500).json({
      message,
    });
  }
};

export const getMessages = async (req: Request, res: Response): Promise<void> => {
  try {
    const messages = await Message.find({
      conversationId: req.params.id,
    }).sort({
      createdAt: 1,
    });

    res.json(messages);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    res.status(500).json({
      message,
    });
  }
};

export const updateConversation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { conversationId, title } = req.body;
    const conversation = await Conversation.findByIdAndUpdate(conversationId, {
      title,
    });
    res.json(conversation);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    res.status(500).json({
      message,
    });
  }
};
