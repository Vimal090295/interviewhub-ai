
import mongoose from "mongoose";

const analysisSchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: ["not_started", "pending", "processing", "completed", "failed"],
      default: "not_started",
    },
    summary: { type: String, default: "" },
    skills: { type: [String], default: [] },
    experienceYears: { type: Number, default: null },
    analyzedAt: { type: Date, default: null },
    errorMessage: { type: String, default: "" },
  },
  { _id: false }
);

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    originalName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 255,
    },

    storageKey: {
      type: String,
      required: true,
      unique: true,
    },

    mimeType: {
      type: String,
      required: true,
      enum: [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ],
    },

    fileType: {
      type: String,
      enum: ["pdf", "docx"],
      required: true,
    },

    size: {
      type: Number,
      required: true,
      min: 1,
    },

    isPrimary: {
      type: Boolean,
      default: false,
    },

    analysis: {
      type: analysisSchema,
      default: () => ({}),
    },
  },
  { timestamps: true }
);

resumeSchema.index({ user: 1, createdAt: -1 });
resumeSchema.index({ user: 1, isPrimary: 1 });

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;
