
import asyncHandler from "../../../utils/asyncHandler.js";
import { sendSuccess } from "../../../utils/apiResponse.js";

import evaluationService from "./answer-evaluation.service.js";

export const evaluateInterviewAnswer = asyncHandler(
  async (req, res) => {
    const result = await evaluationService.evaluateAnswer({
      setId: req.validated.params.setId,
      questionId: req.validated.params.questionId,
      userId: req.user.id,
      candidateAnswer: req.validated.body.answer,
    });

    return sendSuccess(res, {
      statusCode: 201,
      message: "Interview answer evaluated successfully",
      data: result,
    });
  }
);

export const getAnswerEvaluationHistory = asyncHandler(
  async (req, res) => {
    const result = await evaluationService.getEvaluationHistory({
      setId: req.validated.params.setId,
      questionId: req.validated.params.questionId,
      userId: req.user.id,
    });

    return sendSuccess(res, {
      message: "Answer evaluation history retrieved successfully",
      data: result,
    });
  }
);

export const getAnswerEvaluation = asyncHandler(
  async (req, res) => {
    const result = await evaluationService.getEvaluation({
      evaluationId: req.validated.params.evaluationId,
      userId: req.user.id,
    });

    return sendSuccess(res, {
      message: "Answer evaluation retrieved successfully",
      data: result,
    });
  }
);
