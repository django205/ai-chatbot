export function enforceJson(output: string) {
  try {
    return JSON.parse(output);
  } catch {
    return { reply: output };
  }
}
