// lib/sectionSettings.ts - Persistent Feature Flags & Section Toggles for Admin Control
import fs from "fs";
import path from "path";

export interface SectionSettings {
  // Global & Header Elements
  weatherPrayerTicker: boolean;    // Weather & prayer time ticker under logo
  alertTicker: boolean;            // Top national emergency & news ticker (DhakaLiveAlertTicker)
  heroSearch: boolean;             // Animated Hero & Search box
  quickToolsStrip: boolean;        // ⚡ দ্রুত টুলস ও রেট strip
  nightModeBanner: boolean;        // Night mode banner & auto toggle

  // Homepage Segmented Tabs
  tabTransit: boolean;             // 🚌 যাতায়াত (Transit & Metro)
  tabMarkets: boolean;             // 🛍️ মার্কেট শিডিউল (Open/Closed today)
  tabHealth: boolean;              // 🏥 জরুরি স্বাস্থ্য ও ৯৯৯
  tabDirectory: boolean;           // 🏢 ডিরেক্টরি (২৮ জেলার প্রতিষ্ঠান)
  tabBajaar: boolean;              // 🛒 কাঁচাবাজার ও নিত্যপণ্যের দরদাম
  tabGovJobs: boolean;             // 🏛️ সরকারি চাকরি ও মেগা সার্কুলার

  // Bottom & Auxiliary Sections
  civicToolsWidget: boolean;       // Daily Market & Civic Tools rates widget
  faqSection: boolean;             // High-Ranking SEO FAQ section
}

export const DEFAULT_SECTION_SETTINGS: SectionSettings = {
  weatherPrayerTicker: true,
  alertTicker: true,
  heroSearch: true,
  quickToolsStrip: true,
  nightModeBanner: true,

  tabTransit: true,
  tabMarkets: true,
  tabHealth: true,
  tabDirectory: true,
  tabBajaar: true,
  tabGovJobs: true,

  civicToolsWidget: true,
  faqSection: true,
};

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
      memorySettingsCache = { ...DEFAULT_SECTION_SETTINGS, ...parsed };
      hasInitialized = true;
      return memorySettingsCache;
    }
  } catch (err) {
    console.warn("Could not read section_settings.json, using defaults:", err);
  }

  hasInitialized = true;
  memorySettingsCache = { ...DEFAULT_SECTION_SETTINGS };
  return memorySettingsCache;
}

export function saveSectionSettings(newSettings: Partial<SectionSettings>): SectionSettings {
  const current = getSectionSettings();
  const merged: SectionSettings = { ...current, ...newSettings };

  try {
    const dir = path.dirname(SETTINGS_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(SETTINGS_FILE_PATH, JSON.stringify(merged, null, 2), "utf-8");
  } catch (err) {
    console.error("Could not write section_settings.json:", err);
  }

  memorySettingsCache = merged;
  return merged;
}
