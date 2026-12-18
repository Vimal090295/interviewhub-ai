
import { z } from "zod";

export const generateQuestionsSchema = z.object({
  body: z.object({
    resumeId: z
      .string()
      .regex(/^[a-f\d]{24}$/i, "Invalid resume ID"),

    matchId: z
      .string()
      .regex(/^[a-f\d]{24}$/i, "Invalid match ID"),

    questionCount: z
      .number()
      .int()
      .min(5)
      .max(20)
      .default(10),

    difficulty: z
      .enum([
        "beginner",
        "intermediate",
        "advanced",
        "expert",
      ])
      .default("advanced"),

    includeBehavioral: z.boolean().default(true),
  }).strict(),
});

export const generatedSetParamsSchema = z.object({
  params: z.object({
    setId: z
      .string()
      .regex(/^[a-f\d]{24}$/i, "Invalid question set ID"),
  }),
});
