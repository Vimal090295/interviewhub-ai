
import { z } from "zod";

export const testAIRequestSchema = z.object({
  body: z.object({
    prompt: z.string().trim().min(5).max(4000),
  }).strict(),
});

export const structuredAITestSchema = z.object({
  body: z.object({
    topic: z.string().trim().min(3).max(200),
    difficulty: z.enum([
      "beginner",
      "intermediate",
      "advanced",
      "expert",
    ]).default("intermediate"),
  }).strict(),
});
