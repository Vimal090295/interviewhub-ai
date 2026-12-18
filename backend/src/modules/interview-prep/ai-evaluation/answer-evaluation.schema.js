
export const answerEvaluationJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    overallScore: {
      type: "integer",
      minimum: 0,
      maximum: 100,
    },
    technicalAccuracy: {
      type: "integer",
      minimum: 0,
      maximum: 100,
    },
    completeness: {
      type: "integer",
      minimum: 0,
      maximum: 100,
    },
    clarity: {
      type: "integer",
      minimum: 0,
      maximum: 100,
    },
    practicalUnderstanding: {
      type: "integer",
      minimum: 0,
      maximum: 100,
    },
    verdict: {
      type: "string",
      enum: [
        "excellent",
        "good",
        "needs_improvement",
        "insufficient",
      ],
    },
    summary: {
      type: "string",
    },
    strengths: {
      type: "array",
      items: { type: "string" },
    },
    improvements: {
      type: "array",
      items: { type: "string" },
    },
    missingConcepts: {
      type: "array",
      items: { type: "string" },
    },
    technicalCorrections: {
      type: "array",
      items: { type: "string" },
    },
    improvedAnswer: {
      type: "string",
    },
    followUpQuestions: {
      type: "array",
      items: { type: "string" },
    },
  },
  required: [
    "overallScore",
    "technicalAccuracy",
    "completeness",
    "clarity",
    "practicalUnderstanding",
    "verdict",
    "summary",
    "strengths",
    "improvements",
    "missingConcepts",
    "technicalCorrections",
    "improvedAnswer",
    "followUpQuestions",
  ],
};
