// components/ThemeAndLayoutContext.tsx - Comprehensive Theme (Light/Dark/System) & User Layout Customization Engine
"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export type ThemeMode = "light" | "dark" | "system";
export type LayoutDensity = "standard" | "compact" | "spacious";
export type CardColumnPref = "auto" | "2" | "3" | "4" | "list";
export type UiScalePref = "normal" | "large";

export interface UserLayoutPreferences {
  density: LayoutDensity;
  cardColumns: CardColumnPref;
  uiScale: UiScalePref;
  defaultHomeTab: string;
  showLiveTicker: boolean;
  autoRefreshLive: boolean;
}

export const DEFAULT_LAYOUT_PREFS: UserLayoutPreferences = {
  density: "standard",
  cardColumns: "auto",
  uiScale: "normal",
  defaultHomeTab: "jobs",
  showLiveTicker: true,
  autoRefreshLive: true,
};

interface ThemeAndLayoutContextType {
  theme: ThemeMode;
  resolvedTheme: "light" | "dark";
  setTheme: (t: ThemeMode) => void;
  toggleTheme: () => void;
  layoutPrefs: UserLayoutPreferences;
  updateLayoutPrefs: (partial: Partial<UserLayoutPreferences>) => void;
  resetLayoutPrefs: () => void;
  isLayoutModalOpen: boolean;
  setIsLayoutModalOpen: (open: boolean) => void;
}

const ThemeAndLayoutContext = createContext<ThemeAndLayoutContextType | null>(null);

const THEME_STORAGE_KEY = "kholaache_theme";
const LAYOUT_STORAGE_KEY = "kholaache_user_layout";

export function ThemeAndLayoutProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("light");
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");
  const [layoutPrefs, setLayoutPrefs] = useState<UserLayoutPreferences>(DEFAULT_LAYOUT_PREFS);
  const [isLayoutModalOpen, setIsLayoutModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Apply theme to DOM
  const applyTheme = useCallback((mode: ThemeMode) => {
    if (typeof window === "undefined") return;
    const root = document.documentElement;
    let isDark = false;

    if (mode === "dark") {
      isDark = true;
    } else if (mode === "light") {
      isDark = false;
    } else {
      // system
      isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    }

    if (isDark) {
      root.classList.add("dark");
      root.classList.remove("light");
      root.style.colorScheme = "dark";
      setResolvedTheme("dark");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
      root.style.colorScheme = "light";
      setResolvedTheme("light");
    }
  }, []);

  // Apply layout preferences to DOM
  const applyLayoutToDom = useCallback((prefs: UserLayoutPreferences) => {
    if (typeof window === "undefined") return;
    const root = document.documentElement;
    const body = document.body;

    // UI Scale
    if (prefs.uiScale === "large") {
      root.classList.add("layout-scale-large");
    } else {
      root.classList.remove("layout-scale-large");
    }

    // Density
    body.classList.remove("layout-density-compact", "layout-density-spacious", "layout-density-standard");
    body.classList.add(`layout-density-${prefs.density}`);
  }, []);

  // Initialize on mount from localStorage
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode | null;
      const initialTheme = savedTheme && ["light", "dark", "system"].includes(savedTheme) ? savedTheme : "light";
      setThemeState(initialTheme);
      applyTheme(initialTheme);

      const savedLayout = localStorage.getItem(LAYOUT_STORAGE_KEY);
      if (savedLayout) {
        const parsed = JSON.parse(savedLayout);
        const merged = { ...DEFAULT_LAYOUT_PREFS, ...parsed };
        setLayoutPrefs(merged);
        applyLayoutToDom(merged);
      } else {
        applyLayoutToDom(DEFAULT_LAYOUT_PREFS);
      }
    } catch {
      applyTheme("system");
    }
    setMounted(true);
  }, [applyTheme, applyLayoutToDom]);

  // Listen to OS theme changes if theme is "system"
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      if (theme === "system") {
        applyTheme("system");
      }
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [theme, applyTheme]);

  const setTheme = useCallback(
    (newTheme: ThemeMode) => {
      setThemeState(newTheme);
      applyTheme(newTheme);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, newTheme);
      } catch {}
    },
    [applyTheme]
  );

  const toggleTheme = useCallback(() => {
    // If currently dark -> switch to light, else switch to dark
    const nextTheme: ThemeMode = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  }, [resolvedTheme, setTheme]);

  const updateLayoutPrefs = useCallback(
    (partial: Partial<UserLayoutPreferences>) => {
      setLayoutPrefs((prev) => {
        const next = { ...prev, ...partial };
        applyLayoutToDom(next);
        try {
          localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [applyLayoutToDom]
  );

  const resetLayoutPrefs = useCallback(() => {
    setLayoutPrefs(DEFAULT_LAYOUT_PREFS);
    applyLayoutToDom(DEFAULT_LAYOUT_PREFS);
    try {
      localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(DEFAULT_LAYOUT_PREFS));
    } catch {}
  }, [applyLayoutToDom]);

  return (
    <ThemeAndLayoutContext.Provider
      value={{
        theme,
        resolvedTheme,
        setTheme,
        toggleTheme,
        layoutPrefs,
        updateLayoutPrefs,
        resetLayoutPrefs,
        isLayoutModalOpen,
        setIsLayoutModalOpen,
      }}
    >
      {children}
    </ThemeAndLayoutContext.Provider>
  );
}

export function useThemeAndLayout() {
  const context = useContext(ThemeAndLayoutContext);
  if (!context) {
    // Return graceful default if outside provider during SSR/unit tests
    return {
      theme: "system" as ThemeMode,
      resolvedTheme: "light" as "light" | "dark",
      setTheme: () => {},
      toggleTheme: () => {},
      layoutPrefs: DEFAULT_LAYOUT_PREFS,
      updateLayoutPrefs: () => {},
      resetLayoutPrefs: () => {},
      isLayoutModalOpen: false,
      setIsLayoutModalOpen: () => {},
    };
  }
  return context;
}
