
import ApiResponse from "../../../utils/ApiResponse.js";

import {
  registerUser,
  loginUser,
  getCurrentUser,
} from "../services/auth.service.js";

export const register = async (req, res) => {
  const result = await registerUser(req.validated.body);

  res.status(201).json(
    new ApiResponse(
      201,
      result,
      "Registration successful"
    )
  );
};

export const login = async (req, res) => {
  const result = await loginUser(req.validated.body);

  res.status(200).json(
    new ApiResponse(
      200,
      result,
      "Login successful"
    )
  );
};

export const getMe = async (req, res) => {
  const user = await getCurrentUser(req.user.userId);

  res.status(200).json(
    new ApiResponse(
      200,
      user,
      "User profile fetched successfully"
    )
  );
};
