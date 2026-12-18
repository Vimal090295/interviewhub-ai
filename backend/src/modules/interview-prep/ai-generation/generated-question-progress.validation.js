import { z } from "zod";

export const generatedQuestionProgressSchema = z.object({
  params: z.object({
    setId: z.string().regex(/^[a-f\d]{24}$/i),
    questionId: z.string().regex(/^[a-f\d]{24}$/i),
  }),

  body: z.object({
    status: z.enum([
      "not_started",
      "in_progress",
      "completed",
    ]).optional(),

    notes: z.string().max(5000).optional(),

    confidence: z.number().int().min(1).max(5).nullable().optional(),
  }).strict().refine(
    (body) => Object.keys(body).length > 0,
    "At least one progress field is required"
  ),
});
