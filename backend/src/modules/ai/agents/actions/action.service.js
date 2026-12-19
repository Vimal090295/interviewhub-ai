import crypto from "crypto";

import AgentAction from "./agent-action.model.js";
import ApiError from "../../../../utils/ApiError.js";

import {
  executeApplicationAction,
} from "./application-action.adapter.js";

import {
  assertApplicationOwned,
} from "./application-action.adapter.js";
import {
  archiveApplicationSchema,
  updateApplicationStatusSchema,
} from "./action.validation.js";
import { actionRegistry } from "./action.registry.js";

const ACTION_PROPOSAL_TTL_MS = 15 * 60 * 1000;

const actionArgumentSchemas = {
  archive_application: archiveApplicationSchema,
  update_application_status: updateApplicationStatusSchema,
};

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

export const createActionProposal = async ({
  userId,
  actionType,
  arguments: actionArguments,
}) => {
  const definition = actionRegistry[actionType];
  const schema = actionArgumentSchemas[actionType];

  if (!definition || !schema || !definition.approvalRequired) {
    throw new ApiError(400, "Unsupported agent action");
  }

  const validation = schema.safeParse(actionArguments);

  if (!validation.success) {
    throw new ApiError(
      422,
      "Invalid action arguments",
      validation.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }))
    );
  }

  const validatedArguments = validation.data;

  await assertApplicationOwned({
    applicationId: validatedArguments.applicationId,
    userId,
  });

  const action = await AgentAction.create({
    user: userId,
    actionType,
    permission: definition.permission,
    title: definition.title,
    description: definition.description,
    arguments: validatedArguments,
    argumentsHash: calculateHash(validatedArguments),
    expiresAt: new Date(Date.now() + ACTION_PROPOSAL_TTL_MS),
    idempotencyKey: crypto.randomUUID(),
  });

  return {
    actionId: String(action._id),
    actionType: action.actionType,
    permission: action.permission,
    title: action.title,
    description: action.description,
    arguments: action.arguments,
    status: action.status,
    expiresAt: action.expiresAt,
  };
};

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

export const approveAction = async ({
  actionId,
  userId,
}) => {
  const now = new Date();

  const action = await AgentAction.findOneAndUpdate(
    {
      _id: actionId,
      user: userId,
      status: "pending",
      expiresAt: { $gt: now },
    },
    {
      $set: {
        status: "approved",
        approvedBy: userId,
        approvedAt: now,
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

    throw new ApiError(409, "Action cannot be approved");
  }

  // Approval is recorded before execution.
  // The executor claims the approved action atomically.
  const { executeApprovedAction } = await import(
    "./action.executor.js"
  );

  return executeApprovedAction({
    actionId: action._id,
    userId,
  });
};

export const rejectAction = async ({
  actionId,
  userId,
}) => {
  const now = new Date();

  const action = await AgentAction.findOneAndUpdate(
    {
      _id: actionId,
      user: userId,
      status: "pending",
      expiresAt: { $gt: now },
    },
    {
      $set: {
        status: "rejected",
        rejectedBy: userId,
        rejectedAt: now,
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

    throw new ApiError(409, "Action cannot be rejected");
  }

  return {
    actionId: String(action._id),
    status: action.status,
  };
};

export const getMyActions = async ({ userId, status }) => {
  const filter = { user: userId };

  if (status) {
    filter.status = status;
  }

  // Expire stale pending proposals before returning them.
  await AgentAction.updateMany(
    {
      user: userId,
      status: { $in: ["pending", "approved"] },
      expiresAt: { $lte: new Date() },
    },
    { $set: { status: "expired" } }
  );

  return AgentAction.find(filter)
    .select("-argumentsHash -idempotencyKey -result")
    .sort({ createdAt: -1 })
    .limit(100)
    .lean();
};