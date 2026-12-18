import dotenv from "dotenv";

dotenv.config();

const requiredVariables = [
  "PORT",
  "MONGO_URI",
  "JWT_SECRET",
];

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    throw new Error(
      `Missing required environment variable: ${variable}`
    );
  }
}

export const env = Object.freeze({
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: Number(process.env.PORT),
  CLIENT_URL: process.env.CLIENT_URL || "http://localhost:5173",
  MONGO_URI: process.env.MONGO_URI,

  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "15m",
  JWT_REFRESH_EXPIRES_IN:
    process.env.JWT_REFRESH_EXPIRES_IN || "7d",
  UPLOAD_DIR: process.env.UPLOAD_DIR || "uploads/resumes",
MAX_RESUME_SIZE_MB: Number(process.env.MAX_RESUME_SIZE_MB || 5),
AI_PROVIDER: process.env.AI_PROVIDER || "openai",
AI_MODEL: process.env.AI_MODEL || "gpt-6.2-sol",
AI_MAX_OUTPUT_TOKENS: Number(
  process.env.AI_MAX_OUTPUT_TOKENS || 1500
),
AI_TIMEOUT_MS: Number(process.env.AI_TIMEOUT_MS || 45000),
AI_MAX_RETRIES: Number(process.env.AI_MAX_RETRIES || 2),
OPENAI_API_KEY: process.env.OPENAI_API_KEY || "",
});