import express from "express";
import authMiddleware from "../../middleware/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);

// GET    /api/v1/resumes
// POST   /api/v1/resumes
// GET    /api/v1/resumes/:id
// DELETE /api/v1/resumes/:id
// POST   /api/v1/resumes/:id/analyze
// PATCH  /api/v1/resumes/:id/primary

export default router;