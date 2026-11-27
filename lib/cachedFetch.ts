// lib/cachedFetch.ts - Client-side TTL cache to prevent per-click redundant API fetches
const memoryCache = new Map<string, { data: unknown; expiresAt: number }>();

export const TEN_MINUTES_MS = 10 * 60 * 1000;
export const ONE_HOUR_MS = 60 * 60 * 1000;

export async function cachedFetchJson<T = any>(
  url: string,
  ttlMs: number = ONE_HOUR_MS
): Promise<T> {
  const now = Date.now();
  const mem = memoryCache.get(url);
  if (mem && mem.expiresAt > now) {
    return mem.data as T;
  }

  if (typeof window !== "undefined") {
    try {
      const raw = window.sessionStorage.getItem(`kd_cache:${url}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.expiresAt > now && parsed.data !== undefined) {
          memoryCache.set(url, { data: parsed.data, expiresAt: parsed.expiresAt });
          return parsed.data as T;
        }
      }
    } catch {
      // ignore storage errors
    }
  }

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  const data = await res.json();
  const expiresAt = now + ttlMs;
  memoryCache.set(url, { data, expiresAt });

  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(
        `kd_cache:${url}`,
        JSON.stringify({ data, expiresAt })
      );
    } catch {
      // ignore quota errors
    }
  }

  return data as T;
}
