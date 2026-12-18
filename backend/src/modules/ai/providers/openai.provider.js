
import OpenAI from "openai";

import AIProvider from "./ai.provider.interface.js";
import { env } from "../../../config/env.js";

class OpenAIProvider extends AIProvider {
  constructor() {
    super();
    this.client = null;
    this.model = env.AI_MODEL;
  }

  getClient() {
    if (!env.OPENAI_API_KEY) {
      const error = new Error("AI provider is not configured");
      error.statusCode = 503;
      throw error;
    }

    if (!this.client) {
      this.client = new OpenAI({
        apiKey: env.OPENAI_API_KEY,
        timeout: env.AI_TIMEOUT_MS,
        maxRetries: env.AI_MAX_RETRIES,
      });
    }

    return this.client;
  }

  async generateText({ systemPrompt, userPrompt }) {
    const client = this.getClient();

    const response = await client.responses.create({
      model: this.model,
      instructions: systemPrompt,
      input: userPrompt,
      max_output_tokens: env.AI_MAX_OUTPUT_TOKENS,
    });

    if (response.status !== "completed") {
      const error = new Error("AI response was not completed");
      error.statusCode = 502;
      throw error;
    }

    return {
      text: response.output_text || "",
      metadata: {
        provider: "openai",
        model: response.model,
        responseId: response.id,
        inputTokens: response.usage?.input_tokens ?? null,
        outputTokens: response.usage?.output_tokens ?? null,
        totalTokens: response.usage?.total_tokens ?? null,
      },
    };
  }

  async generateStructured({
    systemPrompt,
    userPrompt,
    schemaName,
    jsonSchema,
  }) {
    const client = this.getClient();

    const response = await client.responses.create({
      model: this.model,
      instructions: systemPrompt,
      input: userPrompt,
      max_output_tokens: env.AI_MAX_OUTPUT_TOKENS,
      text: {
        format: {
          type: "json_schema",
          name: schemaName,
          strict: true,
          schema: jsonSchema,
        },
      },
    });

    if (response.status !== "completed") {
      const error = new Error("AI structured response was not completed");
      error.statusCode = 502;
      throw error;
    }

    const output = response.output_text;

    if (!output) {
      const error = new Error("AI returned an empty structured response");
      error.statusCode = 502;
      throw error;
    }

    let parsed;

    try {
      parsed = JSON.parse(output);
    } catch {
      const error = new Error("AI returned invalid JSON");
      error.statusCode = 502;
      throw error;
    }

    return {
      data: parsed,
      metadata: {
        provider: "openai",
        model: response.model,
        responseId: response.id,
        inputTokens: response.usage?.input_tokens ?? null,
        outputTokens: response.usage?.output_tokens ?? null,
        totalTokens: response.usage?.total_tokens ?? null,
      },
    };
  }
}

const openAIProvider = new OpenAIProvider();

export default openAIProvider;
