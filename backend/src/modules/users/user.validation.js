import { z } from "zod";

export const updateProfileSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(100).optional(),

    phone: z.string().trim().max(20).optional(),

    location: z.string().trim().max(150).optional(),

    designation: z.string().trim().max(150).optional(),
  }).strict().refine(
    (data) => Object.keys(data).length > 0,
    { message: "At least one profile field is required" }
  ),
});

export const updateSettingsSchema = z.object({
  body: z.object({
    appearance: z.object({
      theme: z.enum(["light", "dark", "system"]).optional(),
      compactMode: z.boolean().optional(),
    }).strict().optional(),

    notifications: z.object({
      emailNotifications: z.boolean().optional(),
      interviewReminders: z.boolean().optional(),
      applicationUpdates: z.boolean().optional(),
      weeklyReport: z.boolean().optional(),
    }).strict().optional(),

    aiPreferences: z.object({
      responseStyle: z.enum([
        "concise",
        "balanced",
        "detailed",
      ]).optional(),

      difficultyLevel: z.enum([
        "beginner",
        "intermediate",
        "advanced",
        "expert",
      ]).optional(),

      includeCodeExamples: z.boolean().optional(),
      includeExplanations: z.boolean().optional(),
    }).strict().optional(),
  }).strict().refine(
    (data) => Object.values(data).some(
      (section) =>
        section && Object.keys(section).length > 0
    ),
    { message: "At least one settings field is required" }
  ),
});
