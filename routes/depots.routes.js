import { Router } from "express";
import { allowRoles, authenticate, schemas, validate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { ApiError } from "../src_utils.js";

const router = Router();

router.get("/", authenticate, (_req, res) => res.json({ success: true, data: db.depots }));

router.get("/:depotId", authenticate, (req, res, next) => {
  const depot = db.depots.find((d) => d.id === req.params.depotId);
  if (!depot) return next(new ApiError(404, "NOT_FOUND", "Depot not found"));
  return res.json({ success: true, data: depot });
});

router.post("/:depotId", authenticate, allowRoles("supplier", "admin"), validate(schemas.depotUpsert), (req, res) =>
  res.status(201).json({ success: true, data: { id: req.params.depotId, ...req.body } }),
);

router.patch("/:depotId", authenticate, allowRoles("supplier", "admin"), validate(schemas.depotUpsert), (req, res) =>
  res.json({ success: true, data: { id: req.params.depotId, ...req.body } }),
);

router.delete("/:depotId", authenticate, allowRoles("supplier", "admin"), (_req, res) => res.status(204).send());

router.get("/:depotId/prices", authenticate, (req, res) =>
  res.json({
    success: true,
    data: { depotId: req.params.depotId, prices: { diesel: 360, petrol: 340, super: 390 } },
  }),
);

router.patch("/:depotId/prices", authenticate, allowRoles("supplier", "admin"), validate(schemas.depotPricesUpdate), (req, res) =>
  res.json({ success: true, data: { depotId: req.params.depotId, prices: req.body } }),
);

export default router;
