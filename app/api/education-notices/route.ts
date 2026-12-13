// app/api/education-notices/route.ts
// Real-Time Education Board & Ministry Live Notice Scraper with automated bpanel challenge solver and cache fallback

import { NextResponse } from "next/server";
import crypto from "crypto";

// Always run fresh: SSC/HSC result & board notices must show as soon as the
// source sites publish them. (Previously revalidate=3600 cached GET responses
// for up to an hour, so new notices lagged behind.)
export const dynamic = "force-dynamic";
export const revalidate = 0;

export interface EducationNoticeItem {
  id: string;
  source: string;
  sourceNameBn: string;
  sourceUrl: string;
  title: string;
  titleBn: string;
  publishDateBn: string;
  fileUrl: string;
  category: "hsc" | "ssc" | "admission" | "admin" | "general";
  isUrgent: boolean;
}

// Short in-memory cache (60-second TTL) — only to avoid hammering the
// government source sites on every page view. Manual refresh (?fresh=1)
// bypasses it, and the client polls every 60s, so a newly published notice
// appears within about a minute instead of up to 15 minutes / 1 hour.
let cachedNotices: EducationNoticeItem[] | null = null;
let cachedIncludesFallback = false;
let lastFetchTime = 0;
let inFlightScrape: Promise<{ notices: EducationNoticeItem[]; includesFallback: boolean }> | null = null;
const CACHE_TTL_MS = 60 * 1000;

// Curated authentic fallbacks in case network timeout
const FALLBACK_NOTICES: EducationNoticeItem[] = [
  {
    id: "fb-du-adm",
    source: "DU_EIS",
    sourceNameBn: "ঢাকা বিশ্ববিদ্যালয় কেন্দ্রীয় ভর্তি সেল",
    sourceUrl: "https://admission.eis.du.ac.bd",
    title: "Dhaka University Undergraduate Admission 2026-2027 Guidelines & Schedule",
    titleBn: "ঢাকা বিশ্ববিদ্যালয় ২০২৬-২০২৭ শিক্ষাবর্ষে ১ম বর্ষ স্নাতক (সম্মান) ভর্তি পরীক্ষা নির্দেশিকা ও আবেদন সময়সূচি",
    publishDateBn: "১২-১১-২০২৬",
    fileUrl: "https://admission.eis.du.ac.bd",
    category: "admission",
    isUrgent: true,
  },
  {
    id: "fb-buet-adm",
    source: "BUET",
    sourceNameBn: "বাংলাদেশ প্রকৌশল বিশ্ববিদ্যালয় (BUET)",
    sourceUrl: "https://www.buet.ac.bd",
    title: "BUET Undergraduate Admission 2026-2027 Prelim & Final Written Schedule",
    titleBn: "বুয়েট স্নাতক শ্রেণিতে ভর্তি পরীক্ষা ২০২৬-২০২৭: প্রাক-নির্বাচনী ও চূড়ান্ত লিখিত পরীক্ষার তারিখ ও নির্দেশিকা",
    publishDateBn: "১০-১১-২০২৬",
    fileUrl: "https://www.buet.ac.bd",
    category: "admission",
    isUrgent: true,
  },
  {
    id: "fb-med-adm",
    source: "DGME",
    sourceNameBn: "স্বাস্থ্য শিক্ষা অধিদপ্তর (DGME)",
    sourceUrl: "https://dgme.teletalk.com.bd",
    title: "Government & Private Medical College MBBS/BDS Admission 2026-2027",
    titleBn: "সরকারি ও বেসরকারি মেডিকেল কলেজ এমবিবিএস ও বিডিএস ভর্তি পরীক্ষা ২০২৬-২৭ সময়সূচি ও অনলাইনে আবেদন",
    publishDateBn: "০৮-১১-২০২৬",
    fileUrl: "https://dgme.teletalk.com.bd",
    category: "admission",
    isUrgent: true,
  },
  {
    id: "fb-gst-adm",
    source: "GST",
    sourceNameBn: "জিএসটি সমন্বিত ভর্তি কমিটি (২৪ বিশ্ববিদ্যালয়)",
    sourceUrl: "https://gstadmission.ac.bd",
    title: "GST 24 Public University Cluster Admission 2026-2027 Preparation Notice",
    titleBn: "জিএসটি (GST) সমন্বিত ২৪ পাবলিক বিশ্ববিদ্যালয় স্নাতক ভর্তি পরীক্ষা ২০২৬-২৭ প্রস্তুতি ও নির্দেশিকা",
    publishDateBn: "০৫-১১-২০২৬",
    fileUrl: "https://gstadmission.ac.bd",
    category: "admission",
    isUrgent: false,
  },
  {
    id: "fb-agri-adm",
    source: "AGRI_CLUSTER",
    sourceNameBn: "কেন্দ্রীয় কৃষি গুচ্ছ ভর্তি কমিটি (৯ বিশ্ববিদ্যালয়)",
    sourceUrl: "https://acas.edu.bd",
    title: "Agricultural University Cluster Admission 2026-2027 Notification",
    titleBn: "কৃষি বিজ্ঞান গুচ্ছভুক্ত ৯টি পাবলিক বিশ্ববিদ্যালয় সমন্বিত ভর্তি বিজ্ঞপ্তি ২০২৬-২৭",
    publishDateBn: "০১-১১-২০২৬",
    fileUrl: "https://acas.edu.bd",
    category: "admission",
    isUrgent: false,
  },
  {
    id: "fb-1",
    source: "SHED",
    sourceNameBn: "শিক্ষা মন্ত্রণালয় (মাধ্যমিক ও উচ্চ শিক্ষা বিভাগ)",
    sourceUrl: "https://shed.gov.bd",
    title: "HSC Examination 2026 Result & Re-scrutiny Guidelines",
    titleBn: "এইচএসসি ও সমমান পরীক্ষা ২০২৬-এর ফলাফল ও খাতা পুনর্নিরীক্ষণ আবেদন সংক্রান্ত বিজ্ঞপ্তি",
    publishDateBn: "৩১-১০-২০২৬",
    fileUrl: "https://rescrutiny.eduboardresults.gov.bd",
    category: "hsc",
    isUrgent: true,
  },
  {
    id: "fb-2",
    source: "SHED",
    sourceNameBn: "শিক্ষা মন্ত্রণালয় (SHED)",
    sourceUrl: "https://shed.gov.bd",
    title: "Government Secondary School Admission Policy 2027",
    titleBn: "সরকারি মাধ্যমিক বিদ্যালয়ে শিক্ষার্থী ভর্তির নীতিমালা-২০২৭",
    publishDateBn: "১৩-১০-২০২৬",
    fileUrl: "https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-shed/2026/9/13ba5bbe-c718-4d9f-8a52-802039335676.pdf",
    category: "admission",
    isUrgent: false,
  },
  {
    id: "fb-3",
    source: "DSHE",
    sourceNameBn: "মাধ্যমিক ও উচ্চশিক্ষা অধিদপ্তর (মাউশি)",
    sourceUrl: "https://dshe.gov.bd",
    title: "Textbook revision guideline for Grade 6 ICT",
    titleBn: "২০২৭ শিক্ষাবর্ষে মাধ্যমিক স্তরের ৬ষ্ঠ শ্রেণির 'তথ্য ও যোগাযোগ প্রযুক্তি' পাঠ্যপুস্তক সংক্রান্ত নির্দেশিকা",
    publishDateBn: "২৫-১০-২০২৬",
    fileUrl: "https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-dshe/2026/9/d4c078f8-0780-417e-b22d-7af3ea347e73.pdf",
    category: "general",
    isUrgent: false,
  },
  {
    id: "fb-4",
    source: "DHAKA_BOARD",
    sourceNameBn: "ঢাকা মাধ্যমিক ও উচ্চমাধ্যমিক শিক্ষা বোর্ড",
    sourceUrl: "https://dhakaeducationboard.gov.bd",
    title: "SSC Re-examination Final Result 2026",
    titleBn: "এসএসসি পরীক্ষা ২০২৬-এর উত্তরপত্র পুনর্নিরীক্ষণের চূড়ান্ত ফলাফল",
    publishDateBn: "২৮-০৯-২০২৬",
    fileUrl: "https://dhakaeducationboard.gov.bd/Sresc_result_final_ssc_2026.pdf",
    category: "ssc",
    isUrgent: false,
  },
];

async function bypassAndFetch(url: string, timeoutMs = 6000): Promise<string | null> {
  try {
    const res = await fetch(url, {
      cache: "no-store",
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) KhujeDekho/2.0" },
      signal: AbortSignal.timeout(timeoutMs),
    });
    const text = await res.text();
    const m = text.match(/var challenge = ({.*?});/);
    if (!m) return text;

    const challenge = JSON.parse(m[1]);
    const hash = crypto
      .createHash("sha256")
      .update("browser-proof:" + challenge.seed + ":" + challenge.salt)
      .digest("hex");
    const cookie = res.headers.get("set-cookie");
    const origin = new URL(url).origin;

    const vres = await fetch(origin + "/_challenge-verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookie || "",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) KhujeDekho/2.0",
      },
      body: JSON.stringify({ token: challenge.token, answer: "hash:" + hash }),
      signal: AbortSignal.timeout(4000),
    });
    const vcookie = vres.headers.get("set-cookie");

    const finalRes = await fetch(url, {
      cache: "no-store",
      headers: {
        Cookie: (cookie ? cookie + "; " : "") + (vcookie || ""),
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) KhujeDekho/2.0",
      },
      signal: AbortSignal.timeout(timeoutMs),
    });
    return await finalRes.text();
  } catch (err: any) {
    console.warn(`[EducationNotices] Failed to fetch ${url}:`, err.message);
    return null;
  }
}

function categorizeNotice(title: string): "hsc" | "ssc" | "admission" | "admin" | "general" {
  const t = title.toLowerCase();
  if (t.includes("এইচএসসি") || t.includes("hsc") || t.includes("আলিম")) return "hsc";
  if (t.includes("এসএসসি") || t.includes("ssc") || t.includes("দাখিল")) return "ssc";
  if (t.includes("ভর্তি") || t.includes("admission") || t.includes("একাদশ")) return "admission";
  if (t.includes("বিসিএস") || t.includes("নিয়োগ") || t.includes("পদায়ন") || t.includes("বদলি")) return "admin";
  return "general";
}

async function scrapeEducationNotices(): Promise<{ notices: EducationNoticeItem[]; includesFallback: boolean }> {
  const targets = [
    {
      source: "SHED",
      sourceNameBn: "মাধ্যমিক ও উচ্চ শিক্ষা বিভাগ (শিক্ষা মন্ত্রণালয়)",
      url: "https://shed.gov.bd/site/view/notices/%E0%A6%B8%E0%A6%B0%E0%A7%8D%E0%A6%AC%E0%A6%B6%E0%A7%87%E0%A6%B7-%E0%A6%A8%E0%A7%8B%E0%A6%9F%E0%A6%BF%E0%A6%B6",
    },
    {
      source: "DSHE",
      sourceNameBn: "মাধ্যমিক ও উচ্চশিক্ষা অধিদপ্তর (মাউশি)",
      url: "https://dshe.gov.bd/site/view/notices",
    },
  ];

  const scraped: EducationNoticeItem[] = [];

  for (const target of targets) {
    const html = await bypassAndFetch(target.url);
    if (!html) continue;

    const trMatches = html.match(/<tr[^>]*>([\s\S]*?)<\/tr>/gi) || [];
    for (const tr of trMatches) {
      const titleMatch = tr.match(/data-column=["']title["'][^>]*>([\s\S]*?)<\/td>/i);
      const dateMatch = tr.match(/data-column=["']publish_date["'][^>]*>([\s\S]*?)<\/td>/i);
      const fileMatch = tr.match(/href=["']([^"']+\.pdf)["']/i);
      const pageLink = tr.match(/href=["'](\/pages\/notices\/[^"']+)["']/i);

      if (titleMatch) {
        const titleText = titleMatch[1].replace(/<[^>]+>/g, "").replace(/&#39;/g, "'").replace(/&quot;/g, '"').trim();
        if (titleText.length > 3) {
          const fileUrl = fileMatch
            ? fileMatch[1]
            : pageLink
            ? new URL(target.url).origin + pageLink[1]
            : target.url;
          const dateText = dateMatch ? dateMatch[1].replace(/<[^>]+>/g, "").trim() : "সম্প্রতি";

          const category = categorizeNotice(titleText);
          const isUrgent = titleText.includes("জরুরি") || titleText.includes("ফলাফল") || titleText.includes("পুনর্নিরীক্ষণ");

          scraped.push({
            id: `notice-${scraped.length + 1}-${Date.now().toString(36)}`,
            source: target.source,
            sourceNameBn: target.sourceNameBn,
            sourceUrl: target.url,
            title: titleText,
            titleBn: titleText,
            publishDateBn: dateText,
            fileUrl,
            category,
            isUrgent,
          });
        }
      }
    }
  }

  // No hardcoded "pinned" notice: whatever the source sites publish is what
  // shows, in source order. Curated fallbacks are only appended when the
  // scrape returns almost nothing, and that is flagged to the client so the
  // UI can label it honestly instead of presenting it as live.
  let includesFallback = false;
  const combined = [...scraped];
  if (combined.length < 5) {
    combined.push(...FALLBACK_NOTICES);
    includesFallback = true;
  }

  // Deduplicate by title
  const seen = new Set<string>();
  const notices = combined.filter((item) => {
    if (seen.has(item.titleBn)) return false;
    seen.add(item.titleBn);
    return true;
  });
  return { notices, includesFallback };
}

const NO_STORE_HEADERS = { "Cache-Control": "no-store, max-age=0" };
// Normal polls are served from the shared CDN cache for 60s (same freshness
// as the in-memory TTL below) instead of invoking the function for every
// visitor every minute. ?fresh=1 (manual refresh) still bypasses everything.
const CDN_HEADERS = {
  "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
};

export async function GET(request: Request) {
  const now = Date.now();
  // Manual refresh from the UI passes ?fresh=1 to bypass the 60s cache.
  const forceFresh = new URL(request.url).searchParams.get("fresh") === "1";

  if (!forceFresh && cachedNotices && now - lastFetchTime < CACHE_TTL_MS) {
    return NextResponse.json(
      {
        success: true,
        source: "cache",
        fromCache: true,
        includesFallback: cachedIncludesFallback,
        lastSync: new Date(lastFetchTime).toISOString(),
        count: cachedNotices.length,
        notices: cachedNotices,
      },
      { headers: CDN_HEADERS }
    );
  }

  try {
    // Share one scrape between concurrent requests.
    if (!inFlightScrape) {
      inFlightScrape = scrapeEducationNotices().finally(() => {
        inFlightScrape = null;
      });
    }
    const { notices, includesFallback } = await inFlightScrape;
    cachedNotices = notices;
    cachedIncludesFallback = includesFallback;
    lastFetchTime = Date.now();

    return NextResponse.json(
      {
        success: true,
        source: "live",
        fromCache: false,
        includesFallback,
        lastSync: new Date(lastFetchTime).toISOString(),
        count: notices.length,
        notices,
      },
      { headers: forceFresh ? NO_STORE_HEADERS : CDN_HEADERS }
    );
  } catch (err: any) {
    console.error("[EducationNotices GET error]:", err);
    // Honest fallback: flagged as such, with the time of the last successful
    // scrape (or null if there never was one) — never dressed up as live.
    if (cachedNotices) {
      return NextResponse.json(
        {
          success: true,
          source: "cache",
          fromCache: true,
          stale: true,
          includesFallback: cachedIncludesFallback,
          lastSync: new Date(lastFetchTime).toISOString(),
          count: cachedNotices.length,
          notices: cachedNotices,
        },
        { headers: NO_STORE_HEADERS }
      );
    }
    return NextResponse.json(
      {
        success: true,
        source: "fallback",
        fromCache: true,
        fallback: true,
        includesFallback: true,
        lastSync: null,
        count: FALLBACK_NOTICES.length,
        notices: FALLBACK_NOTICES,
      },
      { headers: NO_STORE_HEADERS }
    );
  }
}
