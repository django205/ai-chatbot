export function buildChatPrompt(
  history: any[],
  semanticContext: string,
  question: string
) {
  const chatHistory = history
    .slice(-10)
    .map(m => `${m.role}: ${m.content}`)
    .join("\n");

  return `
You are a helpful chatbot.

Relevant past information:
${semanticContext}

Conversation history:
${chatHistory}

User:
${question}
`;
}
