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
    },

    provider: {
      type: String,
      default: "unknown",
    },

    model: {
      type: String,
      default: "unknown",
    },

    status: {
      type: String,
      enum: ["success", "failed"],
      required: true,
    },

    inputTokens: {
      type: Number,
      default: null,
    },

    outputTokens: {
      type: Number,
      default: null,
    },

    totalTokens: {
      type: Number,
      default: null,
    },

    durationMs: {
      type: Number,
      required: true,
    },

    estimatedCost: {
      type: Number,
      default: null,
    },

    currency: {
      type: String,
      default: "USD",
    },

    responseId: {
      type: String,
      default: null,
    },

    correlationId: {
      type: String,
      default: null,
    },

    workflowId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CareerWorkflow",
      default: null,
    },

    workflowStep: {
      type: String,
      default: null,
    },

    retryCount: {
      type: Number,
      default: 0,
    },

    errorCode: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

aiUsageSchema.index({ user: 1, createdAt: -1 });
aiUsageSchema.index({
  user: 1,
  operation: 1,
  createdAt: -1,
});

const AIUsage = mongoose.model("AIUsage", aiUsageSchema);

export default AIUsage;