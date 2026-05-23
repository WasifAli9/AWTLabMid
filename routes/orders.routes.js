import { Router } from "express";
import { allowRoles, authenticate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { ApiError, makeId } from "../helper.js";

const router = Router();

router.get("/", authenticate, allowRoles("admin"), async (_req, res, next) => {
  try {
    const orders = await db.orders.find().lean();
    res.json({ success: true, data: orders });
  } catch (err) {
    next(err);
  }
});

router.post("/", authenticate, allowRoles("customer", "admin"), async (req, res, next) => {
  try {
    const matching = await db.products
      .findOne({ fuelType: req.body.fuelType, stock: { $gte: req.body.quantityLitres } })
      .lean();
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
    await db.orders.create(order);
    await db.products.updateOne({ id: matching.id }, { $inc: { stock: -req.body.quantityLitres } });
    res.status(201).json({ success: true, data: { orderId: order.id, status: order.status, totalAmount: order.totalAmount } });
  } catch (err) {
    next(err);
  }
});

router.get("/my", authenticate, async (req, res, next) => {
  try {
    const orders = await db.orders.find({ $or: [{ customerId: req.auth.sub }, { supplierId: req.auth.sub }] }).lean();
    res.json({ success: true, data: orders });
  } catch (err) {
    next(err);
  }
});

router.get("/:orderId", authenticate, async (req, res, next) => {
  try {
    const order = await db.orders.findOne({ id: req.params.orderId }).lean();
    if (!order) return next(new ApiError(404, "NOT_FOUND", "Order not found"));
    return res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
});

router.patch("/:orderId/cancel", authenticate, async (req, res, next) => {
  try {
    const order = await db.orders.findOne({ id: req.params.orderId }).lean();
    if (!order) return next(new ApiError(404, "NOT_FOUND", "Order not found"));
    if (["delivered", "cancelled"].includes(order.status)) {
      return next(new ApiError(409, "INVALID_STATE", "Order cannot be cancelled in current state"));
    }
    const updated = await db.orders.findOneAndUpdate({ id: req.params.orderId }, { $set: { status: "cancelled" } }, { new: true }).lean();
    return res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
});

router.patch("/:orderId/confirm-delivery", authenticate, async (req, res, next) => {
  try {
    const order = await db.orders.findOne({ id: req.params.orderId }).lean();
    if (!order) return next(new ApiError(404, "NOT_FOUND", "Order not found"));
    if (order.status !== "in_transit") return next(new ApiError(409, "INVALID_STATE", "Only in_transit orders can be confirmed"));
    const updated = await db.orders.findOneAndUpdate({ id: req.params.orderId }, { $set: { status: "delivered" } }, { new: true }).lean();
    return res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
});

export default router;
