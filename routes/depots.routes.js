import { Router } from "express";
import { allowRoles, authenticate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { ApiError, makeId } from "../helper.js";

const router = Router();

router.get("/", authenticate, async (_req, res, next) => {
  try {
    const depots = await db.depots.find().lean();
    res.json({ success: true, data: depots });
  } catch (err) {
    next(err);
  }
});

router.post("/", authenticate, allowRoles("supplier", "admin"), async (req, res, next) => {
  try {
    const depot = {
      id: makeId(),
      supplierId: req.auth.sub,
      name: req.body.name,
      serviceArea: req.body.serviceArea,
      prices: req.body.prices || { diesel: 360, petrol: 340, super: 390 },
    };
    await db.depots.create(depot);
    res.status(201).json({ success: true, data: depot });
  } catch (err) {
    next(err);
  }
});

router.get("/:depotId", authenticate, async (req, res, next) => {
  try {
    const depot = await db.depots.findOne({ id: req.params.depotId }).lean();
    if (!depot) return next(new ApiError(404, "NOT_FOUND", "Depot not found"));
    return res.json({ success: true, data: depot });
  } catch (err) {
    next(err);
  }
});

router.post("/:depotId", authenticate, allowRoles("supplier", "admin"), async (req, res, next) => {
  try {
    const depot = { id: req.params.depotId, ...req.body, prices: { diesel: 360, petrol: 340, super: 390 } };
    await db.depots.create(depot);
    res.status(201).json({ success: true, data: depot });
  } catch (err) {
    next(err);
  }
});

router.patch("/:depotId", authenticate, allowRoles("supplier", "admin"), async (req, res, next) => {
  try {
    const depot = await db.depots.findOneAndUpdate({ id: req.params.depotId }, { $set: req.body }, { new: true }).lean();
    res.json({ success: true, data: depot || { id: req.params.depotId, ...req.body } });
  } catch (err) {
    next(err);
  }
});

router.delete("/:depotId", authenticate, allowRoles("supplier", "admin"), async (req, res, next) => {
  try {
    await db.depots.deleteOne({ id: req.params.depotId });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

router.get("/:depotId/prices", authenticate, async (req, res, next) => {
  try {
    const depot = await db.depots.findOne({ id: req.params.depotId }).lean();
    res.json({
      success: true,
      data: { depotId: req.params.depotId, prices: depot?.prices || { diesel: 360, petrol: 340, super: 390 } },
    });
  } catch (err) {
    next(err);
  }
});

router.patch("/:depotId/prices", authenticate, async (req, res, next) => {
  try {
    const depot = await db.depots
      .findOneAndUpdate({ id: req.params.depotId }, { $set: { prices: req.body } }, { new: true, upsert: true })
      .lean();
    res.json({ success: true, data: { depotId: req.params.depotId, prices: depot.prices } });
  } catch (err) {
    next(err);
  }
});

export default router;
