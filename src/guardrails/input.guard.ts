export function validateInput(text: string) {
  if (!text || text.trim().length === 0) {
    throw new Error("Empty message");
  }
  if (text.length > 4000) {
    throw new Error("Message too long");
  }
}
