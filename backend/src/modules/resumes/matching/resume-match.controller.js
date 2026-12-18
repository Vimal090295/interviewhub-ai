
import asyncHandler from "../../../utils/asyncHandler.js";
import { sendSuccess } from "../../../utils/apiResponse.js";

import matchService from "./resume-match.service.js";

export const createResumeMatch = asyncHandler(
  async (req, res) => {
    const result = await matchService.createMatch({
      resumeId: req.validated.params.resumeId,
      userId: req.user.id,
      jobDescription: req.validated.body.jobDescription,
    });

    return sendSuccess(res, {
      statusCode: 201,
      message: "Resume and job description matched successfully",
      data: result,
    });
  }
);

export const getResumeMatchHistory = asyncHandler(
  async (req, res) => {
    const result = await matchService.getMatchHistory({
      resumeId: req.validated.params.resumeId,
      userId: req.user.id,
    });

    return sendSuccess(res, {
      message: "Resume match history retrieved successfully",
      data: result,
    });
  }
);

export const getResumeMatchById = asyncHandler(
  async (req, res) => {
    const result = await matchService.getMatchById({
      resumeId: req.validated.params.resumeId,
      matchId: req.validated.params.matchId,
      userId: req.user.id,
    });

    return sendSuccess(res, {
      message: "Resume match report retrieved successfully",
      data: result,
    });
  }
);
