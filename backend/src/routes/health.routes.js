
import express from "express";
import ApiResponse from "../utils/ApiResponse.js";

const router = express.Router();

router.get("/", (req, res) => {
  const response = new ApiResponse(
    200,
    {
      status: "healthy",
      service: "InterviewHub AI API",
      timestamp: new Date().toISOString(),
    },
    "Backend is healthy"
  );

  res.status(200).json(response);
});

export default router;
