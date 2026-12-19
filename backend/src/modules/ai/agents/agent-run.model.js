import mongoose from "mongoose";

const agentToolCallSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["success", "failed"],
      required: true,
    },
  },
  { _id: false }
);

const agentRunSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    userMessage: {
      type: String,
      required: true,
      maxlength: 10000,
    },

    assistantResponse: {
      type: String,
      default: "",
      maxlength: 20000,
    },

    toolsExecuted: {
      type: [agentToolCallSchema],
      default: [],
    },

    status: {
      type: String,
      enum: ["completed", "failed"],
      default: "completed",
    },

    selectedAgent: {
  type: String,
  enum: [
    "resume",
    "job",
    "interview",
    "knowledge",
  ],
},

routingReason: {
  type: String,
  maxlength: 1000,
},

    provider: String,
    model: String,

    usage: {
      inputTokens: Number,
      outputTokens: Number,
    },
  },
  { timestamps: true }
);

agentRunSchema.index({ user: 1, createdAt: -1 });

const AgentRun = mongoose.model("AgentRun", agentRunSchema);

export default AgentRun;