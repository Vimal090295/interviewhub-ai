
import { z } from "zod";

const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid ID");

const roundTypes = [
  "technical",
  "coding",
  "system-design",
  "managerial",
  "hr",
  "behavioral",
  "other",
];

const roundStatuses = [
  "pending",
  "scheduled",
  "completed",
  "cancelled",
];

const questionCategories = [
  "javascript",
  "react",
  "node",
  "typescript",
  "system-design",
  "behavioral",
  "database",
  "general",
  "other",
];

const questionSchema = z.object({
  question: z.string().trim().min(1).max(2000),
  category: z.enum(questionCategories).optional(),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]).optional(),
  answerNotes: z.string().trim().max(5000).optional(),
}).strict();

const roundFields = {
  name: z.string().trim().min(1).max(100),
  type: z.enum(roundTypes).optional(),
  scheduledAt: z.coerce.date().nullable().optional(),
  durationMinutes: z.coerce.number().int().min(5).max(600).optional(),
  status: z.enum(roundStatuses).optional(),
  interviewer: z.string().trim().max(150).optional(),
  meetingLink: z.string().trim().url().max(2048).or(z.literal("")).optional(),
  notes: z.string().trim().max(5000).optional(),
  feedback: z.string().trim().max(5000).optional(),
  rating: z.coerce.number().min(1).max(5).nullable().optional(),
};

const interviewFields = {
  application: objectId.nullable().optional(),
  company: z.string().trim().min(1).max(150),
  role: z.string().trim().min(1).max(150),
  scheduledAt: z.coerce.date().nullable().optional(),
  timezone: z.string().trim().max(100).optional(),
  durationMinutes: z.coerce.number().int().min(5).max(600).optional(),
  mode: z.enum(["online", "onsite", "phone"]).optional(),
  location: z.string().trim().max(250).optional(),
  meetingLink: z.string().trim().url().max(2048).or(z.literal("")).optional(),
  status: z.enum(["scheduled", "completed", "cancelled", "rescheduled"]).optional(),
  notes: z.string().trim().max(5000).optional(),
};

const idParams = z.object({ id: objectId });

const nestedParams = z.object({
  id: objectId,
  roundId: objectId,
});

export const createInterviewSchema = z.object({
  body: z.object(interviewFields).strict(),
});

export const updateInterviewSchema = z.object({
  params: idParams,
  body: z.object(interviewFields)
    .partial()
    .strict()
    .refine((body) => Object.keys(body).length > 0, {
      message: "At least one field is required",
    }),
});

export const interviewIdSchema = z.object({
  params: idParams,
});

export const listInterviewsSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    status: z.enum(["scheduled", "completed", "cancelled", "rescheduled"]).optional(),
    search: z.string().trim().max(100).optional(),
    sortOrder: z.enum(["asc", "desc"]).default("asc"),
  }).strict(),
});

export const createRoundSchema = z.object({
  params: idParams,
  body: z.object(roundFields).strict(),
});

export const updateRoundSchema = z.object({
  params: nestedParams,
  body: z.object(roundFields)
    .partial()
    .strict()
    .refine((body) => Object.keys(body).length > 0, {
      message: "At least one field is required",
    }),
});

export const nestedInterviewIdSchema = z.object({
  params: nestedParams,
});

export const addQuestionSchema = z.object({
  params: nestedParams,
  body: questionSchema,
});

export const updateQuestionSchema = z.object({
  params: nestedParams.extend({ questionId: objectId }),
  body: z.object({
    question: z.string().trim().min(1).max(2000).optional(),
    category: z.enum(questionCategories).optional(),
    difficulty: z.enum(["beginner", "intermediate", "advanced"]).optional(),
    answerNotes: z.string().trim().max(5000).optional(),
    isPracticed: z.boolean().optional(),
  }).strict().refine((body) => Object.keys(body).length > 0, {
    message: "At least one field is required",
  }),
});
