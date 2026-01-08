import { validateInput } from "../guardrails/input.guard";
import { retrieveContext } from "../infrastructure/rag/retrieve";
import { buildChatPrompt } from "../infrastructure/llm/prompts";
import { openai } from "../infrastructure/llm/openai.client";
import { saveConversation, getConversationHistory, saveMemory } from "../infrastructure/db/mongo";
import { rememberFacts } from "../domain/memory.rules";
import { enforceJson } from "../guardrails/output.guard";

export async function handleChat(userId: string, message: string) {
  validateInput(message);

  // Save user message
  await saveConversation(userId, "user", message);

  const history = await getConversationHistory(userId);
  const semanticContext = await retrieveContext(message, userId);

  const prompt = buildChatPrompt(history, semanticContext, message);

  const response = await openai.chat.completions.create({
    model: "sonar",
    temperature: 0.7,
    messages: [{ role: "user", content: prompt }]
  });

  const reply = response.choices[0].message?.content || "";
  const answer = enforceJson(reply);
  await saveConversation(userId, "assistant", answer.reply);

  // Simple long-term memory rule
  await rememberFacts(userId, message, answer);

  return { reply };
}
