
import KnowledgeDocument from "./knowledge-document.model.js";
import KnowledgeChunk from "./knowledge-chunk.model.js";

const createDocument = (data) => KnowledgeDocument.create(data);

const findDocumentByIdForUser = (documentId, userId) =>
  KnowledgeDocument.findOne({
    _id: documentId,
    user: userId,
  });

const findDocumentsForUser = (userId) =>
  KnowledgeDocument.find({ user: userId })
    .select("-errorMessage")
    .sort({ createdAt: -1 })
    .lean();

const createChunks = (chunks) => KnowledgeChunk.insertMany(chunks);

const deleteChunksForDocument = (documentId, userId) =>
  KnowledgeChunk.deleteMany({
    document: documentId,
    user: userId,
  });

const deleteDocument = (documentId, userId) =>
  KnowledgeDocument.deleteOne({
    _id: documentId,
    user: userId,
  });

const countChunks = (documentId, userId) =>
  KnowledgeChunk.countDocuments({
    document: documentId,
    user: userId,
  });

export default {
  createDocument,
  findDocumentByIdForUser,
  findDocumentsForUser,
  createChunks,
  deleteChunksForDocument,
  deleteDocument,
  countChunks,
};
