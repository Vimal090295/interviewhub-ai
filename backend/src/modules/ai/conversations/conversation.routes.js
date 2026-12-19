import { Router } from "express";

import authMiddleware from
  "../../../middleware/auth.middleware.js";

import validate from
  "../../../middleware/validate.middleware.js";

import * as controller from "./conversation.controller.js";

import {
  createConversationSchema,
  conversationIdSchema,
  sendMessageSchema,
  updateConversationSchema,
} from "./conversation.validation.js";

const router = Router();

router.use(authMiddleware);

// Create and list conversations
router.post(
  "/",
  validate(createConversationSchema),
  controller.createConversation
);

router.get("/", controller.getConversations);

// Send a message
router.post(
  "/:conversationId/messages",
  validate(sendMessageSchema),
  controller.sendMessage
);

// Update, retrieve and delete
router.patch(
  "/:conversationId",
  validate(updateConversationSchema),
  controller.updateConversation
);

router.get(
  "/:conversationId",
  validate(conversationIdSchema),
  controller.getConversation
);

router.delete(
  "/:conversationId",
  validate(conversationIdSchema),
  controller.deleteConversation
);

export default router;