import { createContext, useCallback, useContext, useMemo, useState } from "react";
import * as authApi from "../api/auth.js";

const STORAGE_KEY = "easyfuel_auth";

const loadStored = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(loadStored);

  const persist = useCallback((data) => {
    if (data) localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    else localStorage.removeItem(STORAGE_KEY);
    setAuth(data);
  }, []);

  const login = useCallback(async (email, password) => {
    const res = await authApi.login(email, password);
    const { user, accessToken, refreshToken } = res.data;
    persist({ user, accessToken, refreshToken });
    return user;
  }, [persist]);

  const register = useCallback(async (body) => {
    const res = await authApi.register(body);
    const { user, accessToken, refreshToken } = res.data;
    persist({ user, accessToken, refreshToken });
    return user;
  }, [persist]);

  const logout = useCallback(async () => {
    if (auth?.accessToken) {
      try {
        await authApi.logout(auth.accessToken);
      } catch {
        /* ignore */
      }
    }
    persist(null);
  }, [auth, persist]);

  const refreshSession = useCallback(async () => {
    if (!auth?.refreshToken) throw new Error("No refresh token");
    const res = await authApi.refresh(auth.refreshToken);
    persist({ ...auth, accessToken: res.data.accessToken, refreshToken: res.data.refreshToken });
    return res.data.accessToken;
  }, [auth, persist]);

  const value = useMemo(
    () => ({
      user: auth?.user ?? null,
      token: auth?.accessToken ?? null,
      login,
      register,
      logout,
      refreshSession,
      isAuthenticated: Boolean(auth?.accessToken),
    }),
    [auth, login, register, logout, refreshSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
