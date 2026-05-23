import { createContext, useContext, useEffect, useState } from "react";

const ThemeProviderContext = createContext({
  theme: "system",
  setTheme: () => null,
});

const isValidTheme = (value) => value === "dark" || value === "light" || value === "system";

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "easyfuel-ui-theme",
  ...props
}) {
  const [theme, setThemeState] = useState(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      try {
        const stored = localStorage.getItem(storageKey);
        if (stored && isValidTheme(stored)) return stored;
      } catch (e) {
        console.warn("Failed to read theme from localStorage:", e);
      }
    }
    return defaultTheme;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");

    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      root.classList.add(systemTheme);
      return;
    }

    root.classList.add(theme);
  }, [theme]);

  useEffect(() => {
    if (theme !== "system") return undefined;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      const root = window.document.documentElement;
      root.classList.remove("light", "dark");
      root.classList.add(media.matches ? "dark" : "light");
    };

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [theme]);

  const setTheme = (next) => {
    if (!isValidTheme(next)) return;
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        localStorage.setItem(storageKey, next);
      }
    } catch (e) {
      console.warn("Failed to save theme to localStorage:", e);
    }
    setThemeState(next);
  };

  return (
    <ThemeProviderContext.Provider {...props} value={{ theme, setTheme }}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
