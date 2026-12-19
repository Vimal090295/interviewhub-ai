
import mongoose from "mongoose";

const studyTaskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    description: {
      type: String,
      required: true,
      maxlength: 2000,
    },
    category: {
      type: String,
      default: "general",
    },
    taskType: {
      type: String,
      enum: [
        "learn",
        "practice",
        "coding",
        "revision",
        "mock_interview",
      ],
      default: "learn",
    },
    estimatedMinutes: {
      type: Number,
      min: 5,
      max: 240,
      default: 30,
    },
    successCriteria: [{
      type: String,
    }],
    status: {
      type: String,
      enum: ["not_started", "in_progress", "completed"],
      default: "not_started",
    },
    notes: {
      type: String,
      maxlength: 2000,
      default: "",
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

const studyDaySchema = new mongoose.Schema(
  {
    dayNumber: {
      type: Number,
      required: true,
      min: 1,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    objective: {
      type: String,
      required: true,
    },
    tasks: {
      type: [studyTaskSchema],
      validate: {
        validator: (tasks) => tasks.length > 0,
        message: "Each study day must have at least one task",
      },
    },
  },
  { _id: true }
);

const studyPlanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },

    targetRole: {
      type: String,
      required: true,
      trim: true,
    },

    goal: {
      type: String,
      required: true,
    },

    durationDays: {
      type: Number,
      required: true,
      min: 7,
      max: 30,
    },

    dailyStudyMinutes: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: ["active", "paused", "completed"],
      default: "active",
      index: true,
    },

    days: {
      type: [studyDaySchema],
      required: true,
    },

    analyticsSnapshot: {
      averageScore: { type: Number, default: 0 },
      skillGaps: [{ type: String }],
      strengths: [{ type: String }],
    },

    generation: {
      provider: { type: String, default: "openai" },
      model: { type: String, default: "" },
      responseId: { type: String, default: "" },
      inputTokens: { type: Number, default: null },
      outputTokens: { type: Number, default: null },
    },

    startedAt: {
      type: Date,
      default: Date.now,
    },

    completedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

studyPlanSchema.index({ user: 1, createdAt: -1 });

const StudyPlan = mongoose.model("StudyPlan", studyPlanSchema);

export default StudyPlan;
