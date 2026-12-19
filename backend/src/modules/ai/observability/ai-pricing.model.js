import mongoose from "mongoose";

const aiPricingSchema = new mongoose.Schema(
  {
    provider: {
      type: String,
      required: true,
    },

    model: {
      type: String,
      required: true,
    },

    inputUsdPerMillionTokens: {
      type: Number,
      required: true,
      min: 0,
    },

    outputUsdPerMillionTokens: {
      type: Number,
      required: true,
      min: 0,
    },

    version: {
      type: String,
      required: true,
    },

    effectiveFrom: {
      type: Date,
      required: true,
    },

    active: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

aiPricingSchema.index({
  provider: 1,
  model: 1,
  active: 1,
  effectiveFrom: -1,
});

const AIPricing = mongoose.model("AIPricing", aiPricingSchema);

export default AIPricing;