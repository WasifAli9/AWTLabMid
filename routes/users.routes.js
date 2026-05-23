import { Router } from "express";
import { allowRoles, authenticate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { ApiError } from "../helper.js";

const router = Router();

const publicUser = (user) => {
  const { password, ...rest } = user;
  return rest;
};

router.get("/", authenticate, allowRoles("admin"), async (_req, res, next) => {
  try {
    const users = await db.users.find().lean();
    res.json({ success: true, data: users.map(publicUser) });
  } catch (err) {
    next(err);
  }
});

router.get("/me", authenticate, async (req, res, next) => {
  try {
    const user = await db.users.findOne({ id: req.auth.sub });
    if (!user) return next(new ApiError(404, "NOT_FOUND", "User not found"));
    return res.json({ success: true, data: publicUser(user.toObject()) });
  } catch (err) {
    return next(err);
  }
});

router.patch("/me", authenticate, async (req, res, next) => {
  try {
    const user = await db.users
      .findOneAndUpdate(
        { id: req.auth.sub },
        { $set: { ...(req.body?.name ? { name: req.body.name } : {}), ...(req.body?.phone ? { phone: req.body.phone } : {}) } },
        { new: true },
      )
      .lean();
    if (!user) return next(new ApiError(404, "NOT_FOUND", "User not found"));
    return res.json({ success: true, data: publicUser(user) });
  } catch (err) {
    return next(err);
  }
});

router.patch("/me/password", authenticate, async (req, res, next) => {
  try {
    const updated = await db.users.updateOne({ id: req.auth.sub }, { $set: { password: req.body.newPassword } });
    if (!updated.matchedCount) return next(new ApiError(404, "NOT_FOUND", "User not found"));
    return res.json({ success: true, data: { message: "Password updated" } });
  } catch (err) {
    return next(err);
  }
});

router.delete("/me", authenticate, async (req, res, next) => {
  try {
    await db.users.deleteOne({ id: req.auth.sub });
    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
});

export default router;
