// lib/sectionSettings.ts - Persistent Feature Flags & Section Toggles for Admin Control (Server-side)
import fs from "fs";
import path from "path";
import { SectionSettings, DEFAULT_SECTION_SETTINGS } from "./sectionSettingsTypes";

export * from "./sectionSettingsTypes";

const SETTINGS_FILE_PATH = path.join(process.cwd(), "data", "section_settings.json");

let memorySettingsCache: SectionSettings = { ...DEFAULT_SECTION_SETTINGS };
let hasInitialized = false;

export function getSectionSettings(): SectionSettings {
  if (hasInitialized) {
    return memorySettingsCache;
  }

  try {
    if (fs.existsSync(SETTINGS_FILE_PATH)) {
      const raw = fs.readFileSync(SETTINGS_FILE_PATH, "utf-8");
      const parsed = JSON.parse(raw);
      memorySettingsCache = {
        ...DEFAULT_SECTION_SETTINGS,
        ...parsed,
      };
    } else {
      memorySettingsCache = { ...DEFAULT_SECTION_SETTINGS };
      try {
        const dir = path.dirname(SETTINGS_FILE_PATH);
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
        fs.writeFileSync(SETTINGS_FILE_PATH, JSON.stringify(DEFAULT_SECTION_SETTINGS, null, 2), "utf-8");
      } catch (writeErr) {
        console.warn("Could not write default section settings to disk:", writeErr);
      }
    }
  } catch (err) {
    console.warn("Error reading section_settings.json, using default:", err);
    memorySettingsCache = { ...DEFAULT_SECTION_SETTINGS };
  }

  hasInitialized = true;
  return memorySettingsCache;
}

export function updateSectionSettings(updates: Partial<SectionSettings>): SectionSettings {
  const current = getSectionSettings();
  const next: SectionSettings = {
    ...current,
    ...updates,
  };

  memorySettingsCache = next;

  try {
    const dir = path.dirname(SETTINGS_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(SETTINGS_FILE_PATH, JSON.stringify(next, null, 2), "utf-8");
  } catch (err) {
    console.warn("Failed to persist section_settings.json:", err);
  }

  return next;
}

export const saveSectionSettings = updateSectionSettings;
