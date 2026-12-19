import { Router } from "express";

import authMiddleware from "../../../middleware/auth.middleware.js";
import validate from "../../../middleware/validate.middleware.js";

import {
  createCareerWorkflowSchema,
  workflowIdSchema,
} from "./career-workflow.validation.js";

import {
  createWorkflow,
  getWorkflow,
  getMyWorkflows,
  retryWorkflow,
} from "./career-workflow.controller.js";

const router = Router();

router.use(authMiddleware);

router.post(
  "/",
  validate(createCareerWorkflowSchema),
  createWorkflow
);

router.post(
  "/:workflowId/retry",
  validate(workflowIdSchema),
  retryWorkflow
);

router.get(
  "/",
  getMyWorkflows
);

router.get(
  "/:workflowId",
  validate(workflowIdSchema),
  getWorkflow
);

export default router;