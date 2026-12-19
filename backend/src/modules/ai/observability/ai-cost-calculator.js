export const calculateAICost = ({
  inputTokens,
  outputTokens,
  pricing,
}) => {
  if (!pricing) {
    return {
      estimatedCost: null,
      currency: "USD",
      pricingVersion: null,
    };
  }

  const inputCost =
    (inputTokens / 1_000_000) *
    pricing.inputUsdPerMillionTokens;

  const outputCost =
    (outputTokens / 1_000_000) *
    pricing.outputUsdPerMillionTokens;

  return {
    estimatedCost: Number((inputCost + outputCost).toFixed(8)),
    currency: "USD",
    pricingVersion: pricing.version,
  };
};