import { api } from "./http.js";

export const getUsers = (token) => api("/users", { token });
export const getAllOrders = (token) => api("/orders", { token });
export const getAllDeliveries = (token) => api("/deliveries", { token });
