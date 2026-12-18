import { Router } from "express";

import authMiddleware from "../../middleware/auth.middleware.js";
import validateMiddleware from "../../middleware/validate.middleware.js";

import {
  createInterviewSchema,
  updateInterviewSchema,
  interviewIdSchema,
  listInterviewsSchema,
  createRoundSchema,
  updateRoundSchema,
  nestedInterviewIdSchema,
  addQuestionSchema,
  updateQuestionSchema,
} from "./interview.validation.js";

import {
  createInterview,
  getInterviews,
  getInterviewById,
  updateInterview,
  deleteInterview,
  addRound,
  updateRound,
  deleteRound,
  addQuestion,
  updateQuestion,
  getPreparationProgress,
} from "./interview.controller.js";

const router = Router();

router.use(authMiddleware);

router.post(
  "/",
  validateMiddleware(createInterviewSchema),
  createInterview
);

router.get(
  "/",
  validateMiddleware(listInterviewsSchema),
  getInterviews
);

// Nested routes must be registered before the general /:id route.
router.post(
  "/:id/rounds",
  validateMiddleware(createRoundSchema),
  addRound
);

router.patch(
  "/:id/rounds/:roundId",
  validateMiddleware(updateRoundSchema),
  updateRound
);

router.delete(
  "/:id/rounds/:roundId",
  validateMiddleware(nestedInterviewIdSchema),
  deleteRound
);

router.post(
  "/:id/rounds/:roundId/questions",
  validateMiddleware(addQuestionSchema),
  addQuestion
);

router.patch(
  "/:id/rounds/:roundId/questions/:questionId",
  validateMiddleware(updateQuestionSchema),
  updateQuestion
);

router.get(
  "/:id/progress",
  validateMiddleware(interviewIdSchema),
  getPreparationProgress
);

router.get(
  "/:id",
  validateMiddleware(interviewIdSchema),
  getInterviewById
);

router.patch(
  "/:id",
  validateMiddleware(updateInterviewSchema),
  updateInterview
);

router.delete(
  "/:id",
  validateMiddleware(interviewIdSchema),
  deleteInterview
);

export default router;
