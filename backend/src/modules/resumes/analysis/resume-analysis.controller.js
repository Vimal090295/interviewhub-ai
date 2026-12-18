
import asyncHandler from "../../../utils/asyncHandler.js";
import { sendSuccess } from "../../../utils/apiResponse.js";
import resumeAnalysisService from "./resume-analysis.service.js";

export const startResumeAnalysis = asyncHandler(async (req, res) => {
  const result = await resumeAnalysisService.startAnalysis({
    resumeId: req.validated.params.resumeId,
    userId: req.user.id,
  });

  return sendSuccess(res, {
    statusCode: 201,
    message: "Resume analysis completed successfully",
    data: result,
  });
});

export const getLatestResumeAnalysis = asyncHandler(
  async (req, res) => {
    const result = await resumeAnalysisService.getLatestAnalysis({
      resumeId: req.validated.params.resumeId,
      userId: req.user.id,
    });

    return sendSuccess(res, {
      message: result
        ? "Resume analysis retrieved successfully"
        : "No completed analysis found",
      data: result,
    });
  }
);

export const getResumeAnalysisHistory = asyncHandler(
  async (req, res) => {
    const result = await resumeAnalysisService.getAnalysisHistory({
      resumeId: req.validated.params.resumeId,
      userId: req.user.id,
    });

    return sendSuccess(res, {
      message: "Resume analysis history retrieved successfully",
      data: result,
    });
  }
);
