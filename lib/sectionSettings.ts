// lib/sectionSettings.ts - Persistent Feature Flags & Section/API Toggles (Server-side)
//
// Durable storage: Upstash Redis / Vercel KV REST (same env pattern as
// lib/visitorTelemetry.ts). This is the ONLY store shared by every Vercel
// serverless instance, so an admin deactivation stays deactivated for every
// visitor, browser and refresh. Process memory + /tmp + data/*.json are
// instance-local/ephemeral on Vercel and are kept only as a dev/degraded
// fallback — they were the root cause of deactivated sections turning
// active again on refresh or from another browser.
import fs from "fs";
import path from "path";
import os from "os";
import { SectionSettings, DEFAULT_SECTION_SETTINGS } from "./sectionSettingsTypes";

export * from "./sectionSettingsTypes";

const SETTINGS_FILE_PATH = path.join(process.cwd(), "data", "section_settings.json");
const TMP_SETTINGS_FILE_PATH = path.join(os.tmpdir(), "khujedekho_section_settings.json");
const CLOUD_SETTINGS_KEY = "khujedekho:section_settings:v1";
// Short in-process cache so bursts don't hammer Redis, while a toggle made
// on another instance is still visible within a few seconds everywhere.
const MEMORY_CACHE_TTL_MS = 3_000;

export interface SectionSettingsStorageStatus {
  mode: "cloud" | "local-file";
  durable: boolean;
  cloudConfigured: boolean;
  degraded: boolean;
  messageBn: string;
  lastCloudSyncAt: string | null;
}

let memorySettingsCache: SectionSettings | null = null;
let memoryCacheAt = 0;
let lastCloudSyncAt: string | null = null;
let lastCloudErrorAt: string | null = null;

function getCloudRedisConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

export function getSectionSettingsStorageStatus(): SectionSettingsStorageStatus {
  const cloudConfigured = Boolean(getCloudRedisConfig());
  if (cloudConfigured && !lastCloudErrorAt) {
    return {
      mode: "cloud",
      durable: true,
      cloudConfigured,
      degraded: false,
      messageBn: "সেকশন সেটিংস cloud storage-এ স্থায়ীভাবে সংরক্ষিত হচ্ছে — সব ব্রাউজার ও ভিজিটরের জন্য একই থাকবে।",
      lastCloudSyncAt,
    };
  }
  return {
    mode: "local-file",
    durable: false,
    cloudConfigured,
    degraded: Boolean(lastCloudErrorAt),
    messageBn: cloudConfigured
      ? "Cloud storage সাময়িকভাবে পাওয়া যাচ্ছে না; এই সার্ভার instance-এর local সেটিংস দেখানো হচ্ছে, অন্য ব্রাউজারে ভিন্ন দেখাতে পারে।"
      : "⚠️ স্থায়ী cloud storage configured নয় — সেকশন OFF/ON সেটিংস refresh বা অন্য ব্রাউজারে হারিয়ে যেতে পারে। Vercel → Storage/Marketplace থেকে Upstash Redis যোগ করুন (UPSTASH_REDIS_REST_URL ও UPSTASH_REDIS_REST_TOKEN env স্বয়ংক্রিয়ভাবে বসবে), তারপর redeploy করুন।",
    lastCloudSyncAt,
  };
}

const PROVIDER_VALUES = new Set(["vercel", "cloudflare", "nginx"]);

/**
 * Keep only known keys with the right type. Unknown keys, wrong types and
 * oversized strings from an admin payload are dropped instead of persisted.
 */
export function sanitizeSectionSettings(input: unknown): Partial<SectionSettings> {
  if (!input || typeof input !== "object" || Array.isArray(input)) return {};
  const source = input as Record<string, unknown>;
  const clean: Record<string, unknown> = {};
  for (const [key, defaultValue] of Object.entries(DEFAULT_SECTION_SETTINGS)) {
    if (!(key in source)) continue;
    const value = source[key];
    if (typeof defaultValue === "boolean" && typeof value === "boolean") {
      clean[key] = value;
    } else if (typeof defaultValue === "string" && typeof value === "string") {
      if ((key === "cloudPrimaryProvider" || key === "cloudSecondaryProvider") && !PROVIDER_VALUES.has(value)) {
        continue;
      }
      clean[key] = value.slice(0, 2000);
    } else if (typeof defaultValue === "number" && typeof value === "number" && Number.isFinite(value)) {
      clean[key] = key === "cloudTrafficSplitPercent" ? Math.min(100, Math.max(0, value)) : value;
    }
  }
  return clean as Partial<SectionSettings>;
}

function readFromDisk(): Partial<SectionSettings> | null {
  for (const filePath of [TMP_SETTINGS_FILE_PATH, SETTINGS_FILE_PATH]) {
    try {
      if (fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
        const raw = fs.readFileSync(/*turbopackIgnore: true*/ filePath, "utf-8");
        return sanitizeSectionSettings(JSON.parse(raw));
      }
    } catch {
      // try next path
    }
  }
  return null;
}

function writeToDisk(settings: SectionSettings): void {
  for (const filePath of [TMP_SETTINGS_FILE_PATH, SETTINGS_FILE_PATH]) {
    try {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(filePath, JSON.stringify(settings, null, 2), "utf-8");
    } catch {
      // read-only serverless filesystem: /tmp may succeed, cwd may not
    }
  }
}

function localSettings(): SectionSettings {
  return { ...DEFAULT_SECTION_SETTINGS, ...(readFromDisk() || {}) };
}

async function redisCommand(command: (string | number)[]): Promise<unknown> {
  const cfg = getCloudRedisConfig();
  if (!cfg) throw new Error("Cloud section-settings storage is not configured");
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Cloud section-settings HTTP ${res.status}`);
  const json = (await res.json()) as { result?: unknown; error?: string };
  if (json?.error) throw new Error(`Cloud section-settings command failed: ${json.error}`);
  lastCloudSyncAt = new Date().toISOString();
  lastCloudErrorAt = null;
  return json?.result;
}

/** Synchronous local view (memory/disk). Prefer the async durable read. */
export function getSectionSettings(): SectionSettings {
  if (memorySettingsCache) return memorySettingsCache;
  memorySettingsCache = localSettings();
  memoryCacheAt = Date.now();
  return memorySettingsCache;
}

/**
 * Durable read shared by all instances/visitors. Falls back to the local
 * view only when cloud storage is unconfigured or unreachable (degraded).
 */
export async function getSectionSettingsAsync(): Promise<SectionSettings> {
  if (!getCloudRedisConfig()) return getSectionSettings();
  if (memorySettingsCache && Date.now() - memoryCacheAt < MEMORY_CACHE_TTL_MS) {
    return memorySettingsCache;
  }
  try {
    const raw = await redisCommand(["GET", CLOUD_SETTINGS_KEY]);
    if (typeof raw === "string" && raw) {
      const parsed = sanitizeSectionSettings(JSON.parse(raw));
      memorySettingsCache = { ...DEFAULT_SECTION_SETTINGS, ...parsed };
    } else {
      // First run against an empty cloud key: seed from local/defaults so
      // existing toggles are not silently reset, then persist the seed.
      memorySettingsCache = localSettings();
      await redisCommand(["SET", CLOUD_SETTINGS_KEY, JSON.stringify(memorySettingsCache)]);
    }
    memoryCacheAt = Date.now();
    return memorySettingsCache;
  } catch (err) {
    lastCloudErrorAt = new Date().toISOString();
    console.error("Section settings cloud read failed, using local fallback:", err);
    return getSectionSettings();
  }
}

export interface SectionSettingsSaveResult {
  settings: SectionSettings;
  storage: SectionSettingsStorageStatus;
  /** True only when the write reached durable cloud storage. */
  persistedDurably: boolean;
}

/**
 * Durable write. When cloud storage is configured but the write fails this
 * throws, so the admin is told the toggle was NOT saved instead of seeing a
 * false success that disappears on the next refresh.
 */
export async function updateSectionSettingsAsync(
  updates: Partial<SectionSettings>
): Promise<SectionSettingsSaveResult> {
  const clean = sanitizeSectionSettings(updates);
  const current = await getSectionSettingsAsync();
  const next: SectionSettings = { ...current, ...clean };

  memorySettingsCache = next;
  memoryCacheAt = Date.now();
  writeToDisk(next);

  if (!getCloudRedisConfig()) {
    return { settings: next, storage: getSectionSettingsStorageStatus(), persistedDurably: false };
  }
  try {
    await redisCommand(["SET", CLOUD_SETTINGS_KEY, JSON.stringify(next)]);
  } catch (err) {
    lastCloudErrorAt = new Date().toISOString();
    throw err;
  }
  return { settings: next, storage: getSectionSettingsStorageStatus(), persistedDurably: true };
}

/** Synchronous local-only update (legacy callers). Prefer the async durable write. */
export function updateSectionSettings(updates: Partial<SectionSettings>): SectionSettings {
  const next: SectionSettings = { ...getSectionSettings(), ...sanitizeSectionSettings(updates) };
  memorySettingsCache = next;
  memoryCacheAt = Date.now();
  writeToDisk(next);
  return next;
}

export const saveSectionSettings = updateSectionSettings;
