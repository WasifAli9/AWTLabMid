import { config } from "./src_config.js";
import { db } from "./src_store.js";
import { makeId, signJwt } from "./src_utils.js";

export const publicUser = (user) => {
  const { password, ...rest } = user;
  return rest;
};

export const getAuthTokens = (user) => {
  const accessToken = signJwt({ sub: user.id, role: user.role, email: user.email });
  const refreshToken = signJwt({ sub: user.id, type: "refresh" }, config.refreshExpiresInSeconds);
  db.authSessions.push({ id: makeId(), userId: user.id, refreshToken });
  return { accessToken, refreshToken };
};

export const getUserByAuth = (req) => db.users.find((u) => u.id === req.auth.sub);
