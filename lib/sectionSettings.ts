// lib/sectionSettings.ts - Persistent Feature Flags & Section/API Toggles for Admin Control (Server-side)
import fs from "fs";
import path from "path";
import os from "os";
import { SectionSettings, DEFAULT_SECTION_SETTINGS } from "./sectionSettingsTypes";

export * from "./sectionSettingsTypes";

const SETTINGS_FILE_PATH = path.join(process.cwd(), "data", "section_settings.json");
const TMP_SETTINGS_FILE_PATH = path.join(os.tmpdir(), "khujedekho_section_settings.json");

let memorySettingsCache: SectionSettings | null = null;

function readFromDisk(): Partial<SectionSettings> | null {
  for (const filePath of [TMP_SETTINGS_FILE_PATH, SETTINGS_FILE_PATH]) {
    try {
      if (fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
        const raw = fs.readFileSync(/*turbopackIgnore: true*/ filePath, "utf-8");
        return JSON.parse(raw);
      }
    } catch {
      // try next path
    }
  }
  return null;
}

export function getSectionSettings(): SectionSettings {
  if (memorySettingsCache) {
    return memorySettingsCache;
  }

  const diskData = readFromDisk();
  memorySettingsCache = {
    ...DEFAULT_SECTION_SETTINGS,
    ...(diskData || {}),
  };

  return memorySettingsCache;
}

export function updateSectionSettings(updates: Partial<SectionSettings>): SectionSettings {
  const current = getSectionSettings();
  const next: SectionSettings = {
    ...current,
    ...updates,
  };

  memorySettingsCache = next;

  for (const filePath of [TMP_SETTINGS_FILE_PATH, SETTINGS_FILE_PATH]) {
    try {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(filePath, JSON.stringify(next, null, 2), "utf-8");
    } catch {
      // On read-only serverless filesystems, /tmp succeeds while process.cwd() may be read-only
    }
  }

  return next;
}

export const saveSectionSettings = updateSectionSettings;
