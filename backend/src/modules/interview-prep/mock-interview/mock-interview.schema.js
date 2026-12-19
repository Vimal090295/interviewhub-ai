
export const mockInterviewTurnJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    overallScore: { type: "integer", minimum: 0, maximum: 100 },
    technicalAccuracy: { type: "integer", minimum: 0, maximum: 100 },
    completeness: { type: "integer", minimum: 0, maximum: 100 },
    clarity: { type: "integer", minimum: 0, maximum: 100 },
    practicalUnderstanding: { type: "integer", minimum: 0, maximum: 100 },
    summary: { type: "string" },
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
    improvedAnswer: { type: "string" },
    askFollowUp: { type: "boolean" },
    followUpQuestion: {
      type: ["string", "null"],
    },
  },
  required: [
    "overallScore",
    "technicalAccuracy",
    "completeness",
    "clarity",
    "practicalUnderstanding",
    "summary",
    "strengths",
    "improvements",
    "missingConcepts",
    "improvedAnswer",
    "askFollowUp",
    "followUpQuestion",
  ],
};

export const mockInterviewReportJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    overallScore: { type: "integer", minimum: 0, maximum: 100 },
    verdict: {
      type: "string",
      enum: ["excellent", "good", "needs_improvement", "insufficient"],
    },
    summary: { type: "string" },
    strengths: {
      type: "array",
      items: { type: "string" },
    },
    improvementAreas: {
      type: "array",
      items: { type: "string" },
    },
    recommendedTopics: {
      type: "array",
      items: { type: "string" },
    },
    nextSteps: {
      type: "array",
      items: { type: "string" },
    },
  },
  required: [
    "overallScore",
    "verdict",
    "summary",
    "strengths",
    "improvementAreas",
    "recommendedTopics",
    "nextSteps",
  ],
};
