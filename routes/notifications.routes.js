import { Router } from "express";
import { authenticate } from "../src_middleware.js";
import { db } from "../src_store.js";

const router = Router();

router.get("/", authenticate, (req, res) =>
  res.json({ success: true, data: db.notifications.filter((n) => n.userId === req.auth.sub) }),
);

router.patch("/:id/read", authenticate, (req, res) =>
  res.json({ success: true, data: { id: req.params.id, read: true } }),
);

router.delete("/:id", authenticate, (_req, res) => res.status(204).send());

export default router;
