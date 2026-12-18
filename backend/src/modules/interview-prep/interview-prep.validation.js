
import { z } from "zod";

const categories = [
  "javascript",
  "typescript",
  "react",
  "nodejs",
  "express",
  "mongodb",
  "sql",
  "system-design",
  "html-css",
  "general",
];

const difficulties = [
  "beginner",
  "intermediate",
  "advanced",
  "expert",
];

const statuses = [
  "not_started",
  "in_progress",
  "completed",
];

const questionIdParams = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid question ID"),
});

export const questionIdSchema = z.object({
  params: questionIdParams,
});

export const listQuestionsSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    search: z.string().trim().max(100).optional(),
    category: z.enum(categories).optional(),
    difficulty: z.enum(difficulties).optional(),
    status: z.enum(statuses).optional(),
    sortBy: z.enum(["createdAt", "question", "difficulty"])
      .default("createdAt"),
    sortOrder: z.enum(["asc", "desc"]).default("desc"),
  }).strict(),
});

export const updateQuestionProgressSchema = z.object({
  params: questionIdParams,
  body: z.object({
    status: z.enum(statuses).optional(),
    notes: z.string().trim().max(5000).optional(),
    confidence: z.number().int().min(1).max(5).nullable().optional(),
  }).strict().refine(
    (body) => Object.keys(body).length > 0,
    { message: "At least one progress field is required" }
  ),
});
