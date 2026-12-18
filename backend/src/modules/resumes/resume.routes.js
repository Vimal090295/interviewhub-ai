
import { Router } from "express";

import authMiddleware from "../../middleware/auth.middleware.js";
import validateMiddleware from "../../middleware/validate.middleware.js";

import uploadResumeFile from "./resume.upload.middleware.js";

import {
  resumeIdSchema,
  resumeListSchema,
} from "./resume.validation.js";

import {
  uploadResume,
  getResumes,
  getResumeById,
  downloadResume,
  setPrimaryResume,
  deleteResume,
} from "./resume.controller.js";

const router = Router();

// All resume operations require authentication.
router.use(authMiddleware);

router.post(
  "/",
  uploadResumeFile,
  uploadResume
);

router.get(
  "/",
  validateMiddleware(resumeListSchema),
  getResumes
);

// Keep specific routes before the general /:id route.
router.get(
  "/:id/download",
  validateMiddleware(resumeIdSchema),
  downloadResume
);

router.patch(
  "/:id/primary",
  validateMiddleware(resumeIdSchema),
  setPrimaryResume
);

router.get(
  "/:id",
  validateMiddleware(resumeIdSchema),
  getResumeById
);

router.delete(
  "/:id",
  validateMiddleware(resumeIdSchema),
  deleteResume
);

export default router;
