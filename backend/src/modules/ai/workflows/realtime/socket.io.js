import { Server } from "socket.io";
import { createAdapter } from "@socket.io/redis-adapter";
import IORedis from "ioredis";

import { env } from "../../../../config/env.js";
import User from "../../../../models/user.model.js";
import { verifyToken } from "../../../../utils/authTokens.js";

let io = null;
let pubClient = null;
let subClient = null;

const createRedisClients = async () => {
  pubClient = new IORedis(env.REDIS_URL, {
    maxRetriesPerRequest: null,
  });

  subClient = pubClient.duplicate();

  await Promise.all([
    pubClient.ping(),
    subClient.ping(),
  ]);

  return {
    pubClient,
    subClient,
  };
};

const attachRedisAdapter = async (server) => {
  const clients = await createRedisClients();

  server.adapter(
    createAdapter(
      clients.pubClient,
      clients.subClient
    )
  );
};

const socketAuthentication = async (socket, next) => {
  try {
    const token = socket.handshake.auth?.token;

    if (!token) {
      return next(new Error("Authentication required."));
    }

    const decoded = verifyToken(token);

    if (decoded.type !== "access") {
      return next(new Error("Invalid access token."));
    }

    const user = await User.findById(decoded.id)
      .select("_id tokenVersion");

    if (!user) {
      return next(new Error("Unauthorized."));
    }

    if (
      decoded.tokenVersion !== undefined &&
      decoded.tokenVersion !== user.tokenVersion
    ) {
      return next(new Error("Session expired."));
    }

    socket.data.userId = user._id.toString();

    return next();
  } catch {
    return next(new Error("Unauthorized."));
  }
};

export const initializeSocketServer = async (httpServer) => {
  if (io) {
    throw new Error("Socket.IO is already initialized.");
  }

  io = new Server(httpServer, {
    cors: {
      origin: env.SOCKET_CORS_ORIGIN,
      methods: ["GET", "POST"],
      credentials: true,
    },

    transports: ["websocket", "polling"],
  });

  if (env.SOCKET_REDIS_ADAPTER) {
    await attachRedisAdapter(io);
  }

  io.use(socketAuthentication);

  io.on("connection", (socket) => {
    const userRoom = `user:${socket.data.userId}`;

    socket.join(userRoom);

    console.log(`Authenticated socket connected: ${socket.id}`);

    socket.on("disconnect", (reason) => {
      console.log(`Socket disconnected: ${reason}`);
    });
  });

  return io;
};

export const initializeSocketEmitter = async () => {
  if (io) {
    return io;
  }

  const emitter = new Server();

  await attachRedisAdapter(emitter);

  io = emitter;

  return io;
};

export const emitToUser = ({
  userId,
  event,
  payload,
}) => {
  if (!io) {
    return false;
  }

  io.to(`user:${userId}`).emit(event, payload);

  return true;
};

export const closeSocketInfrastructure = async () => {
  if (io) {
    io.disconnectSockets(true);
    io = null;
  }

  if (pubClient) {
    await pubClient.quit();
    pubClient = null;
  }

  if (subClient) {
    await subClient.quit();
    subClient = null;
  }
};