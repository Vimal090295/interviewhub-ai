
import authService from "../auth.service.js";
import asyncHandler from "../../../utils/asyncHandler.js";
import { sendSuccess } from "../../../utils/ApiResponse.js";

const register = asyncHandler(async (req, res) => {
  const result = await authService.register(req.validated.body);

  sendSuccess(res, {
    statusCode: 201,
    message: "Registration successful",
    data: result,
  });
});

const login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.validated.body);

  sendSuccess(res, {
    message: "Login successful",
    data: result,
  });
});

const getMe = asyncHandler(async (req, res) => {
  const user = await authService.getMe(req.user.id);

  sendSuccess(res, {
    message: "User retrieved successfully",
    data: { user },
  });
});

const authController = {
  register,
  login,
  getMe,
};

export default authController;
