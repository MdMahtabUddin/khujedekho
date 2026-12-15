// components/SectionSettingsContext.tsx - Client Hook and Context for Section Feature Flags
"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { SectionSettings, DEFAULT_SECTION_SETTINGS } from "@/lib/sectionSettingsTypes";

export interface SectionSettingsStorageInfo {
  mode: "cloud" | "local-file";
  durable: boolean;
  cloudConfigured: boolean;
  degraded: boolean;
  messageBn: string;
  lastCloudSyncAt: string | null;
}

interface SectionSettingsContextType {
  settings: SectionSettings;
  storage: SectionSettingsStorageInfo | null;
  loading: boolean;
  isSectionEnabled: (key: keyof SectionSettings) => boolean;
  refreshSettings: () => Promise<void>;
  updateSettings: (newSettings: Partial<SectionSettings>) => Promise<boolean>;
}

const SectionSettingsContext = createContext<SectionSettingsContextType>({
  settings: DEFAULT_SECTION_SETTINGS,
  storage: null,
  loading: true,
  isSectionEnabled: () => true,
  refreshSettings: async () => {},
  updateSettings: async () => false,
});

const SETTINGS_CACHE_KEY = "kd_section_settings_cache";
const SETTINGS_CACHE_AT_KEY = "kd_section_settings_cache_at";

export function SectionSettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SectionSettings>(DEFAULT_SECTION_SETTINGS);
  const [storage, setStorage] = useState<SectionSettingsStorageInfo | null>(null);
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
      const res = await fetch("/api/admin/section-settings", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.settings) {
          const merged = { ...DEFAULT_SECTION_SETTINGS, ...data.settings };
          setSettings(merged);
          if (data.storage) setStorage(data.storage);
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
          if (data.storage) setStorage(data.storage);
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
    // localStorage is instant-paint only. It must never skip the server:
    // a stale cache here is exactly how a deactivated section came back
    // active after refresh / in another browser. Always revalidate.
    if (typeof window !== "undefined") {
      try {
        const cached = window.localStorage.getItem(SETTINGS_CACHE_KEY);
        if (cached) {
          setSettings({ ...DEFAULT_SECTION_SETTINGS, ...JSON.parse(cached) });
        }
      } catch {
        // ignore
      }
    }
    refreshSettings();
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
        storage,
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
