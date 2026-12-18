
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

import {
  resumeIdParamsSchema,
} from "./analysis/resume-analysis.validation.js";

import {
  startResumeAnalysis,
  getLatestResumeAnalysis,
  getResumeAnalysisHistory,
} from "./analysis/resume-analysis.controller.js";

import {
  resumeMatchParamsSchema,
  resumeMatchDetailParamsSchema,
  createResumeMatchSchema,
} from "./matching/resume-match.validation.js";

import {
  createResumeMatch,
  getResumeMatchHistory,
  getResumeMatchById,
} from "./matching/resume-match.controller.js";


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

router.post(
  "/:resumeId/analyze",
  validateMiddleware(resumeIdParamsSchema),
  startResumeAnalysis
);

router.get(
  "/:resumeId/analysis",
  validateMiddleware(resumeIdParamsSchema),
  getLatestResumeAnalysis
);

router.get(
  "/:resumeId/analyses",
  validateMiddleware(resumeIdParamsSchema),
  getResumeAnalysisHistory
);


router.post(
  "/:resumeId/match",
  validateMiddleware(createResumeMatchSchema),
  createResumeMatch
);

router.get(
  "/:resumeId/matches",
  validateMiddleware(resumeMatchParamsSchema),
  getResumeMatchHistory
);

router.get(
  "/:resumeId/matches/:matchId",
  validateMiddleware(resumeMatchDetailParamsSchema),
  getResumeMatchById
);


export default router;
