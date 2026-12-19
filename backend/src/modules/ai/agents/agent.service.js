import openAIProvider from "../providers/openai.provider.js";
import { env } from "../../../config/env.js";
import ApiError from "../../../utils/ApiError.js";

import { agentTools } from "./tools/tool.registry.js";
import { executeAgentTool } from "./tools/tool.executor.js";
import { AGENT_SYSTEM_PROMPT } from "./agent.prompts.js";
import AgentRun from "./agent-run.model.js";

const MAX_TOOL_ROUNDS = 5;

export const runAgent = async ({ userId, message }) => {
  const client = openAIProvider.getClient();

  // Initial user request.
  let input = [
    {
      role: "user",
      content: message,
    },
  ];

  const executedTools = [];

  for (let round = 0; round < MAX_TOOL_ROUNDS; round += 1) {
    const response = await client.responses.create({
      model: env.AI_MODEL,
      instructions: AGENT_SYSTEM_PROMPT,
      input,
      tools: agentTools,
      tool_choice: "auto",
      parallel_tool_calls: false,
      max_output_tokens: env.AI_MAX_OUTPUT_TOKENS,
    });

    if (response.status !== "completed") {
      throw new ApiError(502, "AI agent response was incomplete");
    }

    const functionCalls = (response.output || []).filter(
      (item) => item.type === "function_call"
    );

    // No function call means the model has completed its answer.
    if (functionCalls.length === 0) {
      const result = {
        answer: response.output_text || "",
        toolsExecuted: executedTools,
        metadata: {
          provider: "openai",
          model: response.model,
          responseId: response.id,
          inputTokens: response.usage?.input_tokens ?? null,
          outputTokens: response.usage?.output_tokens ?? null,
        },
      };

      await AgentRun.create({
        user: userId,
        userMessage: message,
        assistantResponse: result.answer,
        toolsExecuted: executedTools,
        status: "completed",
        provider: result.metadata.provider,
        model: result.metadata.model,
        usage: {
          inputTokens: result.metadata.inputTokens,
          outputTokens: result.metadata.outputTokens,
        },
      });

      return result;
    }

    // Preserve the model's response items for the next Responses API call.
    input.push(...response.output);

    for (const toolCall of functionCalls) {
      let args;

      try {
        args = JSON.parse(toolCall.arguments);
      } catch {
        throw new ApiError(502, "AI returned invalid tool arguments");
      }

      let toolResult;

      try {
        toolResult = await executeAgentTool({
          toolName: toolCall.name,
          args,
          userId,
        });

        executedTools.push({
          name: toolCall.name,
          status: "success",
        });
      } catch (error) {
        // Return a controlled tool error to the model.
        toolResult = {
          error: true,
          message:
            error.statusCode && error.statusCode < 500
              ? error.message
              : "The requested tool could not be executed.",
        };

        executedTools.push({
          name: toolCall.name,
          status: "failed",
        });
      }

      input.push({
        type: "function_call_output",
        call_id: toolCall.call_id,
        output: JSON.stringify(toolResult),
      });
    }
  }

  throw new ApiError(
    502,
    "Agent reached its maximum tool execution limit"
  );
};