
import { Router } from "express";
import { rateLimit } from "express-rate-limit";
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

import {
  evaluateAnswerSchema,
  evaluationHistorySchema,
  evaluationIdSchema,
} from "./ai-evaluation/answer-evaluation.validation.js";

import {
  evaluateInterviewAnswer,
  getAnswerEvaluationHistory,
  getAnswerEvaluation,
} from "./ai-evaluation/answer-evaluation.controller.js";

const router = Router();

const evaluationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many answer evaluation requests. Please try again later.",
  },
});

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


router.post(
  "/generated/:setId/questions/:questionId/evaluate",
  evaluationLimiter,
  validateMiddleware(evaluateAnswerSchema),
  evaluateInterviewAnswer
);

router.get(
  "/generated/:setId/questions/:questionId/evaluations",
  validateMiddleware(evaluationHistorySchema),
  getAnswerEvaluationHistory
);

router.get(
  "/evaluations/:evaluationId",
  validateMiddleware(evaluationIdSchema),
  getAnswerEvaluation
);


export default router;
