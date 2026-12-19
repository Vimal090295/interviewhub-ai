
import asyncHandler from "../../../utils/asyncHandler.js";
import {sendSuccess} from "../../../utils/apiResponse.js";

import studyPlanService from "./study-plan.service.js";

export const generateStudyPlan = asyncHandler(async (req, res) => {
  const plan = await studyPlanService.generatePlan({
    userId: req.user.id,
    ...req.validated.body,
  });

  return sendSuccess(res, {
    statusCode: 201,
    message: "Personalized study plan generated successfully",
    data: plan,
  });
});

export const getStudyPlans = asyncHandler(async (req, res) => {
  const plans = await studyPlanService.getPlans(req.user.id);

  return sendSuccess(res, {
    message: "Study plans fetched successfully",
    data: plans,
  });
});

export const getStudyPlan = asyncHandler(async (req, res) => {
  const plan = await studyPlanService.getPlan({
    planId: req.validated.params.planId,
    userId: req.user.id,
  });

  return sendSuccess(res, {
    message: "Study plan fetched successfully",
    data: plan,
  });
});

export const updateStudyTask = asyncHandler(async (req, res) => {
  const plan = await studyPlanService.updateTask({
    planId: req.validated.params.planId,
    taskId: req.validated.params.taskId,
    userId: req.user.id,
    ...req.validated.body,
  });

  return sendSuccess(res, {
    message: "Study task updated successfully",
    data: plan,
  });
});

export const updateStudyPlanStatus = asyncHandler(async (req, res) => {
  const plan = await studyPlanService.updatePlanStatus({
    planId: req.validated.params.planId,
    userId: req.user.id,
    status: req.validated.body.status,
  });

  return sendSuccess(res, {
    message: "Study plan status updated successfully",
    data: plan,
  });
});

export const deleteStudyPlan = asyncHandler(async (req, res) => {
  const result = await studyPlanService.deletePlan({
    planId: req.validated.params.planId,
    userId: req.user.id,
  });

  return sendSuccess(res, {
    message: "Study plan deleted successfully",
    data: result,
  });
});
