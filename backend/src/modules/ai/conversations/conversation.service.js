import ApiError from "../../../utils/ApiError.js";

import * as repository from "./conversation.repository.js";

import KnowledgeDocument from
  "../../knowledge-base/knowledge-document.model.js";

import {
  generateEmbedding,
} from "../../knowledge-base/services/embedding.service.js";

import {
  searchRelevantChunks,
} from "../../knowledge-base/services/vector-search.service.js";

import openAIProvider from "../providers/openai.provider.js";

import {
  buildConversationPrompt,
} from "../prompts/conversation.prompt.js";

import { env } from "../../../config/env.js";

const getOwnedDocuments = async (userId, documentIds = []) => {
  const filter = {
    user: userId,
    status: "completed",
  };

  if (documentIds.length) {
    filter._id = { $in: documentIds };
  }

  const documents = await KnowledgeDocument.find(filter)
    .select("_id title")
    .lean();

  if (documentIds.length && documents.length !== documentIds.length) {
    throw new ApiError(
      404,
      "One or more selected knowledge documents were not found"
    );
  }

  return documents;
};

export const createConversation = async ({
  userId,
  title,
  documentIds = [],
}) => {
  const documents = await getOwnedDocuments(userId, documentIds);

  return repository.createConversation({
    user: userId,
    title: title || "New conversation",
    documentIds: documents.map((doc) => doc._id),
  });
};

export const getConversations = async (userId) => {
  return repository.findConversations(userId);
};

export const getConversation = async ({
  conversationId,
  userId,
}) => {
  const conversation = await repository.findConversationById(
    conversationId,
    userId
  );

  if (!conversation) {
    throw new ApiError(404, "Conversation not found");
  }

  const messages = await repository.findMessages(
    conversationId,
    userId,
    100
  );

  return {
    conversation,
    messages: messages.reverse(),
  };
};

export const updateConversation = async ({
  conversationId,
  userId,
  updates,
}) => {
  if (updates.documentIds) {
    const documents = await getOwnedDocuments(
      userId,
      updates.documentIds
    );

    updates.documentIds = documents.map((doc) => doc._id);
  }

  const conversation = await repository.updateConversation(
    conversationId,
    userId,
    updates
  );

  if (!conversation) {
    throw new ApiError(404, "Conversation not found");
  }

  return conversation;
};

export const deleteConversation = async ({
  conversationId,
  userId,
}) => {
  const conversation = await repository.findConversationById(
    conversationId,
    userId
  );

  if (!conversation) {
    throw new ApiError(404, "Conversation not found");
  }

  await repository.deleteMessages(conversationId, userId);
  await repository.deleteConversation(conversationId, userId);

  return { message: "Conversation deleted successfully" };
};

export const sendMessage = async ({
  conversationId,
  userId,
  message,
  documentIds,
}) => {
  const conversation = await repository.findConversationById(
    conversationId,
    userId
  );

  if (!conversation) {
    throw new ApiError(404, "Conversation not found");
  }

  const selectedDocumentIds =
    documentIds ?? conversation.documentIds.map(String);

  const documents = await getOwnedDocuments(
    userId,
    selectedDocumentIds
  );

  // Persist the user message before generating the answer.
  await repository.createMessage({
    conversation: conversationId,
    user: userId,
    role: "user",
    content: message,
  });

  // Load recent history, including the latest user message.
  const recentMessages = await repository.findMessages(
    conversationId,
    userId,
    12
  );

  const history = recentMessages
    .reverse()
    .slice(0, -1);

  let chunks = [];

  if (documents.length) {
    const queryEmbedding = await generateEmbedding(message);

    chunks = await searchRelevantChunks({
      userId,
      queryEmbedding: queryEmbedding.embedding,
      documentIds: documents.map((doc) => doc._id),
      limit: env.RAG_TOP_K,
    });
  }

  const prompt = buildConversationPrompt({
    question: message,
    history,
    chunks,
  });

  const response = await openAIProvider.generateText({
    systemPrompt:
      "You are a helpful technical learning assistant. Follow the supplied conversation and knowledge-grounding rules.",
    userPrompt: prompt,
  });

  const documentMap = new Map(
    documents.map((doc) => [String(doc._id), doc])
  );

  const sources = chunks.map((chunk) => ({
    documentId: chunk.document,
    title:
      documentMap.get(String(chunk.document))?.title ||
      chunk.metadata?.title ||
      "Knowledge document",
    chunkIndex: chunk.chunkIndex,
    relevanceScore: chunk.score ?? null,
  }));

  const assistantMessage = await repository.createMessage({
    conversation: conversationId,
    user: userId,
    role: "assistant",
    content: response.text,
    sources,
    metadata: {
      provider: response.metadata?.provider,
      model: response.metadata?.model,
      inputTokens: response.metadata?.inputTokens,
      outputTokens: response.metadata?.outputTokens,
    },
  });

  // Set a title automatically after the first exchange.
  const messageCount = await repository.countMessages(
    conversationId,
    userId
  );

  const updates = { lastMessageAt: new Date() };

  if (messageCount <= 2 && conversation.title === "New conversation") {
    updates.title =
      message.length > 60
        ? `${message.slice(0, 57)}...`
        : message;
  }

  await repository.updateConversation(
    conversationId,
    userId,
    updates
  );

  return {
    userMessage: message,
    assistantMessage,
    sources,
  };
};