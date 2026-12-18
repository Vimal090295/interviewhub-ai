
import { z } from "zod";

export const evaluateAnswerSchema = z.object({
  params: z.object({
    setId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid set ID"),
    questionId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid question ID"),
  }),

  body: z.object({
    answer: z
      .string()
      .trim()
      .min(20, "Please provide a more detailed answer")
      .max(10000, "Answer cannot exceed 10000 characters"),
  }).strict(),
});

export const evaluationHistorySchema = z.object({
  params: z.object({
    setId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid set ID"),
    questionId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid question ID"),
  }),
});

export const evaluationIdSchema = z.object({
  params: z.object({
    evaluationId: z
      .string()
      .regex(/^[a-f\d]{24}$/i, "Invalid evaluation ID"),
  }),
});
