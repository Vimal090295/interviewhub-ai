import { z } from "zod";

export const usageSummarySchema = z.object({
  query: z.object({
    from: z.string().datetime().optional(),
    to: z.string().datetime().optional(),
  }).strict(),
});