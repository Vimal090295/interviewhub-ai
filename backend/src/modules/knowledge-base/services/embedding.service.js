
import openAIProvider from "../../ai/providers/openai.provider.js";
import { env } from "../../../config/env.js";
import ApiError from "../../../utils/ApiError.js";

export const generateEmbedding = async (text) => {
  if (!text?.trim()) {
    throw new ApiError(400, "Text is required for embedding");
  }

  try {
    const client = openAIProvider.getClient();

    const response = await client.embeddings.create({
      model: env.OPENAI_EMBEDDING_MODEL,
      input: text,
      dimensions: env.OPENAI_EMBEDDING_DIMENSIONS,
      encoding_format: "float",
    });

    const embedding = response.data?.[0]?.embedding;

    if (
      !Array.isArray(embedding) ||
      embedding.length !== env.OPENAI_EMBEDDING_DIMENSIONS
    ) {
      throw new Error("Embedding dimensions do not match configuration");
    }

    return {
      embedding,
      model: response.model,
      totalTokens: response.usage?.total_tokens ?? 0,
    };
  } catch (error) {
    if (error.statusCode) throw error;

    const statusCode =
      error.status === 401 || error.status === 403
        ? 503
        : error.status === 429
          ? 503
          : error.status === 408
            ? 504
            : 502;

    throw new ApiError(
      statusCode,
      "Unable to generate text embedding"
    );
  }
};

export const generateEmbeddings = async (texts) => {
  if (!texts.length) return [];

  const client = openAIProvider.getClient();

  try {
    const response = await client.embeddings.create({
      model: env.OPENAI_EMBEDDING_MODEL,
      input: texts,
      dimensions: env.OPENAI_EMBEDDING_DIMENSIONS,
      encoding_format: "float",
    });

    return response.data
      .sort((a, b) => a.index - b.index)
      .map((item) => item.embedding);
  } catch {
    throw new ApiError(502, "Unable to generate document embeddings");
  }
};
