// components/SectionSettingsContext.tsx - Client Hook and Context for Section Feature Flags
"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { SectionSettings, DEFAULT_SECTION_SETTINGS } from "@/lib/sectionSettingsTypes";

interface SectionSettingsContextType {
  settings: SectionSettings;
  loading: boolean;
  isSectionEnabled: (key: keyof SectionSettings) => boolean;
  refreshSettings: () => Promise<void>;
  updateSettings: (newSettings: Partial<SectionSettings>) => Promise<boolean>;
}

const SectionSettingsContext = createContext<SectionSettingsContextType>({
  settings: DEFAULT_SECTION_SETTINGS,
  loading: true,
  isSectionEnabled: () => true,
  refreshSettings: async () => {},
  updateSettings: async () => false,
});

const SETTINGS_CACHE_KEY = "kd_section_settings_cache";
const SETTINGS_CACHE_AT_KEY = "kd_section_settings_cache_at";
const SETTINGS_CACHE_TTL_MS = 2 * 60 * 1000;

export function SectionSettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SectionSettings>(DEFAULT_SECTION_SETTINGS);
  const [loading, setLoading] = useState(true);

  const persistClientCache = (next: SectionSettings) => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(SETTINGS_CACHE_KEY, JSON.stringify(next));
      window.localStorage.setItem(SETTINGS_CACHE_AT_KEY, String(Date.now()));
    } catch {
      // ignore quota errors
    }
  };

  const refreshSettings = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/section-settings");
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.settings) {
          const merged = { ...DEFAULT_SECTION_SETTINGS, ...data.settings };
          setSettings(merged);
          persistClientCache(merged);
        }
      }
    } catch (err) {
      console.warn("Could not load section settings, using fallback:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateSettings = useCallback(async (newSettings: Partial<SectionSettings>) => {
    try {
      const res = await fetch("/api/admin/section-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newSettings),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.settings) {
          const merged = { ...DEFAULT_SECTION_SETTINGS, ...data.settings };
          setSettings(merged);
          persistClientCache(merged);
          return true;
        }
      }
      return false;
    } catch (err) {
      console.error("Failed to update section settings:", err);
      return false;
    }
  }, []);

  useEffect(() => {
    let cacheIsFresh = false;
    if (typeof window !== "undefined") {
      try {
        const cached = window.localStorage.getItem(SETTINGS_CACHE_KEY);
        const cachedAt = Number(window.localStorage.getItem(SETTINGS_CACHE_AT_KEY) || 0);
        if (cached) {
          setSettings({ ...DEFAULT_SECTION_SETTINGS, ...JSON.parse(cached) });
          cacheIsFresh = Date.now() - cachedAt < SETTINGS_CACHE_TTL_MS;
        }
      } catch {
        // ignore
      }
    }
    if (cacheIsFresh) {
      setLoading(false);
    } else {
      refreshSettings();
    }
  }, [refreshSettings]);

  const isSectionEnabled = useCallback(
    (key: keyof SectionSettings): boolean => {
      if (settings && typeof settings[key] === "boolean") {
        return settings[key] as boolean;
      }
      const def = DEFAULT_SECTION_SETTINGS[key];
      return typeof def === "boolean" ? def : true;
    },
    [settings]
  );

  return (
    <SectionSettingsContext.Provider
      value={{
        settings,
        loading,
        isSectionEnabled,
        refreshSettings,
        updateSettings,
      }}
    >
      {children}
    </SectionSettingsContext.Provider>
  );
}

export function useSectionSettings() {
  return useContext(SectionSettingsContext);
}
