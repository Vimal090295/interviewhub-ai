import { Router } from "express";

import authMiddleware from
  "../../../../middleware/auth.middleware.js";

import validate from
  "../../../../middleware/validate.middleware.js";

import { z } from "zod";

import { actionIdSchema } from "./action.validation.js";

import * as controller from "./action.controller.js";

const router = Router();

router.use(authMiddleware);

const actionListSchema = z.object({
  query: z.object({
    status: z.enum([
      "pending",
      "approved",
      "rejected",
      "expired",
      "executing",
      "executed",
      "failed",
    ]).optional(),
  }).strict(),
});

router.get(
  "/",
  validate(actionListSchema),
  controller.getMyActions
);

router.post(
  "/:actionId/approve",
  validate(actionIdSchema),
  controller.approveAction
);

router.post(
  "/:actionId/reject",
  validate(actionIdSchema),
  controller.rejectAction
);

router.post(
  "/:actionId/retry",
  validate(actionIdSchema),
  controller.retryApprovedAction
);

export default router;