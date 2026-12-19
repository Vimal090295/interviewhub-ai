import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { env } from "./config/env.js";

import v1Routes from "./routes/v1.routes.js";

import notFoundMiddleware from "./middleware/notFound.middleware.js";
import errorMiddleware from "./middleware/error.middleware.js";
import {
  requestContextMiddleware,
} from "./middleware/request-context.middleware.js";

const app = express();

app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use(requestContextMiddleware);

app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "InterviewHub AI backend is healthy",
  });
});

app.use("/api/v1", v1Routes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;