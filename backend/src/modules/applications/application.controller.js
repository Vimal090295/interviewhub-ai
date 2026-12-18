
import applicationService from "./application.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import { sendSuccess } from "../../utils/apiResponse.js";

export const createApplication = asyncHandler(async (req, res) => {
  const application = await applicationService.createApplication(
    req.user.id,
    req.validated.body
  );

  return sendSuccess(res, {
    statusCode: 201,
    message: "Application created successfully",
    data: application,
  });
});

export const getApplications = asyncHandler(async (req, res) => {
  const result = await applicationService.getApplications(
    req.user.id,
    req.validated.query
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Applications retrieved successfully",
    data: result,
  });
});

export const getApplicationById = asyncHandler(async (req, res) => {
  const application = await applicationService.getApplicationById(
    req.user.id,
    req.validated.params.id
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Application retrieved successfully",
    data: application,
  });
});

export const updateApplication = asyncHandler(async (req, res) => {
  const application = await applicationService.updateApplication(
    req.user.id,
    req.validated.params.id,
    req.validated.body
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Application updated successfully",
    data: application,
  });
});

export const deleteApplication = asyncHandler(async (req, res) => {
  const result = await applicationService.deleteApplication(
    req.user.id,
    req.validated.params.id
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Application deleted successfully",
    data: result,
  });
});
