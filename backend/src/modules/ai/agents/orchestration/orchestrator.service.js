import openAIProvider from "../providers/openai.provider.js";
import { env } from "../../../config/env.js";

import { routeToAgent } from "./coordinator.service.js";
import { getAgentById } from "../agents/agent.registry.js";

// Reuse the existing Task 37 exports.
// If your Task 37 file uses different export names,
// adapt these imports rather than creating a second executor.
import { agentTools } from "../tools/tool.registry.js";
import { executeAgentTool } from "../tools/tool.executor.js";

import AgentRun from "../agent-run.model.js";
import ApiError from "../../../utils/ApiError.js";

const MAX_TOOL_ROUNDS = 5;

const getToolName = (tool) => {
  return tool.name || tool.function?.name;
};

const getAllowedTools = (allowedNames) => {
  return agentTools.filter((tool) =>
    allowedNames.includes(getToolName(tool))
  );
};

const runSpecialist = async ({
  agent,
  userMessage,
  userId,
}) => {
  const tools = getAllowedTools(agent.allowedTools);

  const client = openAIProvider.getClient();

  let input = [
    {
      role: "user",
      content: userMessage,
    },
  ];

  const toolsExecuted = [];
  let finalAnswer = "";
  let latestUsage = null;

  for (
    let round = 0;
    round < MAX_TOOL_ROUNDS;
    round += 1
  ) {
    const response = await client.responses.create({
      model: env.AI_MODEL,

      instructions: agent.systemPrompt,

      input,

      tools,

      tool_choice: tools.length ? "auto" : "none",

      parallel_tool_calls: false,

      max_output_tokens: env.AI_MAX_OUTPUT_TOKENS,
    });

    if (response.status !== "completed") {
      throw new ApiError(
        502,
        "The specialist agent did not complete its response."
      );
    }

    latestUsage = response.usage || latestUsage;

    const functionCalls = (response.output || []).filter(
      (item) => item.type === "function_call"
    );

    if (functionCalls.length === 0) {
      finalAnswer = response.output_text || "";
      break;
    }

    // Preserve the model's tool-call output in the next input.
    input.push(...response.output);

    for (const toolCall of functionCalls) {
      const toolName = toolCall.name;

      // Defense in depth: never execute a tool outside
      // this specialist's allowlist.
      if (!agent.allowedTools.includes(toolName)) {
        throw new ApiError(
          403,
          "The specialist attempted to use a restricted tool."
        );
      }

      let toolOutput;

      try {
        const args = JSON.parse(toolCall.arguments || "{}");

        const result = await executeAgentTool({
          toolName,
          args,
          userId,
        });

        toolOutput = {
          success: true,
          data: result,
        };

        toolsExecuted.push({
          name: toolName,
          status: "success",
        });
      } catch (error) {
        // Do not expose stack traces or internal details to the model.
        toolOutput = {
          success: false,
          error: "The requested tool operation failed.",
        };

        toolsExecuted.push({
          name: toolName,
          status: "failed",
        });
      }

      input.push({
        type: "function_call_output",
        call_id: toolCall.call_id,
        output: JSON.stringify(toolOutput),
      });
    }
  }

  if (!finalAnswer) {
    throw new ApiError(
      502,
      "The specialist reached its tool execution limit."
    );
  }

  return {
    answer: finalAnswer,
    toolsExecuted,
    metadata: {
      provider: "openai",
      model: env.AI_MODEL,
      usage: latestUsage,
    },
  };
};

export const orchestrateAgentRequest = async ({
  userId,
  message,
}) => {
  if (!userId) {
    throw new ApiError(401, "Authentication required.");
  }

  const routing = await routeToAgent(message);

  if (routing.requiresClarification) {
    return {
      status: "needs_clarification",
      selectedAgent: routing.agent,
      routingReason: routing.reason,
      answer:
        routing.clarificationQuestion ||
        "Could you clarify what you would like help with?",
      toolsExecuted: [],
    };
  }

  const agent = getAgentById(routing.agent);

  if (!agent) {
    throw new ApiError(
      500,
      "The selected specialist is not registered."
    );
  }

  const result = await runSpecialist({
    agent,
    userMessage: message,
    userId,
  });

  const run = await AgentRun.create({
    user: userId,
    userMessage: message,
    assistantResponse: result.answer,
    selectedAgent: agent.id,
    routingReason: routing.reason,
    toolsExecuted: result.toolsExecuted,
    status: "completed",
    provider: result.metadata.provider,
    model: result.metadata.model,
    usage: result.metadata.usage,
  });

  return {
    status: "completed",
    runId: run._id,
    selectedAgent: {
      id: agent.id,
      name: agent.name,
    },
    routingReason: routing.reason,
    answer: result.answer,
    toolsExecuted: result.toolsExecuted,
    metadata: result.metadata,
  };
};