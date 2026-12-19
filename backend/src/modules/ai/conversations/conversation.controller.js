import * as service from "./conversation.service.js";

export const createConversation = async (req, res, next) => {
  try {
    const result = await service.createConversation({
      userId: req.user.id,
      ...req.validated.body,
    });

    return res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getConversations = async (req, res, next) => {
  try {
    const result = await service.getConversations(req.user.id);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getConversation = async (req, res, next) => {
  try {
    const result = await service.getConversation({
      conversationId: req.validated.params.conversationId,
      userId: req.user.id,
    });

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const updateConversation = async (req, res, next) => {
  try {
    const result = await service.updateConversation({
      conversationId: req.validated.params.conversationId,
      userId: req.user.id,
      updates: req.validated.body,
    });

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteConversation = async (req, res, next) => {
  try {
    const result = await service.deleteConversation({
      conversationId: req.validated.params.conversationId,
      userId: req.user.id,
    });

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const sendMessage = async (req, res, next) => {
  try {
    const result = await service.sendMessage({
      conversationId: req.validated.params.conversationId,
      userId: req.user.id,
      ...req.validated.body,
    });

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};