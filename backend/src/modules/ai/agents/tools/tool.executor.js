import mongoose from "mongoose";
import { z } from "zod";

import User from "../../../../models/user.model.js";

import KnowledgeDocument from
  "../../../knowledge-base/knowledge-document.model.js";

import ApiError from "../../../../utils/ApiError.js";

import {
  createActionProposal,
} from "../actions/action.service.js";

const getMyProfileSchema = z.object({}).strict();

const getMyKnowledgeDocumentsSchema = z.object({
  limit: z.number().int().min(1).max(20),
}).strict();

const toolHandlers = {
  getMyProfile: async ({ userId, args }) => {
    getMyProfileSchema.parse(args);

    const user = await User.findById(userId)
      .select("name email profile")
      .lean();

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return {
      name: user.name,
      email: user.email,
      profile: user.profile || {},
    };
  },

  getMyKnowledgeDocuments: async ({ userId, args }) => {
    const parsed = getMyKnowledgeDocumentsSchema.parse(args);

    const documents = await KnowledgeDocument.find({
      user: new mongoose.Types.ObjectId(userId),
      status: "completed",
    })
      .select("_id title sourceType chunkCount completedAt")
      .sort({ createdAt: -1 })
      .limit(parsed.limit)
      .lean();

    return {
      count: documents.length,
      documents: documents.map((document) => ({
        id: String(document._id),
        title: document.title,
        sourceType: document.sourceType,
        chunkCount: document.chunkCount,
        completedAt: document.completedAt,
      })),
    };
  },

  proposeArchiveApplication: async ({ userId, args }) => {
  return createActionProposal({
    userId,
    actionType: "archive_application",
    arguments: args,
  });
},

proposeUpdateApplicationStatus: async ({ userId, args }) => {
  return createActionProposal({
    userId,
    actionType: "update_application_status",
    arguments: args,
  });
},
};

export const executeAgentTool = async ({
  toolName,
  args,
  userId,
}) => {
  if (!mongoose.isValidObjectId(userId)) {
    throw new ApiError(401, "Invalid authenticated user");
  }

  const handler = toolHandlers[toolName];

  if (!handler) {
    throw new ApiError(400, "Unsupported agent tool");
  }

  return handler({ userId, args });
};