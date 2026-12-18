import express from "express";
import authMiddleware from "../../middleware/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);

// GET    /api/v1/applications
// POST   /api/v1/applications
// GET    /api/v1/applications/:id
// PATCH  /api/v1/applications/:id
// DELETE /api/v1/applications/:id

export default router;