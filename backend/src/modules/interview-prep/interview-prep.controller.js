
import service from "./interview-prep.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import { sendSuccess } from "../../utils/apiResponse.js";

export const getQuestions = asyncHandler(async (req, res) => {
  const result = await service.getQuestions(
    req.user.id,
    req.validated.query
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Interview questions retrieved successfully",
    data: result,
  });
});

export const getQuestionById = asyncHandler(async (req, res) => {
  const question = await service.getQuestionById(
    req.validated.params.id
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Interview question retrieved successfully",
    data: question,
  });
});

export const getQuestionProgress = asyncHandler(async (req, res) => {
  const progress = await service.getQuestionProgress(
    req.user.id,
    req.validated.params.id
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Question progress retrieved successfully",
    data: progress,
  });
});

export const updateQuestionProgress = asyncHandler(async (req, res) => {
  const progress = await service.updateQuestionProgress(
    req.user.id,
    req.validated.params.id,
    req.validated.body
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Question progress updated successfully",
    data: progress,
  });
});

export const getProgressSummary = asyncHandler(async (req, res) => {
  const summary = await service.getProgressSummary(req.user.id);

  return sendSuccess(res, {
    statusCode: 200,
    message: "Study progress retrieved successfully",
    data: summary,
  });
});
