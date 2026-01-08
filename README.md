# Chatbot with Memory & Context (RAG)

This project demonstrates a production-ready chatbot backend using:
- Node.js + TypeScript
- MongoDB (conversation + long-term memory)
- MongoDB Atlas Vector Search (semantic memory)
- OpenAI LLM

## Features
- Conversational memory
- Semantic recall using vector search
- Long-term fact extraction
- Clean architecture (API / Application / Domain / Infra)
- Easily extensible for agents, tools, RBAC

## Run
```bash
npm install
cp .env.example .env
npm run dev
```

## API
POST /chat
```json
{
  "userId": "user1",
  "message": "My name is Yogesh"
}
```
