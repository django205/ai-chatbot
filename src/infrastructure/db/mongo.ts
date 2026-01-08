import { Collection, MongoClient } from "mongodb";
import { embed } from "../rag/embedding.service";

let client: MongoClient;

interface Conversation {
  userId: string;
  messages: Array<{
    role: string;
    content: string;
    createdAt: Date;
  }>;
}

interface Memory {
  userId: string;
  fact: string;
  importance: number;
  embedding: number[];
  createdAt: Date;
}

export async function connectDB(uri: string) {
  client = new MongoClient(uri);
  await client.connect();
}
export function conversations(): Collection<Conversation> {
  return client.db().collection<Conversation>("conversations");
}

export function memories(): Collection<Memory> {
  return client.db().collection<Memory>("memories");
}

export async function saveConversation(userId: string, role: string, content: string) {
  await conversations().updateOne(
    { userId },
    { $push: { messages: { role, content, createdAt: new Date() } } },
    { upsert: true }
  );
}

export async function getConversationHistory(userId: string) {
  const doc = await conversations().findOne({ userId });
  return doc?.messages || [];
}

export async function saveMemory(userId: string, fact: any) {
  const embedding = await embed(fact.fact);

  await memories().insertOne({
    userId,
    fact: fact.fact,
    importance: fact.importance,
    embedding: embedding,
    createdAt: new Date()
  });
}
