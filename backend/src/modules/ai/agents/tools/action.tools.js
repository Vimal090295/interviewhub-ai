export const actionTools = [
  {
    type: "function",
    name: "proposeArchiveApplication",
    description:
      "Propose archiving one of the authenticated user's job applications. " +
      "This only creates an approval request. It does not archive the application.",
    strict: true,
    parameters: {
      type: "object",
      properties: {
        applicationId: {
          type: "string",
          description: "The ID of the job application.",
        },
      },
      required: ["applicationId"],
      additionalProperties: false,
    },
  },
  {
    type: "function",
    name: "proposeUpdateApplicationStatus",
    description:
      "Propose changing the status of one of the authenticated user's job applications. " +
      "This only creates an approval request.",
    strict: true,
    parameters: {
      type: "object",
      properties: {
        applicationId: {
          type: "string",
        },
        status: {
          type: "string",
          enum: [
            "applied",
            "screening",
            "interview",
            "offer",
            "rejected",
            "withdrawn",
          ],
        },
      },
      required: ["applicationId", "status"],
      additionalProperties: false,
    },
  },
];