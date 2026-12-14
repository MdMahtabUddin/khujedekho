import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const WINDOW_MS = 10 * 1000; // 10 seconds sliding window
const MAX_REQUESTS_PER_WINDOW = 120; // >120 dynamic requests in 10s from 1 IP = DDoS/flood
const FIRST_BAN_MS = 25 * 60 * 1000; // 1st offense: 25 minutes
const REPEAT_BAN_MS = 45 * 60 * 60 * 1000; // Repeat offense: 45 hours
const STRIKE_MEMORY_MS = 72 * 60 * 60 * 1000; // Remember strike history up to 72 hours

interface IpGuardRecord {
  count: number;
  windowStart: number;
  bannedUntil: number;
  strikes: number;
  lastBanDurationMs: number;
}

const ipRateMap = new Map<string, IpGuardRecord>();

const BLOCKED_SCANNER_PATHS = [
  "/.env",
  "/.git",
  "/wp-login.php",
  "/wp-admin",
  "/xmlrpc.php",
  "/phpmyadmin",
  "/etc/passwd",
];

const HACKING_QUERY_RE = /(<script|%3cscript|union\s+select|\.\.\/|\.\.%2f|eval\(|base64_decode)/i;

const SEARCH_CRAWLER_UA_RE =
  /(Googlebot|Google-InspectionTool|GoogleOther|AdsBot-Google|Mediapartners-Google|Bingbot|AdIdxBot|Slurp|DuckDuckBot|Applebot|YandexBot|facebookexternalhit|Twitterbot|LinkedInBot|WhatsApp|TelegramBot|IndexNow)/i;

const UI_FILTER_QUERY_RE =
  /(?:^|[?&])(q|category|division|district|area|openNow|openStatus|verified|sort|tab|tool|service|tier|specialDay)=/i;

function nextWithSeoHeaders(req: NextRequest): NextResponse {
  const res = NextResponse.next();
  const hasAuthCookie = Boolean(req.cookies.get("kholaache_token")?.value);
  const hasAuthHint = req.cookies.get("kd_auth_hint")?.value === "1";
  if (hasAuthCookie && !hasAuthHint) {
    res.cookies.set({
      name: "kd_auth_hint",
      value: "1",
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });
  } else if (!hasAuthCookie && hasAuthHint) {
    res.cookies.delete("kd_auth_hint");
  }
  const { pathname, search } = req.nextUrl;
  // Prevent parameterized filter/search URLs from creating duplicate index entries in Google Search Console
  if (!pathname.startsWith("/api/") && search && UI_FILTER_QUERY_RE.test(search)) {
    res.headers.set("X-Robots-Tag", "noindex, follow");
    res.headers.set("Link", `<https://khujedekho.xyz${pathname}>; rel="canonical"`);
  }
  return res;
}

function getVisitorIp(req: NextRequest): string {
  return (
    req.headers.get("cf-connecting-ip")?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

function applyEscalatingBan(ip: string, now: number): IpGuardRecord {
  const existing = ipRateMap.get(ip);
  const nextStrikes = (existing?.strikes || 0) + 1;
  const banDuration = nextStrikes >= 2 ? REPEAT_BAN_MS : FIRST_BAN_MS;
  const updated: IpGuardRecord = {
    count: existing?.count || 1,
    windowStart: existing?.windowStart || now,
    bannedUntil: now + banDuration,
    strikes: nextStrikes,
    lastBanDurationMs: banDuration,
  };
  ipRateMap.set(ip, updated);
  return updated;
}

function deflectRequest(req: NextRequest, pathname: string, isRepeatBan: boolean) {
  if (pathname.startsWith("/api/")) {
    return NextResponse.json(
      {
        error: isRepeatBan
          ? "Repeated attack detected. IP blocked for 45 hours."
          : "Unusual traffic detected. IP blocked for 25 minutes.",
      },
      { status: 429 }
    );
  }
  const deflectionTarget = process.env.DDOS_REDIRECT_URL || "/blocked";
  const url = deflectionTarget.startsWith("http")
    ? new URL(deflectionTarget)
    : new URL(`/blocked?tier=${isRepeatBan ? "45h" : "25m"}`, req.url);
  return NextResponse.redirect(url, { status: 307 });
}

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // Canonicalize literal Schema.org SearchAction placeholder URLs probed by Googlebot
  if (
    pathname === "/search" &&
    (search.includes("search_term_string") || search.includes("%7Bsearch_term_string%7D"))
  ) {
    return NextResponse.redirect(new URL("/search", req.url), { status: 301 });
  }

  // Never intercept static assets, Next internals, or the deflection page itself
  if (
    pathname.startsWith("/_next") ||
    pathname === "/blocked" ||
    pathname === "/favicon.ico" ||
    pathname === "/manifest.json" ||
    pathname === "/sw.js" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/opengraph-image" ||
    pathname === "/khujedekho8f4a2b9c1d7e3f5a.txt" ||
    pathname.startsWith("/logo-")
  ) {
    return NextResponse.next();
  }

  const ip = getVisitorIp(req);
  const now = Date.now();
  const lowerPath = pathname.toLowerCase();

  // Check active ban first
  if (ip !== "unknown") {
    const existing = ipRateMap.get(ip);
    if (existing && existing.bannedUntil > now) {
      return deflectRequest(req, pathname, existing.strikes >= 2);
    }
  }

  // Immediately block & escalate hacking/scanner probes
  if (
    BLOCKED_SCANNER_PATHS.some((p) => lowerPath.startsWith(p)) ||
    HACKING_QUERY_RE.test(pathname + search)
  ) {
    const rec = ip !== "unknown" ? applyEscalatingBan(ip, now) : null;
    return deflectRequest(req, pathname, (rec?.strikes || 1) >= 2);
  }

  // Allow search engine & social preview crawlers on safe GET/HEAD public routes without rate-throttling
  const ua = req.headers.get("user-agent") || "";
  if (
    (req.method === "GET" || req.method === "HEAD") &&
    !pathname.startsWith("/api/admin") &&
    !pathname.startsWith("/sentu") &&
    SEARCH_CRAWLER_UA_RE.test(ua)
  ) {
    return nextWithSeoHeaders(req);
  }

  if (ip !== "unknown") {
    const record = ipRateMap.get(ip);

    if (!record || now - record.windowStart > WINDOW_MS) {
      ipRateMap.set(ip, {
        count: 1,
        windowStart: now,
        bannedUntil: 0,
        strikes: record?.strikes || 0,
        lastBanDurationMs: record?.lastBanDurationMs || 0,
      });
    } else {
      record.count += 1;
      if (record.count > MAX_REQUESTS_PER_WINDOW) {
        const updated = applyEscalatingBan(ip, now);
        return deflectRequest(req, pathname, updated.strikes >= 2);
      }
    }

    // Prevent unbounded memory growth
    if (ipRateMap.size > 5000) {
      for (const [k, v] of ipRateMap.entries()) {
        if (now - v.windowStart > STRIKE_MEMORY_MS && v.bannedUntil < now) {
          ipRateMap.delete(k);
        }
      }
    }
  }

  return nextWithSeoHeaders(req);
}

export const config = {
  matcher: [
    // Skip Next internals and static files (tourist photos, icons, llms.txt,
    // sitemap.xml, manifest/sw.js, ...): running middleware on every image
    // request burns edge invocations for zero benefit.
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|txt|xml|json|js|css|woff|woff2)$).*)",
  ],
};
