// lib/visitorTelemetry.ts - Strict Date-Partitioned (Asia/Dhaka) Unique Device & Page Visit Analytics Store
import fs from "fs";
import path from "path";
import os from "os";

export interface DeviceVisitRecord {
  deviceId: string;
  ip: string;
  deviceName: string;
  location: string;
  deviceType: "Mobile" | "Desktop";
  browser: string;
  firstSeen: string;
  lastSeen: string;
  totalVisits: number;
  totalHits: number;
  pagesVisited: Record<string, number>;
  recentPaths: { path: string; timestamp: string }[];
}

export interface PageStatRecord {
  path: string;
  totalViews: number;
  uniqueDevices: string[];
  lastVisited: string;
}

export interface DailyVisitorBucket {
  dateKey: string; // "YYYY-MM-DD" strictly in Asia/Dhaka timezone
  dateBn: string;
  uniqueIds: string[];
  hits: number;
  devices?: Record<string, DeviceVisitRecord>;
  pages?: Record<string, PageStatRecord>;
}

export interface DayVisitorSnapshot {
  dateKey: string;
  dateBn: string;
  uniqueVisitors: number;
  totalPageViews: number;
  mobilePct: number;
  topPages: {
    path: string;
    totalViews: number;
    uniqueVisitors: number;
    lastVisited: string;
  }[];
  deviceLogs: DeviceVisitRecord[];
  hourlyCurve: {
    hourBn: string;
    hits: number;
    pct: string;
  }[];
}

interface TelemetryStore {
  devices: Record<string, DeviceVisitRecord>;
  pages: Record<string, PageStatRecord>;
  hourlyToday: Record<string, number>; // "YYYY-MM-DD-HH" -> hits
  dailyVisitors: Record<string, DailyVisitorBucket>; // "YYYY-MM-DD" -> isolated daily bucket
  migratedV2?: boolean;
}

const RETENTION_DAYS = 14;
const RETENTION_MS = RETENTION_DAYS * 24 * 60 * 60 * 1000;
const TELEMETRY_FILE_PATH = path.join(process.cwd(), "data", "visitor_telemetry.json");
const TMP_TELEMETRY_FILE_PATH = path.join(os.tmpdir(), "khujedekho_visitor_telemetry.json");
const CLOUD_TELEMETRY_KEY = "khujedekho:visitor_telemetry:v1";
const CLOUD_TELEMETRY_V2_PREFIX = "khujedekho:visitor_telemetry:v2";
const CLOUD_LEGACY_IMPORT_KEY = `${CLOUD_TELEMETRY_V2_PREFIX}:legacy-imported`;
export const ACTIVE_NOW_WINDOW_MINUTES = 5;

export interface VisitorStorageStatus {
  mode: "cloud" | "local-file";
  durable: boolean;
  cloudConfigured: boolean;
  degraded: boolean;
  messageBn: string;
  lastCloudSyncAt: string | null;
}

let lastCloudSyncAt: string | null = null;
let lastCloudErrorAt: string | null = null;
let legacyImportAttempted = false;

let memoryStore: TelemetryStore = {
  devices: {},
  pages: {},
  hourlyToday: {},
  dailyVisitors: {},
  migratedV2: true,
};
let initialized = false;

const dhakaPartsFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Dhaka",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  hourCycle: "h23",
});

const dhakaBnDateFormatter = new Intl.DateTimeFormat("bn-BD", {
  timeZone: "Asia/Dhaka",
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function getDhakaDateParts(input?: Date | string | number): {
  dateKey: string;
  hourKey: string;
  dateBn: string;
} {
  let d = input !== undefined ? new Date(input) : new Date();
  if (!Number.isFinite(d.getTime())) {
    d = new Date();
  }
  const parts = dhakaPartsFormatter.formatToParts(d);
  const year = parts.find((p) => p.type === "year")?.value || "2026";
  const month = parts.find((p) => p.type === "month")?.value || "01";
  const day = parts.find((p) => p.type === "day")?.value || "01";
  const rawHour = parts.find((p) => p.type === "hour")?.value || "00";
  const hourKey = rawHour === "24" ? "00" : rawHour.padStart(2, "0");
  const dateKey = `${year}-${month}-${day}`;
  const dateBn = dhakaBnDateFormatter.format(d);
  return { dateKey, hourKey, dateBn };
}

function getDhakaYesterdayKey(todayDateKey: string): { dateKey: string; dateBn: string } {
  const [y, m, d] = todayDateKey.split("-").map(Number);
  // Noon in Dhaka minus 24h safely lands on yesterday in Dhaka
  const noonDhakaUtcMs = Date.UTC(y, (m || 1) - 1, d || 1, 6, 0, 0) - 24 * 60 * 60 * 1000;
  const { dateKey, dateBn } = getDhakaDateParts(noonDhakaUtcMs);
  return { dateKey, dateBn };
}

function ensureDailyMigration(store: TelemetryStore): boolean {
  if (!store.dailyVisitors) store.dailyVisitors = {};
  if (store.migratedV2) return false;

  let changed = false;

  // Partition any legacy multi-day device records strictly into their exact Asia/Dhaka dateKey
  for (const dev of Object.values(store.devices || {})) {
    if (!dev?.deviceId) continue;

    const recent = Array.isArray(dev.recentPaths) && dev.recentPaths.length > 0
      ? dev.recentPaths
      : [{ path: Object.keys(dev.pagesVisited || {})[0] || "/", timestamp: dev.lastSeen || new Date().toISOString() }];

    const byDate: Record<string, { paths: { path: string; timestamp: string }[]; pages: Record<string, number> }> = {};
    for (const rp of recent) {
      const { dateKey } = getDhakaDateParts(rp.timestamp || dev.lastSeen);
      if (!byDate[dateKey]) {
        byDate[dateKey] = { paths: [], pages: {} };
      }
      const cleanP = (rp.path || "/").split("?")[0] || "/";
      byDate[dateKey].paths.push({ path: cleanP, timestamp: rp.timestamp || dev.lastSeen });
      byDate[dateKey].pages[cleanP] = (byDate[dateKey].pages[cleanP] || 0) + 1;
    }

    for (const [dKey, info] of Object.entries(byDate)) {
      const sampleTs = info.paths[0]?.timestamp || dev.lastSeen;
      const { dateBn } = getDhakaDateParts(sampleTs);
      const bucket: DailyVisitorBucket = store.dailyVisitors[dKey] || {
        dateKey: dKey,
        dateBn,
        uniqueIds: [],
        hits: 0,
        devices: {},
        pages: {},
      };
      if (!bucket.devices) bucket.devices = {};
      if (!bucket.pages) bucket.pages = {};

      if (!bucket.devices[dev.deviceId]) {
        const hitsForDay = info.paths.length;
        const timestamps = info.paths.map((p) => new Date(p.timestamp).getTime()).filter(Number.isFinite);
        const firstIso = timestamps.length > 0 ? new Date(Math.min(...timestamps)).toISOString() : dev.firstSeen;
        const lastIso = timestamps.length > 0 ? new Date(Math.max(...timestamps)).toISOString() : dev.lastSeen;

        bucket.devices[dev.deviceId] = {
          ...dev,
          firstSeen: firstIso,
          lastSeen: lastIso,
          totalVisits: 1,
          totalHits: hitsForDay,
          pagesVisited: info.pages,
          recentPaths: info.paths,
        };

        if (!bucket.uniqueIds.includes(dev.deviceId)) {
          bucket.uniqueIds.push(dev.deviceId);
        }
        bucket.hits = Math.max(bucket.hits || 0, Object.values(bucket.devices).reduce((s, x) => s + (x.totalHits || 0), 0));

        for (const [pg, cnt] of Object.entries(info.pages)) {
          const pRec = bucket.pages[pg] || {
            path: pg,
            totalViews: 0,
            uniqueDevices: [],
            lastVisited: lastIso,
          };
          pRec.totalViews += cnt;
          if (!pRec.uniqueDevices.includes(dev.deviceId)) {
            pRec.uniqueDevices.push(dev.deviceId);
          }
          if (new Date(lastIso).getTime() > new Date(pRec.lastVisited).getTime()) {
            pRec.lastVisited = lastIso;
          }
          bucket.pages[pg] = pRec;
        }
        store.dailyVisitors[dKey] = bucket;
        changed = true;
      }
    }
  }

  store.migratedV2 = true;
  return changed;
}

function loadStore(): TelemetryStore {
  if (initialized) return memoryStore;
  for (const filePath of [TMP_TELEMETRY_FILE_PATH, TELEMETRY_FILE_PATH]) {
    try {
      if (fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
        const raw = fs.readFileSync(/*turbopackIgnore: true*/ filePath, "utf-8");
        const parsed = JSON.parse(raw);
        memoryStore = {
          devices: parsed.devices || {},
          pages: parsed.pages || {},
          hourlyToday: parsed.hourlyToday || {},
          dailyVisitors: parsed.dailyVisitors || {},
          migratedV2: Boolean(parsed.migratedV2),
        };
        ensureDailyMigration(memoryStore);
        break;
      }
    } catch {
      // try next path
    }
  }
  initialized = true;
  return memoryStore;
}

function pruneOldLogs(store: TelemetryStore): boolean {
  const cutoffMs = Date.now() - RETENTION_MS;
  let pruned = false;

  for (const [id, dev] of Object.entries(store.devices || {})) {
    const lastMs = new Date(dev.lastSeen).getTime();
    if (!Number.isFinite(lastMs) || lastMs < cutoffMs) {
      delete store.devices[id];
      pruned = true;
    }
  }

  for (const key of Object.keys(store.hourlyToday || {})) {
    const parts = key.split("-");
    if (parts.length >= 3) {
      const bucketMs = new Date(`${parts[0]}-${parts[1]}-${parts[2]}T00:00:00+06:00`).getTime();
      if (Number.isFinite(bucketMs) && bucketMs < cutoffMs) {
        delete store.hourlyToday[key];
        pruned = true;
      }
    }
  }

  for (const key of Object.keys(store.dailyVisitors || {})) {
    const bucketMs = new Date(`${key}T00:00:00+06:00`).getTime();
    if (Number.isFinite(bucketMs) && bucketMs < cutoffMs) {
      delete store.dailyVisitors[key];
      pruned = true;
    }
  }

  return pruned;
}

function saveStore(store: TelemetryStore) {
  memoryStore = store;
  for (const filePath of [TMP_TELEMETRY_FILE_PATH, TELEMETRY_FILE_PATH]) {
    try {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(/*turbopackIgnore: true*/ dir)) {
        fs.mkdirSync(/*turbopackIgnore: true*/ dir, { recursive: true });
      }
      fs.writeFileSync(/*turbopackIgnore: true*/ filePath, JSON.stringify(store), "utf-8");
    } catch {
      // On read-only serverless filesystems, /tmp succeeds
    }
  }
}

function getCloudRedisConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

export function getVisitorStorageStatus(degraded = false): VisitorStorageStatus {
  const cloudConfigured = Boolean(getCloudRedisConfig());
  if (cloudConfigured && !degraded) {
    return {
      mode: "cloud",
      durable: true,
      cloudConfigured,
      degraded: false,
      messageBn: "Cloud storage-এ আসল visitor data সংরক্ষিত হচ্ছে।",
      lastCloudSyncAt,
    };
  }
  return {
    mode: "local-file",
    durable: false,
    cloudConfigured,
    degraded: degraded || Boolean(lastCloudErrorAt),
    messageBn: cloudConfigured
      ? "Cloud storage সাময়িকভাবে পাওয়া যাচ্ছে না; এই instance-এর local data দেখানো হচ্ছে।"
      : "Cloud storage configured নয়; Vercel-এর অস্থায়ী filesystem-এ data instance বদলালে হারাতে পারে। UPSTASH_REDIS_REST_URL ও UPSTASH_REDIS_REST_TOKEN যোগ করুন।",
    lastCloudSyncAt,
  };
}

// Compatibility exports for older callers. The old whole-JSON cloud sync is
// intentionally gone: concurrent serverless instances overwrote each other.
export async function syncTelemetryFromCloud(): Promise<void> {}
export async function syncTelemetryToCloud(): Promise<void> {}

/**
 * Browser-local backups must never resurrect or inject visitor records.
 * Server-recorded hits are the only source of truth for /sentu.
 */
export function mergeTelemetryBackup(_backup: {
  dateKey?: string;
  deviceLogs?: DeviceVisitRecord[];
}): boolean {
  return false;
}

const BOT_UA_RE =
  /(bot|crawl|spider|slurp|googlebot|bingbot|google-inspectiontool|googleother|adsbot|mediapartners|headlesschrome|puppeteer|playwright|lighthouse|pagespeed|ahrefs|semrush|mj12bot|yandex|baiduspider|duckduckbot|facebookexternalhit|meta-externalagent|twitterbot|whatsapp|telegrambot|applebot|gptbot|claudebot|bytespider|vercel|curl|wget|python-requests|go-http-client)/i;

export function isBotTraffic(params: {
  userAgent?: string;
  ip?: string;
  location?: string;
}): boolean {
  // Only explicit automated-client user agents are excluded. The previous
  // broad IP-prefix/city/Linux heuristics could silently erase real visitors
  // (including whole ISP/cloud ranges and non-Bangladesh Linux users).
  return BOT_UA_RE.test(params.userAgent || "");
}

export function isBotDeviceRecord(dev: DeviceVisitRecord): boolean {
  if (!dev) return true;
  return BOT_UA_RE.test(`${dev.deviceName || ""} ${dev.browser || ""}`);
}

export function isExcludedTelemetryPath(pagePath: string): boolean {
  const clean = (pagePath || "/").split("?")[0].split("#")[0] || "/";
  return ["/sentu", "/admin", "/api", "/login", "/register", "/blocked"].some(
    (prefix) => clean === prefix || clean.startsWith(prefix + "/")
  );
}

function parseUserAgent(ua: string): {
  deviceType: "Mobile" | "Desktop";
  browser: string;
  deviceName: string;
} {
  const lower = (ua || "").toLowerCase();
  const isMobile = /mobile|android|iphone|ipad|ipod|blackberry|iemobile|opera mini/.test(lower);

  let browser = "Other";
  if (lower.includes("googlebot")) browser = "Googlebot";
  else if (lower.includes("bingbot")) browser = "Bingbot";
  else if (lower.includes("edg/")) browser = "Edge";
  else if (lower.includes("chrome") && !lower.includes("edg/")) browser = "Chrome";
  else if (lower.includes("safari") && !lower.includes("chrome")) browser = "Safari";
  else if (lower.includes("firefox")) browser = "Firefox";

  let deviceName = isMobile ? "Android / Mobile" : "Desktop PC";
  if (lower.includes("googlebot")) deviceName = "Googlebot Crawler";
  else if (lower.includes("bingbot")) deviceName = "Bingbot Crawler";
  else if (lower.includes("iphone")) deviceName = "Apple iPhone";
  else if (lower.includes("ipad")) deviceName = "Apple iPad";
  else if (lower.includes("samsung") || lower.includes("sm-")) deviceName = "Samsung Galaxy";
  else if (lower.includes("xiaomi") || lower.includes("redmi") || lower.includes("poco")) deviceName = "Xiaomi / Redmi";
  else if (lower.includes("oppo") || lower.includes("cph")) deviceName = "OPPO Smartphone";
  else if (lower.includes("vivo")) deviceName = "Vivo Smartphone";
  else if (lower.includes("realme") || lower.includes("rmx")) deviceName = "Realme Smartphone";
  else if (lower.includes("android")) deviceName = "Android Smartphone";
  else if (lower.includes("windows nt 10.0") || lower.includes("windows nt 11.0")) deviceName = "Windows 10/11 PC";
  else if (lower.includes("windows")) deviceName = "Windows PC";
  else if (lower.includes("macintosh") || lower.includes("mac os x")) deviceName = "Apple Mac / macOS";
  else if (lower.includes("linux")) deviceName = "Linux Workstation";

  return { deviceType: isMobile ? "Mobile" : "Desktop", browser, deviceName };
}

export function recordVisitorHit(params: {
  deviceId: string;
  pagePath: string;
  ip: string;
  userAgent: string;
  location?: string;
  deviceNameHint?: string;
  hasStoredId?: boolean;
  isNewSession?: boolean;
  persist?: boolean;
}): boolean {
  // Ignore automated bots, search crawlers, and datacenter probes — record ONLY real human users
  if (
    isExcludedTelemetryPath(params.pagePath) ||
    isBotTraffic({
      userAgent: params.userAgent,
      ip: params.ip,
      location: params.location,
    })
  ) {
    return false;
  }

  const store = loadStore();
  ensureDailyMigration(store);

  const now = new Date();
  const nowIso = now.toISOString();
  const { dateKey, hourKey, dateBn } = getDhakaDateParts(now);

  const cleanPath = (params.pagePath || "/").split("?")[0] || "/";
  const { deviceType, browser, deviceName: parsedName } = parseUserAgent(params.userAgent);
  const deviceName = params.deviceNameHint?.trim() || parsedName;
  const location =
    params.location?.trim() ||
    (params.ip === "::1" || params.ip === "127.0.0.1" ? "Localhost (Dev)" : "Bangladesh / Global");

  // Ensure today's isolated bucket exists
  const dayBucket: DailyVisitorBucket = store.dailyVisitors[dateKey] || {
    dateKey,
    dateBn,
    uniqueIds: [],
    hits: 0,
    devices: {},
    pages: {},
  };
  if (!dayBucket.devices) dayBucket.devices = {};
  if (!dayBucket.pages) dayBucket.pages = {};

  const effectiveDeviceId = params.deviceId;

  // 1. Update strictly TODAY's device record (never carries over yesterday's counts)
  const existingToday = dayBucket.devices[effectiveDeviceId];
  if (existingToday) {
    const lastSeenMs = new Date(existingToday.lastSeen).getTime();
    const gapMins = (now.getTime() - lastSeenMs) / 60000;
    const incrementVisit = params.isNewSession || gapMins >= 30 ? 1 : 0;

    existingToday.lastSeen = nowIso;
    existingToday.ip = params.ip || existingToday.ip;
    existingToday.deviceName = deviceName || existingToday.deviceName || parsedName;
    existingToday.location = params.location?.trim() || existingToday.location || location;
    existingToday.deviceType = deviceType;
    existingToday.browser = browser;
    existingToday.totalVisits += incrementVisit;
    existingToday.totalHits += 1;
    existingToday.pagesVisited[cleanPath] = (existingToday.pagesVisited[cleanPath] || 0) + 1;
    existingToday.recentPaths = [
      { path: cleanPath, timestamp: nowIso },
      ...(existingToday.recentPaths || []).slice(0, 19),
    ];
  } else {
    dayBucket.devices[effectiveDeviceId] = {
      deviceId: effectiveDeviceId,
      ip: params.ip || "Unknown",
      deviceName,
      location,
      deviceType,
      browser,
      firstSeen: nowIso,
      lastSeen: nowIso,
      totalVisits: 1,
      totalHits: 1,
      pagesVisited: { [cleanPath]: 1 },
      recentPaths: [{ path: cleanPath, timestamp: nowIso }],
    };
  }

  if (!dayBucket.uniqueIds.includes(effectiveDeviceId)) {
    dayBucket.uniqueIds.push(effectiveDeviceId);
  }
  dayBucket.hits += 1;

  // 2. Update strictly TODAY's page stats
  const dayPage = dayBucket.pages[cleanPath] || {
    path: cleanPath,
    totalViews: 0,
    uniqueDevices: [],
    lastVisited: nowIso,
  };
  dayPage.totalViews += 1;
  dayPage.lastVisited = nowIso;
  if (!dayPage.uniqueDevices.includes(effectiveDeviceId)) {
    dayPage.uniqueDevices.push(effectiveDeviceId);
  }
  dayBucket.pages[cleanPath] = dayPage;

  store.dailyVisitors[dateKey] = dayBucket;

  // 3. Update Dhaka hourly bucket ("YYYY-MM-DD-HH")
  const bucketKey = `${dateKey}-${hourKey}`;
  store.hourlyToday[bucketKey] = (store.hourlyToday[bucketKey] || 0) + 1;

  // Keep rolling active-now reference in store.devices for 5-min online check
  store.devices[effectiveDeviceId] = dayBucket.devices[effectiveDeviceId];

  if (params.persist !== false) {
    pruneOldLogs(store);
    saveStore(store);
  }
  return true;
}

export function flushVisitorTelemetry() {
  const store = loadStore();
  pruneOldLogs(store);
  saveStore(store);
}

function buildDaySnapshot(
  store: TelemetryStore,
  dateKey: string,
  fallbackDateBn?: string
): DayVisitorSnapshot {
  const bucket = store.dailyVisitors?.[dateKey];
  const dateBn =
    bucket?.dateBn ||
    fallbackDateBn ||
    getDhakaDateParts(`${dateKey}T12:00:00+06:00`).dateBn;

  const deviceMap = bucket?.devices || {};
  const deviceList = Object.values(deviceMap)
    .filter((d) => !isBotDeviceRecord(d))
    .map((d) => ({
      ...d,
      deviceName: d.deviceName || `${d.deviceType} (${d.browser})`,
      location: d.location || (d.ip === "::1" || d.ip === "127.0.0.1" ? "Localhost" : "Unknown"),
    }));

  const uniqueVisitors = deviceList.length;
  const totalPageViews = deviceList.reduce((acc, d) => acc + (d.totalHits || 0), 0);

  const mobileCount = deviceList.filter((d) => d.deviceType === "Mobile").length;
  const mobilePct =
    uniqueVisitors > 0 ? Math.round((mobileCount / uniqueVisitors) * 1000) / 10 : 0;

  // Derive top pages from the same filtered device records used for unique
  // visitors/pageviews. The separate legacy page map could retain bot/admin
  // hits and therefore disagree with the KPI cards.
  const derivedPages = new Map<
    string,
    { path: string; totalViews: number; uniqueDevices: Set<string>; lastVisited: string }
  >();
  for (const dev of deviceList) {
    for (const [pagePath, count] of Object.entries(dev.pagesVisited || {})) {
      if (isExcludedTelemetryPath(pagePath)) continue;
      const rec = derivedPages.get(pagePath) || {
        path: pagePath,
        totalViews: 0,
        uniqueDevices: new Set<string>(),
        lastVisited: dev.lastSeen,
      };
      rec.totalViews += Number(count) || 0;
      rec.uniqueDevices.add(dev.deviceId);
      if (new Date(dev.lastSeen).getTime() > new Date(rec.lastVisited).getTime()) {
        rec.lastVisited = dev.lastSeen;
      }
      derivedPages.set(pagePath, rec);
    }
  }
  const topPages = [...derivedPages.values()]
    .map((p) => ({
      path: p.path,
      totalViews: p.totalViews,
      uniqueVisitors: p.uniqueDevices.size,
      lastVisited: p.lastVisited,
    }))
    .sort((a, b) => b.totalViews - a.totalViews);

  const deviceLogs = [...deviceList]
    .sort((a, b) => new Date(b.lastSeen).getTime() - new Date(a.lastSeen).getTime())
    .slice(0, 150);

  const hours = [0, 6, 8, 10, 12, 14, 16, 18, 20, 22];
  const hourlyRaw = hours.map((hr) => {
    let hits = 0;
    if (hr === 0) {
      // Midnight to 6 AM window (00..05) so night-time visits right after 12 AM are clearly visible!
      for (let h = 0; h < 6; h++) {
        hits += store.hourlyToday[`${dateKey}-${String(h).padStart(2, "0")}`] || 0;
      }
    } else {
      const k1 = `${dateKey}-${String(hr).padStart(2, "0")}`;
      const k2 = `${dateKey}-${String((hr + 1) % 24).padStart(2, "0")}`;
      hits = (store.hourlyToday[k1] || 0) + (store.hourlyToday[k2] || 0);
    }
    return {
      hourBn:
        hr === 0
          ? "রাত ১২-৫"
          : hr < 12
          ? `${hr}টা`
          : hr === 12
          ? "১২টা"
          : `${hr - 12}টা`,
      hits,
    };
  });
  const maxHourly = Math.max(1, ...hourlyRaw.map((h) => h.hits));
  const hourlyCurve = hourlyRaw.map((h) => ({
    ...h,
    pct: h.hits === 0 ? "6%" : `${Math.max(12, Math.round((h.hits / maxHourly) * 100))}%`,
  }));

  return {
    dateKey,
    dateBn,
    uniqueVisitors,
    totalPageViews,
    mobilePct,
    topPages,
    deviceLogs,
    hourlyCurve,
  };
}

function buildVisitorAnalyticsSnapshot(
  store: TelemetryStore,
  storage: VisitorStorageStatus
) {
  ensureDailyMigration(store);

  const nowMs = Date.now();
  const { dateKey: todayDateKey, dateBn: todayDateBn } = getDhakaDateParts(nowMs);
  const { dateKey: yesterdayDateKey, dateBn: yesterdayDateBn } = getDhakaYesterdayKey(todayDateKey);

  // Active in last 5 minutes across real human live sessions
  const activeNowCount = Object.values(store.dailyVisitors?.[todayDateKey]?.devices || {}).filter(
    (d) => !isBotDeviceRecord(d) && nowMs - new Date(d.lastSeen).getTime() <= ACTIVE_NOW_WINDOW_MINUTES * 60 * 1000
  ).length;

  // Build isolated snapshots for Today, Yesterday, and all stored dates (up to 14 days)
  const allDateKeys = Array.from(
    new Set([todayDateKey, yesterdayDateKey, ...Object.keys(store.dailyVisitors || {})])
  )
    .sort((a, b) => b.localeCompare(a))
    .slice(0, RETENTION_DAYS);

  const dailySnapshots: Record<string, DayVisitorSnapshot> = {};
  for (const dk of allDateKeys) {
    const fb =
      dk === todayDateKey
        ? todayDateBn
        : dk === yesterdayDateKey
        ? yesterdayDateBn
        : undefined;
    dailySnapshots[dk] = buildDaySnapshot(store, dk, fb);
  }

  const todaySnapshot = dailySnapshots[todayDateKey];

  const availableDates = allDateKeys.map((dk) => ({
    dateKey: dk,
    dateBn: dailySnapshots[dk].dateBn,
    isToday: dk === todayDateKey,
    isYesterday: dk === yesterdayDateKey,
    uniqueVisitors: dailySnapshots[dk].uniqueVisitors,
    totalPageViews: dailySnapshots[dk].totalPageViews,
  }));

  // Peak Visitor Day across recorded daily snapshots
  const nonEmptyDays = availableDates.filter((d) => d.uniqueVisitors > 0 || d.totalPageViews > 0);
  let peakVisitorDay: { dateKey: string; dateBn: string; uniqueCount: number; hits: number } | null = null;
  if (nonEmptyDays.length > 0) {
    const best = nonEmptyDays.reduce((top, cur) =>
      cur.uniqueVisitors > top.uniqueVisitors ||
      (cur.uniqueVisitors === top.uniqueVisitors && cur.totalPageViews > top.totalPageViews)
        ? cur
        : top
    );
    peakVisitorDay = {
      dateKey: best.dateKey,
      dateBn: best.dateBn,
      uniqueCount: best.uniqueVisitors,
      hits: best.totalPageViews,
    };
  } else {
    peakVisitorDay = {
      dateKey: todayDateKey,
      dateBn: todayDateBn,
      uniqueCount: 0,
      hits: 0,
    };
  }

  const dailyTraffic = [...availableDates]
    .sort((a, b) => a.dateKey.localeCompare(b.dateKey))
    .slice(-7)
    .map((d) => ({
      dateKey: d.dateKey,
      dateBn: d.dateBn,
      unique: d.uniqueVisitors,
      hits: d.totalPageViews,
    }));

  return {
    // Top-level fields strictly reflect TODAY (Asia/Dhaka) — never yesterday or cumulative!
    todayDateKey,
    todayDateBn,
    yesterdayDateKey,
    uniqueVisitors: todaySnapshot.uniqueVisitors,
    totalPageViews: todaySnapshot.totalPageViews,
    activeNowCount,
    mobilePct: todaySnapshot.mobilePct,
    topPages: todaySnapshot.topPages,
    deviceLogs: todaySnapshot.deviceLogs,
    hourlyCurve: todaySnapshot.hourlyCurve,
    availableDates,
    dailySnapshots,
    dailyTraffic,
    peakVisitorDay,
    retentionDays: RETENTION_DAYS,
    activeNowWindowMinutes: ACTIVE_NOW_WINDOW_MINUTES,
    generatedAt: new Date(nowMs).toISOString(),
    storage,
  };
}

export function getVisitorAnalyticsSnapshot() {
  const store = loadStore();
  let dirty = ensureDailyMigration(store);
  if (pruneOldLogs(store)) dirty = true;
  if (dirty) saveStore(store);
  return buildVisitorAnalyticsSnapshot(store, getVisitorStorageStatus());
}

// ---------------------------------------------------------------------------
// Durable cloud storage (Upstash Redis / Vercel KV REST)
//
// The old implementation stored one whole JSON document and every serverless
// instance read-modify-wrote it, so concurrent instances overwrote each
// other's visitor hits. V2 stores per-Dhaka-day hashes and updates each hit
// with one atomic Lua script: different devices/pages cannot erase each
// other, and the same device/page counters are incremented atomically.
// ---------------------------------------------------------------------------

type RedisCommand = (string | number)[];
type RedisResult = { result?: unknown; error?: string };

async function redisPipeline(commands: RedisCommand[]): Promise<unknown[]> {
  const cfg = getCloudRedisConfig();
  if (!cfg) throw new Error("Cloud telemetry storage is not configured");
  const res = await fetch(`${cfg.url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Cloud telemetry HTTP ${res.status}`);
  const json = (await res.json()) as RedisResult[];
  if (!Array.isArray(json)) throw new Error("Cloud telemetry returned an invalid pipeline response");
  const failed = json.find((item) => item?.error);
  if (failed?.error) throw new Error(`Cloud telemetry command failed: ${failed.error}`);
  lastCloudSyncAt = new Date().toISOString();
  lastCloudErrorAt = null;
  return json.map((item) => item?.result);
}

async function redisCommand(command: RedisCommand): Promise<unknown> {
  const [result] = await redisPipeline([command]);
  return result;
}

function cloudDayKeys(dateKey: string) {
  const base = `${CLOUD_TELEMETRY_V2_PREFIX}:day:${dateKey}`;
  return {
    devices: `${base}:devices`,
    pages: `${base}:pages`,
    hours: `${base}:hours`,
    meta: `${base}:meta`,
  };
}

const RECORD_HIT_LUA = `
local deviceRaw = redis.call('HGET', KEYS[1], ARGV[1])
local device
if deviceRaw then
  device = cjson.decode(deviceRaw)
else
  device = cjson.decode(ARGV[8])
end

local nowMs = tonumber(ARGV[5])
local previousMs = tonumber(device.lastSeenMs or 0)
if deviceRaw and (ARGV[7] == '1' or (previousMs > 0 and nowMs - previousMs >= 1800000)) then
  device.totalVisits = tonumber(device.totalVisits or 1) + 1
end
device.deviceId = ARGV[1]
device.ip = ARGV[9]
device.deviceName = ARGV[10]
device.location = ARGV[11]
device.deviceType = ARGV[12]
device.browser = ARGV[13]
device.lastSeen = ARGV[4]
device.lastSeenMs = nowMs
device.totalHits = tonumber(device.totalHits or 0) + 1
if type(device.pagesVisited) ~= 'table' then device.pagesVisited = {} end
device.pagesVisited[ARGV[2]] = tonumber(device.pagesVisited[ARGV[2]] or 0) + 1
if type(device.recentPaths) ~= 'table' then device.recentPaths = {} end
table.insert(device.recentPaths, 1, { path = ARGV[2], timestamp = ARGV[4] })
while #device.recentPaths > 20 do table.remove(device.recentPaths) end
redis.call('HSET', KEYS[1], ARGV[1], cjson.encode(device))

local pageRaw = redis.call('HGET', KEYS[2], ARGV[2])
local page
if pageRaw then
  page = cjson.decode(pageRaw)
else
  page = { path = ARGV[2], totalViews = 0, uniqueDevices = {}, lastVisited = ARGV[4] }
end
page.totalViews = tonumber(page.totalViews or 0) + 1
page.lastVisited = ARGV[4]
if type(page.uniqueDevices) ~= 'table' then page.uniqueDevices = {} end
local seen = false
for _, id in ipairs(page.uniqueDevices) do
  if id == ARGV[1] then seen = true break end
end
if not seen then table.insert(page.uniqueDevices, ARGV[1]) end
redis.call('HSET', KEYS[2], ARGV[2], cjson.encode(page))

redis.call('HINCRBY', KEYS[3], ARGV[3], 1)
redis.call('HINCRBY', KEYS[4], 'hits', 1)
redis.call('HSET', KEYS[4], 'dateKey', ARGV[6])
local ttl = 15 * 24 * 60 * 60
redis.call('EXPIRE', KEYS[1], ttl)
redis.call('EXPIRE', KEYS[2], ttl)
redis.call('EXPIRE', KEYS[3], ttl)
redis.call('EXPIRE', KEYS[4], ttl)
return 1
`;

export interface VisitorHitInput {
  deviceId: string;
  pagePath: string;
  ip: string;
  userAgent: string;
  location?: string;
  deviceNameHint?: string;
  hasStoredId?: boolean;
  isNewSession?: boolean;
}

function prepareHit(params: VisitorHitInput) {
  if (isExcludedTelemetryPath(params.pagePath) || isBotTraffic(params)) return null;
  const now = new Date();
  const { dateKey, hourKey, dateBn } = getDhakaDateParts(now);
  const cleanPath = (params.pagePath || "/").split("?")[0] || "/";
  const parsed = parseUserAgent(params.userAgent);
  const deviceName = params.deviceNameHint?.trim() || parsed.deviceName;
  const location =
    params.location?.trim() ||
    (params.ip === "::1" || params.ip === "127.0.0.1" ? "Localhost (Dev)" : "Bangladesh / Global");
  return {
    ...params,
    now,
    nowIso: now.toISOString(),
    dateKey,
    hourKey,
    dateBn,
    cleanPath,
    deviceType: parsed.deviceType,
    browser: parsed.browser,
    deviceName,
    location,
  };
}

async function importLegacyCloudTelemetryOnce(): Promise<void> {
  if (legacyImportAttempted || !getCloudRedisConfig()) return;
  legacyImportAttempted = true;
  try {
    const claimed = await redisCommand(["SET", CLOUD_LEGACY_IMPORT_KEY, "1", "NX", "EX", 15 * 24 * 60 * 60]);
    if (claimed !== "OK") return;
    const raw = await redisCommand(["GET", CLOUD_TELEMETRY_KEY]);
    if (!raw) return;
    let parsed: unknown = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (typeof parsed === "string") parsed = JSON.parse(parsed);
    if (!parsed || typeof parsed !== "object") return;
    ensureDailyMigration(parsed as TelemetryStore);

    const commands: RedisCommand[] = [];
    for (const [dateKey, bucket] of Object.entries((parsed as TelemetryStore).dailyVisitors || {}) as [string, DailyVisitorBucket][]) {
      const keys = cloudDayKeys(dateKey);
      for (const dev of Object.values(bucket.devices || {})) {
        if (dev?.deviceId) commands.push(["HSETNX", keys.devices, dev.deviceId, JSON.stringify(dev)]);
      }
      for (const page of Object.values(bucket.pages || {})) {
        if (page?.path) commands.push(["HSETNX", keys.pages, page.path, JSON.stringify(page)]);
      }
      commands.push(["EXPIRE", keys.devices, 15 * 24 * 60 * 60]);
      commands.push(["EXPIRE", keys.pages, 15 * 24 * 60 * 60]);
    }
    for (const [hourBucket, hits] of Object.entries((parsed as TelemetryStore).hourlyToday || {})) {
      const dateKey = hourBucket.slice(0, 10);
      const hourKey = hourBucket.slice(11, 13);
      if (/^\d{4}-\d{2}-\d{2}$/.test(dateKey) && /^\d{2}$/.test(hourKey)) {
        const keys = cloudDayKeys(dateKey);
        commands.push(["HSETNX", keys.hours, hourKey, Number(hits) || 0]);
        commands.push(["EXPIRE", keys.hours, 15 * 24 * 60 * 60]);
      }
    }
    if (commands.length > 0) await redisPipeline(commands);
  } catch {
    lastCloudErrorAt = new Date().toISOString();
    // Allow a later request to retry; the marker is only a best-effort guard.
    legacyImportAttempted = false;
    try {
      await redisCommand(["DEL", CLOUD_LEGACY_IMPORT_KEY]);
    } catch {
      // ignore
    }
  }
}

export async function recordVisitorHits(
  hits: VisitorHitInput[]
): Promise<{ recordedCount: number; storage: VisitorStorageStatus }> {
  const prepared = hits.map(prepareHit).filter(Boolean) as NonNullable<ReturnType<typeof prepareHit>>[];
  if (prepared.length === 0) {
    return { recordedCount: 0, storage: getVisitorStorageStatus() };
  }

  if (getCloudRedisConfig()) {
    try {
      await importLegacyCloudTelemetryOnce();
      const commands: RedisCommand[] = prepared.map((hit) => {
        const keys = cloudDayKeys(hit.dateKey);
        const template: DeviceVisitRecord & { lastSeenMs: number } = {
          deviceId: hit.deviceId,
          ip: hit.ip || "Unknown",
          deviceName: hit.deviceName,
          location: hit.location,
          deviceType: hit.deviceType,
          browser: hit.browser,
          firstSeen: hit.nowIso,
          lastSeen: hit.nowIso,
          lastSeenMs: hit.now.getTime(),
          totalVisits: 1,
          totalHits: 0,
          pagesVisited: {},
          recentPaths: [],
        };
        return [
          "EVAL",
          RECORD_HIT_LUA,
          4,
          keys.devices,
          keys.pages,
          keys.hours,
          keys.meta,
          hit.deviceId,
          hit.cleanPath,
          hit.hourKey,
          hit.nowIso,
          hit.now.getTime(),
          hit.dateKey,
          hit.isNewSession ? "1" : "0",
          JSON.stringify(template),
          hit.ip || "Unknown",
          hit.deviceName,
          hit.location,
          hit.deviceType,
          hit.browser,
        ];
      });
      await redisPipeline(commands);
      return { recordedCount: prepared.length, storage: getVisitorStorageStatus() };
    } catch {
      lastCloudErrorAt = new Date().toISOString();
      // Fall through to local storage so the hit is not silently dropped.
    }
  }

  let recordedCount = 0;
  for (const hit of prepared) {
    if (recordVisitorHit({ ...hit, pagePath: hit.cleanPath, persist: false })) recordedCount += 1;
  }
  if (recordedCount > 0) flushVisitorTelemetry();
  return {
    recordedCount,
    storage: getVisitorStorageStatus(Boolean(getCloudRedisConfig())),
  };
}

function hashResultToRecord(result: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (Array.isArray(result)) {
    for (let i = 0; i + 1 < result.length; i += 2) {
      out[String(result[i])] = String(result[i + 1]);
    }
  } else if (result && typeof result === "object") {
    for (const [key, value] of Object.entries(result as Record<string, unknown>)) {
      out[key] = String(value);
    }
  }
  return out;
}

function recentDhakaDateKeys(days: number): string[] {
  const { dateKey: todayKey } = getDhakaDateParts();
  const [y, m, d] = todayKey.split("-").map(Number);
  const noonDhakaUtcMs = Date.UTC(y, (m || 1) - 1, d || 1, 6, 0, 0);
  return Array.from({ length: days }, (_, index) =>
    getDhakaDateParts(noonDhakaUtcMs - index * 24 * 60 * 60 * 1000).dateKey
  );
}

export async function getVisitorAnalyticsSnapshotAsync() {
  if (!getCloudRedisConfig()) return getVisitorAnalyticsSnapshot();

  try {
    await importLegacyCloudTelemetryOnce();
    const dateKeys = recentDhakaDateKeys(RETENTION_DAYS);
    const commands: RedisCommand[] = [];
    for (const dateKey of dateKeys) {
      const keys = cloudDayKeys(dateKey);
      commands.push(["HGETALL", keys.devices]);
      commands.push(["HGETALL", keys.hours]);
    }
    const results = await redisPipeline(commands);
    const store: TelemetryStore = {
      devices: {},
      pages: {},
      hourlyToday: {},
      dailyVisitors: {},
      migratedV2: true,
    };

    dateKeys.forEach((dateKey, index) => {
      const deviceHash = hashResultToRecord(results[index * 2]);
      const hourHash = hashResultToRecord(results[index * 2 + 1]);
      const devices: Record<string, DeviceVisitRecord> = {};
      for (const [deviceId, raw] of Object.entries(deviceHash)) {
        try {
          const parsed = JSON.parse(raw) as DeviceVisitRecord;
          if (parsed?.deviceId) devices[deviceId] = parsed;
        } catch {
          // Skip one corrupt record rather than failing the whole dashboard.
        }
      }
      const { dateBn } = getDhakaDateParts(`${dateKey}T12:00:00+06:00`);
      store.dailyVisitors[dateKey] = {
        dateKey,
        dateBn,
        uniqueIds: Object.keys(devices),
        hits: Object.values(devices).reduce((sum, dev) => sum + (dev.totalHits || 0), 0),
        devices,
        pages: {},
      };
      for (const [hourKey, hits] of Object.entries(hourHash)) {
        store.hourlyToday[`${dateKey}-${hourKey.padStart(2, "0")}`] = Number(hits) || 0;
      }
    });

    return buildVisitorAnalyticsSnapshot(store, getVisitorStorageStatus());
  } catch {
    lastCloudErrorAt = new Date().toISOString();
    const local = getVisitorAnalyticsSnapshot();
    return { ...local, storage: getVisitorStorageStatus(true) };
  }
}
