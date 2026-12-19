import AIUsage from "./ai-usage.model.js";
import mongoose from "mongoose";
export const getUsageSummary = async ({
  userId,
  from,
  to,
}) => {
  const match = { user: new mongoose.Types.ObjectId(userId), };

  if (from || to) {
    match.createdAt = {};

    if (from) match.createdAt.$gte = new Date(from);
    if (to) match.createdAt.$lte = new Date(to);
  }

  const [summary] = await AIUsage.aggregate([
    { $match: match },
    {
      $group: {
        _id: null,
        totalRequests: { $sum: 1 },
        successfulRequests: {
          $sum: {
            $cond: [{ $eq: ["$status", "success"] }, 1, 0],
          },
        },
        failedRequests: {
          $sum: {
            $cond: [{ $eq: ["$status", "failed"] }, 1, 0],
          },
        },
        totalInputTokens: { $sum: "$inputTokens" },
        totalOutputTokens: { $sum: "$outputTokens" },
        totalTokens: { $sum: "$totalTokens" },
        knownEstimatedCost: { $sum: "$estimatedCost" },
        averageDurationMs: { $avg: "$durationMs" },
      },
    },
  ]);

  const byOperation = await AIUsage.aggregate([
    { $match: match },
    {
      $group: {
        _id: "$operation",
        requests: { $sum: 1 },
        failures: {
          $sum: {
            $cond: [{ $eq: ["$status", "failed"] }, 1, 0],
          },
        },
        tokens: { $sum: "$totalTokens" },
        estimatedCost: { $sum: "$estimatedCost" },
        averageDurationMs: { $avg: "$durationMs" },
      },
    },
    { $sort: { requests: -1 } },
  ]);

  return {
    summary: summary || {
      totalRequests: 0,
      successfulRequests: 0,
      failedRequests: 0,
      totalInputTokens: 0,
      totalOutputTokens: 0,
      totalTokens: 0,
      knownEstimatedCost: 0,
      averageDurationMs: 0,
    },
    byOperation,
  };
};

export const getRecentUsage = async ({ userId, limit = 20 }) => {
  return AIUsage.find({ user: userId })
    .select(
      "operation provider model status inputTokens outputTokens totalTokens durationMs estimatedCost currency correlationId createdAt errorCode"
    )
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();
};