import { randomUUID } from "node:crypto";

export const requestContextMiddleware = (req, res, next) => {
  const correlationId = randomUUID();

  req.correlationId = correlationId;
  res.setHeader("X-Correlation-ID", correlationId);

  next();
};