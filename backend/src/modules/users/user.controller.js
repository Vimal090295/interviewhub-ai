
import userService from "./user.service.js";

import asyncHandler from "../../utils/asyncHandler.js";
import { sendSuccess } from "../../utils/apiResponse.js";

const getProfile = asyncHandler(async (req, res) => {
  const profile = await userService.getProfile(req.user.id);

  sendSuccess(res, {
    message: "Profile retrieved successfully",
    data: { profile },
  });
});

const updateProfile = asyncHandler(async (req, res) => {
  const profile = await userService.updateProfile(
    req.user.id,
    req.validated.body
  );

  sendSuccess(res, {
    message: "Profile updated successfully",
    data: { profile },
  });
});

const getSettings = asyncHandler(async (req, res) => {
  const settings = await userService.getSettings(req.user.id);

  sendSuccess(res, {
    message: "Settings retrieved successfully",
    data: { settings },
  });
});

const updateSettings = asyncHandler(async (req, res) => {
  const settings = await userService.updateSettings(
    req.user.id,
    req.validated.body
  );

  sendSuccess(res, {
    message: "Settings updated successfully",
    data: { settings },
  });
});

const userController = {
  getProfile,
  updateProfile,
  getSettings,
  updateSettings,
};

export default userController;
