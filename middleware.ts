import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const WINDOW_MS = 10 * 1000; // 10 seconds sliding window
const MAX_REQUESTS_PER_WINDOW = 120; // >120 dynamic requests in 10s from 1 IP = DDoS/flood
const BAN_DURATION_MS = 5 * 60 * 1000; // 5-minute deflection

const ipRateMap = new Map<string, { count: number; windowStart: number; bannedUntil: number }>();

const BLOCKED_SCANNER_PATHS = [
  "/.env",
  "/.git",
  "/wp-login.php",
  "/wp-admin",
  "/xmlrpc.php",
  "/phpmyadmin",
];

function getVisitorIp(req: NextRequest): string {
  return (
    req.headers.get("cf-connecting-ip")?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Never intercept static assets, Next internals, or the deflection page itself
  if (
    pathname.startsWith("/_next") ||
    pathname === "/blocked" ||
    pathname === "/favicon.ico" ||
    pathname === "/manifest.json" ||
    pathname === "/sw.js" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname.startsWith("/logo-")
  ) {
    return NextResponse.next();
  }

  const lowerPath = pathname.toLowerCase();
  const deflectionTarget = process.env.DDOS_REDIRECT_URL || "/blocked";

  // Immediately deflect common vulnerability scanner probes
  if (BLOCKED_SCANNER_PATHS.some((p) => lowerPath.startsWith(p))) {
    const url = deflectionTarget.startsWith("http")
      ? new URL(deflectionTarget)
      : new URL("/blocked", req.url);
    return NextResponse.redirect(url, { status: 307 });
  }

  const ip = getVisitorIp(req);
  if (ip !== "unknown") {
    const now = Date.now();
    const record = ipRateMap.get(ip);

    if (record && record.bannedUntil > now) {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json(
          { error: "Too many requests. Temporary protection active." },
          { status: 429 }
        );
      }
      const url = deflectionTarget.startsWith("http")
        ? new URL(deflectionTarget)
        : new URL("/blocked", req.url);
      return NextResponse.redirect(url, { status: 307 });
    }

    if (!record || now - record.windowStart > WINDOW_MS) {
      ipRateMap.set(ip, { count: 1, windowStart: now, bannedUntil: 0 });
    } else {
      record.count += 1;
      if (record.count > MAX_REQUESTS_PER_WINDOW) {
        record.bannedUntil = now + BAN_DURATION_MS;
        if (pathname.startsWith("/api/")) {
          return NextResponse.json(
            { error: "Rate limit exceeded. Redirected by DDoS Shield." },
            { status: 429 }
          );
        }
        const url = deflectionTarget.startsWith("http")
          ? new URL(deflectionTarget)
          : new URL("/blocked", req.url);
        return NextResponse.redirect(url, { status: 307 });
      }
    }

    // Prevent unbounded memory growth
    if (ipRateMap.size > 5000) {
      for (const [k, v] of ipRateMap.entries()) {
        if (now - v.windowStart > BAN_DURATION_MS) {
          ipRateMap.delete(k);
        }
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
