import express from "express";
import cors from "cors";

import { env } from "./config/env.js";
import v1Routes from "./routes/v1.routes.js";

import notFoundMiddleware from "./middleware/notFound.middleware.js";
import errorMiddleware from "./middleware/error.middleware.js";

const app = express();

// CORS
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  })
);

// Global request parsing
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "InterviewHub AI backend is healthy",
    data: {
      environment: env.NODE_ENV,
      timestamp: new Date().toISOString(),
    },
  });
});

// API routes
app.use("/api/v1", v1Routes);

// Global error handling must be last
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;