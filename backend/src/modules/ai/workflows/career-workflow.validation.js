import { z } from "zod";

const objectIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, "Invalid ID");

export const createCareerWorkflowSchema = z.object({
  body: z.object({
    resumeId: objectIdSchema,

    targetRole: z
      .string()
      .trim()
      .min(2)
      .max(200),

    jobDescription: z
      .string()
      .trim()
      .min(100)
      .max(20000),
  }).strict(),

  params: z.object({}).optional(),
  query: z.object({}).optional(),
}).strict();

export const workflowIdSchema = z.object({
  params: z.object({
    workflowId: objectIdSchema,
  }).strict(),

  body: z.object({}).optional(),
  query: z.object({}).optional(),
}).strict();