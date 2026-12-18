
import { z } from "zod";

const statuses = [
  "wishlist",
  "applied",
  "screening",
  "interview",
  "assessment",
  "offer",
  "rejected",
  "withdrawn",
];

const employmentTypes = [
  "full-time",
  "part-time",
  "contract",
  "internship",
  "freelance",
];

const workModes = ["remote", "hybrid", "onsite"];

const salarySchema = z.object({
  min: z.number().min(0).optional(),
  max: z.number().min(0).optional(),
  currency: z.string().trim().min(3).max(3).optional(),
  period: z.enum(["hourly", "monthly", "yearly"]).optional(),
}).strict().refine(
  (salary) =>
    salary.min === undefined ||
    salary.max === undefined ||
    salary.max >= salary.min,
  { message: "Maximum salary must be greater than or equal to minimum salary" }
);

const contactSchema = z.object({
  name: z.string().trim().max(100).optional(),
  email: z.string().trim().email().max(254).optional().or(z.literal("")),
  phone: z.string().trim().max(30).optional(),
  designation: z.string().trim().max(100).optional(),
}).strict();

const applicationFields = {
  company: z.string().trim().min(1).max(150),
  role: z.string().trim().min(1).max(150),
  location: z.string().trim().max(150).optional(),
  employmentType: z.enum(employmentTypes).optional(),
  workMode: z.enum(workModes).optional(),
  status: z.enum(statuses).optional(),
  source: z.string().trim().max(100).optional(),
  jobUrl: z.string().trim().url().max(2048).or(z.literal("")).optional(),
  salary: salarySchema.optional(),
  appliedAt: z.coerce.date().nullable().optional(),
  notes: z.string().trim().max(5000).optional(),
  tags: z.array(z.string().trim().min(1).max(40)).max(20).optional(),
  contact: contactSchema.optional(),
};

export const createApplicationSchema = z.object({
  body: z.object(applicationFields).strict(),
});

export const updateApplicationSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid application ID"),
  }),
  body: z.object(applicationFields)
    .partial()
    .strict()
    .refine((body) => Object.keys(body).length > 0, {
      message: "At least one field is required for an update",
    }),
});

export const applicationIdSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid application ID"),
  }),
});

export const listApplicationsSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    search: z.string().trim().max(100).optional(),
    status: z.enum(statuses).optional(),
    workMode: z.enum(workModes).optional(),
    employmentType: z.enum(employmentTypes).optional(),
    sortBy: z.enum(["createdAt", "updatedAt", "appliedAt", "company", "role", "status"])
      .default("createdAt"),
    sortOrder: z.enum(["asc", "desc"]).default("desc"),
  }).strict(),
});
