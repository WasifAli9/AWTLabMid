import { Router } from "express";
import { allowRoles, authenticate, rateLimit, schemas, validate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { ApiError, makeId } from "../src_utils.js";

const router = Router();
const paymentLimiter = rateLimit({ keyPrefix: "payment", windowMs: 60_000, max: 20 });

router.post("/intents", paymentLimiter, authenticate, validate(schemas.paymentIntent), (req, res) => {
  const intent = { id: makeId(), orderId: req.body.orderId, amount: req.body.amount, status: "pending" };
  db.payments.push(intent);
  res.status(201).json({ success: true, data: intent });
});

router.post("/verify", paymentLimiter, authenticate, validate(schemas.paymentVerify), (req, res) =>
  res.json({ success: true, data: { paymentId: req.body.paymentId, verified: true } }),
);

router.get("/:paymentId", authenticate, (req, res, next) => {
  const payment = db.payments.find((p) => p.id === req.params.paymentId);
  if (!payment) return next(new ApiError(404, "NOT_FOUND", "Payment not found"));
  return res.json({ success: true, data: payment });
});

router.get("/order/:orderId", authenticate, (req, res) =>
  res.json({ success: true, data: db.payments.filter((p) => p.orderId === req.params.orderId) }),
);

router.post("/:paymentId/refund", paymentLimiter, authenticate, allowRoles("admin", "supplier"), validate(schemas.refund), (req, res) =>
  res.status(201).json({
    success: true,
    data: { refundId: makeId(), paymentId: req.params.paymentId, amount: req.body.amount },
  }),
);

export default router;
