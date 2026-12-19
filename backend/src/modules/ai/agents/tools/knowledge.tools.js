export const knowledgeTools = [
  {
    type: "function",
    name: "getMyKnowledgeDocuments",
    description:
      "List the authenticated user's completed knowledge base documents. " +
      "Use this when the user asks which notes or documents they uploaded.",
    strict: true,
    parameters: {
      type: "object",
      properties: {
        limit: {
          type: "integer",
          minimum: 1,
          maximum: 20,
          description: "Maximum number of documents to return.",
        },
      },
      required: ["limit"],
      additionalProperties: false,
    },
  },
];