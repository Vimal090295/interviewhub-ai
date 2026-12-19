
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

import {
  startMockInterviewSchema,
  mockInterviewIdSchema,
  submitMockAnswerSchema,
} from "./mock-interview/mock-interview.validation.js";

import {
  startMockInterview,
  getMockInterviews,
  getMockInterview,
  submitMockAnswer,
  pauseMockInterview,
  resumeMockInterview,
  completeMockInterview,
  getMockInterviewReport,
} from "./mock-interview/mock-interview.controller.js";


import {
  coachOverviewSchema,
  coachSkillsSchema,
  coachRecommendationsSchema,
  coachHistorySchema,
} from "./coach/coach.validation.js";

import {
  getCoachOverview,
  getCoachSkills,
  getCoachRecommendations,
  getCoachHistory,
} from "./coach/coach.controller.js";


import {
  generateStudyPlanSchema,
  studyPlanIdSchema,
  updateStudyTaskSchema,
  updateStudyPlanStatusSchema,
} from "./study-plans/study-plan.validation.js";

import {
  generateStudyPlan,
  getStudyPlans,
  getStudyPlan,
  updateStudyTask,
  updateStudyPlanStatus,
  deleteStudyPlan,
} from "./study-plans/study-plan.controller.js";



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

const mockInterviewLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 15,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many mock interview requests. Please try again later.",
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

router.post(
  "/mock-interviews",
  mockInterviewLimiter,
  validateMiddleware(startMockInterviewSchema),
  startMockInterview
);

router.get(
  "/mock-interviews",
  getMockInterviews
);

router.get(
  "/mock-interviews/:sessionId",
  validateMiddleware(mockInterviewIdSchema),
  getMockInterview
);

router.post(
  "/mock-interviews/:sessionId/answer",
  mockInterviewLimiter,
  validateMiddleware(submitMockAnswerSchema),
  submitMockAnswer
);

router.patch(
  "/mock-interviews/:sessionId/pause",
  validateMiddleware(mockInterviewIdSchema),
  pauseMockInterview
);

router.patch(
  "/mock-interviews/:sessionId/resume",
  validateMiddleware(mockInterviewIdSchema),
  resumeMockInterview
);

router.post(
  "/mock-interviews/:sessionId/complete",
  validateMiddleware(mockInterviewIdSchema),
  completeMockInterview
);

router.get(
  "/mock-interviews/:sessionId/report",
  validateMiddleware(mockInterviewIdSchema),
  getMockInterviewReport
);


router.get(
  "/coach/overview",
  validateMiddleware(coachOverviewSchema),
  getCoachOverview
);

router.get(
  "/coach/skills",
  validateMiddleware(coachSkillsSchema),
  getCoachSkills
);

router.get(
  "/coach/recommendations",
  validateMiddleware(coachRecommendationsSchema),
  getCoachRecommendations
);

router.get(
  "/coach/history",
  validateMiddleware(coachHistorySchema),
  getCoachHistory
);


router.post(
  "/study-plans/generate",
  validateMiddleware(generateStudyPlanSchema),
  generateStudyPlan
);

router.get(
  "/study-plans",
  getStudyPlans
);

router.get(
  "/study-plans/:planId",
  validateMiddleware(studyPlanIdSchema),
  getStudyPlan
);

router.patch(
  "/study-plans/:planId/tasks/:taskId",
  validateMiddleware(updateStudyTaskSchema),
  updateStudyTask
);

router.patch(
  "/study-plans/:planId/status",
  validateMiddleware(updateStudyPlanStatusSchema),
  updateStudyPlanStatus
);

router.delete(
  "/study-plans/:planId",
  validateMiddleware(studyPlanIdSchema),
  deleteStudyPlan
);



export default router;
