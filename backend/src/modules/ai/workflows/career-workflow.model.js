import mongoose from "mongoose";

import {
  WORKFLOW_STATUS,
  STEP_STATUS,
  WORKFLOW_STEPS,
} from "./career-workflow.constants.js";

const workflowStepSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      enum: Object.values(WORKFLOW_STEPS),
      required: true,
    },

    status: {
      type: String,
      enum: Object.values(STEP_STATUS),
      default: STEP_STATUS.PENDING,
    },

    startedAt: Date,
    completedAt: Date,

    outputReference: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    summary: {
      type: String,
      maxlength: 3000,
      default: "",
    },

    errorCode: {
      type: String,
      maxlength: 100,
      default: null,
    },
  },
  { _id: false }
);

const careerWorkflowSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    resume: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resume",
      required: true,
    },

    targetRole: {
      type: String,
      required: true,
      maxlength: 200,
    },

    jobDescription: {
      type: String,
      required: true,
      maxlength: 20000,
      select: false,
    },

    status: {
      type: String,
      enum: Object.values(WORKFLOW_STATUS),
      default: WORKFLOW_STATUS.PENDING,
      index: true,
    },

    currentStep: {
      type: String,
      enum: [...Object.values(WORKFLOW_STEPS), null],
      default: WORKFLOW_STEPS.RESUME_ANALYSIS,
    },

    steps: {
      type: [workflowStepSchema],
      default: [],
    },

    result: {
      resumeAnalysisId: {
        type: mongoose.Schema.Types.ObjectId,
        default: null,
      },

      resumeMatchId: {
        type: mongoose.Schema.Types.ObjectId,
        default: null,
      },

      generatedQuestionSetId: {
        type: mongoose.Schema.Types.ObjectId,
        default: null,
      },

      studyPlanId: {
        type: mongoose.Schema.Types.ObjectId,
        default: null,
      },
    },

    errorMessage: {
      type: String,
      select: false,
      maxlength: 1000,
    },

    startedAt: Date,
    completedAt: Date,
  },
  {
    timestamps: true,
  }
);

careerWorkflowSchema.index({
  user: 1,
  createdAt: -1,
});

careerWorkflowSchema.index({
  user: 1,
  status: 1,
});

const CareerWorkflow = mongoose.model(
  "CareerWorkflow",
  careerWorkflowSchema
);

export default CareerWorkflow;