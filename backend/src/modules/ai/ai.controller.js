
import aiService from "./ai.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import { sendSuccess } from "../../utils/apiResponse.js";
import ApiError from "../../utils/ApiError.js";
import { env } from "../../config/env.js";

const ensureDevelopmentEndpoint = () => {
  if (env.NODE_ENV !== "development") {
    throw new ApiError(404, "Endpoint not found");
  }
};

export const testAI = asyncHandler(async (req, res) => {
  ensureDevelopmentEndpoint();

  const result = await aiService.generateAssistantResponse(
    req.validated.body.prompt,
     {
    userId: req.user.id,
    correlationId: req.correlationId,
  }
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "AI response generated successfully",
    data: result,
  });
});

export const testStructuredAI = asyncHandler(async (req, res) => {
  ensureDevelopmentEndpoint();

  const result = await aiService.generateStructuredTestResponse(
    req.validated.body
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Structured AI response generated successfully",
    data: result,
  });
});

export const getAIHealth = asyncHandler(async (req, res) => {
  return sendSuccess(res, {
    statusCode: 200,
    message: "AI configuration retrieved successfully",
    data: {
      provider: "openai",
      configured: aiService.isAIConfigured(),
    },
  });
});
