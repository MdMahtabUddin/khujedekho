// lib/recentlyViewed.ts — "সম্প্রতি দেখা" (recently viewed businesses)
// Stored only in the visitor's own browser (localStorage). No server data,
// no invented entries: the homepage strip renders only if the visitor has
// actually opened business pages on this device.

export interface RecentlyViewedItem {
  slug: string;
  name: string;
  banglaName?: string;
  categoryBn?: string;
  addressBn?: string;
  viewedAt: number;
}

const KEY = "khujedekho_recently_viewed";
const MAX = 8;

export function recordRecentlyViewed(item: Omit<RecentlyViewedItem, "viewedAt">) {
  try {
    const raw = localStorage.getItem(KEY);
    const list: RecentlyViewedItem[] = raw ? JSON.parse(raw) : [];
    const next = [
      { ...item, viewedAt: Date.now() },
      ...list.filter((x) => x.slug !== item.slug),
    ].slice(0, MAX);
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage unavailable (private mode etc.) — feature simply stays off
  }
}

export function getRecentlyViewed(): RecentlyViewedItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list.filter((x) => x && x.slug && x.name) : [];
  } catch {
    return [];
  }
}

export function clearRecentlyViewed() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
