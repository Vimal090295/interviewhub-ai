
import mongoose from "mongoose";

const knowledgeChunkSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    document: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "KnowledgeDocument",
      required: true,
      index: true,
    },

    chunkIndex: {
      type: Number,
      required: true,
    },

    content: {
      type: String,
      required: true,
    },

    embedding: {
      type: [Number],
      required: true,
    },

    embeddingModel: {
      type: String,
      required: true,
    },

    metadata: {
      title: { type: String, default: "" },
      sourceType: { type: String, default: "text" },
    },
  },
  { timestamps: true }
);

knowledgeChunkSchema.index(
  { document: 1, chunkIndex: 1 },
  { unique: true }
);

knowledgeChunkSchema.index({ user: 1, document: 1 });

const KnowledgeChunk = mongoose.model(
  "KnowledgeChunk",
  knowledgeChunkSchema
);

export default KnowledgeChunk;
