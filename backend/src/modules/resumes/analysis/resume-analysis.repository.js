
import ResumeAnalysis from "./resume-analysis.model.js";

const create = (data) => ResumeAnalysis.create(data);

const findByIdForUser = (analysisId, userId) =>
  ResumeAnalysis.findOne({
    _id: analysisId,
    user: userId,
  });

const findLatestForResume = (resumeId, userId) =>
  ResumeAnalysis.findOne({
    resume: resumeId,
    user: userId,
    status: "completed",
  }).sort({ createdAt: -1 });

const findAllForResume = (resumeId, userId) =>
  ResumeAnalysis.find({
    resume: resumeId,
    user: userId,
  })
    .sort({ createdAt: -1 })
    .select("-errorMessage");

const markCompleted = (analysisId, result, metadata) =>
  ResumeAnalysis.findByIdAndUpdate(
    analysisId,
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

const markFailed = (analysisId, message) =>
  ResumeAnalysis.findByIdAndUpdate(analysisId, {
    $set: {
      status: "failed",
      errorMessage: message,
    },
  });


const findProcessingForResume = (resumeId, userId) =>
  ResumeAnalysis.findOne({
    resume: resumeId,
    user: userId,
    status: "processing",
  });



export default {
  create,
  findByIdForUser,
  findLatestForResume,
  findAllForResume,
  markCompleted,
  markFailed,
  findProcessingForResume,
};
