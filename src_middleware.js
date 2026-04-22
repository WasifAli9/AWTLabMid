import { z } from "zod";
import { ApiError, sanitizeValue, verifyJwt } from "./src_utils.js";

const limiterStore = new Map();

export const requestContext = (req, _res, next) => {
  req.traceId = `req-${Math.random().toString(16).slice(2, 10)}`;
  next();
};

export const requestLogger = (req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} traceId=${req.traceId}`);
  next();
};

export const sanitize = (req, _res, next) => {
  req.body = sanitizeValue(req.body);
  req.query = sanitizeValue(req.query);
  req.params = sanitizeValue(req.params);
  next();
};

export const validate = (schema, target = "body") => (req, _res, next) => {
  const parsed = schema.safeParse(req[target]);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return next(
      new ApiError(
        422,
        "VALIDATION_ERROR",
        issue?.message || "Request validation failed",
        { field: issue?.path?.join(".") || target },
      ),
    );
  }
  req[target] = parsed.data;
  next();
};

export const authenticate = (req, _res, next) => {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) {
    return next(new ApiError(401, "UNAUTHORIZED", "Bearer token is required"));
  }
  const token = header.replace("Bearer ", "");
  try {
    req.auth = verifyJwt(token);
    return next();
  } catch (err) {
    return next(err);
  }
};

export const allowRoles = (...roles) => (req, _res, next) => {
  if (!req.auth || !roles.includes(req.auth.role)) {
    return next(new ApiError(403, "FORBIDDEN", "Insufficient privileges"));
  }
  next();
};

export const rateLimit =
  ({ keyPrefix, windowMs, max }) =>
  (req, _res, next) => {
    const key = `${keyPrefix}:${req.ip}`;
    const now = Date.now();
    const bucket = limiterStore.get(key) || [];
    const freshHits = bucket.filter((stamp) => now - stamp < windowMs);

    if (freshHits.length >= max) {
      return next(new ApiError(429, "RATE_LIMITED", "Too many requests"));
    }

    freshHits.push(now);
    limiterStore.set(key, freshHits);
    next();
  };

export const handleNotFound = (_req, _res, next) => {
  next(new ApiError(404, "NOT_FOUND", "Route not found"));
};

export const handleErrors = (err, req, res, _next) => {
  const status = err.statusCode || 500;
  const code = err.code || "INTERNAL_SERVER_ERROR";
  const message = err.message || "Unexpected server error";

  return res.status(status).json({
    success: false,
    error: {
      code,
      message,
      details: err.details || null,
      traceId: req.traceId,
    },
  });
};

export const schemas = {
  register: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    phone: z.string().min(8),
    password: z.string().min(6),
    role: z.enum(["customer", "supplier", "driver", "admin"]),
  }),
  login: z.object({
    email: z.string().email(),
    password: z.string().min(6),
  }),
  createOrder: z.object({
    fuelType: z.enum(["petrol", "diesel", "super"]),
    quantityLitres: z.number().positive(),
    deliveryAddress: z.string().min(5),
    lat: z.number().optional(),
    lng: z.number().optional(),
    paymentMethod: z.string().min(2).optional(),
  }),
  refresh: z.object({
    refreshToken: z.string().min(10),
  }),
  updateMe: z
    .object({
      name: z.string().min(2).optional(),
      phone: z.string().min(8).optional(),
    })
    .refine((v) => v.name !== undefined || v.phone !== undefined, {
      message: "At least one field is required",
    }),
  updatePassword: z.object({
    newPassword: z.string().min(6),
  }),
  addressUpsert: z.object({
    text: z.string().min(5),
  }),
  supplierAvailability: z.object({
    available: z.boolean(),
  }),
  supplierDecision: z.object({
    decision: z.enum(["accept", "reject"]),
  }),
  driverDeliveryStatus: z.object({
    status: z.enum(["assigned", "picked_up", "in_transit", "delivered", "cancelled"]),
  }),
  driverLocation: z.object({
    location: z.string().min(2),
  }),
  driverAvailability: z.object({
    available: z.boolean(),
  }),
  productCreate: z.object({
    supplierId: z.string().uuid(),
    fuelType: z.enum(["petrol", "diesel", "super"]),
    stock: z.number().nonnegative(),
    pricePerLitre: z.number().positive(),
  }),
  productUpdate: z
    .object({
      supplierId: z.string().uuid().optional(),
      fuelType: z.enum(["petrol", "diesel", "super"]).optional(),
      stock: z.number().nonnegative().optional(),
      pricePerLitre: z.number().positive().optional(),
    })
    .refine((v) => Object.keys(v).length > 0, { message: "At least one field is required" }),
  stockUpdate: z.object({
    stock: z.number().nonnegative(),
  }),
  priceUpdate: z.object({
    pricePerLitre: z.number().positive(),
  }),
  depotUpsert: z.object({
    supplierId: z.string().uuid(),
    name: z.string().min(2),
    serviceArea: z.string().min(2),
  }),
  depotPricesUpdate: z.object({
    diesel: z.number().positive().optional(),
    petrol: z.number().positive().optional(),
    super: z.number().positive().optional(),
  }),
  deliveryEta: z.object({
    etaMinutes: z.number().int().positive(),
  }),
  deliveryReassign: z.object({
    driverId: z.string().uuid(),
  }),
  paymentIntent: z.object({
    orderId: z.string().uuid(),
    amount: z.number().positive(),
  }),
  paymentVerify: z.object({
    paymentId: z.string().uuid(),
  }),
  refund: z.object({
    amount: z.number().positive(),
  }),
};
