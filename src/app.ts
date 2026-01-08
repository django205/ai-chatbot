import express from "express";
import { chatHandler } from "./api/chat.controller";
import { connectDB } from "./infrastructure/db/mongo";

export async function startServer() {
  await connectDB(process.env.MONGO_URI!);

  const app = express();
  app.use(express.json());

  app.post("/chat", chatHandler);

  app.listen(3001, () => {
    console.log("🚀 Chatbot running on http://localhost:3001");
  });
}
