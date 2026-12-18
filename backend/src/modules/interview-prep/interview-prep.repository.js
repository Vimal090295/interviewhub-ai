
import Question from "./question.model.js";
import QuestionProgress from "./question-progress.model.js";
import mongoose from "mongoose";

const findQuestions = async (userId, filters) => {
  const {
    page,
    limit,
    search,
    category,
    difficulty,
    status,
    sortBy,
    sortOrder,
  } = filters;

  const query = { isActive: true };

  if (category) query.category = category;
  if (difficulty) query.difficulty = difficulty;

  if (search) {
    const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escaped, "i");

    query.$or = [
      { question: regex },
      { answerGuidance: regex },
      { tags: regex },
    ];
  }

  const skip = (page - 1) * limit;
  const sort = { [sortBy]: sortOrder === "asc" ? 1 : -1 };

  const [questions, total] = await Promise.all([
    Question.find(query)
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean(),
    Question.countDocuments(query),
  ]);

  const questionIds = questions.map((item) => item._id);

  const progressRecords = await QuestionProgress.find({
    user: userId,
    question: { $in: questionIds },
  }).lean();

  const progressMap = new Map(
    progressRecords.map((item) => [
      item.question.toString(),
      item,
    ])
  );

  let results = questions.map((question) => ({
    ...question,
    progress: progressMap.get(question._id.toString()) || {
      status: "not_started",
      notes: "",
      confidence: null,
      lastPracticedAt: null,
      completedAt: null,
    },
  }));

  if (status) {
    results = results.filter((item) => item.progress.status === status);
  }

  return {
    questions: results,
    total: status ? results.length : total,
  };
};

const findQuestionById = (id) =>
  Question.findOne({ _id: id, isActive: true }).lean();

const findProgress = (userId, questionId) =>
  QuestionProgress.findOne({
    user: userId,
    question: questionId,
  }).lean();

const upsertProgress = async (userId, questionId, updateData) => {
  const update = { ...updateData };

  if (update.status === "completed") {
    update.completedAt = new Date();
  } else if (update.status) {
    update.completedAt = null;
  }

  if (update.status === "in_progress" || update.status === "completed") {
    update.lastPracticedAt = new Date();
  }

  return QuestionProgress.findOneAndUpdate(
    { user: userId, question: questionId },
    {
      $set: update,
      $setOnInsert: {
        user: userId,
        question: questionId,
      },
    },
    {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    }
  ).lean();
};

const getProgressSummary = async (userId) => {
  const [totalQuestions, groupedProgress] = await Promise.all([
    Question.countDocuments({ isActive: true }),
    QuestionProgress.aggregate([
{
  $match: {
    user: new mongoose.Types.ObjectId(userId),
  },
},
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]),
  ]);

  const counts = {
    not_started: 0,
    in_progress: 0,
    completed: 0,
  };

  for (const item of groupedProgress) {
    counts[item._id] = item.count;
  }

  const practiced = counts.in_progress + counts.completed;
  const notStarted = Math.max(totalQuestions - practiced, 0);

  return {
    totalQuestions,
    completed: counts.completed,
    inProgress: counts.in_progress,
    notStarted,
    completionPercentage: totalQuestions
      ? Math.round((counts.completed / totalQuestions) * 100)
      : 0,
  };
};

const repository = {
  findQuestions,
  findQuestionById,
  findProgress,
  upsertProgress,
  getProgressSummary,
};

export default repository;
