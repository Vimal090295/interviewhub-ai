
import mongoose from "mongoose";

const generatedQuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      required: true,
    },
    questionType: {
      type: String,
      required: true,
    },
    relatedSkill: String,
    answerGuidance: String,
    keyPoints: [String],
    followUpQuestions: [String],
    estimatedMinutes: Number,
    preparationReason: String,
    status: {
      type: String,
      enum: ["not_started", "in_progress", "completed"],
      default: "not_started",
    },
    notes: {
      type: String,
      default: "",
      maxlength: 5000,
    },
    confidence: {
      type: Number,
      min: 1,
      max: 5,
      default: null,
    },
  },
  { _id: true }
);

const generatedQuestionSetSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    resume: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resume",
      required: true,
    },

    resumeMatch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ResumeMatch",
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      required: true,
    },

    questions: {
      type: [generatedQuestionSchema],
      default: [],
    },

    generationConfig: {
      questionCount: Number,
      difficulty: String,
      includeBehavioral: Boolean,
    },

    provider: String,
    model: String,
    responseId: String,

    usage: {
      inputTokens: Number,
      outputTokens: Number,
      totalTokens: Number,
    },
  },
  { timestamps: true }
);

generatedQuestionSetSchema.index({
  user: 1,
  createdAt: -1,
});

const GeneratedQuestionSet = mongoose.model(
  "GeneratedQuestionSet",
  generatedQuestionSetSchema
);

export default GeneratedQuestionSet;
