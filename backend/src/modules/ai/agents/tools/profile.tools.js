export const profileTools = [
  {
    type: "function",
    name: "getMyProfile",
    description:
      "Get the authenticated user's basic profile. " +
      "Use this when the user asks about their own profile.",
    strict: true,
    parameters: {
      type: "object",
      properties: {},
      required: [],
      additionalProperties: false,
    },
  },
];