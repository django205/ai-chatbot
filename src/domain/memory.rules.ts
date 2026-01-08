import { openai } from "../infrastructure/llm/openai.client";
import { saveMemory } from "../infrastructure/db/mongo";

export async function rememberFacts(userId: string, userMessage: string, llmResponse: any) {
  const realFacts = `
  You are a memory extraction system.

From the conversation below, extract long-term user facts.

Rules:
- Only extract facts useful in future conversations
- Ignore greetings, questions, and temporary info
- Each fact must be atomic and concise
- Assign an importance score from 0 to 10

Return ONLY valid JSON:
[
  { "fact": "string", "importance": number }
]

Conversation:
User: ${userMessage}
Assistant: ${llmResponse.reply}
`;

  const result = await openai.chat.completions.create({
    model: "sonar",
    messages: [{ role: "user", content: realFacts }],
    temperature: 0,
  });

  const facts = JSON.parse(result.choices[0].message?.content || "[]");

  for (const fact of facts) {
     if (fact.importance >= Number(process.env.MEMORY_THRESHOLD)) {
    await saveMemory(userId, fact);
     }
  }
}
