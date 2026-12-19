import {
  getUsageSummary,
  getRecentUsage,
} from "./ai-usage.repository.js";

export const getMyAIUsageSummary = async (req, res, next) => {
  try {
    const { from, to } = req.validated.query;

    const data = await getUsageSummary({
      userId: req.user.id,
      from,
      to,
    });

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyRecentAIUsage = async (req, res, next) => {
  try {
    const data = await getRecentUsage({
      userId: req.user.id,
      limit: 20,
    });

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};