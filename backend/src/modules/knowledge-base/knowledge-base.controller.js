
import asyncHandler from "../../utils/asyncHandler.js";
import {sendSuccess} from "../../utils/apiResponse.js";
import knowledgeBaseService from "./knowledge-base.service.js";

export const ingestKnowledgeDocument = asyncHandler(
  async (req, res) => {
    const result = await knowledgeBaseService.ingestText({
      userId: req.user.id,
      ...req.validated.body,
    });

    return sendSuccess(
      res,
      201,
      "Knowledge document indexed successfully",
      result
    );
  }
);

export const getKnowledgeDocuments = asyncHandler(
  async (req, res) => {
    const result = await knowledgeBaseService.getDocuments(
      req.user.id
    );

    return sendSuccess(
      res,
      200,
      "Knowledge documents fetched successfully",
      result
    );
  }
);

export const deleteKnowledgeDocument = asyncHandler(
  async (req, res) => {
    const result = await knowledgeBaseService.deleteDocument({
      documentId: req.validated.params.documentId,
      userId: req.user.id,
    });

    return sendSuccess(
      res,
      200,
      "Knowledge document deleted successfully",
      result
    );
  }
);

export const askKnowledgeBase = asyncHandler(
  async (req, res) => {
    const result = await knowledgeBaseService.askKnowledgeBase({
      userId: req.user.id,
      ...req.validated.body,
    });

    return sendSuccess(
      res,
      200,
      "Knowledge base response generated",
      result
    );
  }
);
