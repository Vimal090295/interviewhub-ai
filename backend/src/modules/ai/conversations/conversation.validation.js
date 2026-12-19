import { z } from "zod";

const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/);

export const createConversationSchema = z.object({
  body: z.object({
    title: z.string().trim().min(1).max(200).optional(),
    documentIds: z.array(objectId).max(20).optional(),
  }).strict(),
});

export const conversationIdSchema = z.object({
  params: z.object({
    conversationId: objectId,
  }).strict(),
});

export const sendMessageSchema = z.object({
  params: z.object({
    conversationId: objectId,
  }).strict(),

  body: z.object({
    message: z.string().trim().min(3).max(10000),
    documentIds: z.array(objectId).max(20).optional(),
  }).strict(),
});

export const updateConversationSchema = z.object({
  params: z.object({
    conversationId: objectId,
  }).strict(),

  body: z.object({
    title: z.string().trim().min(1).max(200).optional(),
    documentIds: z.array(objectId).max(20).optional(),
    status: z.enum(["active", "archived"]).optional(),
  }).strict().refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required"
  ),
});