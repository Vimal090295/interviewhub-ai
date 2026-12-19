import mongoose from "mongoose";

import ApiError from "../../../utils/ApiError.js";

import * as repository from "./career-workflow.repository.js";

import {
  WORKFLOW_STATUS,
  STEP_STATUS,
  WORKFLOW_STEPS,
  WORKFLOW_STEP_ORDER,
} from "./career-workflow.constants.js";

import {
  assertResumeOwned,
  runResumeAnalysis,
  runJobMatching,
  runInterviewQuestionGeneration,
  runStudyPlanGeneration,
} from "./career-workflow.adapters.js";

import {
  claimWorkflow,
  releaseWorkflowLock,
} from "./queue/workflow.execution.repository.js";
import { enqueueCareerWorkflow } from "./queue/workflow.queue.js";

import {
  publishWorkflowUpdate,
} from "./realtime/workflow.events.js";

import { randomUUID } from "node:crypto";

const createInitialSteps = () =>
  WORKFLOW_STEP_ORDER.map((key) => ({
    key,
    status: STEP_STATUS.PENDING,
  }));

const stepFunctions = {
  [WORKFLOW_STEPS.RESUME_ANALYSIS]: async (context) => {
    const result = await runResumeAnalysis(context);

    return {
      id: result.id,
      summary: result.summary,
    };
  },

  [WORKFLOW_STEPS.JOB_MATCHING]: async (context) => {
    const result = await runJobMatching(context);

    return {
      id: result.id,
      summary: result.summary,
    };
  },

  [WORKFLOW_STEPS.INTERVIEW_PREPARATION]: async (context) => {
    const questions = await runInterviewQuestionGeneration(context);

    const studyPlan = await runStudyPlanGeneration(context);

    return {
      questionSetId: questions.id,
      studyPlanId: studyPlan.id,
      summary: [
        questions.summary,
        studyPlan.summary,
      ].filter(Boolean).join("\n"),
    };
  },

  [WORKFLOW_STEPS.INTERVIEW_QUESTION_GENERATION]: async (context) => {
  const result = await runInterviewQuestionGeneration(context);

  return {
    id: result.id,
    summary: result.summary,
  };
},

[WORKFLOW_STEPS.STUDY_PLAN_GENERATION]: async (context) => {
  const result = await runStudyPlanGeneration(context);

  return {
    id: result.id,
    summary: result.summary,
  };
},
};

const setStepRunning = async ({
  workflowId,
  userId,
  stepKey,
}) => {
  return repository.updateWorkflowStep({
    workflowId,
    userId,
    stepKey,
    updates: {
      status: STEP_STATUS.RUNNING,
      startedAt: new Date(),
      errorCode: null,
    },
  });
};

const setStepCompleted = async ({
  workflowId,
  userId,
  stepKey,
  result,
}) => {
  const workflow = await repository.findWorkflowByIdForUser({
    workflowId,
    userId,
  });

  if (!workflow) {
    throw new ApiError(404, "Workflow not found.");
  }

  const step = workflow.steps.find(
    (item) => item.key === stepKey
  );

  if (!step) {
    throw new ApiError(500, "Workflow step not found.");
  }

  step.status = STEP_STATUS.COMPLETED;
  step.completedAt = new Date();
  step.summary = result.summary || "";

  if (stepKey === WORKFLOW_STEPS.RESUME_ANALYSIS) {
    workflow.result.resumeAnalysisId = result.id;
  }

  if (stepKey === WORKFLOW_STEPS.JOB_MATCHING) {
    workflow.result.resumeMatchId = result.id;
  }

  if (stepKey === WORKFLOW_STEPS.INTERVIEW_PREPARATION) {
    workflow.result.generatedQuestionSetId =
      result.questionSetId;

    workflow.result.studyPlanId = result.studyPlanId;
  }

  if (
    stepKey === WORKFLOW_STEPS.INTERVIEW_QUESTION_GENERATION
    ) {
    workflow.result.generatedQuestionSetId = result.id;
    }

    if (stepKey === WORKFLOW_STEPS.STUDY_PLAN_GENERATION) {
    workflow.result.studyPlanId = result.id;
    }

  await workflow.save();

  return workflow;
};

const setStepFailed = async ({
  workflowId,
  userId,
  stepKey,
  error,
}) => {
  await repository.updateWorkflowStep({
    workflowId,
    userId,
    stepKey,
    updates: {
      status: STEP_STATUS.FAILED,
      errorCode: error.code || "STEP_EXECUTION_FAILED",
      summary: "",
    },
  });
};

export const createAndRunCareerWorkflow = async ({
  userId,
  resumeId,
  targetRole,
  jobDescription,
}) => {
  if (!mongoose.isValidObjectId(userId)) {
    throw new ApiError(401, "Invalid authenticated user.");
  }

  // Ownership must be checked before creating the workflow.
  await assertResumeOwned({
    resumeId,
    userId,
  });

  const workflow = await repository.createWorkflow({
    user: userId,
    resume: resumeId,
    targetRole,
    jobDescription,
    status: WORKFLOW_STATUS.RUNNING,
    currentStep: WORKFLOW_STEPS.RESUME_ANALYSIS,
    startedAt: new Date(),
    steps: createInitialSteps(),
  });

  const context = {
    workflowId: workflow._id,
    userId,
    resumeId,
    targetRole,
    jobDescription,
    resumeAnalysisId: null,
    resumeMatchId: null,
  };

  let completedSteps = 0;

  try {
    for (const stepKey of WORKFLOW_STEP_ORDER) {
      await repository.updateWorkflow({
        workflowId: workflow._id,
        userId,
        updates: {
          currentStep: stepKey,
        },
      });

      await setStepRunning({
        workflowId: workflow._id,
        userId,
        stepKey,
      });

      try {
        const result = await stepFunctions[stepKey](context);

        await setStepCompleted({
          workflowId: workflow._id,
          userId,
          stepKey,
          result,
        });

        completedSteps += 1;

        if (stepKey === WORKFLOW_STEPS.RESUME_ANALYSIS) {
          context.resumeAnalysisId = result.id;
        }

        if (stepKey === WORKFLOW_STEPS.JOB_MATCHING) {
          context.resumeMatchId = result.id;
        }

        if (
          stepKey === WORKFLOW_STEPS.INTERVIEW_PREPARATION
        ) {
          context.generatedQuestionSetId =
            result.questionSetId;

          context.studyPlanId = result.studyPlanId;
        }
      } catch (error) {
        await setStepFailed({
          workflowId: workflow._id,
          userId,
          stepKey,
          error,
        });

        throw error;
      }
    }

    const completedWorkflow =
      await repository.updateWorkflow({
        workflowId: workflow._id,
        userId,
        updates: {
          status: WORKFLOW_STATUS.COMPLETED,
          currentStep: null,
          completedAt: new Date(),
        },
      });

    return completedWorkflow;
  } catch (error) {
    await repository.updateWorkflow({
      workflowId: workflow._id,
      userId,
      updates: {
        status:
          completedSteps > 0
            ? WORKFLOW_STATUS.PARTIALLY_COMPLETED
            : WORKFLOW_STATUS.FAILED,

        errorMessage:
          error.message || "Workflow execution failed.",
      },
    });

    throw error;
  }
};

export const getCareerWorkflow = async ({
  workflowId,
  userId,
}) => {
  const workflow =
    await repository.findWorkflowByIdForUser({
      workflowId,
      userId,
    });

  if (!workflow) {
    throw new ApiError(404, "Workflow not found.");
  }

  return workflow;
};

export const getMyCareerWorkflows = async (userId) => {
  return repository.findWorkflowsForUser(userId);
};

export const retryCareerWorkflow = async ({
  workflowId,
  userId,
}) => {
  const workflow =
    await repository.findWorkflowByIdForUser({
      workflowId,
      userId,
    });

  if (!workflow) {
    throw new ApiError(404, "Workflow not found.");
  }

  if (
    !["failed", "partially_completed"].includes(
      workflow.status
    )
  ) {
    throw new ApiError(
      409,
      "Only failed or partially completed workflows can be retried."
    );
  }

  if (workflow.execution?.lockedAt) {
    throw new ApiError(
      409,
      "Workflow is currently being processed."
    );
  }

  const retryStatus =
    workflow.status === WORKFLOW_STATUS.FAILED
      ? WORKFLOW_STATUS.PENDING
      : workflow.status;

  if (retryStatus !== workflow.status) {
    await repository.updateWorkflow({
      workflowId,
      userId,
      updates: {
        status: retryStatus,
      },
    });
  }

  try {
    await enqueueCareerWorkflow({
      workflowId,
      userId,
      jobId: `career-workflow-${workflowId}-retry-${randomUUID()}`,
    });
  } catch (error) {
    if (retryStatus !== workflow.status) {
      await repository.updateWorkflow({
        workflowId,
        userId,
        updates: {
          status: workflow.status,
        },
      });
    }

    throw error;
  }

  return {
    workflowId,
    status: retryStatus,
    message: "Retry has been queued.",
  };
};

export const executeCareerWorkflow = async ({
  workflowId,
  userId,
  workerId,
}) => {
  const workflow = await claimWorkflow({
    workflowId,
    userId,
    workerId,
  });

  if (!workflow) {
    // Another worker may already own it, or it may have finished.
    return {
      skipped: true,
      reason: "Workflow is not claimable.",
    };
  }

  try {
    publishWorkflowUpdate({ workflow });

    const context = {
      workflowId,
      userId,
      resumeId: workflow.resume,
      targetRole: workflow.targetRole,
      jobDescription: workflow.jobDescription,
    };

    let completedSteps = 0;

    for (const stepKey of WORKFLOW_STEP_ORDER) {
      const current = await repository.findWorkflowByIdForUser({
        workflowId,
        userId,
      });

      const step = current.steps.find(
        (item) => item.key === stepKey
      );

      // Never repeat an already completed step.
      if (step?.status === STEP_STATUS.COMPLETED) {
        completedSteps += 1;

        if (stepKey === WORKFLOW_STEPS.RESUME_ANALYSIS) {
          context.resumeAnalysisId =
            current.result.resumeAnalysisId;
        }

        if (stepKey === WORKFLOW_STEPS.JOB_MATCHING) {
          context.resumeMatchId =
            current.result.resumeMatchId;
        }

        continue;
      }

      const idempotencyKey =
        step.idempotencyKey ||
        `${workflowId}:${stepKey}`;

      await repository.updateWorkflowStep({
        workflowId,
        userId,
        stepKey,
        updates: {
          status: STEP_STATUS.RUNNING,
          idempotencyKey,
          lastAttemptAt: new Date(),
          attemptCount: (step.attemptCount || 0) + 1,
        },
      });

      await repository.updateWorkflow({
        workflowId,
        userId,
        updates: {
          currentStep: stepKey,
        },
      });

      await notifyWorkflowUpdate({
        workflowId,
        userId,
      });

      try {
        const result = await stepFunctions[stepKey]({
          ...context,
          idempotencyKey,
        });

        await setStepCompleted({
          workflowId,
          userId,
          stepKey,
          result,
        });

        await notifyWorkflowUpdate({
          workflowId,
          userId,
        });

        completedSteps += 1;

        if (stepKey === WORKFLOW_STEPS.RESUME_ANALYSIS) {
          context.resumeAnalysisId = result.id;
        }

        if (stepKey === WORKFLOW_STEPS.JOB_MATCHING) {
          context.resumeMatchId = result.id;
        }

        if (
          stepKey ===
          WORKFLOW_STEPS.INTERVIEW_QUESTION_GENERATION
        ) {
          context.generatedQuestionSetId = result.id;
        }

        if (
          stepKey ===
          WORKFLOW_STEPS.STUDY_PLAN_GENERATION
        ) {
          context.studyPlanId = result.id;
        }
      } catch (error) {
        await setStepFailed({
          workflowId,
          userId,
          stepKey,
          error,
        });

        await notifyWorkflowUpdate({
          workflowId,
          userId,
        });

        throw error;
      }
    }

    const completed = await repository.updateWorkflow({
      workflowId,
      userId,
      updates: {
        status: WORKFLOW_STATUS.COMPLETED,
        currentStep: null,
        completedAt: new Date(),
        errorMessage: null,
      },
    });

    publishWorkflowUpdate({
      workflow: completed,
    });

    return completed;
  } catch (error) {
    const current = await repository.findWorkflowByIdForUser({
      workflowId,
      userId,
    });

    const hasCompletedStep = current.steps.some(
      (step) => step.status === STEP_STATUS.COMPLETED
    );

    await repository.updateWorkflow({
      workflowId,
      userId,
      updates: {
        status: hasCompletedStep
          ? WORKFLOW_STATUS.PARTIALLY_COMPLETED
          : WORKFLOW_STATUS.PENDING,

        errorMessage: "Workflow execution attempt failed.",
        "execution.lastErrorCode":
          error.code || "WORKFLOW_EXECUTION_FAILED",
      },
    });

    await notifyWorkflowUpdate({
      workflowId,
      userId,
    });

    throw error;
  } finally {
    await releaseWorkflowLock({
      workflowId,
      userId,
      workerId,
    });
  }
};

export const createCareerWorkflow = async ({
  userId,
  resumeId,
  targetRole,
  jobDescription,
}) => {
  await assertResumeOwned({
    resumeId,
    userId,
  });

  const workflow = await repository.createWorkflow({
    user: userId,
    resume: resumeId,
    targetRole,
    jobDescription,

    status: WORKFLOW_STATUS.PENDING,

    currentStep: WORKFLOW_STEPS.RESUME_ANALYSIS,

    steps: createInitialSteps(),
  });

  try {
    await enqueueCareerWorkflow({
      workflowId: workflow._id,
      userId,
    });
  } catch (error) {
    await repository.updateWorkflow({
      workflowId: workflow._id,
      userId,
      updates: {
        status: WORKFLOW_STATUS.FAILED,
        errorMessage: "Unable to enqueue workflow.",
        "execution.lastErrorCode": "QUEUE_ENQUEUE_FAILED",
      },
    });

    throw new ApiError(
      503,
      "Workflow could not be scheduled. Please try again."
    );
  }

  publishWorkflowUpdate({
    workflow,
  });

  return workflow;
};

const notifyWorkflowUpdate = async ({
  workflowId,
  userId,
}) => {
  const workflow =
    await repository.findWorkflowByIdForUser({
      workflowId,
      userId,
    });

  if (workflow) {
    publishWorkflowUpdate({ workflow });
  }
};
