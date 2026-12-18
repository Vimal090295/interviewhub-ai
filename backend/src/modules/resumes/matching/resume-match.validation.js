
import { z } from "zod";

export const resumeMatchParamsSchema = z.object({
  params: z.object({
    resumeId: z
      .string()
      .regex(/^[a-f\d]{24}$/i, "Invalid resume ID"),
  }),
});

export const resumeMatchDetailParamsSchema = z.object({
  params: z.object({
    resumeId: z
      .string()
      .regex(/^[a-f\d]{24}$/i, "Invalid resume ID"),

    matchId: z
      .string()
      .regex(/^[a-f\d]{24}$/i, "Invalid match ID"),
  }),
});

export const createResumeMatchSchema = z.object({
  params: z.object({
    resumeId: z
      .string()
      .regex(/^[a-f\d]{24}$/i, "Invalid resume ID"),
  }),

  body: z.object({
    jobDescription: z
      .string()
      .trim()
      .min(100, "Job description must contain at least 100 characters")
      .max(20000, "Job description cannot exceed 20000 characters"),
  }).strict(),
});
