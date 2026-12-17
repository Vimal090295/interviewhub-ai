
import ApiError from "../utils/ApiError.js";

const errorMiddleware = (err, req, res, next) => {
  let error = err;

  if (
  err instanceof SyntaxError &&
  err.status === 400 &&
  "body" in err
) {
  return res.status(400).json({
    success: false,
    statusCode: 400,
    message: "Invalid JSON request body",
    errors: [],
  });
}

  // Handle Zod validation errors
  if (err.name === "ZodError") {
    return res.status(400).json({
      success: false,
      statusCode: 400,
      message: "Validation failed",
      errors: err.issues,
    });
  }

  // Handle MongoDB duplicate key errors
  if (err.code === 11000) {
    error = new ApiError(
      409,
      "A record with this value already exists"
    );
  }

  // Handle Mongoose invalid ObjectId errors
  if (err.name === "CastError") {
    error = new ApiError(400, "Invalid resource identifier");
  }

  const statusCode = error.statusCode || 500;
  const message =
    statusCode === 500
      ? "Internal server error"
      : error.message;

  if (statusCode === 500) {
    console.error(err);
  }

  return res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    errors: error.errors || [],
  });
};

export default errorMiddleware;
