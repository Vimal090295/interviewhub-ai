
import repository from "./interview-prep.repository.js";
import ApiError from "../../utils/ApiError.js";

const getQuestions = async (userId, filters) => {
  const { questions, total } = await repository.findQuestions(
    userId,
    filters
  );

  const totalPages = Math.ceil(total / filters.limit);

  return {
    questions,
    pagination: {
      page: filters.page,
      limit: filters.limit,
      total,
      totalPages,
      hasNextPage: filters.page < totalPages,
      hasPreviousPage: filters.page > 1,
    },
  };
};

const getQuestionById = async (questionId) => {
  const question = await repository.findQuestionById(questionId);

  if (!question) {
    throw new ApiError(404, "Question not found");
  }

  return question;
};

const getQuestionProgress = async (userId, questionId) => {
  await getQuestionById(questionId);

  const progress = await repository.findProgress(userId, questionId);

  return progress || {
    status: "not_started",
    notes: "",
    confidence: null,
    lastPracticedAt: null,
    completedAt: null,
  };
};

const updateQuestionProgress = async (
  userId,
  questionId,
  progressData
) => {
  await getQuestionById(questionId);

  return repository.upsertProgress(
    userId,
    questionId,
    progressData
  );
};

const getProgressSummary = async (userId) => {
  return repository.getProgressSummary(userId);
};

const service = {
  getQuestions,
  getQuestionById,
  getQuestionProgress,
  updateQuestionProgress,
  getProgressSummary,
};

export default service;
