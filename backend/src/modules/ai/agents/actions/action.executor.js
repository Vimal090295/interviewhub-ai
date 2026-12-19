import crypto from "crypto";

import AgentAction from "./agent-action.model.js";
import ApiError from "../../../../utils/ApiError.js";

import {
  executeApplicationAction,
} from "./application-action.adapter.js";

const stableStringify = (value) => {
  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(",")}]`;
  }

  if (value && typeof value === "object") {
    const keys = Object.keys(value).sort();

    return `{${keys
      .map(
        (key) =>
          `${JSON.stringify(key)}:${stableStringify(value[key])}`
      )
      .join(",")}}`;
  }

  return JSON.stringify(value);
};

const calculateHash = (value) =>
  crypto
    .createHash("sha256")
    .update(stableStringify(value))
    .digest("hex");

const executeRegisteredAction = async (action, userId) => {
  switch (action.actionType) {
    case "archive_application":
    case "update_application_status":
      return executeApplicationAction({
        actionType: action.actionType,
        arguments: action.arguments,
        userId,
        idempotencyKey: action.idempotencyKey,
      });

    default:
      throw new ApiError(400, "Unsupported action type");
  }
};

export const executeApprovedAction = async ({
  actionId,
  userId,
}) => {
  const now = new Date();

  // Atomically claim an approved action.
  // Only one concurrent request can move it to executing.
  const action = await AgentAction.findOneAndUpdate(
    {
      _id: actionId,
      user: userId,
      status: "approved",
      expiresAt: { $gt: now },
    },
    {
      $set: {
        status: "executing",
      },
    },
    { new: true }
  );

  if (!action) {
    const existing = await AgentAction.findOne({
      _id: actionId,
      user: userId,
    });

    if (!existing) {
      throw new ApiError(404, "Action proposal not found");
    }

    if (existing.expiresAt <= now &&
        ["pending", "approved"].includes(existing.status)) {
      await AgentAction.updateOne(
        {
          _id: actionId,
          user: userId,
          status: existing.status,
        },
        { $set: { status: "expired" } }
      );

      throw new ApiError(410, "Action proposal has expired");
    }

    throw new ApiError(
      409,
      "Action is not available for execution"
    );
  }

  // Verify the arguments still match the approved proposal.
  const currentHash = calculateHash(action.arguments);

  if (currentHash !== action.argumentsHash) {
    await AgentAction.updateOne(
      { _id: action._id, status: "executing" },
      {
        $set: {
          status: "failed",
          failureCode: "ARGUMENT_INTEGRITY_FAILURE",
        },
      }
    );

    throw new ApiError(409, "Action integrity check failed");
  }

  try {
    const result = await executeRegisteredAction(action, userId);

    const completed = await AgentAction.findOneAndUpdate(
      {
        _id: action._id,
        user: userId,
        status: "executing",
      },
      {
        $set: {
          status: "executed",
          executedAt: new Date(),
          result: {
            success: true,
            message: "Action executed successfully",
          },
        },
      },
      { new: true }
    );

    if (!completed) {
      throw new Error("Unable to persist action completion");
    }

    return {
      actionId: String(action._id),
      status: completed.status,
      result,
    };
  } catch (error) {
    await AgentAction.updateOne(
      {
        _id: action._id,
        user: userId,
        status: "executing",
      },
      {
        $set: {
          status: "failed",
          failureCode: "ACTION_EXECUTION_FAILED",
        },
      }
    );

    throw new ApiError(
      502,
      "The approved action could not be completed"
    );
  }
};