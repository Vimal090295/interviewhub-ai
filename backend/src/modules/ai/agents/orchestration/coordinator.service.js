import openAIProvider from "../providers/openai.provider.js";
import { env } from "../../../config/env.js";

import {
  coordinatorSystemPrompt,
} from "./coordinator.prompt.js";

import {
  coordinatorSchema,
} from "./coordinator.schema.js";

import ApiError from "../../../utils/ApiError.js";

export const routeToAgent = async (userMessage) => {
  try {
    const response =
      await openAIProvider.getClient().responses.create({
        model: env.AI_MODEL,

        instructions: coordinatorSystemPrompt,

        input: userMessage,

        max_output_tokens: 300,

        text: {
          format: {
            type: "json_schema",
            name: "agent_routing_decision",
            strict: true,
            schema: coordinatorSchema,
          },
        },
      });

    if (
      response.status !== "completed" ||
      !response.output_text
    ) {
      throw new ApiError(
        502,
        "Coordinator could not classify the request."
      );
    }

    const decision = JSON.parse(response.output_text);

    const validAgents = [
      "resume",
      "job",
      "interview",
      "knowledge",
    ];

    if (!validAgents.includes(decision.agent)) {
      throw new ApiError(
        502,
        "Coordinator returned an invalid agent."
      );
    }

    return decision;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    throw new ApiError(
      502,
      "Unable to route the request to a specialist agent."
    );
  }
};