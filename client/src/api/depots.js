import { api } from "./http.js";

export const getDepots = (token) => api("/depots", { token });
export const createDepot = (token, body) => api("/depots", { method: "POST", token, body });
export const updateDepot = (token, id, body) => api(`/depots/${id}`, { method: "PATCH", token, body });
export const deleteDepot = (token, id) => api(`/depots/${id}`, { method: "DELETE", token });
