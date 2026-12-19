
import { z } from "zod";

const objectIdSchema = z.string().regex(
  /^[0-9a-fA-F]{24}$/,
  "Invalid ID"
);

export const startMockInterviewSchema = z.object({
  body: z.object({
    questionSetId: objectIdSchema,
    difficulty: z.enum([
      "beginner",
      "intermediate",
      "advanced",
      "expert",
    ]).optional(),
  }).strict(),
});

export const mockInterviewIdSchema = z.object({
  params: z.object({
    sessionId: objectIdSchema,
  }).strict(),
});

export const submitMockAnswerSchema = z.object({
  params: z.object({
    sessionId: objectIdSchema,
  }).strict(),
  body: z.object({
    answer: z.string().trim().min(20).max(10000),
  }).strict(),
});
