
import asyncHandler from "../../../utils/asyncHandler.js";
import { sendSuccess } from "../../../utils/apiResponse.js";

import questionGenerationService from
  "./question-generation.service.js";

export const generateInterviewQuestions = asyncHandler(
  async (req, res) => {
    const result =
      await questionGenerationService.generateQuestions({
        userId: req.user.id,
        ...req.validated.body,
      });

    return sendSuccess(res, {
      statusCode: 201,
      message: "Personalized interview questions generated",
      data: result,
    });
  }
);

export const getGeneratedQuestionSets = asyncHandler(
  async (req, res) => {
    const result =
      await questionGenerationService.getQuestionSets({
        userId: req.user.id,
      });

    return sendSuccess(res, {
      message: "Generated question sets retrieved",
      data: result,
    });
  }
);

export const getGeneratedQuestionSet = asyncHandler(
  async (req, res) => {
    const result =
      await questionGenerationService.getQuestionSet({
        setId: req.validated.params.setId,
        userId: req.user.id,
      });

    return sendSuccess(res, {
      message: "Generated question set retrieved",
      data: result,
    });
  }
);

export const updateGeneratedQuestionProgress = asyncHandler(
  async (req, res) => {
    const result =
      await questionGenerationService.updateQuestionProgress({
        setId: req.validated.params.setId,
        questionId: req.validated.params.questionId,
        userId: req.user.id,
        updates: req.validated.body,
      });

    return sendSuccess(res, {
      message: "Question progress updated",
      data: result,
    });
  }
);
