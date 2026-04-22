import crypto from "crypto";
import { config } from "./src_config.js";

const b64UrlEncode = (input) =>
  Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

const b64UrlDecode = (input) => {
  const normalized = input.replace(/-/g, "+").replace(/_/g, "/");
  const pad = normalized.length % 4;
  const padded = pad ? normalized + "=".repeat(4 - pad) : normalized;
  return Buffer.from(padded, "base64").toString();
};

export class ApiError extends Error {
  constructor(statusCode, code, message, details = null) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

export const makeId = () => crypto.randomUUID();

export const sanitizeValue = (value) => {
  if (typeof value === "string") {
    return value.trim().replace(/[<>]/g, "");
  }
  if (Array.isArray(value)) {
    return value.map(sanitizeValue);
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, sanitizeValue(v)]),
    );
  }
  return value;
};

export const signJwt = (payload, expiresInSeconds = config.jwtExpiresInSeconds) => {
  const header = { alg: "HS256", typ: "JWT" };
  const now = Math.floor(Date.now() / 1000);
  const body = { ...payload, iat: now, exp: now + expiresInSeconds };

  const encodedHeader = b64UrlEncode(JSON.stringify(header));
  const encodedBody = b64UrlEncode(JSON.stringify(body));
  const signature = crypto
    .createHmac("sha256", config.jwtSecret)
    .update(`${encodedHeader}.${encodedBody}`)
    .digest("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  return `${encodedHeader}.${encodedBody}.${signature}`;
};

export const verifyJwt = (token) => {
  const parts = token.split(".");
  if (parts.length !== 3) {
    throw new ApiError(401, "INVALID_TOKEN", "Token format is invalid");
  }

  const [encodedHeader, encodedBody, incomingSig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", config.jwtSecret)
    .update(`${encodedHeader}.${encodedBody}`)
    .digest("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  if (incomingSig !== expectedSig) {
    throw new ApiError(401, "INVALID_TOKEN", "Token signature is invalid");
  }

  const payload = JSON.parse(b64UrlDecode(encodedBody));
  const now = Math.floor(Date.now() / 1000);
  if (payload.exp <= now) {
    throw new ApiError(401, "TOKEN_EXPIRED", "Token has expired");
  }
  return payload;
};
