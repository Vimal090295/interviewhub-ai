import { emitToUser } from "./socket.io.js";

const getProgress = (steps = []) => {
  if (!steps.length) return 0;

  const completed = steps.filter(
    (step) => step.status === "completed"
  ).length;

  return Math.round(
    (completed / steps.length) * 100
  );
};

export const publishWorkflowUpdate = ({
  workflow,
}) => {
  if (!workflow?.user) {
    return false;
  }

  const payload = {
    workflowId: String(workflow._id),

    status: workflow.status,

    currentStep: workflow.currentStep || null,

    progress: getProgress(workflow.steps),

    steps: workflow.steps.map((step) => ({
      key: step.key,
      status: step.status,
      startedAt: step.startedAt || null,
      completedAt: step.completedAt || null,
    })),

    updatedAt: workflow.updatedAt || new Date(),
  };

  return emitToUser({
    userId: String(workflow.user),
    event: "workflow:update",
    payload,
  });
};