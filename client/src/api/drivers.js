import { api } from "./http.js";

export const getDriverDeliveries = (token) => api("/drivers/deliveries", { token });
export const updateDeliveryStatus = (token, deliveryId, status) =>
  api(`/drivers/deliveries/${deliveryId}/status`, { method: "PATCH", token, body: { status } });
export const setDriverAvailability = (token, available) =>
  api("/drivers/availability", { method: "PATCH", token, body: { available } });
