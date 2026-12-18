import { Router } from "express";

import authMiddleware from "../../middleware/auth.middleware.js";
import validateMiddleware from "../../middleware/validate.middleware.js";

import {
  createApplicationSchema,
  updateApplicationSchema,
  applicationIdSchema,
  listApplicationsSchema,
} from "./application.validation.js";

import {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
} from "./application.controller.js";

const router = Router();

// All application endpoints require authentication.
router.use(authMiddleware);

router.post(
  "/",
  validateMiddleware(createApplicationSchema),
  createApplication
);

router.get(
  "/",
  validateMiddleware(listApplicationsSchema),
  getApplications
);

router.get(
  "/:id",
  validateMiddleware(applicationIdSchema),
  getApplicationById
);

router.patch(
  "/:id",
  validateMiddleware(updateApplicationSchema),
  updateApplication
);

router.delete(
  "/:id",
  validateMiddleware(applicationIdSchema),
  deleteApplication
);

export default router;