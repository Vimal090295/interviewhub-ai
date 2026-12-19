import openAIProvider from "./providers/openai.provider.js";
import { AI_PROMPTS } from "./prompts/ai.prompts.js";
import ApiError from "../../utils/ApiError.js";
import { env } from "../../config/env.js";

import {
  trackAIOperation,
} from "./observability/ai-observability.service.js";

const mapProviderError = (error) => {
  if (error.statusCode) {
    return new ApiError(error.statusCode, error.message);
  }

  if (error.status === 429) {
    return new ApiError(503, "AI service is temporarily busy");
  }

  if (error.status === 401 || error.status === 403) {
    return new ApiError(503, "AI provider configuration error");
  }

  if (
    error.name === "APIConnectionTimeoutError" ||
    error.name === "TimeoutError"
  ) {
    return new ApiError(504, "AI request timed out");
  }

  return new ApiError(502, "Unable to generate an AI response");
};

const executeTrackedAI = async ({
  userId,
  operation,
  correlationId,
  workflowId,
  workflowStep,
  execute,
}) => {
  try {
    return await trackAIOperation({
      userId,
      operation,
      correlationId,
      workflowId,
      workflowStep,
      execute,
    });
  } catch (error) {
    throw mapProviderError(error);
  }
};

export const generateAssistantResponse = async ({
  prompt,
  userId,
  correlationId,
}) => {
  const result = await executeTrackedAI({
    userId,
    operation: "general_assistant",
    correlationId,

    execute: () =>
      openAIProvider.generateText({
        systemPrompt: AI_PROMPTS.generalAssistant.system,
        userPrompt: prompt,
      }),
  });

  return {
    answer: result.text,
    usage: result.metadata,
  };
};

export const generateStructuredAI = async ({
  userId,
  operation = "structured_generation",
  systemPrompt,
  userPrompt,
  schemaName,
  jsonSchema,
  correlationId,
  workflowId,
  workflowStep,
}) => {
  return executeTrackedAI({
    userId,
    operation,
    correlationId,
    workflowId,
    workflowStep,

    execute: () =>
      openAIProvider.generateStructured({
        systemPrompt,
        userPrompt,
        schemaName,
        jsonSchema,
      }),
  });
};

export const generateTrackedAIResponse = async ({
  userId,
  operation,
  systemPrompt,
  userPrompt,
  correlationId,
  workflowId,
  workflowStep,
}) => {
  return executeTrackedAI({
    userId,
    operation,
    correlationId,
    workflowId,
    workflowStep,

    execute: () =>
      openAIProvider.generateText({
        systemPrompt,
        userPrompt,
      }),
  });
};

export const generateTrackedStructuredAI = async ({
  userId,
  operation,
  systemPrompt,
  userPrompt,
  schemaName,
  jsonSchema,
  correlationId,
  workflowId,
  workflowStep,
}) => {
  return executeTrackedAI({
    userId,
    operation,
    correlationId,
    workflowId,
    workflowStep,

    execute: () =>
      openAIProvider.generateStructured({
        systemPrompt,
        userPrompt,
        schemaName,
        jsonSchema,
      }),
  });
};

const isAIConfigured = () =>
  Boolean(env.OPENAI_API_KEY);

const aiService = {
  generateAssistantResponse,
  generateStructuredAI,
  generateTrackedAIResponse,
  generateTrackedStructuredAI,
  isAIConfigured,
};

export default aiService;