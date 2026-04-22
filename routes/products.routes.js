import { Router } from "express";
import { allowRoles, authenticate, schemas, validate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { ApiError, makeId } from "../src_utils.js";

const router = Router();

router.get("/", authenticate, (_req, res) => res.json({ success: true, data: db.products }));

router.get("/:productId", authenticate, (req, res, next) => {
  const product = db.products.find((p) => p.id === req.params.productId);
  if (!product) return next(new ApiError(404, "NOT_FOUND", "Product not found"));
  return res.json({ success: true, data: product });
});

router.post("/", authenticate, allowRoles("supplier", "admin"), validate(schemas.productCreate), (req, res) => {
  const product = { id: makeId(), ...req.body };
  db.products.push(product);
  res.status(201).json({ success: true, data: product });
});

router.patch("/:productId", authenticate, allowRoles("supplier", "admin"), validate(schemas.productUpdate), (req, res, next) => {
  const product = db.products.find((p) => p.id === req.params.productId);
  if (!product) return next(new ApiError(404, "NOT_FOUND", "Product not found"));
  Object.assign(product, req.body);
  res.json({ success: true, data: product });
});

router.delete("/:productId", authenticate, allowRoles("supplier", "admin"), (req, res) => {
  db.products = db.products.filter((p) => p.id !== req.params.productId);
  res.status(204).send();
});

router.patch("/:productId/stock", authenticate, allowRoles("supplier", "admin"), validate(schemas.stockUpdate), (req, res) =>
  res.json({ success: true, data: { stock: req.body.stock } }),
);

router.patch("/:productId/price", authenticate, allowRoles("supplier", "admin"), validate(schemas.priceUpdate), (req, res) =>
  res.json({ success: true, data: { pricePerLitre: req.body.pricePerLitre } }),
);

export default router;
