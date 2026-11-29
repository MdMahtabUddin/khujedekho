import { NextResponse } from "next/server";

const translationCache = new Map<string, string>();
const MAX_CACHE_SIZE = 8000;
const DELIM = "\n[[[KD_SEP]]]\n";

async function translateBatchBnToEn(texts: string[]): Promise<Record<string, string>> {
  const results: Record<string, string> = {};
  const uncached: string[] = [];

  for (const t of texts) {
    const hit = translationCache.get(t);
    if (hit) {
      results[t] = hit;
    } else {
      uncached.push(t);
    }
  }

  if (uncached.length === 0) return results;

  // Chunk into batches of 15 joined by delimiter so we make only 1-3 fast HTTP calls instead of 50
  const chunkSize = 15;
  for (let i = 0; i < uncached.length; i += chunkSize) {
    const chunk = uncached.slice(i, i + chunkSize);
    const joined = chunk.join(DELIM);

    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=bn&tl=en&dt=t&q=${encodeURIComponent(joined)}`;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);

      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data?.[0])) {
          const fullTranslated = data[0].map((part: any) => part?.[0] || "").join("");
          const parts = fullTranslated.split(/\[\[\[KD_SEP\]\]\]/i);

          if (parts.length === chunk.length) {
            chunk.forEach((orig, idx) => {
              const cleaned = (parts[idx] || "").trim();
              if (cleaned && cleaned !== orig) {
                if (translationCache.size > MAX_CACHE_SIZE) translationCache.clear();
                translationCache.set(orig, cleaned);
                results[orig] = cleaned;
              }
            });
            continue;
          }
        }
      }
    } catch {
      // Fall through to per-item fallback for this small chunk
    }

    // Fallback: translate individually if delimiter split didn't align
    await Promise.all(
      chunk.map(async (orig) => {
        try {
          const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=bn&tl=en&dt=t&q=${encodeURIComponent(orig)}`;
          const res = await fetch(url);
          if (!res.ok) return;
          const data = await res.json();
          if (Array.isArray(data?.[0])) {
            const cleaned = data[0].map((p: any) => p?.[0] || "").join("").trim();
            if (cleaned && cleaned !== orig) {
              if (translationCache.size > MAX_CACHE_SIZE) translationCache.clear();
              translationCache.set(orig, cleaned);
              results[orig] = cleaned;
            }
          }
        } catch {
          // ignore
        }
      })
    );
  }

  return results;
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const texts: string[] = Array.isArray(body?.texts)
      ? body.texts.filter((t: any) => typeof t === "string" && t.trim().length > 0 && t.length <= 500).slice(0, 60)
      : [];

    const translations = await translateBatchBnToEn(texts);
    return NextResponse.json({ success: true, translations });
  } catch {
    return NextResponse.json({ success: false, translations: {} }, { status: 500 });
  }
}
