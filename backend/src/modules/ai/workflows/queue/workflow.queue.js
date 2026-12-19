import { Queue } from "bullmq";

import redisConnection from "./redis.connection.js";
import { env } from "../../../../config/env.js";

export const workflowQueue = new Queue(
  env.AI_WORKFLOW_QUEUE,
  {
    connection: redisConnection,

    defaultJobOptions: {
      attempts: env.AI_WORKFLOW_ATTEMPTS,

      backoff: {
        type: "exponential",
        delay: env.AI_WORKFLOW_BACKOFF_MS,
      },

      removeOnComplete: {
        age: 24 * 60 * 60,
        count: 1000,
      },

      removeOnFail: {
        age: 7 * 24 * 60 * 60,
        count: 5000,
      },
    },
  }
);

export const enqueueCareerWorkflow = async ({
  workflowId,
  userId,
  jobId,
}) => {
  return workflowQueue.add(
    "execute-career-workflow",
    {
      workflowId: String(workflowId),
      userId: String(userId),
    },
    {
      // A deterministic job ID prevents duplicate queue entries
      // for this workflow while the corresponding job is retained.
      jobId: jobId || `career-workflow-${workflowId}`,
    }
  );
};