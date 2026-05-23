import { api } from "./http.js";

export const getSupplierOrders = (token) => api("/suppliers/orders", { token });
export const decideOrder = (token, orderId, decision) =>
  api(`/suppliers/orders/${orderId}/decision`, { method: "PATCH", token, body: { decision } });
export const assignDriver = (token, orderId) =>
  api(`/suppliers/orders/${orderId}/assign-driver`, { method: "POST", token, body: {} });
export const getSupplierProfile = (token) => api("/suppliers/profile", { token });
export const setAvailability = (token, available) =>
  api("/suppliers/availability", { method: "PATCH", token, body: { available } });
