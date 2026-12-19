
import openAIProvider from "./providers/openai.provider.js";
import { AI_PROMPTS } from "./prompts/ai.prompts.js";
import { resumeAnalysisJsonSchema } from "./schemas/ai.schemas.js";
import ApiError from "../../utils/ApiError.js";
import { env } from "../../config/env.js";

const mapProviderError = (error) => {
  // Avoid exposing provider internals or API credentials to clients.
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

const generateAssistantResponse = async (prompt) => {
  try {
    const result = await openAIProvider.generateText({
      systemPrompt: AI_PROMPTS.generalAssistant.system,
      userPrompt: prompt,
    });

    return {
      answer: result.text,
      usage: result.metadata,
    };
  } catch (error) {
    console.error("AI generation failed:", {
      name: error.name,
      status: error.status,
      code: error.code,
    });

    throw mapProviderError(error);
  }
};

const generateStructuredTestResponse = async ({
  topic,
  difficulty,
}) => {
  try {
    const result = await openAIProvider.generateStructured({
      systemPrompt: AI_PROMPTS.interviewCoach.system,
      userPrompt: `
Create a short interview preparation response for this topic:

Topic: ${topic}
Difficulty: ${difficulty}

Return:
- A concise explanation.
- Three important concepts.
- Two follow-up interview questions.

Do not invent technical facts.
`,
      schemaName: "interview_preparation",
      jsonSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          explanation: {
            type: "string",
          },
          keyConcepts: {
            type: "array",
            items: { type: "string" },
          },
          followUpQuestions: {
            type: "array",
            items: { type: "string" },
          },
        },
        required: [
          "explanation",
          "keyConcepts",
          "followUpQuestions",
        ],
      },
    });

    return {
      result: result.data,
      usage: result.metadata,
    };
  } catch (error) {
    console.error("Structured AI generation failed:", {
      name: error.name,
      status: error.status,
      code: error.code,
    });

    throw mapProviderError(error);
  }
};

export const generateStructuredAI = async ({
  systemPrompt,
  userPrompt,
  schemaName,
  jsonSchema,
}) => {
  try {
    return await openAIProvider.generateStructured({
      systemPrompt,
      userPrompt,
      schemaName,
      jsonSchema,
    });
  } catch (error) {
    throw mapProviderError(error);
  }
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
  return trackAIOperation({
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
  return trackAIOperation({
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

const isAIConfigured = () => Boolean(env.OPENAI_API_KEY);

const aiService = {
  generateAssistantResponse,
  generateStructuredTestResponse,
  generateStructuredAI,
  isAIConfigured,
};

export default aiService;
