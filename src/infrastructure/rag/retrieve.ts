import { memories } from "../db/mongo";
import { embed } from "./embedding.service";

export async function retrieveContext(query: string, userId: string) {
  const embedding = await embed(query);
  const docs = await memories()
    .aggregate([
      {
        $vectorSearch: {
          index: "memory_index",
          queryVector: embedding,
          path: "embedding",
          filter: { userId,
             importance: { $gte: Number(process.env.MEMORY_THRESHOLD) }
           },
          numCandidates: 100,
          limit: 5
        }
      }
    ])
    .toArray();

  return docs.map(d => d.text).join("\n");
}
