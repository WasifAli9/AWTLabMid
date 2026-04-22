import { Router } from "express";
import { allowRoles, authenticate, schemas, validate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { ApiError } from "../src_utils.js";

const router = Router();

router.get("/deliveries", authenticate, allowRoles("driver"), (req, res) =>
  res.json({ success: true, data: db.deliveries.filter((d) => d.driverId === req.auth.sub) }),
);

router.get("/deliveries/:deliveryId", authenticate, allowRoles("driver"), (req, res, next) => {
  const delivery = db.deliveries.find((d) => d.id === req.params.deliveryId && d.driverId === req.auth.sub);
  if (!delivery) return next(new ApiError(404, "NOT_FOUND", "Delivery not found"));
  return res.json({ success: true, data: delivery });
});

router.patch("/deliveries/:deliveryId/status", authenticate, allowRoles("driver"), validate(schemas.driverDeliveryStatus), (req, res, next) => {
  const delivery = db.deliveries.find((d) => d.id === req.params.deliveryId && d.driverId === req.auth.sub);
  if (!delivery) return next(new ApiError(404, "NOT_FOUND", "Delivery not found"));
  delivery.status = req.body.status;
  return res.json({ success: true, data: delivery });
});

router.patch("/location", authenticate, allowRoles("driver"), validate(schemas.driverLocation), (req, res) =>
  res.json({ success: true, data: { location: req.body.location } }),
);

router.patch("/availability", authenticate, allowRoles("driver"), validate(schemas.driverAvailability), (req, res) =>
  res.json({ success: true, data: { available: req.body.available } }),
);

export default router;
