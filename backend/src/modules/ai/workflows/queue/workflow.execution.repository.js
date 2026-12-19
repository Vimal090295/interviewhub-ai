import CareerWorkflow from "../career-workflow.model.js";

const STALE_LOCK_MS = 5 * 60 * 1000;

export const claimWorkflow = async ({
  workflowId,
  userId,
  workerId,
}) => {
  const now = new Date();
  const staleBefore = new Date(
    now.getTime() - STALE_LOCK_MS
  );

  return CareerWorkflow.findOneAndUpdate(
    {
      _id: workflowId,
      user: userId,

      status: {
        $in: ["pending", "running", "partially_completed"],
      },

      $or: [
        { "execution.lockedAt": null },
        { "execution.lockedAt": { $exists: false } },
        { "execution.lastHeartbeatAt": { $lt: staleBefore } },
      ],
    },
    {
      $set: {
        status: "running",
        "execution.lockedAt": now,
        "execution.workerId": workerId,
        "execution.lastHeartbeatAt": now,
      },

      $inc: {
        "execution.attemptCount": 1,
      },
    },
    { new: true }
  );
};

export const releaseWorkflowLock = async ({
  workflowId,
  userId,
  workerId,
}) => {
  return CareerWorkflow.updateOne(
    {
      _id: workflowId,
      user: userId,
      "execution.workerId": workerId,
    },
    {
      $set: {
        "execution.lockedAt": null,
        "execution.workerId": null,
      },
    }
  );
};

export const updateWorkflowHeartbeat = async ({
  workflowId,
  userId,
  workerId,
}) => {
  return CareerWorkflow.updateOne(
    {
      _id: workflowId,
      user: userId,
      "execution.workerId": workerId,
    },
    {
      $set: {
        "execution.lastHeartbeatAt": new Date(),
      },
    }
  );
};
