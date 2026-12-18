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

  OPENAI_API_KEY: process.env.OPENAI_API_KEY || "",
  UPLOAD_DIR: process.env.UPLOAD_DIR || "uploads/resumes",
MAX_RESUME_SIZE_MB: Number(process.env.MAX_RESUME_SIZE_MB || 5),
});