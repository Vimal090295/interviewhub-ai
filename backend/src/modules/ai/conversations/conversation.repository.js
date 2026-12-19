import Conversation from "./conversation.model.js";
import Message from "./message.model.js";

export const createConversation = (data) =>
  Conversation.create(data);

export const findConversationById = (conversationId, userId) =>
  Conversation.findOne({
    _id: conversationId,
    user: userId,
  });

export const findConversations = (userId) =>
  Conversation.find({ user: userId })
    .sort({ updatedAt: -1 })
    .lean();

export const updateConversation = (
  conversationId,
  userId,
  updates
) =>
  Conversation.findOneAndUpdate(
    { _id: conversationId, user: userId },
    { $set: updates },
    { new: true, runValidators: true }
  );

export const deleteConversation = (conversationId, userId) =>
  Conversation.findOneAndDelete({
    _id: conversationId,
    user: userId,
  });

export const createMessage = (data) =>
  Message.create(data);

export const findMessages = (
  conversationId,
  userId,
  limit = 50
) =>
  Message.find({ conversation: conversationId, user: userId })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();

export const deleteMessages = (conversationId, userId) =>
  Message.deleteMany({
    conversation: conversationId,
    user: userId,
  });

export const countMessages = (conversationId, userId) =>
  Message.countDocuments({
    conversation: conversationId,
    user: userId,
  });