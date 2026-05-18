"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Mode = "light" | "dark";

interface AppThemeContextType {
  mode: Mode;
  toggle: () => void;
}

const AppThemeContext = createContext<AppThemeContextType>({
  mode: "dark",
  toggle: () => {},
});

export function useAppTheme() {
  return useContext(AppThemeContext);
}

export const APP_ACCENT = "#3b82f6";
export const APP_ACCENT_HOVER = "#2563eb";

export const appColors = {
  light: {
    bg: "#f8fafc",
    surface: "#ffffff",
    surfaceHover: "#f1f5f9",
    border: "#e2e8f0",
    text: "#0f172a",
    textSecondary: "#64748b",
    headerBg: "#ffffff",
    headerBorder: "#e2e8f0",
  },
  dark: {
    bg: "#0f172a",
    surface: "#1e293b",
    surfaceHover: "#334155",
    border: "#334155",
    text: "#f1f5f9",
    textSecondary: "#94a3b8",
    headerBg: "#1e293b",
    headerBorder: "#334155",
  },
};

export function AppThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("app-theme") as Mode | null;
    if (saved) {
      setMode(saved);
    } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
      setMode("light");
    }
    setMounted(true);
  }, []);

  function toggle() {
    const next = mode === "dark" ? "light" : "dark";
    setMode(next);
    localStorage.setItem("app-theme", next);
  }

  if (!mounted) {
    return <div style={{ backgroundColor: "#0f172a", minHeight: "100vh" }} />;
  }

  return (
    <AppThemeContext.Provider value={{ mode, toggle }}>
      {children}
    </AppThemeContext.Provider>
  );
}
