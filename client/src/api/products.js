import { api } from "./http.js";

export const getProducts = (token) => api("/products", { token });
export const createProduct = (token, body) => api("/products", { method: "POST", token, body });
export const updateProduct = (token, id, body) => api(`/products/${id}`, { method: "PATCH", token, body });
export const deleteProduct = (token, id) => api(`/products/${id}`, { method: "DELETE", token });
