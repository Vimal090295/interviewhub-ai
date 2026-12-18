
import resumeService from "./resume.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import { sendSuccess } from "../../utils/apiResponse.js";

export const uploadResume = asyncHandler(async (req, res) => {
  const resume = await resumeService.uploadResume(
    req.user.id,
    req.file
  );

  return sendSuccess(res, {
    statusCode: 201,
    message: "Resume uploaded successfully",
    data: resume,
  });
});

export const getResumes = asyncHandler(async (req, res) => {
  const result = await resumeService.getResumes(
    req.user.id,
    req.validated.query
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Resumes retrieved successfully",
    data: result,
  });
});

export const getResumeById = asyncHandler(async (req, res) => {
  const resume = await resumeService.getResumeById(
    req.user.id,
    req.validated.params.id
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Resume retrieved successfully",
    data: resume,
  });
});

export const downloadResume = asyncHandler(async (req, res, next) => {
  const { resume, filePath } =
    await resumeService.getResumeForDownload(
      req.user.id,
      req.validated.params.id
    );

  res.download(filePath, resume.originalName, (error) => {
    if (error && !res.headersSent) {
      next(error);
    }
  });
});

export const setPrimaryResume = asyncHandler(async (req, res) => {
  const resume = await resumeService.setPrimaryResume(
    req.user.id,
    req.validated.params.id
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Primary resume updated successfully",
    data: resume,
  });
});

export const deleteResume = asyncHandler(async (req, res) => {
  const result = await resumeService.deleteResume(
    req.user.id,
    req.validated.params.id
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Resume deleted successfully",
    data: result,
  });
});
