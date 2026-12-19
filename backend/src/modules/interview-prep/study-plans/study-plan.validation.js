
import { z } from "zod";

const objectIdSchema = z.string().regex(
  /^[0-9a-fA-F]{24}$/,
  "Invalid ID"
);

const periodSchema = z.enum(["7d", "30d", "90d", "all"])
  .default("90d");

export const generateStudyPlanSchema = z.object({
  body: z.object({
    targetRole: z.string().trim().min(2).max(150),
    goal: z.string().trim().min(10).max(1000),

    durationDays: z.coerce.number()
      .int()
      .min(7)
      .max(30)
      .default(14),

    dailyStudyMinutes: z.coerce.number()
      .int()
      .min(15)
      .max(240)
      .default(60),

    includeWeekends: z.boolean().default(true),

    focusTopics: z.array(
      z.string().trim().min(2).max(100)
    ).max(20).default([]),

    period: periodSchema,
  }).strict(),
});

export const studyPlanIdSchema = z.object({
  params: z.object({
    planId: objectIdSchema,
  }).strict(),
});

export const updateStudyTaskSchema = z.object({
  params: z.object({
    planId: objectIdSchema,
    taskId: objectIdSchema,
  }).strict(),

  body: z.object({
    status: z.enum([
      "not_started",
      "in_progress",
      "completed",
    ]),

    notes: z.string().trim().max(2000).optional(),
  }).strict(),
});

export const updateStudyPlanStatusSchema = z.object({
  params: z.object({
    planId: objectIdSchema,
  }).strict(),

  body: z.object({
    status: z.enum(["active", "paused"]),
  }).strict(),
});
