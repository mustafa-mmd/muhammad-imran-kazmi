"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  mounted: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  mounted: false,
  toggleTheme: () => {},
  setTheme: () => {},
});

function applyThemeToDocument(next: Theme) {
  document.documentElement.dataset.theme = next;
  document.documentElement.classList.toggle("dark", next === "dark");
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    const initial: Theme = saved === "dark" ? "dark" : "light";
    applyThemeToDocument(initial);
    const id = window.requestAnimationFrame(() => {
      setThemeState(initial);
      setMounted(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const setTheme = (next: Theme) => {
    applyThemeToDocument(next);
    window.localStorage.setItem("portfolio-theme", next);
    setThemeState(next);
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, mounted, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
