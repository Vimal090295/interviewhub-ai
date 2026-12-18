
export const resumeMatchJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    overallMatchScore: {
      type: "integer",
      minimum: 0,
      maximum: 100,
    },
    summary: {
      type: "string",
    },
    matchingSkills: {
      type: "array",
      items: { type: "string" },
    },
    missingSkills: {
      type: "array",
      items: { type: "string" },
    },
    partiallyMatchingSkills: {
      type: "array",
      items: { type: "string" },
    },
    experienceAlignment: {
      type: "string",
      enum: ["strong", "moderate", "weak", "unclear"],
    },
    strengths: {
      type: "array",
      items: { type: "string" },
    },
    gaps: {
      type: "array",
      items: { type: "string" },
    },
    resumeImprovements: {
      type: "array",
      items: { type: "string" },
    },
    interviewPreparationTopics: {
      type: "array",
      items: { type: "string" },
    },
  },
  required: [
    "overallMatchScore",
    "summary",
    "matchingSkills",
    "missingSkills",
    "partiallyMatchingSkills",
    "experienceAlignment",
    "strengths",
    "gaps",
    "resumeImprovements",
    "interviewPreparationTopics",
  ],
};
