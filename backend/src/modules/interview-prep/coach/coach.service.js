
import coachRepository from "./coach.repository.js";

const average = (values) => {
  if (!values.length) return 0;

  return Math.round(
    values.reduce((total, value) => total + value, 0) / values.length
  );
};

const getScore = (value) =>
  Number.isFinite(value) ? value : 0;

const getOverview = async ({ userId, period }) => {
  const sessions = await coachRepository.findCompletedSessions(
    userId,
    period
  );

  const reports = sessions
    .map((session) => session.report)
    .filter((report) => Number.isFinite(report?.overallScore));

  const overallScores = reports.map((report) =>
    getScore(report.overallScore)
  );

  const firstScore = overallScores[0] ?? 0;
  const latestScore = overallScores.at(-1) ?? 0;

  const scoreChange =
    overallScores.length >= 2
      ? latestScore - firstScore
      : 0;

  const allEvaluations = sessions.flatMap(
    (session) => session.transcript || []
  ).filter((item) => item.feedback);

  const scoreBreakdown = {
    technicalAccuracy: average(
      allEvaluations.map((item) =>
        getScore(item.feedback.technicalAccuracy)
      )
    ),
    completeness: average(
      allEvaluations.map((item) =>
        getScore(item.feedback.completeness)
      )
    ),
    clarity: average(
      allEvaluations.map((item) =>
        getScore(item.feedback.clarity)
      )
    ),
    practicalUnderstanding: average(
      allEvaluations.map((item) =>
        getScore(item.feedback.practicalUnderstanding)
      )
    ),
  };

  const recentSessions = sessions
    .slice(-5)
    .reverse()
    .map((session) => ({
      id: session._id,
      title: session.title,
      role: session.role,
      score: session.report?.overallScore ?? null,
      verdict: session.report?.verdict ?? null,
      completedAt: session.completedAt,
    }));

  return {
    period,
    totalCompletedInterviews: sessions.length,
    averageScore: average(overallScores),
    firstScore,
    latestScore,
    scoreChange,
    scoreBreakdown,
    recentSessions,
  };
};

const getSkillPerformance = async ({ userId, period }) => {
  const sessions = await coachRepository.findCompletedSessions(
    userId,
    period
  );

  const skillMap = new Map();

  for (const session of sessions) {
    for (const item of session.transcript || []) {
      if (!item.feedback) continue;

      const skill = (
        item.relatedSkill || "general"
      ).trim().toLowerCase();

      if (!skillMap.has(skill)) {
        skillMap.set(skill, {
          skill,
          scores: [],
          questionCount: 0,
        });
      }

      const entry = skillMap.get(skill);

      entry.scores.push(
        getScore(item.feedback.overallScore)
      );

      entry.questionCount += 1;
    }
  }

  const skills = [...skillMap.values()]
    .map((item) => ({
      skill: item.skill,
      averageScore: average(item.scores),
      questionCount: item.questionCount,
      level:
        average(item.scores) >= 80
          ? "strong"
          : average(item.scores) >= 60
            ? "developing"
            : "needs_improvement",
    }))
    .sort((a, b) => a.averageScore - b.averageScore);

  return {
    period,
    skills,
  };
};

const getRecommendations = async ({ userId, period }) => {
  const sessions = await coachRepository.findCompletedSessions(
    userId,
    period
  );

  const conceptMap = new Map();

  for (const session of sessions) {
    for (const item of session.transcript || []) {
      const feedback = item.feedback;

      if (!feedback) continue;

      const skill = item.relatedSkill || "general";

      for (const concept of [
        ...(feedback.missingConcepts || []),
        ...(feedback.improvements || []),
      ]) {
        const cleanConcept = concept.trim();

        if (!cleanConcept) continue;

        const key = cleanConcept.toLowerCase();

        if (!conceptMap.has(key)) {
          conceptMap.set(key, {
            topic: cleanConcept,
            skill,
            occurrences: 0,
          });
        }

        conceptMap.get(key).occurrences += 1;
      }
    }
  }

  const recommendations = [...conceptMap.values()]
    .sort((a, b) => b.occurrences - a.occurrences)
    .slice(0, 10)
    .map((item) => ({
      ...item,
      priority:
        item.occurrences >= 3
          ? "high"
          : item.occurrences >= 2
            ? "medium"
            : "low",
      reason: `This topic appeared in ${item.occurrences} feedback item(s) in your selected period.`,
    }));

  return {
    period,
    recommendations,
  };
};

const getHistory = async ({
  userId,
  period,
  page,
  limit,
}) => {
  const result = await coachRepository.findSessionHistory({
    userId,
    period,
    page,
    limit,
  });

  return {
    sessions: result.sessions,
    pagination: {
      page,
      limit,
      total: result.total,
      totalPages: Math.ceil(result.total / limit),
    },
  };
};

export default {
  getOverview,
  getSkillPerformance,
  getRecommendations,
  getHistory,
};
