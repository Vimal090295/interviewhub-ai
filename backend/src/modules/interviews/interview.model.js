
import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },
    category: {
      type: String,
      enum: [
        "javascript",
        "react",
        "node",
        "typescript",
        "system-design",
        "behavioral",
        "database",
        "general",
        "other",
      ],
      default: "general",
    },
    difficulty: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      default: "intermediate",
    },
    answerNotes: {
      type: String,
      trim: true,
      maxlength: 5000,
      default: "",
    },
    isPracticed: {
      type: Boolean,
      default: false,
    },
    practicedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

const roundSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    type: {
      type: String,
      enum: [
        "technical",
        "coding",
        "system-design",
        "managerial",
        "hr",
        "behavioral",
        "other",
      ],
      default: "technical",
    },
    scheduledAt: {
      type: Date,
      default: null,
    },
    durationMinutes: {
      type: Number,
      min: 5,
      max: 600,
      default: 60,
    },
    status: {
      type: String,
      enum: ["pending", "scheduled", "completed", "cancelled"],
      default: "pending",
    },
    interviewer: {
      type: String,
      trim: true,
      maxlength: 150,
      default: "",
    },
    meetingLink: {
      type: String,
      trim: true,
      maxlength: 2048,
      default: "",
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 5000,
      default: "",
    },
    feedback: {
      type: String,
      trim: true,
      maxlength: 5000,
      default: "",
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: null,
    },
    questions: {
      type: [questionSchema],
      default: [],
    },
  },
  { timestamps: true }
);

const interviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
      default: null,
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

    scheduledAt: {
      type: Date,
      default: null,
    },

    timezone: {
      type: String,
      trim: true,
      maxlength: 100,
      default: "UTC",
    },

    durationMinutes: {
      type: Number,
      min: 5,
      max: 600,
      default: 60,
    },

    mode: {
      type: String,
      enum: ["online", "onsite", "phone"],
      default: "online",
    },

    location: {
      type: String,
      trim: true,
      maxlength: 250,
      default: "",
    },

    meetingLink: {
      type: String,
      trim: true,
      maxlength: 2048,
      default: "",
    },

    status: {
      type: String,
      enum: ["scheduled", "completed", "cancelled", "rescheduled"],
      default: "scheduled",
      index: true,
    },

    notes: {
      type: String,
      trim: true,
      maxlength: 5000,
      default: "",
    },

    rounds: {
      type: [roundSchema],
      default: [],
    },
  },
  { timestamps: true }
);

interviewSchema.index({ user: 1, scheduledAt: 1 });
interviewSchema.index({ user: 1, status: 1, scheduledAt: 1 });
interviewSchema.index({ application: 1 });

const Interview = mongoose.model("Interview", interviewSchema);

export default Interview;
