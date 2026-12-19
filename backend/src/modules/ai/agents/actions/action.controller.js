import * as actionService from "./action.service.js";

import {
  executeApprovedAction,
} from "./action.executor.js";

export const getMyActions = async (req, res, next) => {
  try {
    const result = await actionService.getMyActions({
      userId: req.user.id,
      status: req.query.status,
    });

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const approveAction = async (req, res, next) => {
  try {
    const result = await actionService.approveAction({
      actionId: req.validated.params.actionId,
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

export const rejectAction = async (req, res, next) => {
  try {
    const result = await actionService.rejectAction({
      actionId: req.validated.params.actionId,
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

export const retryApprovedAction = async (req, res, next) => {
  try {
    const result = await executeApprovedAction({
      actionId: req.validated.params.actionId,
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