import authService from "../auth.service.js";

import asyncHandler from "../../../utils/asyncHandler.js";
import { sendSuccess } from "../../../utils/ApiResponse.js";

import { env } from "../../../config/env.js";

const cookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/api/v1/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const setRefreshCookie = (res, token) => {
  res.cookie("refreshToken", token, cookieOptions);
};

const clearRefreshCookie = (res) => {
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/v1/auth",
  });
};

const register = asyncHandler(async (req, res) => {
  const result = await authService.register(req.validated.body);

  setRefreshCookie(res, result.refreshToken);

  sendSuccess(res, {
    statusCode: 201,
    message: "Registration successful",
    data: {
      user: result.user,
      accessToken: result.accessToken,
      token: result.accessToken,
    },
  });
});

const login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.validated.body);

  setRefreshCookie(res, result.refreshToken);

  sendSuccess(res, {
    message: "Login successful",
    data: {
      user: result.user,
      accessToken: result.accessToken,
      token: result.accessToken,
    },
  });
});

const refresh = asyncHandler(async (req, res) => {
  const result = await authService.refreshAccessToken(
    req.cookies?.refreshToken
  );

  setRefreshCookie(res, result.refreshToken);

  sendSuccess(res, {
    message: "Token refreshed successfully",
    data: {
      accessToken: result.accessToken,
      token: result.accessToken,
    },
  });
});

const getMe = asyncHandler(async (req, res) => {
  const user = await authService.getMe(req.user.id);

  sendSuccess(res, {
    message: "User retrieved successfully",
    data: { user },
  });
});

const logout = asyncHandler(async (req, res) => {
  await authService.logout(req.user.id);

  clearRefreshCookie(res);

  sendSuccess(res, {
    message: "Logout successful",
    data: null,
  });
});

const changePassword = asyncHandler(async (req, res) => {
  await authService.changePassword(
    req.user.id,
    req.validated.body
  );

  clearRefreshCookie(res);

  sendSuccess(res, {
    message: "Password changed successfully. Please log in again.",
    data: null,
  });
});

const authController = {
  register,
  login,
  refresh,
  getMe,
  logout,
  changePassword,
};

export default authController;