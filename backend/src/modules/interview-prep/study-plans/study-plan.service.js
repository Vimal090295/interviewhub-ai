
import ApiError from "../../../utils/ApiError.js";

import studyPlanRepository from "./study-plan.repository.js";

import coachService from "../coach/coach.service.js";

import { generateStructuredAI } from "../../ai/ai.service.js";

import { studyPlanJsonSchema } from "./study-plan.schema.js";

import { buildStudyPlanPrompt } from "./study-plan.prompt.js";

const validateGeneratedPlan = ({
  plan,
  durationDays,
  dailyStudyMinutes,
  includeWeekends,
}) => {
  if (!plan || !Array.isArray(plan.days)) {
    throw new ApiError(502, "AI returned an invalid study plan");
  }

  if (plan.days.length !== durationDays) {
    throw new ApiError(
      502,
      "AI generated an incorrect number of study days"
    );
  }

  for (let index = 0; index < plan.days.length; index += 1) {
    const day = plan.days[index];

    if (day.dayNumber !== index + 1) {
      throw new ApiError(
        502,
        "AI generated invalid study day numbering"
      );
    }

    const totalMinutes = day.tasks.reduce(
      (total, task) => total + task.estimatedMinutes,
      0
    );

    if (totalMinutes > dailyStudyMinutes) {
      throw new ApiError(
        502,
        `Study time exceeds daily budget on day ${day.dayNumber}`
      );
    }
  }

  // The model numbers study sessions, not calendar dates.
  // Weekend availability is included in the prompt. Calendar
  // scheduling can be added when a start date is introduced.
  if (typeof includeWeekends !== "boolean") {
    throw new ApiError(400, "Invalid weekend preference");
  }
};

const generatePlan = async ({
  userId,
  targetRole,
  goal,
  durationDays,
  dailyStudyMinutes,
  includeWeekends,
  focusTopics,
  period,
}) => {
  const [overview, skillResult, recommendationResult] =
    await Promise.all([
      coachService.getOverview({ userId, period }),
      coachService.getSkillPerformance({ userId, period }),
      coachService.getRecommendations({ userId, period }),
    ]);

  const skills = skillResult.skills || [];
  const recommendations =
    recommendationResult.recommendations || [];

  const aiResult = await generateStructuredAI({
    systemPrompt:
      "You are a professional technical interview preparation coach. Create practical, measurable learning plans.",

    userPrompt: buildStudyPlanPrompt({
      targetRole,
      goal,
      durationDays,
      dailyStudyMinutes,
      includeWeekends,
      overview,
      skills,
      recommendations,
      focusTopics,
    }),

    schemaName: "personalized_interview_study_plan",
    jsonSchema: studyPlanJsonSchema,
  });

  const generated = aiResult.data;

  validateGeneratedPlan({
    plan: generated,
    durationDays,
    dailyStudyMinutes,
    includeWeekends,
  });

  const plan = await studyPlanRepository.create({
    user: userId,
    title: generated.title,
    targetRole,
    goal,
    durationDays,
    dailyStudyMinutes,
    status: "active",

    days: generated.days.map((day) => ({
      ...day,
      tasks: day.tasks.map((task) => ({
        ...task,
        status: "not_started",
      })),
    })),

    analyticsSnapshot: {
      averageScore: overview.averageScore || 0,
      skillGaps: generated.skillGaps || [],
      strengths: generated.strengths || [],
    },

    generation: {
      provider: aiResult.metadata?.provider || "openai",
      model: aiResult.metadata?.model || "",
      responseId: aiResult.metadata?.responseId || "",
      inputTokens: aiResult.metadata?.inputTokens ?? null,
      outputTokens: aiResult.metadata?.outputTokens ?? null,
    },
  });

  return plan;
};

const getPlan = async ({ planId, userId }) => {
  const plan = await studyPlanRepository.findByIdForUser(
    planId,
    userId
  );

  if (!plan) {
    throw new ApiError(404, "Study plan not found");
  }

  return plan;
};

const getPlans = async (userId) =>
  studyPlanRepository.findAllForUser(userId);

const updateTask = async ({
  planId,
  taskId,
  userId,
  status,
  notes,
}) => {
  const plan = await getPlan({ planId, userId });

  if (plan.status === "completed") {
    throw new ApiError(
      400,
      "Cannot update tasks in a completed study plan"
    );
  }

  let targetTask = null;

  for (const day of plan.days) {
    targetTask = day.tasks.id(taskId);

    if (targetTask) break;
  }

  if (!targetTask) {
    throw new ApiError(404, "Study task not found");
  }

  targetTask.status = status;

  if (notes !== undefined) {
    targetTask.notes = notes;
  }

  targetTask.completedAt =
    status === "completed" ? new Date() : null;

  const allTasks = plan.days.flatMap((day) => day.tasks);

  const allCompleted = allTasks.every(
    (task) => task.status === "completed"
  );

  if (allCompleted) {
    plan.status = "completed";
    plan.completedAt = new Date();
  } else {
    plan.completedAt = null;
  }

  await studyPlanRepository.save(plan);

  return plan;
};

const updatePlanStatus = async ({
  planId,
  userId,
  status,
}) => {
  const plan = await getPlan({ planId, userId });

  if (plan.status === "completed") {
    throw new ApiError(
      400,
      "Completed study plans cannot be paused or resumed"
    );
  }

  plan.status = status;

  await studyPlanRepository.save(plan);

  return plan;
};

const deletePlan = async ({ planId, userId }) => {
  const deleted = await studyPlanRepository.deleteByIdForUser(
    planId,
    userId
  );

  if (!deleted) {
    throw new ApiError(404, "Study plan not found");
  }

  return { id: deleted._id };
};

export default {
  generatePlan,
  getPlan,
  getPlans,
  updateTask,
  updatePlanStatus,
  deletePlan,
};
