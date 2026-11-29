// lib/visitorTelemetry.ts - Persistent Unique Device & Page Visit Analytics Store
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
  totalVisits: number; // Returning visit/session count (does not inflate uniqueVisitors)
  totalHits: number; // Total page views from this device
  pagesVisited: Record<string, number>; // path -> hit count
  recentPaths: { path: string; timestamp: string }[];
}

export interface PageStatRecord {
  path: string;
  totalViews: number;
  uniqueDevices: string[];
  lastVisited: string;
}

export interface DailyVisitorBucket {
  dateKey: string;
  dateBn: string;
  uniqueIds: string[];
  hits: number;
}

interface TelemetryStore {
  devices: Record<string, DeviceVisitRecord>;
  pages: Record<string, PageStatRecord>;
  hourlyToday: Record<string, number>; // "YYYY-MM-DD-HH" -> hits
  dailyVisitors?: Record<string, DailyVisitorBucket>; // "YYYY-MM-DD" -> daily stats
}

const RETENTION_MS = 7 * 24 * 60 * 60 * 1000; // 7 days auto-delete for visitor logs
const TELEMETRY_FILE_PATH = path.join(process.cwd(), "data", "visitor_telemetry.json");
const TMP_TELEMETRY_FILE_PATH = path.join(os.tmpdir(), "khujedekho_visitor_telemetry.json");

let memoryStore: TelemetryStore = {
  devices: {},
  pages: {},
  hourlyToday: {},
  dailyVisitors: {},
};
let initialized = false;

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
        };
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

  for (const [id, dev] of Object.entries(store.devices)) {
    const lastMs = new Date(dev.lastSeen).getTime();
    if (!Number.isFinite(lastMs) || lastMs < cutoffMs) {
      delete store.devices[id];
      pruned = true;
    }
  }

  for (const key of Object.keys(store.hourlyToday)) {
    const parts = key.split("-");
    if (parts.length >= 3) {
      const bucketMs = new Date(`${parts[0]}-${parts[1]}-${parts[2]}T00:00:00Z`).getTime();
      if (Number.isFinite(bucketMs) && bucketMs < cutoffMs) {
        delete store.hourlyToday[key];
        pruned = true;
      }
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
      // On read-only serverless filesystems, /tmp succeeds while process.cwd() may be read-only
    }
  }
}

const CLOUD_TELEMETRY_KEY = "khujedekho:visitor_telemetry:v1";

function getCloudRedisConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

export async function syncTelemetryFromCloud(): Promise<void> {
  const cfg = getCloudRedisConfig();
  if (!cfg) return;
  try {
    const res = await fetch(`${cfg.url}/get/${encodeURIComponent(CLOUD_TELEMETRY_KEY)}`, {
      headers: { Authorization: `Bearer ${cfg.token}` },
      cache: "no-store",
    });
    if (!res.ok) return;
    const json = await res.json();
    if (json?.result) {
      let parsed: any = typeof json.result === "string" ? JSON.parse(json.result) : json.result;
      if (typeof parsed === "string") {
        parsed = JSON.parse(parsed);
      }
      if (parsed && typeof parsed === "object" && parsed.devices) {
        memoryStore = {
          devices: parsed.devices || {},
          pages: parsed.pages || {},
          hourlyToday: parsed.hourlyToday || {},
          dailyVisitors: parsed.dailyVisitors || {},
        };
        initialized = true;
      }
    }
  } catch {
    // Fallback to local /tmp store silently
  }
}

export async function syncTelemetryToCloud(): Promise<void> {
  const cfg = getCloudRedisConfig();
  if (!cfg) return;
  try {
    await fetch(cfg.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["SET", CLOUD_TELEMETRY_KEY, JSON.stringify(memoryStore)]),
    });
  } catch {
    // Ignore transient cloud sync failure
  }
}

export function mergeTelemetryBackup(backup: {
  deviceLogs?: DeviceVisitRecord[];
  topPages?: { path: string; totalViews: number; lastVisited: string }[];
}) {
  const store = loadStore();
  let changed = false;

  if (Array.isArray(backup.deviceLogs)) {
    for (const dev of backup.deviceLogs) {
      if (!dev?.deviceId) continue;
      const existing = store.devices[dev.deviceId];
      if (!existing) {
        store.devices[dev.deviceId] = dev;
        changed = true;
      } else {
        if ((dev.totalHits || 0) > existing.totalHits) {
          existing.totalHits = dev.totalHits;
          existing.totalVisits = Math.max(existing.totalVisits, dev.totalVisits || 1);
          existing.pagesVisited = { ...dev.pagesVisited, ...existing.pagesVisited };
          changed = true;
        }
      }
    }
  }

  if (Array.isArray(backup.topPages)) {
    for (const pg of backup.topPages) {
      if (!pg?.path) continue;
      const existing = store.pages[pg.path];
      if (!existing) {
        store.pages[pg.path] = {
          path: pg.path,
          totalViews: pg.totalViews || 1,
          uniqueDevices: [],
          lastVisited: pg.lastVisited || new Date().toISOString(),
        };
        changed = true;
      } else if ((pg.totalViews || 0) > existing.totalViews) {
        existing.totalViews = pg.totalViews;
        changed = true;
      }
    }
  }

  if (changed) {
    saveStore(store);
  }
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
}) {
  const store = loadStore();
  const nowIso = new Date().toISOString();
  const cleanPath = (params.pagePath || "/").split("?")[0] || "/";
  const { deviceType, browser, deviceName: parsedName } = parseUserAgent(params.userAgent);
  const deviceName = params.deviceNameHint?.trim() || parsedName;
  const location = params.location?.trim() || (params.ip === "::1" || params.ip === "127.0.0.1" ? "Localhost (Dev)" : "Bangladesh / Global");

  // Strict 1-row-per-MAC/Device deduplication:
  // If client has no stored ID (e.g., stateless bot or fresh session), match existing device by same IP + browser + deviceName
  let effectiveDeviceId = params.deviceId;
  if (!store.devices[effectiveDeviceId] && !params.hasStoredId && params.ip && params.ip !== "Unknown") {
    const existingByIpUa = Object.values(store.devices).find(
      (d) => d.ip === params.ip && d.browser === browser && d.deviceName === deviceName
    );
    if (existingByIpUa) {
      effectiveDeviceId = existingByIpUa.deviceId;
    }
  }

  // 1. Update or create device record (deduplicated by effectiveDeviceId)
  const existing = store.devices[effectiveDeviceId];
  if (existing) {
    const lastSeenMs = new Date(existing.lastSeen).getTime();
    const gapMins = (Date.now() - lastSeenMs) / 60000;
    const incrementVisit = params.isNewSession || gapMins >= 30 ? 1 : 0;

    existing.lastSeen = nowIso;
    existing.ip = params.ip || existing.ip;
    existing.deviceName = deviceName || existing.deviceName || parsedName;
    existing.location = params.location?.trim() || existing.location || location;
    existing.deviceType = deviceType;
    existing.browser = browser;
    existing.totalVisits += incrementVisit;
    existing.totalHits += 1;
    existing.pagesVisited[cleanPath] = (existing.pagesVisited[cleanPath] || 0) + 1;
    existing.recentPaths = [
      { path: cleanPath, timestamp: nowIso },
      ...(existing.recentPaths || []).slice(0, 14),
    ];
  } else {
    store.devices[effectiveDeviceId] = {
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

  // 2. Update page stats (deduplicated by effectiveDeviceId)
  const pageRec = store.pages[cleanPath] || {
    path: cleanPath,
    totalViews: 0,
    uniqueDevices: [],
    lastVisited: nowIso,
  };
  pageRec.totalViews += 1;
  pageRec.lastVisited = nowIso;
  if (!pageRec.uniqueDevices.includes(effectiveDeviceId)) {
    pageRec.uniqueDevices.push(effectiveDeviceId);
  }
  store.pages[cleanPath] = pageRec;

  // 3. Update Dhaka hourly & daily buckets (for peak visitor tracking)
  const dhakaDate = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Dhaka" }));
  const y = dhakaDate.getFullYear();
  const m = String(dhakaDate.getMonth() + 1).padStart(2, "0");
  const d = String(dhakaDate.getDate()).padStart(2, "0");
  const h = String(dhakaDate.getHours()).padStart(2, "0");
  const dateKey = `${y}-${m}-${d}`;
  const bucketKey = `${dateKey}-${h}`;
  store.hourlyToday[bucketKey] = (store.hourlyToday[bucketKey] || 0) + 1;

  if (!store.dailyVisitors) store.dailyVisitors = {};
  const existingDay = store.dailyVisitors[dateKey] || {
    dateKey,
    dateBn: dhakaDate.toLocaleDateString("bn-BD", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    uniqueIds: [],
    hits: 0,
  };
  existingDay.hits += 1;
  if (!existingDay.uniqueIds.includes(effectiveDeviceId)) {
    existingDay.uniqueIds.push(effectiveDeviceId);
  }
  store.dailyVisitors[dateKey] = existingDay;

  pruneOldLogs(store);
  saveStore(store);
}

export function getVisitorAnalyticsSnapshot() {
  const store = loadStore();
  if (pruneOldLogs(store)) {
    saveStore(store);
  }
  const deviceList = Object.values(store.devices).map((d) => ({
    ...d,
    deviceName: d.deviceName || `${d.deviceType} (${d.browser})`,
    location: d.location || (d.ip === "::1" || d.ip === "127.0.0.1" ? "Localhost" : "Unknown"),
  }));
  const nowMs = Date.now();

  const uniqueVisitors = deviceList.length;
  const totalPageViews = Object.values(store.pages).reduce((acc, p) => acc + p.totalViews, 0);
  const activeNowCount = deviceList.filter(
    (d) => nowMs - new Date(d.lastSeen).getTime() <= 5 * 60 * 1000
  ).length;
  const mobileCount = deviceList.filter((d) => d.deviceType === "Mobile").length;
  const mobilePct = uniqueVisitors > 0 ? Math.round((mobileCount / uniqueVisitors) * 1000) / 10 : 0;

  const topPages = Object.values(store.pages)
    .map((p) => ({
      path: p.path,
      totalViews: p.totalViews,
      uniqueVisitors: p.uniqueDevices.length,
      lastVisited: p.lastVisited,
    }))
    .sort((a, b) => b.totalViews - a.totalViews);

  const deviceLogs = [...deviceList]
    .sort((a, b) => new Date(b.lastSeen).getTime() - new Date(a.lastSeen).getTime())
    .slice(0, 100);

  const dhakaDate = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Dhaka" }));
  const y = dhakaDate.getFullYear();
  const m = String(dhakaDate.getMonth() + 1).padStart(2, "0");
  const d = String(dhakaDate.getDate()).padStart(2, "0");
  const hours = [6, 8, 10, 12, 14, 16, 18, 20, 22, 0];
  const hourlyRaw = hours.map((hr) => {
    const k1 = `${y}-${m}-${d}-${String(hr).padStart(2, "0")}`;
    const k2 = `${y}-${m}-${d}-${String((hr + 1) % 24).padStart(2, "0")}`;
    return {
      hourBn:
        hr === 0
          ? "রাত ১২"
          : hr < 12
          ? `${hr}টা`
          : hr === 12
          ? "১২টা"
          : `${hr - 12}টা`,
      hits: (store.hourlyToday[k1] || 0) + (store.hourlyToday[k2] || 0),
    };
  });
  const maxHourly = Math.max(1, ...hourlyRaw.map((h) => h.hits));
  const hourlyCurve = hourlyRaw.map((h) => ({
    ...h,
    pct: `${Math.max(8, Math.round((h.hits / maxHourly) * 100))}%`,
  }));

  // Compute Peak Visitor Day (সর্বোচ্চ ভিজিটর আসার দিন)
  const dailyBuckets = Object.values(store.dailyVisitors || {});
  let peakVisitorDay: { dateKey: string; dateBn: string; uniqueCount: number; hits: number } | null = null;
  if (dailyBuckets.length > 0) {
    const best = dailyBuckets.reduce((top, cur) =>
      cur.uniqueIds.length > top.uniqueIds.length ||
      (cur.uniqueIds.length === top.uniqueIds.length && cur.hits > top.hits)
        ? cur
        : top
    );
    peakVisitorDay = {
      dateKey: best.dateKey,
      dateBn: best.dateBn,
      uniqueCount: best.uniqueIds.length,
      hits: best.hits,
    };
  } else if (deviceList.length > 0) {
    peakVisitorDay = {
      dateKey: `${y}-${m}-${d}`,
      dateBn: dhakaDate.toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric" }),
      uniqueCount: deviceList.length,
      hits: totalPageViews,
    };
  }

  const dailyTraffic = dailyBuckets
    .map((b) => ({
      dateKey: b.dateKey,
      dateBn: b.dateBn,
      unique: b.uniqueIds.length,
      hits: b.hits,
    }))
    .sort((a, b) => a.dateKey.localeCompare(b.dateKey))
    .slice(-7);

  if (dailyTraffic.length === 0 && deviceList.length > 0) {
    dailyTraffic.push({
      dateKey: `${y}-${m}-${d}`,
      dateBn: dhakaDate.toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric" }),
      unique: deviceList.length,
      hits: totalPageViews,
    });
  }

  return {
    uniqueVisitors,
    totalPageViews,
    activeNowCount,
    mobilePct,
    topPages,
    deviceLogs,
    hourlyCurve,
    dailyTraffic,
    peakVisitorDay,
    retentionDays: 7,
  };
}
