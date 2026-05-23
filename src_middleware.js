import { ApiError, verifyJwt } from "./helper.js";

export const allowRoles = (...roles) => (req, _res, next) => {
  if (!req.auth?.role || !roles.includes(req.auth.role)) {
    return next(new ApiError(403, "FORBIDDEN", "Insufficient permissions"));
  }
  return next();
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

export const handleNotFound = (_req, _res, next) => {
  next(new ApiError(404, "NOT_FOUND", "Route not found"));
};

export const handleErrors = (err, req, res, _next) => {
  const status = err.statusCode || 500;
  const code = err.code || "INTERNAL_SERVER_ERROR";
  const message = err.message || "Unexpected server error";
  const traceId = req.traceId || `req-${Math.random().toString(16).slice(2, 10)}`;

  return res.status(status).json({
    success: false,
    error: {
      code,
      message,
      details: err.details || null,
      traceId,
    },
  });
};
