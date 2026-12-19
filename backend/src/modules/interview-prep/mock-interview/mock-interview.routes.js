import { Router } from "express";
import authMiddleware from "../../../middleware/auth.middleware.js";
import validateMiddleware from "../../../middleware/validate.middleware.js";
import {
  createMockInterviewSchema,
  mockInterviewIdSchema,
  submitMockAnswerSchema,
  listMockInterviewsSchema,
} from "./mock-interview.validation.js";
import {
  createMockInterview,
  getMockInterviews,
  getMockInterviewById,
  startMockInterview,
  submitMockInterviewAnswer,
  completeMockInterview,
  cancelMockInterview,
  deleteMockInterview,
} from "./mock-interview.controller.js";

const router = Router();

router.use(authMiddleware);

router.post(
  "/",
  validateMiddleware(createMockInterviewSchema),
  createMockInterview
);

router.get(
  "/",
  validateMiddleware(listMockInterviewsSchema),
  getMockInterviews
);

router.get(
  "/:id",
  validateMiddleware(mockInterviewIdSchema),
  getMockInterviewById
);

router.post(
  "/:id/start",
  validateMiddleware(mockInterviewIdSchema),
  startMockInterview
);

router.post(
  "/:id/answer",
  validateMiddleware(submitMockAnswerSchema),
  submitMockInterviewAnswer
);

router.post(
  "/:id/complete",
  validateMiddleware(mockInterviewIdSchema),
  completeMockInterview
);

router.post(
  "/:id/cancel",
  validateMiddleware(mockInterviewIdSchema),
  cancelMockInterview
);

router.delete(
  "/:id",
  validateMiddleware(mockInterviewIdSchema),
  deleteMockInterview
);

export default router;
