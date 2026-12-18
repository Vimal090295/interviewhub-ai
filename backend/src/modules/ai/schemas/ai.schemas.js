
export const resumeAnalysisJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    summary: {
      type: "string",
    },
    skills: {
      type: "array",
      items: {
        type: "string",
      },
    },
    strengths: {
      type: "array",
      items: {
        type: "string",
      },
    },
    improvements: {
      type: "array",
      items: {
        type: "string",
      },
    },
    experienceLevel: {
      type: "string",
      enum: [
        "entry",
        "mid",
        "senior",
        "lead",
        "unknown",
      ],
    },
  },
  required: [
    "summary",
    "skills",
    "strengths",
    "improvements",
    "experienceLevel",
  ],
};
