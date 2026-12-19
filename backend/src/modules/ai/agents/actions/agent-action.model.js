import mongoose from "mongoose";

const agentActionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    actionType: {
      type: String,
      enum: [
        "archive_application",
        "update_application_status",
      ],
      required: true,
    },

    permission: {
      type: String,
      enum: ["read", "write", "destructive"],
      required: true,
    },

    title: {
      type: String,
      required: true,
      maxlength: 200,
    },

    description: {
      type: String,
      required: true,
      maxlength: 1000,
    },

    arguments: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },

    argumentsHash: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "approved",
        "rejected",
        "expired",
        "executing",
        "executed",
        "failed",
      ],
      default: "pending",
      index: true,
    },

    proposedBy: {
      type: String,
      enum: ["ai_agent", "user"],
      default: "ai_agent",
    },

    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    rejectedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    approvedAt: Date,
    rejectedAt: Date,
    executedAt: Date,

    expiresAt: {
      type: Date,
      required: true,
      index: true,
    },

    idempotencyKey: {
      type: String,
      required: true,
      unique: true,
    },

    result: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },

    failureCode: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

agentActionSchema.index({ user: 1, status: 1, createdAt: -1 });

const AgentAction = mongoose.model(
  "AgentAction",
  agentActionSchema
);

export default AgentAction;