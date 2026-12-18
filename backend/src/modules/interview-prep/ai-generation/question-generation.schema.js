
export const questionGenerationJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    title: {
      type: "string",
    },
    role: {
      type: "string",
    },
    questions: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          question: {
            type: "string",
          },
          category: {
            type: "string",
            enum: [
              "javascript",
              "typescript",
              "react",
              "nodejs",
              "express",
              "mongodb",
              "sql",
              "system-design",
              "html-css",
              "behavioral",
              "general",
            ],
          },
          difficulty: {
            type: "string",
            enum: [
              "beginner",
              "intermediate",
              "advanced",
              "expert",
            ],
          },
          questionType: {
            type: "string",
            enum: [
              "fundamental",
              "practical",
              "scenario",
              "system-design",
              "behavioral",
            ],
          },
          relatedSkill: {
            type: "string",
          },
          answerGuidance: {
            type: "string",
          },
          keyPoints: {
            type: "array",
            items: { type: "string" },
          },
          followUpQuestions: {
            type: "array",
            items: { type: "string" },
          },
          estimatedMinutes: {
            type: "integer",
          },
          preparationReason: {
            type: "string",
          },
        },
        required: [
          "question",
          "category",
          "difficulty",
          "questionType",
          "relatedSkill",
          "answerGuidance",
          "keyPoints",
          "followUpQuestions",
          "estimatedMinutes",
          "preparationReason",
        ],
      },
    },
  },
  required: ["title", "role", "questions"],
};
