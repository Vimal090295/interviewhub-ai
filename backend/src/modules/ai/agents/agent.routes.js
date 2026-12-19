import { Router } from "express";

import authMiddleware from
  "../../../middleware/auth.middleware.js";

import validate from
  "../../../middleware/validate.middleware.js";

import { runAgentSchema } from "./agent.validation.js";
import { executeAgent } from "./agent.controller.js";

const router = Router();

router.use(authMiddleware);

router.post(
  "/run",
  validate(runAgentSchema),
  executeAgent
);

export default router;