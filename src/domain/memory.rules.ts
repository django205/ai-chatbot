import { openai } from "../infrastructure/llm/openai.client";
import { saveMemory } from "../infrastructure/db/mongo";

export async function rememberFacts(userId: string, userMessage: string, llmResponse: any) {
  const realFacts = `
Extract any persistent user facts from this exchange:
User: ${userMessage}
Bot: ${llmResponse.reply}

Only store as JSON list of simple facts.
`;

  const result = await openai.chat.completions.create({
    model: "sonar",
    messages: [{ role: "user", content: realFacts }],
    temperature: 0,
  });

  const facts = JSON.parse(result.choices[0].message?.content || "[]");

  for (const fact of facts) {
    await saveMemory(userId, fact);
  }
}
