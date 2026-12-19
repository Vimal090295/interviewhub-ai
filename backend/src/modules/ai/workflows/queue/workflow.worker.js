import { Worker } from "bullmq";
import { randomUUID } from "node:crypto";

import redisConnection from "./redis.connection.js";
import { env } from "../../../../config/env.js";

import {
  executeCareerWorkflow,
} from "../career-workflow.service.js";

import CareerWorkflow from "../career-workflow.model.js";

import {
  initializeSocketEmitter,
  closeSocketInfrastructure,
} from "../realtime/socket.io.js";

await initializeSocketEmitter();

const workerId = randomUUID();

const worker = new Worker(
  env.AI_WORKFLOW_QUEUE,

  async (job) => {
    const { workflowId, userId } = job.data;

    if (!workflowId || !userId) {
      throw new Error("Invalid workflow job payload.");
    }

    const heartbeat = setInterval(() => {
      CareerWorkflow.updateOne(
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
      ).catch((error) => {
        console.error(
          "Workflow heartbeat failed:",
          error.message
        );
      });
    }, 30000);

    try {
      return await executeCareerWorkflow({
        workflowId,
        userId,
        workerId,
      });
    } finally {
      clearInterval(heartbeat);
    }
  },

  {
    connection: redisConnection,
    concurrency: env.AI_WORKFLOW_CONCURRENCY,
  }
);

worker.on("completed", (job) => {
  console.log(`Workflow job completed: ${job.id}`);
});

worker.on("failed", async (job, error) => {
  if (!job) return;

  console.error(
    `Workflow job failed: ${job.id}`,
    error.message
  );

  const attempts = job.opts.attempts || 1;
  const finalAttempt = job.attemptsMade >= attempts;

  if (finalAttempt) {
    await CareerWorkflow.updateOne(
      {
        _id: job.data.workflowId,
        user: job.data.userId,
        status: { $ne: "completed" },
      },
      {
        $set: {
          status: "failed",
          currentStep: null,
          errorMessage: "Workflow failed after retry attempts.",
          "execution.lastErrorCode": "MAX_RETRIES_EXCEEDED",
          "execution.lockedAt": null,
          "execution.workerId": null,
        },
      }
    );
  }
});

worker.on("error", (error) => {
  console.error("Workflow worker error:", error.message);
});

console.log(`Career workflow worker started: ${workerId}`);