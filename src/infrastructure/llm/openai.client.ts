import OpenAI from "openai";
export const openai= new OpenAI({
  apiKey: process.env.PERPLEXITY_API_KEY,
  baseURL: process.env.PERPLEXITY_BASE_URL, // Perplexity base URL
});
