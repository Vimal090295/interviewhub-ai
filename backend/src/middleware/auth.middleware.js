
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import ApiError from "../utils/ApiError.js";

const authMiddleware = (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return next(
      new ApiError(401, "Authentication required")
    );
  }

  const token = authorization.split(" ")[1];

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);

    req.user = {
      id: decoded.id,
    };

    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return next(
        new ApiError(401, "Authentication token expired")
      );
    }

    return next(
      new ApiError(401, "Invalid authentication token")
    );
  }
};

export default authMiddleware;
