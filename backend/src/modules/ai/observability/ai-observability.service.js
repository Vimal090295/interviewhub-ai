import AIUsage from "./ai-usage.model.js";
import AIPricing from "./ai-pricing.model.js";
import { calculateAICost } from "./ai-cost-calculator.js";

const findPricing = async ({ provider, model }) => {
  return AIPricing.findOne({
    provider,
    model,
    active: true,
    effectiveFrom: { $lte: new Date() },
  }).sort({ effectiveFrom: -1 });
};

export const trackAIOperation = async ({
  userId,
  operation,
  correlationId = null,
  workflowId = null,
  workflowStep = null,
  retryCount = 0,
  execute,
}) => {
  const startedAt = Date.now();

  try {
    const result = await execute();
    const durationMs = Date.now() - startedAt;

    const metadata = result?.metadata || {};

    const provider = metadata.provider || "unknown";
    const model = metadata.model || "unknown";

    const inputTokens = metadata.inputTokens ?? null;
    const outputTokens = metadata.outputTokens ?? null;
    const totalTokens = metadata.totalTokens ?? null;

    let pricing = null;

    if (inputTokens !== null && outputTokens !== null) {
      pricing = await findPricing({ provider, model });
    }

    const cost = pricing
      ? calculateAICost({
          inputTokens,
          outputTokens,
          pricing,
        })
      : {
          estimatedCost: null,
          currency: "USD",
          pricingVersion: null,
        };

    await AIUsage.create({
      user: userId,
      operation,
      provider,
      model,
      status: "success",
      inputTokens,
      outputTokens,
      totalTokens,
      durationMs,
      ...cost,
      responseId: metadata.responseId || null,
      correlationId,
      workflowId,
      workflowStep,
      retryCount,
    });

    return result;
  } catch (error) {
    const durationMs = Date.now() - startedAt;

    // Do not store prompts, user content, tokens or raw error messages.
    try {
      await AIUsage.create({
        user: userId,
        operation,
        provider: "unknown",
        model: "unknown",
        status: "failed",
        durationMs,
        correlationId,
        workflowId,
        workflowStep,
        retryCount,
        errorCode: error.code || error.name || "AI_OPERATION_FAILED",
      });
    } catch (trackingError) {
      // A telemetry failure must not hide the original AI error.
      console.error(
        "AI usage recording failed:",
        trackingError.message
      );
    }

    throw error;
  }
};