
import { Router } from "express";

import authMiddleware from "../../middleware/auth.middleware.js";
import validateMiddleware from "../../middleware/validate.middleware.js";

import {
  listQuestionsSchema,
  questionIdSchema,
  updateQuestionProgressSchema,
} from "./interview-prep.validation.js";

import {
  getQuestions,
  getQuestionById,
  getQuestionProgress,
  updateQuestionProgress,
  getProgressSummary,
} from "./interview-prep.controller.js";


import {
  generateQuestionsSchema,
  generatedSetParamsSchema,
} from "./ai-generation/question-generation.validation.js";

import {
  generatedQuestionProgressSchema,
} from "./ai-generation/generated-question-progress.validation.js";

import {
  generateInterviewQuestions,
  getGeneratedQuestionSets,
  getGeneratedQuestionSet,
  updateGeneratedQuestionProgress,
} from "./ai-generation/question-generation.controller.js";


const router = Router();

router.use(authMiddleware);

router.get(
  "/questions",
  validateMiddleware(listQuestionsSchema),
  getQuestions
);

router.get(
  "/progress",
  getProgressSummary
);

router.get(
  "/questions/:id/progress",
  validateMiddleware(questionIdSchema),
  getQuestionProgress
);

router.patch(
  "/questions/:id/progress",
  validateMiddleware(updateQuestionProgressSchema),
  updateQuestionProgress
);

router.get(
  "/questions/:id",
  validateMiddleware(questionIdSchema),
  getQuestionById
);


router.post(
  "/generate",
  validateMiddleware(generateQuestionsSchema),
  generateInterviewQuestions
);

router.get(
  "/generated",
  getGeneratedQuestionSets
);

router.get(
  "/generated/:setId",
  validateMiddleware(generatedSetParamsSchema),
  getGeneratedQuestionSet
);

router.patch(
  "/generated/:setId/questions/:questionId",
  validateMiddleware(generatedQuestionProgressSchema),
  updateGeneratedQuestionProgress
);


export default router;
