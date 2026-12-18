
import mongoose from "mongoose";

import Interview from "./interview.model.js";
import Application from "../applications/application.model.js";
import interviewRepository from "./interview.repository.js";
import ApiError from "../../utils/ApiError.js";

const ensureApplicationOwnership = async (applicationId, userId) => {
  if (!applicationId) return;

  const application = await Application.findOne({
    _id: applicationId,
    user: userId,
  }).select("_id");

  if (!application) {
    throw new ApiError(404, "Linked job application not found");
  }
};

const getOwnedInterview = async (userId, interviewId) => {
  const interview = await interviewRepository.findByIdForUser(
    interviewId,
    userId
  );

  if (!interview) {
    throw new ApiError(404, "Interview not found");
  }

  return interview;
};

const getRound = (interview, roundId) => {
  const round = interview.rounds.id(roundId);

  if (!round) {
    throw new ApiError(404, "Interview round not found");
  }

  return round;
};

const createInterview = async (userId, data) => {
  await ensureApplicationOwnership(data.application, userId);

  return interviewRepository.create({
    ...data,
    user: userId,
  });
};

const getInterviews = async (userId, filters) => {
  const { interviews, total } =
    await interviewRepository.findAllForUser(userId, filters);

  const totalPages = Math.ceil(total / filters.limit);

  return {
    interviews,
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

const getInterviewById = (userId, interviewId) =>
  getOwnedInterview(userId, interviewId);

const updateInterview = async (userId, interviewId, data) => {
  if (Object.hasOwn(data, "application")) {
    await ensureApplicationOwnership(data.application, userId);
  }

  const interview = await interviewRepository.updateByIdForUser(
    interviewId,
    userId,
    data
  );

  if (!interview) {
    throw new ApiError(404, "Interview not found");
  }

  return interview;
};

const deleteInterview = async (userId, interviewId) => {
  const interview = await interviewRepository.deleteByIdForUser(
    interviewId,
    userId
  );

  if (!interview) {
    throw new ApiError(404, "Interview not found");
  }

  return { id: interviewId };
};

const addRound = async (userId, interviewId, data) => {
  const interview = await getOwnedInterview(userId, interviewId);

  interview.rounds.push(data);
  await interview.save();

  return interview;
};

const updateRound = async (userId, interviewId, roundId, data) => {
  const interview = await getOwnedInterview(userId, interviewId);
  const round = getRound(interview, roundId);

  Object.assign(round, data);

  await interview.save();

  return interview;
};

const deleteRound = async (userId, interviewId, roundId) => {
  const interview = await getOwnedInterview(userId, interviewId);
  const round = getRound(interview, roundId);

  round.deleteOne();
  await interview.save();

  return interview;
};

const addQuestion = async (userId, interviewId, roundId, data) => {
  const interview = await getOwnedInterview(userId, interviewId);
  const round = getRound(interview, roundId);

  round.questions.push(data);
  await interview.save();

  return round;
};

const updateQuestion = async (
  userId,
  interviewId,
  roundId,
  questionId,
  data
) => {
  const interview = await getOwnedInterview(userId, interviewId);
  const round = getRound(interview, roundId);
  const question = round.questions.id(questionId);

  if (!question) {
    throw new ApiError(404, "Preparation question not found");
  }

  Object.assign(question, data);

  if (Object.hasOwn(data, "isPracticed")) {
    question.practicedAt = data.isPracticed ? new Date() : null;
  }

  await interview.save();

  return question;
};

const getPreparationProgress = async (userId, interviewId) => {
  const interview = await getOwnedInterview(userId, interviewId);

  const rounds = interview.rounds.map((round) => {
    const totalQuestions = round.questions.length;
    const practicedQuestions = round.questions.filter(
      (question) => question.isPracticed
    ).length;

    return {
      roundId: round._id,
      roundName: round.name,
      totalQuestions,
      practicedQuestions,
      remainingQuestions: totalQuestions - practicedQuestions,
      completionPercentage: totalQuestions
        ? Math.round((practicedQuestions / totalQuestions) * 100)
        : 0,
    };
  });

  const totalQuestions = rounds.reduce(
    (sum, round) => sum + round.totalQuestions,
    0
  );

  const practicedQuestions = rounds.reduce(
    (sum, round) => sum + round.practicedQuestions,
    0
  );

  return {
    interviewId: interview._id,
    company: interview.company,
    role: interview.role,
    totalRounds: rounds.length,
    totalQuestions,
    practicedQuestions,
    remainingQuestions: totalQuestions - practicedQuestions,
    completionPercentage: totalQuestions
      ? Math.round((practicedQuestions / totalQuestions) * 100)
      : 0,
    rounds,
  };
};

const interviewService = {
  createInterview,
  getInterviews,
  getInterviewById,
  updateInterview,
  deleteInterview,
  addRound,
  updateRound,
  deleteRound,
  addQuestion,
  updateQuestion,
  getPreparationProgress,
};

export default interviewService;
