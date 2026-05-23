import { api } from "./http.js";

export const getMyOrders = (token) => api("/orders/my", { token });
export const getAllOrders = (token) => api("/orders", { token });
export const createOrder = (token, body) => api("/orders", { method: "POST", token, body });
export const cancelOrder = (token, id) => api(`/orders/${id}/cancel`, { method: "PATCH", token });
