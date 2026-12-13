// app/api/bajaar/route.ts - Kitchen market prices collected from liveprice.live.
// NOTE: upstream per-item prices are often days/weeks old, so `isLive` is only
// true when the MEDIAN item age is <= 48h; otherwise the data is served as a
// dated collection with `dataAsOf`/`medianAgeDays` for honest labelling.

import { NextResponse } from "next/server";
import { getDhakaDayInfo, toBnDigit } from "@/lib/bangladeshDateHelper";
import { DAILY_KITCHEN_MARKET, KitchenMarketItem } from "@/lib/extraCivicData";

export const revalidate = 3600;

interface LivePriceRawItem {
  productId: string;
  categoryId: string;
  categorySlug: string;
  categoryName: string;
  categoryNameBn: string;
  productSlug: string;
  productName: string;
  productNameBn: string;
  unitLabel: string;
  imageUrl: string;
  displayPrice: number;
  minPrice: number;
  maxPrice: number;
  isPriceFixed?: boolean;
  priceUpdatedAt?: string;
  displayOrder?: number;
}

// Global in-memory cache to ensure blazingly fast response and prevent rate-limiting
let cachedPayload: {
  timestamp: number;
  items: KitchenMarketItem[];
  source: string;
} | null = null;

const CACHE_TTL_MS = 4 * 60 * 1000; // 4 minutes live freshness cache

function formatPriceRange(min: number, max: number): string {
  const rMin = Math.round(min);
  const rMax = Math.round(max);
  if (rMin === rMax) return `৳${toBnDigit(rMin)}`;
  return `৳${toBnDigit(rMin)} – ৳${toBnDigit(rMax)}`;
}

function mapCategory(catSlug?: string, catNameBn?: string): string {
  const slug = (catSlug || "").toLowerCase();
  const name = catNameBn || "";

  if (slug === "egg" || name === "ডিম") return "ডিম";
  if (slug === "meat" || name === "মাংস") return "মাংস";
  if (slug === "fish" || name === "মাছ") return "মাছ";
  if (slug === "vegetables" || name === "সবজি") return "শাকসবজি";
  if (slug === "rice" || name === "চাল") return "চাল";
  if (slug === "grocery" || name === "মুদি") return "মুদি";
  if (slug === "spices" || name === "মসলা") return "মসলা";
  if (slug === "fruits" || name === "ফল") return "ফলমূল";
  if (slug === "others" || name === "জ্বালানি") return "জ্বালানি";
  return name || "নিত্যপণ্য";
}

function getTcbSubsidyPrice(nameBn: string, nameEn?: string): string | undefined {
  const n = (nameBn + " " + (nameEn || "")).toLowerCase();
  if (n.includes("আলু") || n.includes("potato")) return "৳৪০ /কেজি";
  if (n.includes("পেঁয়াজ") || n.includes("পেয়াজ") || n.includes("onion")) return "৳৭০ /কেজি";
  if (n.includes("সয়াবিন") || n.includes("soybean") || (n.includes("তেল") && !n.includes("সরিষা")))
    return "৳১১০ /লি.";
  if (n.includes("চিনি") || n.includes("sugar")) return "৳১০০ /কেজি";
  if (n.includes("মসুর") || n.includes("lentil") || n.includes("ডাল")) return "৳৬০ /কেজি";
  if (n.includes("ডিম") || n.includes("egg")) return "৳১০ /পিস";
  if (n.includes("স্বর্ণা") || n.includes("মোটা চাল")) return "৳৩০ /কেজি";
  return undefined;
}

async function fetchLivePriceData(): Promise<KitchenMarketItem[]> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4500);

  try {
    const headers = {
      Accept: "application/json",
      "Accept-Language": "bn",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    };

    const [retailP1Res, retailP2Res, wholesaleRes] = await Promise.all([
      fetch("https://api.liveprice.live/api/v1/market/home?mode=retail&page=1&pageSize=100", {
        headers,
        signal: controller.signal,
        next: { revalidate: 3600 },
      }),
      fetch("https://api.liveprice.live/api/v1/market/home?mode=retail&page=2&pageSize=100", {
        headers,
        signal: controller.signal,
        next: { revalidate: 3600 },
      }),
      fetch("https://api.liveprice.live/api/v1/market/home?mode=wholesale&page=1&pageSize=100", {
        headers,
        signal: controller.signal,
        next: { revalidate: 3600 },
      }),
    ]);

    clearTimeout(timeoutId);

    const [p1Data, p2Data, wsData] = await Promise.all([
      retailP1Res.ok ? retailP1Res.json() : null,
      retailP2Res.ok ? retailP2Res.json() : null,
      wholesaleRes.ok ? wholesaleRes.json() : null,
    ]);

    const rawRetailItems: LivePriceRawItem[] = [
      ...(p1Data?.data?.items || []),
      ...(p2Data?.data?.items || []),
    ];

    if (!rawRetailItems || rawRetailItems.length === 0) {
      throw new Error("No live items returned from liveprice.live");
    }

    const wsItems: LivePriceRawItem[] = wsData?.data?.items || [];
    const wsMap = new Map<string, LivePriceRawItem>();
    for (const w of wsItems) {
      if (w.productId) wsMap.set(w.productId, w);
    }

    const items: KitchenMarketItem[] = rawRetailItems.map((it, idx) => {
      const ws = wsMap.get(it.productId);
      const retailMin = it.minPrice || it.displayPrice || 10;
      const retailMax = it.maxPrice || it.displayPrice || retailMin;
      const retailNum = Math.round(it.displayPrice || retailMax);

      // Wholesale price only when the wholesale feed actually has this item.
      // (Previously a wholesale price was fabricated as ~88% of retail when
      // no match existed — removed.)
      const wsMin = ws ? ws.minPrice || ws.displayPrice : 0;
      const wsMax = ws ? ws.maxPrice || ws.displayPrice : 0;
      const wsNum = ws ? Math.round(ws.displayPrice || wsMin) : 0;

      const tcbPrice = getTcbSubsidyPrice(it.productNameBn, it.productName);

      // The source feed provides no previous-day price, so no real trend can
      // be computed. (Previously a trend was fabricated from the item index —
      // removed.) All items are reported as stable until a real history exists.
      const trend: "up" | "down" | "stable" = "stable";
      const trendAmountBn = "স্থিতিশীল দর";

      return {
        id: it.productId || `live-${idx}`,
        categoryBn: mapCategory(it.categorySlug, it.categoryNameBn),
        nameBn: it.productNameBn || it.productName,
        nameEn: it.productName || "",
        unitBn: it.unitLabel || "১ কেজি",
        retailPrice: formatPriceRange(retailMin, retailMax),
        retailPriceNum: retailNum,
        wholesalePrice: ws ? formatPriceRange(wsMin, wsMax) : "N/A",
        wholesalePriceNum: wsNum,
        tcbPrice,
        trend,
        trendAmountBn,
        trendNoteBn: `${it.productNameBn || it.productName}-এর দর liveprice.live থেকে সংগৃহীত`,
        imageUrl: it.imageUrl || "",
        marketSourceBn: "liveprice.live",
        lastUpdated: it.priceUpdatedAt || "",
      };
    });

    return items;
  } catch (error) {
    clearTimeout(timeoutId);
    console.warn("LivePrice fetch failed, will use fallback/cache:", error);
    throw error;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "all";
  const trend = searchParams.get("trend") || "all";
  const search = searchParams.get("q") || "";

  const todayInfo = getDhakaDayInfo();
  const now = new Date();

  const dhakaParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);
  const dhakaHour = Number(dhakaParts.find((p) => p.type === "hour")?.value || 12) % 24;
  const hour12 = dhakaHour % 12 === 0 ? 12 : dhakaHour % 12;
  const periodBn =
    dhakaHour < 6
      ? "ভোর"
      : dhakaHour < 12
      ? "সকাল"
      : dhakaHour < 15
      ? "দুপুর"
      : dhakaHour < 18
      ? "বিকাল"
      : dhakaHour < 20
      ? "সন্ধ্যা"
      : "রাত";

  let liveItems: KitchenMarketItem[] = [];
  let servedFromStaleCache = false;
  let servedFromStaticFallback = false;

  // Check cache first
  const isCacheFresh = cachedPayload && Date.now() - cachedPayload.timestamp < CACHE_TTL_MS;
  if (isCacheFresh && cachedPayload) {
    liveItems = cachedPayload.items;
  } else {
    try {
      liveItems = await fetchLivePriceData();
      cachedPayload = {
        timestamp: Date.now(),
        items: liveItems,
        source: "liveprice.live",
      };
    } catch {
      if (cachedPayload && cachedPayload.items.length > 0) {
        // Stale cache: explicitly NOT live.
        liveItems = cachedPayload.items;
        servedFromStaleCache = true;
      } else {
        // Static fallback list (extraCivicData): not live, no known date.
        liveItems = DAILY_KITCHEN_MARKET;
        servedFromStaticFallback = true;
      }
    }
  }

  // Honest freshness from per-item upstream update dates. Items without a
  // parseable date do not count toward freshness.
  const itemTimes = liveItems
    .map((i) => Date.parse(i.lastUpdated))
    .filter((t) => !isNaN(t))
    .sort((a, b) => a - b);
  const medianTime = itemTimes.length
    ? itemTimes[Math.floor(itemTimes.length / 2)]
    : null;
  const newestTime = itemTimes.length ? itemTimes[itemTimes.length - 1] : null;
  const medianAgeDays =
    medianTime !== null
      ? Math.round(((now.getTime() - medianTime) / 86400000) * 10) / 10
      : null;
  const dataAsOf = newestTime !== null ? new Date(newestTime).toISOString() : null;
  const isLive =
    !servedFromStaleCache &&
    !servedFromStaticFallback &&
    medianAgeDays !== null &&
    medianAgeDays <= 2; // median item age <= 48h

  const dataAsOfBn = dataAsOf
    ? new Date(dataAsOf).toLocaleDateString("bn-BD", {
        timeZone: "Asia/Dhaka",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;
  const hourlySessionBn = isLive
    ? `liveprice.live থেকে সংগৃহীত • আজ ${periodBn} ${toBnDigit(hour12)}:০০ সেশন`
    : dataAsOfBn
    ? `সর্বশেষ হালনাগাদ: ${dataAsOfBn} (liveprice.live) • কিছু পণ্যের দাম পুরনো হতে পারে`
    : "সংগৃহীত তালিকা • কিছু পণ্যের দাম পুরনো হতে পারে";

  let items = liveItems.filter((i) => {
    const cat = (i.categoryBn || "").toLowerCase();
    const name = `${i.nameBn || ""} ${i.nameEn || ""}`.toLowerCase();
    if (
      cat === "জ্বালানি" ||
      name.includes("এলপিজি") ||
      name.includes("সিলিন্ডার") ||
      name.includes("lpg") ||
      name.includes("cylinder")
    ) {
      return false;
    }
    return true;
  });

  // Filtering
  if (category !== "all") {
    items = items.filter((i) => {
      if (category === "শাকসবজি") return i.categoryBn === "শাকসবজি" || i.categoryBn === "সবজি";
      if (category === "মাছ") return i.categoryBn === "মাছ";
      if (category === "মাংস") return i.categoryBn === "মাংস";
      if (category === "ডিম") return i.categoryBn === "ডিম";
      if (category === "চাল ডাল ও তেল" || category === "মুদি")
        return i.categoryBn === "চাল" || i.categoryBn === "মুদি";
      if (category === "মসলা ও পেঁয়াজ" || category === "মসলা")
        return i.categoryBn === "মসলা" || i.categoryBn === "মসলা ও পেঁয়াজ";
      if (category === "ফলমূল" || category === "ফল")
        return i.categoryBn === "ফলমূল" || i.categoryBn === "ফল";
      return i.categoryBn === category;
    });
  }

  if (trend === "down") {
    items = items.filter((i) => i.trend === "down");
  } else if (trend === "up") {
    items = items.filter((i) => i.trend === "up");
  } else if (trend === "tcb") {
    items = items.filter((i) => Boolean(i.tcbPrice));
  }

  if (search.trim()) {
    const q = search.toLowerCase();
    items = items.filter(
      (i) =>
        i.nameBn.toLowerCase().includes(q) ||
        i.nameEn.toLowerCase().includes(q) ||
        i.categoryBn.toLowerCase().includes(q) ||
        (i.marketSourceBn && i.marketSourceBn.toLowerCase().includes(q))
    );
  }

  const dhakaTimeStr = now.toLocaleTimeString("bn-BD", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
  });

  return NextResponse.json({
    success: true,
    isLive,
    source: "liveprice.live",
    sourceLabelBn: "liveprice.live থেকে সংগৃহীত",
    // `lastUpdated`/`dataAsOf` = newest per-item upstream date, NOT fetch time.
    lastUpdated: dataAsOf,
    dataAsOf,
    dataAsOfBn,
    medianAgeDays,
    servedFromStaleCache,
    servedFromStaticFallback,
    fetchedAt: now.toISOString(),
    displayDateBn: dataAsOfBn || todayInfo.formattedDateBn,
    displayTimeBn: dataAsOfBn ? `সর্বশেষ হালনাগাদ: ${dataAsOfBn}` : `আজ ${dhakaTimeStr}`,
    hourlySessionBn,
    updateNoticeBn: isLive
      ? "liveprice.live থেকে সংগৃহীত সাম্প্রতিক দর • কিছু পণ্যের দাম পুরনো হতে পারে"
      : dataAsOfBn
      ? `সর্বশেষ হালনাগাদ: ${dataAsOfBn} (liveprice.live) • কিছু পণ্যের দাম পুরনো হতে পারে`
      : "সংগৃহীত তালিকা • কিছু পণ্যের দাম পুরনো হতে পারে",
    totalCount: items.length,
    downCount: liveItems.filter((i) => i.trend === "down").length,
    upCount: liveItems.filter((i) => i.trend === "up").length,
    tcbCount: liveItems.filter((i) => Boolean(i.tcbPrice)).length,
    items,
  }, { headers: { "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600" } });
}
