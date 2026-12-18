
import ResumeMatch from "./resume-match.model.js";

const create = (data) => ResumeMatch.create(data);

const findProcessing = (resumeId, userId) =>
  ResumeMatch.findOne({
    resume: resumeId,
    user: userId,
    status: "processing",
  });

const findByIdForUser = (matchId, resumeId, userId) =>
  ResumeMatch.findOne({
    _id: matchId,
    resume: resumeId,
    user: userId,
  }).select("-errorMessage");

const findAllForResume = (resumeId, userId) =>
  ResumeMatch.find({
    resume: resumeId,
    user: userId,
  })
    .select("-errorMessage")
    .sort({ createdAt: -1 });

const markCompleted = (matchId, result, metadata) =>
  ResumeMatch.findByIdAndUpdate(
    matchId,
    {
      $set: {
        status: "completed",
        result,
        provider: metadata.provider,
        model: metadata.model,
        responseId: metadata.responseId,
        usage: {
          inputTokens: metadata.inputTokens,
          outputTokens: metadata.outputTokens,
          totalTokens: metadata.totalTokens,
        },
        completedAt: new Date(),
      },
    },
    { new: true }
  );

const markFailed = (matchId, message) =>
  ResumeMatch.findByIdAndUpdate(matchId, {
    $set: {
      status: "failed",
      errorMessage: message,
    },
  });

export default {
  create,
  findProcessing,
  findByIdForUser,
  findAllForResume,
  markCompleted,
  markFailed,
};
