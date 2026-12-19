import IORedis from "ioredis";
import { env } from "../../../../config/env.js";

const redisConnection = new IORedis(env.REDIS_URL, {
  maxRetriesPerRequest: null,
  enableReadyCheck: true,
});

redisConnection.on("error", (error) => {
  // Do not log credentials or connection strings.
  console.error("Redis connection error:", error.message);
});

export default redisConnection;