
import mongoose from "mongoose";

const resumeAnalysisSchema = new mongoose.Schema(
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
      index: true,
    },

    status: {
      type: String,
      enum: ["processing", "completed", "failed"],
      default: "processing",
      required: true,
    },

    result: {
      overallScore: Number,
      summary: String,
      experienceLevel: String,
      skills: [String],
      strengths: [String],
      improvements: [String],
      missingKeywords: [String],
      recommendations: [String],
    },

    provider: String,
    model: String,
    responseId: String,

    usage: {
      inputTokens: Number,
      outputTokens: Number,
      totalTokens: Number,
    },

    errorMessage: {
      type: String,
      select: false,
    },

    completedAt: Date,
  },
  { timestamps: true }
);

resumeAnalysisSchema.index({ user: 1, resume: 1, createdAt: -1 });

const ResumeAnalysis = mongoose.model(
  "ResumeAnalysis",
  resumeAnalysisSchema
);

export default ResumeAnalysis;
