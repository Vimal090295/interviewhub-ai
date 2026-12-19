import http from "node:http";
import app from "./app.js";
import { env } from "./config/env.js";
import connectDB from "./config/database.js";
import {
  initializeSocketServer,
  closeSocketInfrastructure,
} from "./modules/ai/workflows/realtime/socket.io.js";


const httpServer = http.createServer(app);

const startServer = async () => {
  try {
    // Connect to MongoDB first
    await connectDB();

    await initializeSocketServer(httpServer);

    // Start Express only after successful DB connection
    app.listen(env.PORT, () => {
      console.log(
        `InterviewHub AI backend running on port ${env.PORT}`
      );
      console.log(`Environment: ${env.NODE_ENV}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

const shutdown = async () => {
  await worker.close();

  await closeSocketInfrastructure();

  await redisConnection.quit();

  process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

startServer();
