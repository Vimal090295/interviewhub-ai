
import { z } from "zod";

const periodSchema = z.enum(["7d", "30d", "90d", "all"])
  .default("30d");

export const coachOverviewSchema = z.object({
  query: z.object({
    period: periodSchema,
  }).strict(),
});

export const coachSkillsSchema = z.object({
  query: z.object({
    period: periodSchema,
  }).strict(),
});

export const coachRecommendationsSchema = z.object({
  query: z.object({
    period: periodSchema,
  }).strict(),
});

export const coachHistorySchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(10),
    period: periodSchema,
  }).strict(),
});
