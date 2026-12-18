import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";

import userRepository from "../modules/users/user.repository.js";

import { verifyToken } from "../utils/authTokens.js";

const authMiddleware = asyncHandler(async (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    throw new ApiError(401, "Authentication required");
  }

  const token = authorization.split(" ")[1];

  let decoded;

  try {
    decoded = verifyToken(token);
  } catch {
    throw new ApiError(401, "Invalid or expired access token");
  }

  if (decoded.type !== "access") {
    throw new ApiError(401, "Invalid access token");
  }

  const user = await userRepository.findById(decoded.id);

  if (!user || user.tokenVersion !== decoded.tokenVersion) {
    throw new ApiError(401, "Session is no longer valid");
  }

  req.user = {
    id: user._id.toString(),
    email: user.email,
  };

  next();
});

export default authMiddleware;