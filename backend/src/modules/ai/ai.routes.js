import { Router } from "express";
import { rateLimit } from "express-rate-limit";

import authMiddleware from "../../middleware/auth.middleware.js";
import validateMiddleware from "../../middleware/validate.middleware.js";

import {
  testAIRequestSchema,
  structuredAITestSchema,
} from "./ai.validation.js";

import {
  testAI,
  testStructuredAI,
  getAIHealth,
} from "./ai.controller.js";

const router = Router();

const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many AI requests. Please try again later.",
  },
});

router.use(authMiddleware);

router.get("/health", getAIHealth);

router.post(
  "/test",
  aiLimiter,
  validateMiddleware(testAIRequestSchema),
  testAI
);

router.post(
  "/test/structured",
  aiLimiter,
  validateMiddleware(structuredAITestSchema),
  testStructuredAI
);

export default router;
