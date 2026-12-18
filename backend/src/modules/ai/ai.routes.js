import express from "express";
import authMiddleware from "../../middleware/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);

// GET    /api/v1/ai/conversations
// POST   /api/v1/ai/conversations
// GET    /api/v1/ai/conversations/:id
// POST   /api/v1/ai/conversations/:id/messages
// DELETE /api/v1/ai/conversations/:id

export default router;
