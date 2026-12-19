
import { Router } from "express";
import { rateLimit } from "express-rate-limit";

import authMiddleware from "../../middleware/auth.middleware.js";
import validateMiddleware from "../../middleware/validate.middleware.js";

import {
  ingestKnowledgeSchema,
  deleteKnowledgeSchema,
  queryKnowledgeSchema,
} from "./knowledge-base.validation.js";

import {
  ingestKnowledgeDocument,
  getKnowledgeDocuments,
  deleteKnowledgeDocument,
  askKnowledgeBase,
} from "./knowledge-base.controller.js";

const router = Router();

const ingestionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

const queryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

router.use(authMiddleware);

router.post(
  "/documents/text",
  ingestionLimiter,
  validateMiddleware(ingestKnowledgeSchema),
  ingestKnowledgeDocument
);

router.get("/documents", getKnowledgeDocuments);

router.delete(
  "/documents/:documentId",
  validateMiddleware(deleteKnowledgeSchema),
  deleteKnowledgeDocument
);

router.post(
  "/query",
  queryLimiter,
  validateMiddleware(queryKnowledgeSchema),
  askKnowledgeBase
);

export default router;
