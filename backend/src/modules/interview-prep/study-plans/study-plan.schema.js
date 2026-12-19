
const taskSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    title: { type: "string" },
    description: { type: "string" },
    category: { type: "string" },
    taskType: {
      type: "string",
      enum: [
        "learn",
        "practice",
        "coding",
        "revision",
        "mock_interview",
      ],
    },
    estimatedMinutes: {
      type: "integer",
      minimum: 5,
      maximum: 240,
    },
    successCriteria: {
      type: "array",
      items: { type: "string" },
    },
  },
  required: [
    "title",
    "description",
    "category",
    "taskType",
    "estimatedMinutes",
    "successCriteria",
  ],
};

const daySchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    dayNumber: { type: "integer", minimum: 1 },
    title: { type: "string" },
    objective: { type: "string" },
    tasks: {
      type: "array",
      minItems: 1,
      maxItems: 6,
      items: taskSchema,
    },
  },
  required: [
    "dayNumber",
    "title",
    "objective",
    "tasks",
  ],
};

export const studyPlanJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    title: { type: "string" },
    days: {
      type: "array",
      minItems: 7,
      maxItems: 30,
      items: daySchema,
    },
    skillGaps: {
      type: "array",
      items: { type: "string" },
    },
    strengths: {
      type: "array",
      items: { type: "string" },
    },
  },
  required: [
    "title",
    "days",
    "skillGaps",
    "strengths",
  ],
};
