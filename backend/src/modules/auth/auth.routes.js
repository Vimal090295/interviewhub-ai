
import express from "express";

import {
  register,
  login,
  getMe,
} from "../controllers/auth.controller.js";

import {
  registerSchema,
  loginSchema,
} from "../validators/auth.validation.js";

import validate from "../../../middleware/validate.middleware.js";
import authMiddleware from "../../../middleware/auth.middleware.js";
import asyncHandler from "../../../utils/asyncHandler.js";

const router = express.Router();

router.post(
  "/register",
  validate(registerSchema),
  asyncHandler(register)
);

router.post(
  "/login",
  validate(loginSchema),
  asyncHandler(login)
);

router.get(
  "/me",
  authMiddleware,
  asyncHandler(getMe)
);

export default router;
