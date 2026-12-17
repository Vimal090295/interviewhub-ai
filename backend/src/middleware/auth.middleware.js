
import jwt from "jsonwebtoken";

import { env } from "../config/env.js";
import ApiError from "../utils/ApiError.js";

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(
      new ApiError(401, "Authentication required")
    );
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return next(
      new ApiError(401, "Authentication token missing")
    );
  }

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);

    if (!decoded.userId) {
      throw new Error("Invalid token payload");
    }

    req.user = {
      userId: decoded.userId,
    };

    next();
  } catch (error) {
    return next(
      new ApiError(401, "Invalid or expired token")
    );
  }
};

export default authMiddleware;
