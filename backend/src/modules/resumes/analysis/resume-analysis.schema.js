
export const resumeAnalysisJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    overallScore: {
      type: "integer",
      minimum: 0,
      maximum: 100,
    },
    summary: {
      type: "string",
    },
    experienceLevel: {
      type: "string",
      enum: ["entry", "mid", "senior", "lead", "unknown"],
    },
    skills: {
      type: "array",
      items: { type: "string" },
    },
    strengths: {
      type: "array",
      items: { type: "string" },
    },
    improvements: {
      type: "array",
      items: { type: "string" },
    },
    missingKeywords: {
      type: "array",
      items: { type: "string" },
    },
    recommendations: {
      type: "array",
      items: { type: "string" },
    },
  },
  required: [
    "overallScore",
    "summary",
    "experienceLevel",
    "skills",
    "strengths",
    "improvements",
    "missingKeywords",
    "recommendations",
  ],
};
