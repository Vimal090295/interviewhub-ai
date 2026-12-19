
import asyncHandler from "../../../utils/asyncHandler.js";
import { sendSuccess } from "../../../utils/apiResponse.js";
import coachService from "./coach.service.js";

export const getCoachOverview = asyncHandler(async (req, res) => {
  const result = await coachService.getOverview({
    userId: req.user.id,
    period: req.validated.query.period,
  });

  return sendSuccess(
    res,
    200,
    "Coach overview fetched successfully",
    result
  );
});

export const getCoachSkills = asyncHandler(async (req, res) => {
  const result = await coachService.getSkillPerformance({
    userId: req.user.id,
    period: req.validated.query.period,
  });

  return sendSuccess(
    res,
    200,
    "Skill performance fetched successfully",
    result
  );
});

export const getCoachRecommendations = asyncHandler(async (req, res) => {
  const result = await coachService.getRecommendations({
    userId: req.user.id,
    period: req.validated.query.period,
  });

  return sendSuccess(
    res,
    200,
    "Coach recommendations fetched successfully",
    result
  );
});

export const getCoachHistory = asyncHandler(async (req, res) => {
  const result = await coachService.getHistory({
    userId: req.user.id,
    ...req.validated.query,
  });

  return sendSuccess(
    res,
    200,
    "Mock interview history fetched successfully",
    result
  );
});
