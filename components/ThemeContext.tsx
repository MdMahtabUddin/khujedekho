// components/ThemeContext.tsx - Fast Dark Mode & Font-Size Toggle Engine
"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export type ThemeMode = "light" | "dark" | "system";
export type FontSize = "normal" | "large" | "xlarge";

interface ThemeContextType {
  theme: ThemeMode;
  isDark: boolean;
  fontSize: FontSize;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  setFontSize: (size: FontSize) => void;
  cycleFontSize: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "system",
  isDark: false,
  fontSize: "normal",
  toggleTheme: () => {},
  setTheme: () => {},
  setFontSize: () => {},
  cycleFontSize: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("system");
  const [isDark, setIsDark] = useState(false);
  const [fontSize, setFontSizeState] = useState<FontSize>("normal");

  const applyTheme = useCallback((dark: boolean) => {
    setIsDark(dark);
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const applyFontSize = useCallback((size: FontSize) => {
    document.documentElement.classList.remove("font-size-large", "font-size-xlarge");
    if (size === "large") {
      document.documentElement.classList.add("font-size-large");
    } else if (size === "xlarge") {
      document.documentElement.classList.add("font-size-xlarge");
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const storedTheme = localStorage.getItem("khujedekho_theme") as ThemeMode | null;
        if (storedTheme === "light" || storedTheme === "dark") {
          setThemeState(storedTheme);
          applyTheme(storedTheme === "dark");
        } else {
          const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
          applyTheme(prefersDark);
        }

        const storedFont = localStorage.getItem("khujedekho_font_size") as FontSize | null;
        if (storedFont === "large" || storedFont === "xlarge") {
          setFontSizeState(storedFont);
          applyFontSize(storedFont);
        }
      } catch {
        // ignore
      }
    });
  }, [applyTheme, applyFontSize]);

  const toggleTheme = () => {
    const nextDark = !isDark;
    const nextTheme: ThemeMode = nextDark ? "dark" : "light";
    setThemeState(nextTheme);
    applyTheme(nextDark);
    try {
      localStorage.setItem("khujedekho_theme", nextTheme);
    } catch {
      // ignore
    }
  };

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    if (newTheme === "system") {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      applyTheme(prefersDark);
      try {
        localStorage.removeItem("khujedekho_theme");
      } catch {
        // ignore
      }
    } else {
      applyTheme(newTheme === "dark");
      try {
        localStorage.setItem("khujedekho_theme", newTheme);
      } catch {
        // ignore
      }
    }
  };

  const setFontSize = (size: FontSize) => {
    setFontSizeState(size);
    applyFontSize(size);
    try {
      localStorage.setItem("khujedekho_font_size", size);
    } catch {
      // ignore
    }
  };

  const cycleFontSize = () => {
    const next: FontSize = fontSize === "normal" ? "large" : fontSize === "large" ? "xlarge" : "normal";
    setFontSize(next);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark,
        fontSize,
        toggleTheme,
        setTheme,
        setFontSize,
        cycleFontSize,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
