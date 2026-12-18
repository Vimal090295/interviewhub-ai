import { z } from "zod";

export const resumeIdParamsSchema = z.object({
  params: z.object({
    resumeId: z
      .string()
      .regex(/^[a-f\d]{24}$/i, "Invalid resume ID"),
  }),
});
