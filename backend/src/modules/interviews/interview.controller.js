
import interviewService from "./interview.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import { sendSuccess } from "../../utils/apiResponse.js";

export const createInterview = asyncHandler(async (req, res) => {
  const interview = await interviewService.createInterview(
    req.user.id,
    req.validated.body
  );

  return sendSuccess(res, {
    statusCode: 201,
    message: "Interview created successfully",
    data: interview,
  });
});

export const getInterviews = asyncHandler(async (req, res) => {
  const result = await interviewService.getInterviews(
    req.user.id,
    req.validated.query
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Interviews retrieved successfully",
    data: result,
  });
});

export const getInterviewById = asyncHandler(async (req, res) => {
  const interview = await interviewService.getInterviewById(
    req.user.id,
    req.validated.params.id
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Interview retrieved successfully",
    data: interview,
  });
});

export const updateInterview = asyncHandler(async (req, res) => {
  const interview = await interviewService.updateInterview(
    req.user.id,
    req.validated.params.id,
    req.validated.body
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Interview updated successfully",
    data: interview,
  });
});

export const deleteInterview = asyncHandler(async (req, res) => {
  const result = await interviewService.deleteInterview(
    req.user.id,
    req.validated.params.id
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Interview deleted successfully",
    data: result,
  });
});

export const addRound = asyncHandler(async (req, res) => {
  const interview = await interviewService.addRound(
    req.user.id,
    req.validated.params.id,
    req.validated.body
  );

  return sendSuccess(res, {
    statusCode: 201,
    message: "Interview round added successfully",
    data: interview,
  });
});

export const updateRound = asyncHandler(async (req, res) => {
  const interview = await interviewService.updateRound(
    req.user.id,
    req.validated.params.id,
    req.validated.params.roundId,
    req.validated.body
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Interview round updated successfully",
    data: interview,
  });
});

export const deleteRound = asyncHandler(async (req, res) => {
  const interview = await interviewService.deleteRound(
    req.user.id,
    req.validated.params.id,
    req.validated.params.roundId
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Interview round deleted successfully",
    data: interview,
  });
});

export const addQuestion = asyncHandler(async (req, res) => {
  const round = await interviewService.addQuestion(
    req.user.id,
    req.validated.params.id,
    req.validated.params.roundId,
    req.validated.body
  );

  return sendSuccess(res, {
    statusCode: 201,
    message: "Preparation question added successfully",
    data: round,
  });
});

export const updateQuestion = asyncHandler(async (req, res) => {
  const question = await interviewService.updateQuestion(
    req.user.id,
    req.validated.params.id,
    req.validated.params.roundId,
    req.validated.params.questionId,
    req.validated.body
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Preparation question updated successfully",
    data: question,
  });
});

export const getPreparationProgress = asyncHandler(async (req, res) => {
  const progress = await interviewService.getPreparationProgress(
    req.user.id,
    req.validated.params.id
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Interview preparation progress retrieved successfully",
    data: progress,
  });
});
