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
OPENAI_EMBEDDING_MODEL:
  process.env.OPENAI_EMBEDDING_MODEL || "text-embedding-3-small",

OPENAI_EMBEDDING_DIMENSIONS:
  Number(process.env.OPENAI_EMBEDDING_DIMENSIONS || 1536),

MONGODB_VECTOR_INDEX:
  process.env.MONGODB_VECTOR_INDEX || "knowledge_chunks_vector_index",

RAG_CHUNK_SIZE: Number(process.env.RAG_CHUNK_SIZE || 3000),
RAG_CHUNK_OVERLAP: Number(process.env.RAG_CHUNK_OVERLAP || 300),
RAG_TOP_K: Number(process.env.RAG_TOP_K || 5),
REDIS_URL:
  process.env.REDIS_URL || "redis://127.0.0.1:6379",

AI_WORKFLOW_QUEUE:
  process.env.AI_WORKFLOW_QUEUE || "career-workflow-queue",

AI_WORKFLOW_ATTEMPTS:
  Number(process.env.AI_WORKFLOW_ATTEMPTS || 3),

AI_WORKFLOW_BACKOFF_MS:
  Number(process.env.AI_WORKFLOW_BACKOFF_MS || 5000),

AI_WORKFLOW_CONCURRENCY:
  Number(process.env.AI_WORKFLOW_CONCURRENCY || 2),

  SOCKET_CORS_ORIGIN:
  process.env.SOCKET_CORS_ORIGIN ||
  process.env.CLIENT_URL ||
  "http://localhost:5173",

SOCKET_REDIS_ADAPTER:
  process.env.SOCKET_REDIS_ADAPTER === "true",
});