export const coordinatorSchema = {
  type: "object",
  properties: {
    agent: {
      type: "string",
      enum: [
        "resume",
        "job",
        "interview",
        "knowledge",
      ],
    },

    reason: {
      type: "string",
    },

    requiresClarification: {
      type: "boolean",
    },

    clarificationQuestion: {
      type: ["string", "null"],
    },
  },

  required: [
    "agent",
    "reason",
    "requiresClarification",
    "clarificationQuestion",
  ],

  additionalProperties: false,
};