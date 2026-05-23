import { Router } from "express";
import { config } from "../src_config.js";
import { authenticate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { ApiError, makeId, signJwt } from "../helper.js";

const router = Router();

const publicUser = (user) => {
  const { password, ...rest } = user;
  return rest;
};

const getAuthTokens = async (user) => {
  const accessToken = signJwt({ sub: user.id, role: user.role, email: user.email });
  const refreshToken = signJwt({ sub: user.id, type: "refresh" }, config.refreshExpiresInSeconds);
  await db.authSessions.create({ id: makeId(), userId: user.id, refreshToken });
  return { accessToken, refreshToken };
};

router.post("/register", async (req, res, next) => {
  try {
    const existing = await db.users.findOne({ email: req.body.email }).lean();
    if (existing) return next(new ApiError(409, "CONFLICT", "Email already exists"));
    const user = { id: makeId(), ...req.body };
    await db.users.create(user);
    if (user.role === "customer") await db.customerProfiles.create({ userId: user.id, addresses: [], favoriteSupplierIds: [] });
    if (user.role === "supplier") await db.supplierProfiles.create({ userId: user.id, businessName: user.name, available: true });
    if (user.role === "driver") await db.driverProfiles.create({ userId: user.id, available: true, location: "", completedTrips: 0 });
    return res.status(201).json({ success: true, data: { user: publicUser(user), ...(await getAuthTokens(user)) } });
  } catch (err) {
    return next(err);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const user = await db.users.findOne({ email: req.body.email, password: req.body.password }).lean();
    if (!user) return next(new ApiError(401, "INVALID_CREDENTIALS", "Email or password is incorrect"));
    return res.json({ success: true, data: { user: publicUser(user), ...(await getAuthTokens(user)) } });
  } catch (err) {
    return next(err);
  }
});

router.post("/refresh", async (req, res, next) => {
  try {
    const token = req.body.refreshToken;
    const session = await db.authSessions.findOne({ refreshToken: token }).lean();
    if (!session) return next(new ApiError(401, "INVALID_REFRESH_TOKEN", "Session not found"));
    const user = await db.users.findOne({ id: session.userId }).lean();
    if (!user) return next(new ApiError(401, "INVALID_REFRESH_TOKEN", "User not found"));
    return res.json({ success: true, data: await getAuthTokens(user) });
  } catch (err) {
    return next(err);
  }
});

router.post("/logout", authenticate, async (req, res, next) => {
  try {
    await db.authSessions.deleteMany({ userId: req.auth.sub });
    return res.json({ success: true, data: { message: "Logged out" } });
  } catch (err) {
    return next(err);
  }
});

export default router;
