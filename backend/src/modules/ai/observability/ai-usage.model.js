import mongoose from "mongoose";

const aiUsageSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    operation: {
      type: String,
      required: true,
      index: true,
      // Examples:
      // resume_analysis, job_matching, interview_generation,
      // answer_evaluation, rag_query, agent_run
    },

    provider: {
      type: String,
      required: true,
    },

    model: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["success", "failed"],
      required: true,
    },

    inputTokens: {
      type: Number,
      default: null,
      min: 0,
    },

    outputTokens: {
      type: Number,
      default: null,
      min: 0,
    },

    totalTokens: {
      type: Number,
      default: null,
      min: 0,
    },

    durationMs: {
      type: Number,
      required: true,
      min: 0,
    },

    estimatedCost: {
      type: Number,
      default: null,
      min: 0,
    },

    currency: {
      type: String,
      default: "USD",
    },

    pricingVersion: {
      type: String,
      default: null,
    },

    responseId: {
      type: String,
      default: null,
    },

    correlationId: {
      type: String,
      default: null,
      index: true,
    },

    workflowId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CareerWorkflow",
      default: null,
      index: true,
    },

    workflowStep: {
      type: String,
      default: null,
    },

    retryCount: {
      type: Number,
      default: 0,
      min: 0,
    },

    errorCode: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

aiUsageSchema.index({ user: 1, createdAt: -1 });
aiUsageSchema.index({ user: 1, operation: 1, createdAt: -1 });
aiUsageSchema.index({ user: 1, status: 1, createdAt: -1 });

const AIUsage = mongoose.model("AIUsage", aiUsageSchema);

export default AIUsage;