import express from "express";

import authController from "./controllers/auth.controller.js";

import authMiddleware from "../../middleware/auth.middleware.js";
import validate from "../../middleware/validate.middleware.js";

import {
  registerSchema,
  loginSchema,
  changePasswordSchema,
} from "./auth.validation.js";

const router = express.Router();

// Public routes
router.post(
  "/register",
  validate(registerSchema),
  authController.register
);

router.post(
  "/login",
  validate(loginSchema),
  authController.login
);

// Refresh uses the HttpOnly refresh cookie.
// It is deliberately not protected by the access-token middleware.
router.post(
  "/refresh",
  authController.refresh
);

// Protected routes
router.get(
  "/me",
  authMiddleware,
  authController.getMe
);

router.post(
  "/logout",
  authMiddleware,
  authController.logout
);

router.patch(
  "/change-password",
  authMiddleware,
  validate(changePasswordSchema),
  authController.changePassword
);

export default router;