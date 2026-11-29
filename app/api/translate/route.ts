import { NextResponse } from "next/server";

const translationCache = new Map<string, string>();
const MAX_CACHE_SIZE = 5000;

async function translateBnToEn(text: string): Promise<string> {
  const cached = translationCache.get(text);
  if (cached) return cached;

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=bn&tl=en&dt=t&q=${encodeURIComponent(text)}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);

    if (!res.ok) return text;
    const data = await res.json();
    if (Array.isArray(data?.[0])) {
      const translated = data[0].map((part: any) => part?.[0] || "").join("").trim();
      if (translated) {
        if (translationCache.size > MAX_CACHE_SIZE) {
          translationCache.clear();
        }
        translationCache.set(text, translated);
        return translated;
      }
    }
  } catch {
    // Fallback to original text on timeout/network error
  }
  return text;
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const texts: string[] = Array.isArray(body?.texts) ? body.texts.slice(0, 60) : [];
    const results: Record<string, string> = {};

    await Promise.all(
      texts.map(async (item) => {
        if (typeof item === "string" && item.trim().length > 0 && item.length <= 500) {
          results[item] = await translateBnToEn(item);
        }
      })
    );

    return NextResponse.json({ success: true, translations: results });
  } catch {
    return NextResponse.json({ success: false, translations: {} }, { status: 500 });
  }
}
