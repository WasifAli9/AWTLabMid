import { Router } from "express";
import { authenticate, rateLimit, schemas, validate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { ApiError, makeId } from "../src_utils.js";
import { getAuthTokens, publicUser } from "../src_route_helpers.js";

const router = Router();
const authLimiter = rateLimit({ keyPrefix: "auth", windowMs: 60_000, max: 15 });

router.post("/register", authLimiter, validate(schemas.register), (req, res, next) => {
  const existing = db.users.find((u) => u.email === req.body.email);
  if (existing) return next(new ApiError(409, "CONFLICT", "Email already exists"));
  const user = { id: makeId(), ...req.body };
  db.users.push(user);
  return res.status(201).json({ success: true, data: { user: publicUser(user), ...getAuthTokens(user) } });
});

router.post("/login", authLimiter, validate(schemas.login), (req, res, next) => {
  const user = db.users.find((u) => u.email === req.body.email && u.password === req.body.password);
  if (!user) return next(new ApiError(401, "INVALID_CREDENTIALS", "Email or password is incorrect"));
  return res.json({ success: true, data: { user: publicUser(user), ...getAuthTokens(user) } });
});

router.post("/refresh", authLimiter, validate(schemas.refresh), (req, res, next) => {
  const token = req.body.refreshToken;
  const session = db.authSessions.find((s) => s.refreshToken === token);
  if (!session) return next(new ApiError(401, "INVALID_REFRESH_TOKEN", "Session not found"));
  const user = db.users.find((u) => u.id === session.userId);
  if (!user) return next(new ApiError(401, "INVALID_REFRESH_TOKEN", "User not found"));
  return res.json({ success: true, data: getAuthTokens(user) });
});

router.post("/logout", authenticate, (req, res) => {
  db.authSessions = db.authSessions.filter((s) => s.userId !== req.auth.sub);
  return res.json({ success: true, data: { message: "Logged out" } });
});

export default router;
