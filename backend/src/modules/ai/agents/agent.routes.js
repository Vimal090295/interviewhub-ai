import { Router } from "express";

import authMiddleware from
  "../../../middleware/auth.middleware.js";

import validate from
  "../../../middleware/validate.middleware.js";

import { runAgentSchema } from "./agent.validation.js";
import { executeAgent } from "./agent.controller.js";
import actionRoutes from "./actions/action.routes.js";

const router = Router();

router.use(authMiddleware);
router.use("/actions", actionRoutes);

router.post(
  "/run",
  validate(runAgentSchema),
  executeAgent
);

router.post(
  "/run",
  authMiddleware,
  validate(agentRunSchema),
  runAgent
);

export default router;