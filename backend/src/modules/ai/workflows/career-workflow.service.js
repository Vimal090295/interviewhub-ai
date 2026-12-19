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