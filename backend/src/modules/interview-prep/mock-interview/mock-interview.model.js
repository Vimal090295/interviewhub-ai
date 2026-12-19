
import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
  {
    overallScore: { type: Number, min: 0, max: 100 },
    technicalAccuracy: { type: Number, min: 0, max: 100 },
    completeness: { type: Number, min: 0, max: 100 },
    clarity: { type: Number, min: 0, max: 100 },
    practicalUnderstanding: { type: Number, min: 0, max: 100 },
    summary: { type: String, default: "" },
    strengths: [{ type: String }],
    improvements: [{ type: String }],
    missingConcepts: [{ type: String }],
    improvedAnswer: { type: String, default: "" },
  },
  { _id: false }
);

const transcriptSchema = new mongoose.Schema(
  {
    questionId: { type: String, default: null },
    questionText: { type: String, required: true },
    questionType: { type: String, default: "technical" },
    difficulty: { type: String, default: "intermediate" },
    answer: { type: String, default: "" },
    feedback: { type: feedbackSchema, default: null },
    followUpQuestion: { type: String, default: null },
    answeredAt: { type: Date, default: null },
    relatedSkill: {
  type: String,
  default: "general",
},
  },
  { timestamps: true }
);

const mockInterviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    questionSet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "GeneratedQuestionSet",
      required: true,
    },

    title: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },

    difficulty: {
      type: String,
      enum: ["beginner", "intermediate", "advanced", "expert"],
      default: "advanced",
    },

    status: {
      type: String,
      enum: ["active", "paused", "completed"],
      default: "active",
      index: true,
    },

    questions: [
      {
        questionId: { type: String, default: null },
        questionText: { type: String, required: true },
        questionType: { type: String, default: "technical" },
        difficulty: { type: String, default: "intermediate" },
        answerGuidance: { type: String, default: "" },
        keyPoints: [{ type: String }],
        relatedSkill: {
  type: String,
  default: "general",
  trim: true,
},
      },
    ],

    currentQuestionIndex: { type: Number, default: 0 },
    followUpsUsed: { type: Number, default: 0 },

    currentQuestion: {
      questionText: { type: String, default: "" },
      questionType: { type: String, default: "technical" },
      difficulty: { type: String, default: "intermediate" },
      questionId: { type: String, default: null },
      relatedSkill: {
  type: String,
  default: "general",
},
    },

    transcript: [transcriptSchema],

    report: {
      overallScore: { type: Number, min: 0, max: 100 },
      verdict: {
        type: String,
        enum: ["excellent", "good", "needs_improvement", "insufficient"],
      },
      summary: { type: String, default: "" },
      strengths: [{ type: String }],
      improvementAreas: [{ type: String }],
      recommendedTopics: [{ type: String }],
      nextSteps: [{ type: String }],
    },

    startedAt: { type: Date, default: Date.now },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

mockInterviewSchema.index({ user: 1, createdAt: -1 });

const MockInterview = mongoose.model(
  "MockInterview",
  mockInterviewSchema
);

export default MockInterview;
