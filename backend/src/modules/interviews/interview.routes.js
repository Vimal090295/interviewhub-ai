import express from "express";
import authMiddleware from "../../middleware/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);

// GET    /api/v1/interviews
// POST   /api/v1/interviews
// PATCH  /api/v1/interviews/:id
// DELETE /api/v1/interviews/:id
// GET    /api/v1/questions
// PATCH  /api/v1/questions/:id/progress
// GET    /api/v1/study-progress

export default router;
