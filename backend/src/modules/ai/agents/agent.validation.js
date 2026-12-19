import { z } from "zod";

export const runAgentSchema = z.object({
  body: z.object({
    message: z.string().trim().min(3).max(10000),
  }).strict(),
});