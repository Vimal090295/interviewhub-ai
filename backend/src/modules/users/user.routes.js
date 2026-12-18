
import express from "express";

import authMiddleware from "../../middleware/auth.middleware.js";
import validate from "../../middleware/validate.middleware.js";

import userController from "./user.controller.js";

import {
  updateProfileSchema,
  updateSettingsSchema,
} from "./user.validation.js";

const router = express.Router();

// Every user endpoint requires authentication.
router.use(authMiddleware);

// Profile
router.get("/me", userController.getProfile);

router.patch(
  "/me",
  validate(updateProfileSchema),
  userController.updateProfile
);

// Settings
router.get(
  "/me/settings",
  userController.getSettings
);

router.patch(
  "/me/settings",
  validate(updateSettingsSchema),
  userController.updateSettings
);

export default router;
