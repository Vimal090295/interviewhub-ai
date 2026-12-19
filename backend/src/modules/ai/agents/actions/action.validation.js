import { z } from "zod";

const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/);

export const archiveApplicationSchema = z.object({
  applicationId: objectId,
}).strict();

export const updateApplicationStatusSchema = z.object({
  applicationId: objectId,

  status: z.enum([
    "applied",
    "screening",
    "interview",
    "offer",
    "rejected",
    "withdrawn",
  ]),
}).strict();

export const actionIdSchema = z.object({
  params: z.object({
    actionId: objectId,
  }).strict(),
});