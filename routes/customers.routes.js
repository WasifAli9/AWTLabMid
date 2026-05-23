import { Router } from "express";
import { authenticate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { makeId } from "../helper.js";

const router = Router();

router.get("/addresses", authenticate, async (req, res, next) => {
  try {
    const profile = await db.customerProfiles.findOne({ userId: req.auth.sub }).lean();
    res.json({ success: true, data: profile?.addresses || [] });
  } catch (err) {
    next(err);
  }
});

router.post("/addresses", authenticate, async (req, res, next) => {
  const address = { id: makeId(), text: req.body.text };
  try {
    await db.customerProfiles.updateOne({ userId: req.auth.sub }, { $push: { addresses: address } }, { upsert: true });
    res.status(201).json({ success: true, data: address });
  } catch (err) {
    next(err);
  }
});

router.patch("/addresses", authenticate, (req, res) =>
  res.json({ success: true, data: req.body }),
);

router.delete("/addresses", authenticate, async (req, res, next) => {
  try {
    await db.customerProfiles.updateOne({ userId: req.auth.sub }, { $set: { addresses: [] } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
