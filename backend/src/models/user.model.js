
import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    phone: {
      type: String,
      trim: true,
      default: "",
    },
    location: {
      type: String,
      trim: true,
      default: "",
    },
    designation: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { _id: false }
);

const settingsSchema = new mongoose.Schema(
  {
    appearance: {
      theme: {
        type: String,
        enum: ["light", "dark", "system"],
        default: "light",
      },
      compactMode: {
        type: Boolean,
        default: false,
      },
    },

    notifications: {
      emailNotifications: {
        type: Boolean,
        default: true,
      },
      interviewReminders: {
        type: Boolean,
        default: true,
      },
      applicationUpdates: {
        type: Boolean,
        default: true,
      },
      weeklyReport: {
        type: Boolean,
        default: false,
      },
    },

    aiPreferences: {
      responseStyle: {
        type: String,
        enum: ["concise", "balanced", "detailed"],
        default: "detailed",
      },
      difficultyLevel: {
        type: String,
        enum: [
          "beginner",
          "intermediate",
          "advanced",
          "expert",
        ],
        default: "intermediate",
      },
      includeCodeExamples: {
        type: Boolean,
        default: true,
      },
      includeExplanations: {
        type: Boolean,
        default: true,
      },
    },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    profile: {
      type: profileSchema,
      default: () => ({}),
    },

    settings: {
      type: settingsSchema,
      default: () => ({}),
    },

    refreshTokenHash: {
      type: String,
      default: null,
      select: false,
    },

    tokenVersion: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

export default User;
