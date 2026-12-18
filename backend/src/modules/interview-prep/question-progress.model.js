
import mongoose from "mongoose";

const questionProgressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "InterviewQuestion",
      required: true,
    },
    status: {
      type: String,
      enum: ["not_started", "in_progress", "completed"],
      default: "not_started",
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 5000,
      default: "",
    },
    confidence: {
      type: Number,
      min: 1,
      max: 5,
      default: null,
    },
    lastPracticedAt: {
      type: Date,
      default: null,
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

// One progress record per user per question.
questionProgressSchema.index(
  { user: 1, question: 1 },
  { unique: true }
);

questionProgressSchema.index({ user: 1, status: 1 });

const QuestionProgress = mongoose.model(
  "QuestionProgress",
  questionProgressSchema
);

export default QuestionProgress;
