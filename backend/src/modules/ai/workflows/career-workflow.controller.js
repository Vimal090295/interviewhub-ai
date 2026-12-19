import asyncHandler from "../../../utils/asyncHandler.js";

import {
  getCareerWorkflow,
  getMyCareerWorkflows,
  createCareerWorkflow,
  retryCareerWorkflow,
} from "./career-workflow.service.js";

export const createWorkflow = asyncHandler(
  async (req, res) => {
    const workflow = await createCareerWorkflow({
      userId: req.user.id,
      resumeId: req.validated.body.resumeId,
      targetRole: req.validated.body.targetRole,
      jobDescription: req.validated.body.jobDescription,
    });

    return res.status(202).json({
      success: true,
      message: "Career workflow queued.",
     data: {
        workflowId: workflow._id,
        status: workflow.status,
      },
    });
  }
);

export const getWorkflow = asyncHandler(
  async (req, res) => {
    const workflow = await getCareerWorkflow({
      workflowId: req.validated.params.workflowId,
      userId: req.user.id,
    });

    return res.status(200).json({
      success: true,
      data: workflow,
    });
  }
);

export const getMyWorkflows = asyncHandler(
  async (req, res) => {
    const workflows = await getMyCareerWorkflows(
      req.user.id
    );

    return res.status(200).json({
      success: true,
      data: workflows,
    });
  }
);

export const retryWorkflow = asyncHandler(
  async (req, res) => {
    const result = await retryCareerWorkflow({
      workflowId: req.validated.params.workflowId,
      userId: req.user.id,
    });

    return res.status(202).json({
      success: true,
      data: result,
    });
  }
);