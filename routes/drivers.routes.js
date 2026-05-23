import { Router } from "express";
import { allowRoles, authenticate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { ApiError } from "../helper.js";

const router = Router();

router.get("/deliveries", authenticate, allowRoles("driver", "admin"), async (req, res, next) => {
  try {
    const deliveries = await db.deliveries.find({ driverId: req.auth.sub }).lean();
    res.json({ success: true, data: deliveries });
  } catch (err) {
    next(err);
  }
});

router.get("/deliveries/:deliveryId", authenticate, async (req, res, next) => {
  try {
    const delivery = await db.deliveries.findOne({ id: req.params.deliveryId, driverId: req.auth.sub }).lean();
    if (!delivery) return next(new ApiError(404, "NOT_FOUND", "Delivery not found"));
    return res.json({ success: true, data: delivery });
  } catch (err) {
    next(err);
  }
});

router.patch("/deliveries/:deliveryId/status", authenticate, allowRoles("driver", "admin"), async (req, res, next) => {
  try {
    const delivery = await db.deliveries
      .findOneAndUpdate({ id: req.params.deliveryId, driverId: req.auth.sub }, { $set: { status: req.body.status } }, { new: true })
      .lean();
    if (!delivery) return next(new ApiError(404, "NOT_FOUND", "Delivery not found"));
    return res.json({ success: true, data: delivery });
  } catch (err) {
    next(err);
  }
});

router.patch("/location", authenticate, async (req, res, next) => {
  try {
    await db.driverProfiles.updateOne({ userId: req.auth.sub }, { $set: { location: req.body.location } }, { upsert: true });
    res.json({ success: true, data: { location: req.body.location } });
  } catch (err) {
    next(err);
  }
});

router.patch("/availability", authenticate, async (req, res, next) => {
  try {
    await db.driverProfiles.updateOne({ userId: req.auth.sub }, { $set: { available: req.body.available } }, { upsert: true });
    res.json({ success: true, data: { available: req.body.available } });
  } catch (err) {
    next(err);
  }
});

export default router;
