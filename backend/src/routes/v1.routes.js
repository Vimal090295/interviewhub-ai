import express from "express";

import authRoutes from "../modules/auth/auth.routes.js";
import userRoutes from "../modules/users/user.routes.js";
import applicationRoutes from "../modules/applications/application.routes.js";
import resumeRoutes from "../modules/resumes/resume.routes.js";
import interviewRoutes from "../modules/interviews/interview.routes.js";
import interviewPrepRoutes from "../modules/interview-prep/interview-prep.routes.js";
import aiRoutes from "../modules/ai/ai.routes.js";
import knowledgeBaseRoutes from "../modules/knowledge-base/knowledge-base.routes.js";
import conversationRoutes from "../modules/ai/conversations/conversation.routes.js";
import agentRoutes from "../modules/ai/agents/agent.routes.js";
import careerWorkflowRoutes from "../modules/ai/workflows/career-workflow.routes.js";
import aiObservabilityRoutes from "../modules/ai/observability/ai-observability.routes.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/applications", applicationRoutes);
router.use("/resumes", resumeRoutes);
router.use("/interviews", interviewRoutes);
router.use("/interview-prep", interviewPrepRoutes);
router.use("/ai", aiRoutes);
router.use("/knowledge-base", knowledgeBaseRoutes);
router.use("/ai/conversations", conversationRoutes);
router.use("/ai/agent", agentRoutes);
router.use("/ai/workflows",careerWorkflowRoutes);
router.use("/ai/observability", aiObservabilityRoutes);

export default router;