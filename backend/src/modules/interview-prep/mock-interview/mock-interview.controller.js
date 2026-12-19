
import asyncHandler from "../../../utils/asyncHandler.js";
import { sendSuccess } from "../../../utils/apiResponse.js";
import mockInterviewService from "./mock-interview.service.js";

export const startMockInterview = asyncHandler(async (req, res) => {
  const session = await mockInterviewService.startMockInterview({
    userId: req.user.id,
    questionSetId: req.validated.body.questionSetId,
    difficulty: req.validated.body.difficulty,
  });

  return sendSuccess(res, {
    statusCode: 201,
    message: "Mock interview started",
    data: session,
  });
});

export const getMockInterviews = asyncHandler(async (req, res) => {
  const sessions = await mockInterviewService.getSessions(req.user.id);

  return sendSuccess(res, {
    statusCode: 200,
    message: "Mock interviews fetched",
    data: sessions,
  });
});

export const getMockInterview = asyncHandler(async (req, res) => {
  const session = await mockInterviewService.getSession({
    sessionId: req.validated.params.sessionId,
    userId: req.user.id,
  });

  return sendSuccess(res, {
    statusCode: 200,
    message: "Mock interview fetched",
    data: session,
  });
});

export const submitMockAnswer = asyncHandler(async (req, res) => {
  const result = await mockInterviewService.submitAnswer({
    sessionId: req.validated.params.sessionId,
    userId: req.user.id,
    answer: req.validated.body.answer,
  });

  return sendSuccess(res, {
    statusCode: 200,
    message: "Answer evaluated",
    data: result,
  });
});

export const pauseMockInterview = asyncHandler(async (req, res) => {
  const session = await mockInterviewService.pauseSession({
    sessionId: req.validated.params.sessionId,
    userId: req.user.id,
  });

  return sendSuccess(res, {
    statusCode: 200,
    message: "Interview paused",
    data: session,
  });
});

export const resumeMockInterview = asyncHandler(async (req, res) => {
  const session = await mockInterviewService.resumeSession({
    sessionId: req.validated.params.sessionId,
    userId: req.user.id,
  });

  return sendSuccess(res, {
    statusCode: 200,
    message: "Interview resumed",
    data: session,
  });
});

export const completeMockInterview = asyncHandler(async (req, res) => {
  const session = await mockInterviewService.completeSession({
    sessionId: req.validated.params.sessionId,
    userId: req.user.id,
  });

  return sendSuccess(res, {
    statusCode: 200,
    message: "Interview completed",
    data: session,
  });
});

export const getMockInterviewReport = asyncHandler(async (req, res) => {
  const report = await mockInterviewService.getReport({
    sessionId: req.validated.params.sessionId,
    userId: req.user.id,
  });

  return sendSuccess(res, {
    statusCode: 200,
    message: "Interview report fetched",
    data: report,
  });
});
