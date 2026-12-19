import { runAgent } from "./agent.service.js";
import asyncHandler from "../../../utils/asyncHandler.js";
import { orchestrateAgentRequest } from "./orchestration/orchestrator.service.js";

export const executeAgent = async (req, res, next) => {
  try {
    const result = await runAgent({
      userId: req.user.id,
      message: req.validated.body.message,
    });

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const runAgent = asyncHandler(async (req, res) => {
  const result = await orchestrateAgentRequest({
    userId: req.user.id,
    message: req.validated.body.message,
  });

  return res.status(200).json({
    success: true,
    data: result,
  });
});