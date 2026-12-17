
import app from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase } from "./config/database.js";

const startServer = async () => {
  try {
    // Connect to MongoDB first
    await connectDatabase();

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

startServer();
