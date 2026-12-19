
import mongoose from "mongoose";

const knowledgeDocumentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },

    sourceType: {
      type: String,
      enum: ["text", "pdf", "docx", "txt", "markdown"],
      default: "text",
    },

    status: {
      type: String,
      enum: ["processing", "completed", "failed"],
      default: "processing",
      index: true,
    },

    chunkCount: {
      type: Number,
      default: 0,
    },

    embeddingModel: {
      type: String,
      default: null,
    },

    errorMessage: {
      type: String,
      default: null,
      select: false,
    },

    completedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

knowledgeDocumentSchema.index({ user: 1, createdAt: -1 });

const KnowledgeDocument = mongoose.model(
  "KnowledgeDocument",
  knowledgeDocumentSchema
);

export default KnowledgeDocument;
