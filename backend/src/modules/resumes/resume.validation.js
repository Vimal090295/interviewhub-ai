
import { z } from "zod";

const resumeIdParams = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid resume ID"),
});

export const resumeIdSchema = z.object({
  params: resumeIdParams,
});

export const resumeListSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
  }).strict(),
});
