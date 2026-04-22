import { Router } from "express";
import { authenticate, schemas, validate } from "../src_middleware.js";
import { ApiError } from "../src_utils.js";
import { getUserByAuth, publicUser } from "../src_route_helpers.js";

const router = Router();

router.get("/me", authenticate, (req, res, next) => {
  const user = getUserByAuth(req);
  if (!user) return next(new ApiError(404, "NOT_FOUND", "User not found"));
  return res.json({ success: true, data: publicUser(user) });
});

router.patch("/me", authenticate, validate(schemas.updateMe), (req, res, next) => {
  const user = getUserByAuth(req);
  if (!user) return next(new ApiError(404, "NOT_FOUND", "User not found"));
  Object.assign(user, { name: req.body?.name ?? user.name, phone: req.body?.phone ?? user.phone });
  return res.json({ success: true, data: publicUser(user) });
});

router.patch("/me/password", authenticate, validate(schemas.updatePassword), (req, res, next) => {
  const user = getUserByAuth(req);
  if (!user) return next(new ApiError(404, "NOT_FOUND", "User not found"));
  user.password = req.body.newPassword;
  return res.json({ success: true, data: { message: "Password updated" } });
});

router.delete("/me", authenticate, (_req, res) => res.status(204).send());

export default router;
