import { Router } from "express";
import { allowRoles, authenticate, schemas, validate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { ApiError, makeId } from "../src_utils.js";

const router = Router();

router.post("/", authenticate, allowRoles("customer"), validate(schemas.createOrder), (req, res, next) => {
  const matching = db.products.find((p) => p.fuelType === req.body.fuelType && p.stock >= req.body.quantityLitres);
  if (!matching) return next(new ApiError(409, "OUT_OF_STOCK", "Requested fuel quantity is not available"));

  const order = {
    id: makeId(),
    customerId: req.auth.sub,
    supplierId: matching.supplierId,
    fuelType: req.body.fuelType,
    quantityLitres: req.body.quantityLitres,
    deliveryAddress: req.body.deliveryAddress,
    status: "pending",
    totalAmount: matching.pricePerLitre * req.body.quantityLitres,
  };
  db.orders.push(order);
  matching.stock -= req.body.quantityLitres;
  res.status(201).json({ success: true, data: { orderId: order.id, status: order.status, totalAmount: order.totalAmount } });
});

router.get("/my", authenticate, (req, res) =>
  res.json({ success: true, data: db.orders.filter((o) => o.customerId === req.auth.sub || o.supplierId === req.auth.sub) }),
);

router.get("/:orderId", authenticate, (req, res, next) => {
  const order = db.orders.find((o) => o.id === req.params.orderId);
  if (!order) return next(new ApiError(404, "NOT_FOUND", "Order not found"));
  return res.json({ success: true, data: order });
});

router.patch("/:orderId/cancel", authenticate, (req, res, next) => {
  const order = db.orders.find((o) => o.id === req.params.orderId);
  if (!order) return next(new ApiError(404, "NOT_FOUND", "Order not found"));
  if (["delivered", "cancelled"].includes(order.status)) {
    return next(new ApiError(409, "INVALID_STATE", "Order cannot be cancelled in current state"));
  }
  order.status = "cancelled";
  return res.json({ success: true, data: order });
});

router.patch("/:orderId/confirm-delivery", authenticate, (req, res, next) => {
  const order = db.orders.find((o) => o.id === req.params.orderId);
  if (!order) return next(new ApiError(404, "NOT_FOUND", "Order not found"));
  if (order.status !== "in_transit") return next(new ApiError(409, "INVALID_STATE", "Only in_transit orders can be confirmed"));
  order.status = "delivered";
  return res.json({ success: true, data: order });
});

export default router;
