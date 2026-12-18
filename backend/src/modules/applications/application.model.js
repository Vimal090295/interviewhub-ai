
import mongoose from "mongoose";

const salarySchema = new mongoose.Schema(
  {
    min: { type: Number, min: 0 },
    max: { type: Number, min: 0 },
    currency: { type: String, trim: true, uppercase: true, default: "USD" },
    period: {
      type: String,
      enum: ["hourly", "monthly", "yearly"],
      default: "yearly",
    },
  },
  { _id: false }
);

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, maxlength: 100 },
    email: { type: String, trim: true, lowercase: true, maxlength: 254 },
    phone: { type: String, trim: true, maxlength: 30 },
    designation: { type: String, trim: true, maxlength: 100 },
  },
  { _id: false }
);

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    company: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    role: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    location: {
      type: String,
      trim: true,
      maxlength: 150,
      default: "",
    },

    employmentType: {
      type: String,
      enum: ["full-time", "part-time", "contract", "internship", "freelance"],
      default: "full-time",
    },

    workMode: {
      type: String,
      enum: ["remote", "hybrid", "onsite"],
      default: "onsite",
    },

    status: {
      type: String,
      enum: [
        "wishlist",
        "applied",
        "screening",
        "interview",
        "assessment",
        "offer",
        "rejected",
        "withdrawn",
      ],
      default: "wishlist",
      index: true,
    },

    source: {
      type: String,
      trim: true,
      maxlength: 100,
      default: "",
    },

    jobUrl: {
      type: String,
      trim: true,
      maxlength: 2048,
      default: "",
    },

    salary: {
      type: salarySchema,
      default: () => ({}),
    },

    appliedAt: {
      type: Date,
      default: null,
    },

    notes: {
      type: String,
      trim: true,
      maxlength: 5000,
      default: "",
    },

    tags: {
      type: [String],
      default: [],
    },

    contact: {
      type: contactSchema,
      default: () => ({}),
    },
  },
  { timestamps: true }
);

// Common access patterns: user's newest applications and status filters.
applicationSchema.index({ user: 1, createdAt: -1 });
applicationSchema.index({ user: 1, status: 1, createdAt: -1 });
applicationSchema.index({ user: 1, appliedAt: -1 });

const Application = mongoose.model("Application", applicationSchema);

export default Application;
