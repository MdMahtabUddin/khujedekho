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
          migratedV2: Boolean(parsed.migratedV2),
        };
        if (ensureDailyMigration(memoryStore)) {
          await syncTelemetryToCloud();
        }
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
  dateKey?: string;
  deviceLogs?: DeviceVisitRecord[];
}) {
  const store = loadStore();
  const { dateKey: todayKey } = getDhakaDateParts();

  // Strictly refuse merging undated or stale-date client backups into today
  if (!backup?.dateKey || backup.dateKey !== todayKey) {
    return;
  }

  let changed = false;
  if (Array.isArray(backup.deviceLogs) && backup.deviceLogs.length > 0) {
    const { dateBn } = getDhakaDateParts();
    const dayBucket: DailyVisitorBucket = store.dailyVisitors[todayKey] || {
      dateKey: todayKey,
      dateBn,
      uniqueIds: [],
      hits: 0,
      devices: {},
      pages: {},
    };
    if (!dayBucket.devices) dayBucket.devices = {};
    if (!dayBucket.pages) dayBucket.pages = {};

    for (const dev of backup.deviceLogs) {
      if (!dev?.deviceId) continue;
      // Double-check the device record itself belongs to today in Dhaka time
      const devDateKey = getDhakaDateParts(dev.lastSeen).dateKey;
      if (devDateKey !== todayKey) continue;

      if (!dayBucket.devices[dev.deviceId]) {
        dayBucket.devices[dev.deviceId] = dev;
        if (!dayBucket.uniqueIds.includes(dev.deviceId)) {
          dayBucket.uniqueIds.push(dev.deviceId);
        }
        changed = true;
      }
    }

    if (changed) {
      dayBucket.hits = Object.values(dayBucket.devices).reduce(
        (sum, d) => sum + (d.totalHits || 1),
        0
      );
      store.dailyVisitors[todayKey] = dayBucket;
      saveStore(store);
    }
  }
}

const BOT_UA_RE =
  /(bot|crawl|spider|slurp|googlebot|bingbot|google-inspectiontool|googleother|adsbot|mediapartners|headlesschrome|puppeteer|playwright|lighthouse|pagespeed|ahrefs|semrush|mj12bot|yandex|baiduspider|duckduckbot|facebookexternalhit|meta-externalagent|twitterbot|whatsapp|telegrambot|applebot|gptbot|claudebot|bytespider|vercel|curl|wget|python-requests|go-http-client)/i;

const CLOUD_CRAWLER_IP_PREFIXES = [
  "74.125.", // Googlebot / Google WRS
  "66.249.", // Googlebot
  "64.233.", // Google
  "142.250.", // Google
  "172.217.", // Google
  "34.", // Google Cloud / Crawlers
  "35.", // Google Cloud
  "31.13.", // Meta / Facebook Crawler (Clonee IE, Lulea SE, etc.)
  "173.252.", // Meta / Facebook Crawler (DeKalb IL, etc.)
  "69.63.", // Meta / Facebook
  "69.171.", // Meta / Facebook
  "66.220.", // Meta / Facebook
  "157.55.", // Bing / Microsoft
  "207.46.", // Bing / Microsoft
  "40.", // Microsoft Azure
  "20.", // Microsoft Azure
  "13.", // AWS / Azure
  "54.", // AWS EC2
  "52.", // AWS EC2
  "18.", // AWS EC2
  "3.", // AWS EC2
  "104.168.", // ColoCrossing Datacenter
  "192.3.", // ColoCrossing Datacenter
  "198.23.", // ColoCrossing Datacenter
  "147.185.", // Cloud / Scanner
  "205.169.", // Cloud / Scanner
  "178.128.", // DigitalOcean
  "104.131.", // DigitalOcean
  "104.248.", // DigitalOcean
  "134.209.", // DigitalOcean
  "137.184.", // DigitalOcean
  "138.197.", // DigitalOcean
  "142.93.", // DigitalOcean
  "143.198.", // DigitalOcean
  "146.190.", // DigitalOcean
  "157.230.", // DigitalOcean
  "159.65.", // DigitalOcean
  "159.89.", // DigitalOcean
  "161.35.", // DigitalOcean
  "164.90.", // DigitalOcean
  "165.22.", // DigitalOcean
  "167.71.", // DigitalOcean
  "167.99.", // DigitalOcean
  "188.166.", // DigitalOcean
  "206.189.", // DigitalOcean
  "202.181.", // Datacenter
  "65.108.", // Hetzner
  "65.109.", // Hetzner
  "95.216.", // Hetzner
  "95.217.", // Hetzner
  "116.202.", // Hetzner
  "135.181.", // Hetzner
  "142.132.", // Hetzner
  "168.119.", // Hetzner
  "195.201.", // Hetzner
];

const DATACENTER_CITY_RE =
  /(council bluffs,\s*ia,\s*us|ashburn,\s*va,\s*us|boardman,\s*or,\s*us|san jose,\s*ca,\s*us|mountain view,\s*ca,\s*us|the dalles,\s*or,\s*us|boydton,\s*va,\s*us|des moines,\s*ia,\s*us|santa clara,\s*ca,\s*us|chicago,\s*il,\s*us|dallas,\s*tx,\s*us|buffalo,\s*ny,\s*us|dekalb,\s*il,\s*us|clonee,\s*l,\s*ie|lule.*,\s*bd,\s*se|amsterdam,\s*nh,\s*nl|tokyo,\s*13,\s*jp|taipei,\s*04,\s*tw)/i;

export function isBotTraffic(params: {
  userAgent?: string;
  ip?: string;
  location?: string;
}): boolean {
  const ua = params.userAgent || "";
  const ip = (params.ip || "").trim();
  const loc = (params.location || "").trim();

  if (BOT_UA_RE.test(ua)) return true;
  if (CLOUD_CRAWLER_IP_PREFIXES.some((prefix) => ip.startsWith(prefix))) return true;
  if (DATACENTER_CITY_RE.test(loc)) return true;
  return false;
}

export function isBotDeviceRecord(dev: DeviceVisitRecord): boolean {
  if (!dev) return true;
  const nameAndBrowser = `${dev.deviceName || ""} ${dev.browser || ""}`;
  if (BOT_UA_RE.test(nameAndBrowser)) return true;
  if (isBotTraffic({ ip: dev.ip, location: dev.location })) return true;

  // Non-BD Linux/Server probe heuristic
  const locLower = (dev.location || "").toLowerCase().trim();
  const isBd =
    /,\s*bd$/i.test(locLower) ||
    locLower.includes("dhaka") ||
    locLower.includes("bangladesh") ||
    locLower.includes("localhost");
  if (!isBd && (dev.deviceName || "").toLowerCase().includes("linux")) return true;
  return false;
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

  // Deduplicate stateless bot/session within the SAME date bucket by IP + browser + deviceName
  let effectiveDeviceId = params.deviceId;
  if (
    !dayBucket.devices[effectiveDeviceId] &&
    !params.hasStoredId &&
    params.ip &&
    params.ip !== "Unknown"
  ) {
    const existingTodayByIpUa = Object.values(dayBucket.devices).find(
      (d) => d.ip === params.ip && d.browser === browser && d.deviceName === deviceName
    );
    if (existingTodayByIpUa) {
      effectiveDeviceId = existingTodayByIpUa.deviceId;
    }
  }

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
  const pageMap = bucket?.pages || {};
  const totalPageViews = deviceList.reduce((acc, d) => acc + (d.totalHits || 0), 0);

  const mobileCount = deviceList.filter((d) => d.deviceType === "Mobile").length;
  const mobilePct =
    uniqueVisitors > 0 ? Math.round((mobileCount / uniqueVisitors) * 1000) / 10 : 0;

  const topPages = Object.values(pageMap)
    .map((p) => ({
      path: p.path,
      totalViews: p.totalViews,
      uniqueVisitors: p.uniqueDevices.length,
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

export function getVisitorAnalyticsSnapshot() {
  const store = loadStore();
  let dirty = ensureDailyMigration(store);
  if (pruneOldLogs(store)) {
    dirty = true;
  }
  if (dirty) {
    saveStore(store);
  }

  const nowMs = Date.now();
  const { dateKey: todayDateKey, dateBn: todayDateBn } = getDhakaDateParts(nowMs);
  const { dateKey: yesterdayDateKey, dateBn: yesterdayDateBn } = getDhakaYesterdayKey(todayDateKey);

  // Active in last 5 minutes across real human live sessions
  const activeNowCount = Object.values(store.dailyVisitors?.[todayDateKey]?.devices || {}).filter(
    (d) => !isBotDeviceRecord(d) && nowMs - new Date(d.lastSeen).getTime() <= 5 * 60 * 1000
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
  };
}
