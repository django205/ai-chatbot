import { Request, Response } from "express";
import { handleChat } from "../application/chat.usecase";

export async function chatHandler(req: Request, res: Response) {
  try {
    const { userId, message } = req.body;
    const result = await handleChat(userId, message);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}
