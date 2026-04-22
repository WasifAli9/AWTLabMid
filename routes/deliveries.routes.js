import { Router } from "express";
import { allowRoles, authenticate, schemas, validate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { ApiError } from "../src_utils.js";

const router = Router();

router.get("/:deliveryId", authenticate, (req, res, next) => {
  const delivery = db.deliveries.find((d) => d.id === req.params.deliveryId);
  if (!delivery) return next(new ApiError(404, "NOT_FOUND", "Delivery not found"));
  return res.json({ success: true, data: delivery });
});

router.patch("/:deliveryId/eta", authenticate, allowRoles("supplier", "admin"), validate(schemas.deliveryEta), (req, res) =>
  res.json({ success: true, data: { deliveryId: req.params.deliveryId, etaMinutes: req.body.etaMinutes } }),
);

router.patch("/:deliveryId/reassign", authenticate, allowRoles("supplier", "admin"), validate(schemas.deliveryReassign), (req, res) =>
  res.json({ success: true, data: { deliveryId: req.params.deliveryId, newDriverId: req.body.driverId } }),
);

router.patch("/:deliveryId/close", authenticate, allowRoles("supplier", "admin"), (req, res) =>
  res.json({ success: true, data: { deliveryId: req.params.deliveryId, status: "closed" } }),
);

export default router;
