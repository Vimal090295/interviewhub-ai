
import mongoose from "mongoose";

import ApiError from "../../utils/ApiError.js";
import openAIProvider from "../ai/providers/openai.provider.js";

import KnowledgeDocument from "./knowledge-document.model.js";
import KnowledgeChunk from "./knowledge-chunk.model.js";
import knowledgeRepository from "./knowledge-base.repository.js";

import { chunkText } from "./services/text-chunker.js";
import { generateEmbeddings, generateEmbedding } from "./services/embedding.service.js";
import { searchRelevantChunks } from "./services/vector-search.service.js";
import { buildRagPrompt } from "./prompts/rag.prompt.js";

import { env } from "../../config/env.js";

const ingestText = async ({ userId, title, content }) => {
  const chunks = chunkText(content);

  if (!chunks.length) {
    throw new ApiError(400, "No readable text found");
  }

  if (chunks.length > 100) {
    throw new ApiError(
      413,
      "Document creates too many chunks. Split it into smaller documents."
    );
  }

  const document = await knowledgeRepository.createDocument({
    user: userId,
    title,
    sourceType: "text",
    status: "processing",
    embeddingModel: env.OPENAI_EMBEDDING_MODEL,
  });

  try {
    const batchSize = 20;
    const savedChunks = [];

    for (let i = 0; i < chunks.length; i += batchSize) {
      const batch = chunks.slice(i, i + batchSize);
      const embeddings = await generateEmbeddings(
        batch.map((item) => item.content)
      );

      const records = batch.map((item, index) => ({
        user: userId,
        document: document._id,
        chunkIndex: item.chunkIndex,
        content: item.content,
        embedding: embeddings[index],
        embeddingModel: env.OPENAI_EMBEDDING_MODEL,
        metadata: {
          title,
          sourceType: "text",
        },
      }));

      savedChunks.push(...await knowledgeRepository.createChunks(records));
    }

    document.chunkCount = savedChunks.length;
    document.status = "completed";
    document.completedAt = new Date();

    await document.save();

    return {
      id: document._id,
      title: document.title,
      status: document.status,
      chunkCount: document.chunkCount,
      embeddingModel: document.embeddingModel,
    };
  } catch (error) {
    await knowledgeRepository.deleteChunksForDocument(
      document._id,
      userId
    );

    document.status = "failed";
    document.errorMessage = error.message;
    await document.save();

    throw error;
  }
};

const getDocuments = async (userId) =>
  knowledgeRepository.findDocumentsForUser(userId);

const deleteDocument = async ({ documentId, userId }) => {
  const document =
    await knowledgeRepository.findDocumentByIdForUser(
      documentId,
      userId
    );

  if (!document) {
    throw new ApiError(404, "Knowledge document not found");
  }

  await knowledgeRepository.deleteChunksForDocument(
    documentId,
    userId
  );

  await knowledgeRepository.deleteDocument(documentId, userId);

  return { id: documentId, deleted: true };
};

const askKnowledgeBase = async ({
  userId,
  question,
  documentIds,
}) => {
  const filter = {
    user: userId,
    status: "completed",
  };

  if (documentIds?.length) {
    filter._id = {
      $in: documentIds.map(
        (id) => new mongoose.Types.ObjectId(id)
      ),
    };
  }

  const documents = await KnowledgeDocument.find(filter)
    .select("_id")
    .lean();

  if (!documents.length) {
    throw new ApiError(
      404,
      "No completed knowledge documents found"
    );
  }

  const allowedDocumentIds = documents.map((doc) => doc._id);

  const { embedding } = await generateEmbedding(question);

 const relevantChunks = await searchRelevantChunks({
  userId,
  queryEmbedding: embedding,
  documentIds: allowedDocumentIds,
  limit: env.RAG_TOP_K,
});

  const prompt = buildRagPrompt({
    question,
    chunks: relevantChunks,
  });

  const response = await openAIProvider.generateText({
    systemPrompt:
      "You are InterviewHub AI. Answer technical questions accurately and cite the provided source numbers.",
    userPrompt: prompt,
  });

  return {
    answer: response.text,
    sources: relevantChunks.map((chunk, index) => ({
      sourceNumber: index + 1,
      documentId: chunk.document,
      title: chunk.metadata?.title || "Knowledge document",
      chunkIndex: chunk.chunkIndex,
      relevanceScore: chunk.score,
    })),
    metadata: {
      provider: response.metadata.provider,
      model: response.metadata.model,
      retrievedChunks: relevantChunks.length,
    },
  };
};

export default {
  ingestText,
  getDocuments,
  deleteDocument,
  askKnowledgeBase,
};
