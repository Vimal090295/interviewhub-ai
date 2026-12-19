
import MockInterview from "../mock-interview/mock-interview.model.js";

const getDateFilter = (period) => {
  if (period === "all") {
    return {};
  }

  const days = {
    "7d": 7,
    "30d": 30,
    "90d": 90,
  }[period];

  const fromDate = new Date();
  fromDate.setDate(fromDate.getDate() - days);

  return {
    createdAt: { $gte: fromDate },
  };
};

const findCompletedSessions = async (userId, period) => {
  return MockInterview.find({
    user: userId,
    status: "completed",
    ...getDateFilter(period),
  })
    .select(
      "title role difficulty report transcript startedAt completedAt createdAt"
    )
    .sort({ completedAt: 1 })
    .lean();
};

const findSessionHistory = async ({ userId, period, page, limit }) => {
  const filter = {
    user: userId,
    ...getDateFilter(period),
  };

  const [sessions, total] = await Promise.all([
    MockInterview.find(filter)
      .select(
        "title role difficulty status report.overallScore startedAt completedAt createdAt"
      )
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),

    MockInterview.countDocuments(filter),
  ]);

  return {
    sessions,
    total,
  };
};

export default {
  findCompletedSessions,
  findSessionHistory,
};
