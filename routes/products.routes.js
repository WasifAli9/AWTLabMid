import { Router } from "express";
import { allowRoles, authenticate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { ApiError, makeId } from "../helper.js";

const router = Router();

router.get("/", authenticate, async (_req, res, next) => {
  try {
    const products = await db.products.find().lean();
    res.json({ success: true, data: products });
  } catch (err) {
    next(err);
  }
});

router.get("/:productId", authenticate, async (req, res, next) => {
  try {
    const product = await db.products.findOne({ id: req.params.productId }).lean();
    if (!product) return next(new ApiError(404, "NOT_FOUND", "Product not found"));
    return res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
});

router.post("/", authenticate, allowRoles("supplier", "admin"), async (req, res, next) => {
  const product = { id: makeId(), ...req.body, supplierId: req.body.supplierId || req.auth.sub };
  try {
    await db.products.create(product);
    res.status(201).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
});

router.patch("/:productId", authenticate, async (req, res, next) => {
  try {
    const product = await db.products.findOneAndUpdate({ id: req.params.productId }, { $set: req.body }, { new: true }).lean();
    if (!product) return next(new ApiError(404, "NOT_FOUND", "Product not found"));
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
});

router.delete("/:productId", authenticate, allowRoles("supplier", "admin"), async (req, res, next) => {
  try {
    await db.products.deleteOne({ id: req.params.productId });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

router.patch("/:productId/stock", authenticate, (req, res) =>
  res.json({ success: true, data: { stock: req.body.stock } }),
);

router.patch("/:productId/price", authenticate, (req, res) =>
  res.json({ success: true, data: { pricePerLitre: req.body.pricePerLitre } }),
);

export default router;
