import { Router } from "express";
import { allowRoles, authenticate, schemas, validate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { ApiError, makeId } from "../src_utils.js";

const router = Router();

router.get("/profile", authenticate, allowRoles("supplier"), (req, res) => {
  const profile = db.supplierProfiles.find((p) => p.userId === req.auth.sub);
  res.json({ success: true, data: profile || null });
});

router.patch("/profile", authenticate, allowRoles("supplier"), (req, res) =>
  res.json({ success: true, data: req.body }),
);

router.patch("/availability", authenticate, allowRoles("supplier"), validate(schemas.supplierAvailability), (req, res) =>
  res.json({ success: true, data: { available: req.body.available } }),
);

router.get("/orders", authenticate, allowRoles("supplier"), (req, res) =>
  res.json({ success: true, data: db.orders.filter((o) => o.supplierId === req.auth.sub) }),
);

router.patch("/orders/:orderId/decision", authenticate, allowRoles("supplier"), validate(schemas.supplierDecision), (req, res, next) => {
  const order = db.orders.find((o) => o.id === req.params.orderId);
  if (!order) return next(new ApiError(404, "NOT_FOUND", "Order not found"));
  order.status = req.body?.decision === "accept" ? "accepted" : "cancelled";
  return res.json({ success: true, data: order });
});

router.post("/orders/:orderId/assign-driver", authenticate, allowRoles("supplier"), (req, res, next) => {
  const order = db.orders.find((o) => o.id === req.params.orderId);
  if (!order) return next(new ApiError(404, "NOT_FOUND", "Order not found"));
  const driver = db.driverProfiles.find((d) => d.available);
  if (!driver) return next(new ApiError(409, "NO_DRIVER_AVAILABLE", "No driver available"));
  const delivery = { id: makeId(), orderId: order.id, driverId: driver.userId, status: "assigned", etaMinutes: 20, incident: null };
  db.deliveries.push(delivery);
  order.status = "assigned";
  return res.status(201).json({ success: true, data: delivery });
});

export default router;
