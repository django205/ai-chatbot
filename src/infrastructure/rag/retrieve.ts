import { memories } from "../db/mongo";
import { embed } from "./embedding.service";

export async function retrieveContext(query: string, userId: string) {
  const embedding = await embed(query);
  const docs = await memories()
    .aggregate([
      {
        $vectorSearch: {
          queryVector: embedding,
          path: "embedding",
          filter: { userId },
          limit: 5
        }
      }
    ])
    .toArray();

  return docs.map(d => d.text).join("\n");
}
