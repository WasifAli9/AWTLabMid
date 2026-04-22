import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: Number(process.env.PORT || 5050),
  dbUrl: process.env.DB_URL || "memory://easyfuel",
  jwtSecret: process.env.JWT_SECRET || "change-me",
  jwtExpiresInSeconds: Number(process.env.JWT_EXPIRES_IN_SECONDS || 3600),
  refreshExpiresInSeconds: Number(process.env.REFRESH_EXPIRES_IN_SECONDS || 604800),
  corsOrigin: process.env.CORS_ORIGIN || "*",
};
