import AIUsage from "./ai-usage.model.js";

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

    // Telemetry must never turn a successful AI response
    // into a failed application request.
    try {
      if (userId) {
        await AIUsage.create({
          user: userId,
          operation,
          provider: metadata.provider || "unknown",
          model: metadata.model || "unknown",
          status: "success",

          inputTokens: metadata.inputTokens ?? null,
          outputTokens: metadata.outputTokens ?? null,
          totalTokens: metadata.totalTokens ?? null,

          durationMs,
          responseId: metadata.responseId || null,

          correlationId,
          workflowId,
          workflowStep,
          retryCount,
        });
      }
    } catch (trackingError) {
      console.error("AI usage tracking failed:", {
        name: trackingError.name,
        code: trackingError.code,
      });
    }

    return result;
  } catch (error) {
    const durationMs = Date.now() - startedAt;

    try {
      if (userId) {
        await AIUsage.create({
          user: userId,
          operation,
          status: "failed",
          durationMs,
          correlationId,
          workflowId,
          workflowStep,
          retryCount,
          errorCode: error.code || error.name || "AI_OPERATION_FAILED",
        });
      }
    } catch (trackingError) {
      console.error("AI failure tracking failed:", {
        name: trackingError.name,
        code: trackingError.code,
      });
    }

    throw error;
  }
};