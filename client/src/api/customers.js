import { api } from "./http.js";

export const getAddresses = (token) => api("/customers/addresses", { token });
export const addAddress = (token, text) =>
  api("/customers/addresses", { method: "POST", token, body: { text } });
