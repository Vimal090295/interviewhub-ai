import ApiError from "../../../utils/ApiError.js";

/**
 * Verify that the resume belongs to the authenticated user.
 *
 * Connect this to your existing Resume repository/service.
 */
export const assertResumeOwned = async ({
  resumeId,
  userId,
}) => {
  // TODO: Replace with your Task 24 ownership lookup.
  throw new ApiError(
    501,
    "Resume ownership adapter has not been connected."
  );
};

/**
 * Task 28: Analyze the resume.
 *
 * Expected return:
 * { id: "resume-analysis-id", summary: "..." }
 */
export const runResumeAnalysis = async ({
  resumeId,
  userId,
}) => {
  // TODO: Connect to Task 28 resume-analysis service.
  throw new ApiError(
    501,
    "Resume analysis adapter has not been connected."
  );
};

/**
 * Task 29: Match the resume against the job description.
 *
 * Expected return:
 * { id: "resume-match-id", summary: "..." }
 */
export const runJobMatching = async ({
  resumeId,
  userId,
  jobDescription,
}) => {
  // TODO: Connect to Task 29 resume-matching service.
  throw new ApiError(
    501,
    "Job matching adapter has not been connected."
  );
};

/**
 * Task 30: Generate personalized interview questions.
 *
 * Expected return:
 * { id: "generated-question-set-id", summary: "..." }
 */
export const runInterviewQuestionGeneration = async ({
  resumeId,
  resumeMatchId,
  userId,
  targetRole,
}) => {
  // TODO: Connect to Task 30 question-generation service.
  throw new ApiError(
    501,
    "Interview question adapter has not been connected."
  );
};

/**
 * Task 34: Generate a personalized study plan.
 *
 * Expected return:
 * { id: "study-plan-id", summary: "..." }
 */
export const runStudyPlanGeneration = async ({
  resumeId,
  resumeMatchId,
  userId,
  targetRole,
}) => {
  // TODO: Connect to Task 34 study-plan service.
  throw new ApiError(
    501,
    "Study plan adapter has not been connected."
  );
};