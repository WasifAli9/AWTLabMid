import { api } from "./http.js";

export const login = (email, password) =>
  api("/auth/login", { method: "POST", body: { email, password } });

export const register = (data) =>
  api("/auth/register", { method: "POST", body: data });

export const refresh = (refreshToken) =>
  api("/auth/refresh", { method: "POST", body: { refreshToken } });

export const logout = (token) =>
  api("/auth/logout", { method: "POST", token });
