import { Router } from "express";
import { allowRoles, authenticate, schemas, validate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { makeId } from "../src_utils.js";

const router = Router();

router.get("/addresses", authenticate, allowRoles("customer"), (req, res) => {
  const profile = db.customerProfiles.find((p) => p.userId === req.auth.sub);
  res.json({ success: true, data: profile?.addresses || [] });
});

router.post("/addresses", authenticate, allowRoles("customer"), validate(schemas.addressUpsert), (req, res) => {
  const profile = db.customerProfiles.find((p) => p.userId === req.auth.sub);
  const address = { id: makeId(), text: req.body.text };
  profile.addresses.push(address);
  res.status(201).json({ success: true, data: address });
});

router.patch("/addresses", authenticate, allowRoles("customer"), validate(schemas.addressUpsert), (req, res) =>
  res.json({ success: true, data: req.body }),
);

router.delete("/addresses", authenticate, allowRoles("customer"), (_req, res) => res.status(204).send());

export default router;
