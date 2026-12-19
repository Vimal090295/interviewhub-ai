export const WORKFLOW_STATUS = {
  PENDING: "pending",
  RUNNING: "running",
  COMPLETED: "completed",
  PARTIALLY_COMPLETED: "partially_completed",
  FAILED: "failed",
};

export const STEP_STATUS = {
  PENDING: "pending",
  RUNNING: "running",
  COMPLETED: "completed",
  FAILED: "failed",
  SKIPPED: "skipped",
};

export const WORKFLOW_STEPS = {
  RESUME_ANALYSIS: "resume_analysis",
  JOB_MATCHING: "job_matching",
  INTERVIEW_QUESTION_GENERATION: "interview_question_generation",
  STUDY_PLAN_GENERATION: "study_plan_generation",
};

export const WORKFLOW_STEP_ORDER = [
  WORKFLOW_STEPS.RESUME_ANALYSIS,
  WORKFLOW_STEPS.JOB_MATCHING,
  WORKFLOW_STEPS.INTERVIEW_QUESTION_GENERATION,
  WORKFLOW_STEPS.STUDY_PLAN_GENERATION,
];