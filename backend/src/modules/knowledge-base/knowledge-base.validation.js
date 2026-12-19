
import { z } from "zod";

const objectIdSchema = z.string().regex(
  /^[0-9a-fA-F]{24}$/,
  "Invalid document ID"
);

export const ingestKnowledgeSchema = z.object({
  body: z.object({
    title: z.string().trim().min(2).max(200),
    content: z.string().trim().min(100).max(100000),
  }).strict(),
});

export const deleteKnowledgeSchema = z.object({
  params: z.object({
    documentId: objectIdSchema,
  }).strict(),
});

export const queryKnowledgeSchema = z.object({
  body: z.object({
    question: z.string().trim().min(3).max(4000),
    documentIds: z.array(objectIdSchema).max(20).optional(),
  }).strict(),
});
