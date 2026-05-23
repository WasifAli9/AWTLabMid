import { Router } from "express";
import { allowRoles, authenticate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { ApiError, makeId } from "../helper.js";

const router = Router();

router.get("/profile", authenticate, async (req, res, next) => {
  try {
    const profile = await db.supplierProfiles.findOne({ userId: req.auth.sub }).lean();
    res.json({ success: true, data: profile || null });
  } catch (err) {
    next(err);
  }
});

router.patch("/profile", authenticate, async (req, res, next) => {
  try {
    const profile = await db.supplierProfiles
      .findOneAndUpdate({ userId: req.auth.sub }, { $set: req.body }, { new: true, upsert: true })
      .lean();
    res.json({ success: true, data: profile });
  } catch (err) {
    next(err);
  }
});

router.patch("/availability", authenticate, async (req, res, next) => {
  try {
    await db.supplierProfiles.updateOne({ userId: req.auth.sub }, { $set: { available: req.body.available } }, { upsert: true });
    res.json({ success: true, data: { available: req.body.available } });
  } catch (err) {
    next(err);
  }
});

router.get("/orders", authenticate, allowRoles("supplier", "admin"), async (req, res, next) => {
  try {
    const orders = await db.orders.find({ supplierId: req.auth.sub }).lean();
    res.json({ success: true, data: orders });
  } catch (err) {
    next(err);
  }
});

router.patch("/orders/:orderId/decision", authenticate, async (req, res, next) => {
  try {
    const order = await db.orders
      .findOneAndUpdate({ id: req.params.orderId }, { $set: { status: req.body?.decision === "accept" ? "accepted" : "cancelled" } }, { new: true })
      .lean();
    if (!order) return next(new ApiError(404, "NOT_FOUND", "Order not found"));
    return res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
});

router.post("/orders/:orderId/assign-driver", authenticate, async (req, res, next) => {
  try {
    const order = await db.orders.findOne({ id: req.params.orderId }).lean();
    if (!order) return next(new ApiError(404, "NOT_FOUND", "Order not found"));
    const driver = await db.driverProfiles.findOne({ available: true }).lean();
    if (!driver) return next(new ApiError(409, "NO_DRIVER_AVAILABLE", "No driver available"));
    const delivery = { id: makeId(), orderId: order.id, driverId: driver.userId, status: "assigned", etaMinutes: 20, incident: null };
    await db.deliveries.create(delivery);
    await db.orders.updateOne({ id: order.id }, { $set: { status: "assigned" } });
    return res.status(201).json({ success: true, data: delivery });
  } catch (err) {
    next(err);
  }
});

export default router;
