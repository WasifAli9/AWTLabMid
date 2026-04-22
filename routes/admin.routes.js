import { Router } from "express";
import { allowRoles, authenticate } from "../src_middleware.js";
import { db } from "../src_store.js";
import { publicUser } from "../src_route_helpers.js";

const router = Router();

router.get("/users", authenticate, allowRoles("admin"), (_req, res) =>
  res.json({ success: true, data: db.users.map(publicUser) }),
);

router.get("/disputes", authenticate, allowRoles("admin"), (_req, res) =>
  res.json({ success: true, data: db.disputes }),
);

router.patch("/disputes/:id/resolve", authenticate, allowRoles("admin"), (req, res) =>
  res.json({ success: true, data: { id: req.params.id, status: "resolved" } }),
);

export default router;
