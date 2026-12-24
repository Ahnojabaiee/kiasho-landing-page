"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type ThemeAccent = "gold" | "blue" | "emerald" | "red";

interface ThemeContextValue {
  accent: ThemeAccent;
  setAccent: (a: ThemeAccent) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  accent: "gold",
  setAccent: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [accent, setAccent] = useState<ThemeAccent>("gold");

  useEffect(() => {
    const saved = localStorage.getItem("kiasho-accent") as ThemeAccent | null;
    if (saved === "gold" || saved === "blue" || saved === "emerald" || saved === "red") {
      setAccent(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-accent", accent);
    localStorage.setItem("kiasho-accent", accent);
  }, [accent]);

  return (
    <ThemeContext.Provider value={{ accent, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
}
