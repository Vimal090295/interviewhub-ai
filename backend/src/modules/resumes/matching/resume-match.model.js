
import mongoose from "mongoose";

const resumeMatchSchema = new mongoose.Schema(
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

    // Store the job description snapshot used for this comparison.
    jobDescription: {
      type: String,
      required: true,
      maxlength: 20000,
    },

    status: {
      type: String,
      enum: ["processing", "completed", "failed"],
      default: "processing",
      required: true,
    },

    result: {
      overallMatchScore: Number,
      summary: String,
      matchingSkills: [String],
      missingSkills: [String],
      partiallyMatchingSkills: [String],
      experienceAlignment: String,
      strengths: [String],
      gaps: [String],
      resumeImprovements: [String],
      interviewPreparationTopics: [String],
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

resumeMatchSchema.index({
  user: 1,
  resume: 1,
  createdAt: -1,
});

const ResumeMatch = mongoose.model(
  "ResumeMatch",
  resumeMatchSchema
);

export default ResumeMatch;
