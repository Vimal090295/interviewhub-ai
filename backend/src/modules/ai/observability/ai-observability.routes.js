import { Router } from "express";
import authMiddleware from "../../../middleware/auth.middleware.js";
import validate from "../../../middleware/validate.middleware.js";

import {
  usageSummarySchema,
} from "./ai-observability.validation.js";

import {
  getMyAIUsageSummary,
  getMyRecentAIUsage,
} from "./ai-observability.controller.js";

const router = Router();

router.use(authMiddleware);

router.get(
  "/summary",
  validate(usageSummarySchema),
  getMyAIUsageSummary
);

router.get("/recent", getMyRecentAIUsage);

export default router;