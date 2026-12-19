
import mongoose from "mongoose";
import KnowledgeChunk from "../knowledge-chunk.model.js";
import { env } from "../../../config/env.js";
import ApiError from "../../../utils/ApiError.js";

export const searchRelevantChunks = async ({
  userId,
  queryEmbedding,
  documentIds,
  limit = env.RAG_TOP_K,
}) => {
  try {
    const filter = {
      user: new mongoose.Types.ObjectId(userId),
    };

    if (documentIds?.length) {
      filter.document = {
        $in: documentIds.map(
          (id) => new mongoose.Types.ObjectId(id)
        ),
      };
    }

    return await KnowledgeChunk.aggregate([
      {
        $vectorSearch: {
          index: env.MONGODB_VECTOR_INDEX,
          path: "embedding",
          queryVector: queryEmbedding,
          numCandidates: Math.max(limit * 20, 100),
          limit,
          filter,
        },
      },
      {
        $project: {
          content: 1,
          document: 1,
          chunkIndex: 1,
          metadata: 1,
          score: { $meta: "vectorSearchScore" },
        },
      },
    ]);
  } catch {
    throw new ApiError(
      502,
      "Knowledge base search failed. Verify the Atlas Vector Search index."
    );
  }
};
