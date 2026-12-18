
import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },
    answerGuidance: {
      type: String,
      default: "",
      maxlength: 10000,
    },
    category: {
      type: String,
      required: true,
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
        "general",
      ],
      index: true,
    },
    difficulty: {
      type: String,
      enum: ["beginner", "intermediate", "advanced", "expert"],
      default: "intermediate",
      index: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    estimatedMinutes: {
      type: Number,
      min: 1,
      default: 10,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  { timestamps: true }
);

questionSchema.index({ category: 1, difficulty: 1, isActive: 1 });

const Question = mongoose.model("InterviewQuestion", questionSchema);

export default Question;
