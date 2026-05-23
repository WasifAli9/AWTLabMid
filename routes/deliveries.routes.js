import { Router } from "express";
import { allowRoles, authenticate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { ApiError } from "../helper.js";

const router = Router();

router.get("/", authenticate, allowRoles("admin"), async (_req, res, next) => {
  try {
    const deliveries = await db.deliveries.find().lean();
    res.json({ success: true, data: deliveries });
  } catch (err) {
    next(err);
  }
});

router.get("/:deliveryId", authenticate, async (req, res, next) => {
  try {
    const delivery = await db.deliveries.findOne({ id: req.params.deliveryId }).lean();
    if (!delivery) return next(new ApiError(404, "NOT_FOUND", "Delivery not found"));
    return res.json({ success: true, data: delivery });
  } catch (err) {
    next(err);
  }
});

router.patch("/:deliveryId/eta", authenticate, async (req, res, next) => {
  try {
    await db.deliveries.updateOne({ id: req.params.deliveryId }, { $set: { etaMinutes: req.body.etaMinutes } });
    res.json({ success: true, data: { deliveryId: req.params.deliveryId, etaMinutes: req.body.etaMinutes } });
  } catch (err) {
    next(err);
  }
});

router.patch("/:deliveryId/reassign", authenticate, allowRoles("admin"), async (req, res, next) => {
  try {
    await db.deliveries.updateOne({ id: req.params.deliveryId }, { $set: { driverId: req.body.driverId } });
    res.json({ success: true, data: { deliveryId: req.params.deliveryId, newDriverId: req.body.driverId } });
  } catch (err) {
    next(err);
  }
});

router.patch("/:deliveryId/close", authenticate, allowRoles("driver", "admin"), async (req, res, next) => {
  try {
    await db.deliveries.updateOne({ id: req.params.deliveryId }, { $set: { status: "closed" } });
    res.json({ success: true, data: { deliveryId: req.params.deliveryId, status: "closed" } });
  } catch (err) {
    next(err);
  }
});

export default router;
