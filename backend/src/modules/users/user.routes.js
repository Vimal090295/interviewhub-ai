import express from "express";
import authMiddleware from "../../middleware/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);

// GET    /api/v1/users/me
// PATCH  /api/v1/users/me
// DELETE /api/v1/users/me

export default router;