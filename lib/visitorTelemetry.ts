// lib/visitorTelemetry.ts - Persistent Unique Device & Page Visit Analytics Store
import fs from "fs";
import path from "path";

export interface DeviceVisitRecord {
  deviceId: string;
  ip: string;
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

interface TelemetryStore {
  devices: Record<string, DeviceVisitRecord>;
  pages: Record<string, PageStatRecord>;
  hourlyToday: Record<string, number>; // "YYYY-MM-DD-HH" -> hits
}

const TELEMETRY_FILE_PATH = path.join(process.cwd(), "data", "visitor_telemetry.json");

let memoryStore: TelemetryStore = {
  devices: {},
  pages: {},
  hourlyToday: {},
};
let initialized = false;

function loadStore(): TelemetryStore {
  if (initialized) return memoryStore;
  try {
    if (fs.existsSync(TELEMETRY_FILE_PATH)) {
      const raw = fs.readFileSync(TELEMETRY_FILE_PATH, "utf-8");
      const parsed = JSON.parse(raw);
      memoryStore = {
        devices: parsed.devices || {},
        pages: parsed.pages || {},
        hourlyToday: parsed.hourlyToday || {},
      };
    }
  } catch (err) {
    console.warn("Could not load visitor_telemetry.json:", err);
  }
  initialized = true;
  return memoryStore;
}

function saveStore(store: TelemetryStore) {
  memoryStore = store;
  try {
    const dir = path.dirname(TELEMETRY_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(TELEMETRY_FILE_PATH, JSON.stringify(store), "utf-8");
  } catch (err) {
    // On read-only serverless filesystems (e.g., Vercel), in-memory store still works for warm instances
    console.warn("Could not persist visitor_telemetry.json:", err);
  }
}

function parseUserAgent(ua: string): { deviceType: "Mobile" | "Desktop"; browser: string } {
  const lower = (ua || "").toLowerCase();
  const isMobile = /mobile|android|iphone|ipad|ipod|blackberry|iemobile|opera mini/.test(lower);
  let browser = "Other";
  if (lower.includes("edg/")) browser = "Edge";
  else if (lower.includes("chrome") && !lower.includes("edg/")) browser = "Chrome";
  else if (lower.includes("safari") && !lower.includes("chrome")) browser = "Safari";
  else if (lower.includes("firefox")) browser = "Firefox";
  return { deviceType: isMobile ? "Mobile" : "Desktop", browser };
}

export function recordVisitorHit(params: {
  deviceId: string;
  pagePath: string;
  ip: string;
  userAgent: string;
  isNewSession?: boolean;
}) {
  const store = loadStore();
  const nowIso = new Date().toISOString();
  const cleanPath = (params.pagePath || "/").split("?")[0] || "/";
  const { deviceType, browser } = parseUserAgent(params.userAgent);

  // 1. Update or create device record (deduplicated by deviceId)
  const existing = store.devices[params.deviceId];
  if (existing) {
    const lastSeenMs = new Date(existing.lastSeen).getTime();
    const gapMins = (Date.now() - lastSeenMs) / 60000;
    // Count a new visit/session if explicitly flagged or > 30 mins since last hit
    const incrementVisit = params.isNewSession || gapMins >= 30 ? 1 : 0;

    existing.lastSeen = nowIso;
    existing.ip = params.ip || existing.ip;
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
    store.devices[params.deviceId] = {
      deviceId: params.deviceId,
      ip: params.ip || "Unknown",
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

  // 2. Update page stats
  const pageRec = store.pages[cleanPath] || {
    path: cleanPath,
    totalViews: 0,
    uniqueDevices: [],
    lastVisited: nowIso,
  };
  pageRec.totalViews += 1;
  pageRec.lastVisited = nowIso;
  if (!pageRec.uniqueDevices.includes(params.deviceId)) {
    pageRec.uniqueDevices.push(params.deviceId);
  }
  store.pages[cleanPath] = pageRec;

  // 3. Update Dhaka hourly bucket
  const dhakaDate = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Dhaka" }));
  const y = dhakaDate.getFullYear();
  const m = String(dhakaDate.getMonth() + 1).padStart(2, "0");
  const d = String(dhakaDate.getDate()).padStart(2, "0");
  const h = String(dhakaDate.getHours()).padStart(2, "0");
  const bucketKey = `${y}-${m}-${d}-${h}`;
  store.hourlyToday[bucketKey] = (store.hourlyToday[bucketKey] || 0) + 1;

  saveStore(store);
}

export function getVisitorAnalyticsSnapshot() {
  const store = loadStore();
  const deviceList = Object.values(store.devices);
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

  // Today's Dhaka hourly curve (last 12 hours or 6AM-11PM)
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

  return {
    uniqueVisitors,
    totalPageViews,
    activeNowCount,
    mobilePct,
    topPages,
    deviceLogs,
    hourlyCurve,
  };
}
