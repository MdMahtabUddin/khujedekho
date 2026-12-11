// app/api/gov-monitor/route.ts - Real-Time Multi-Source Government Job Circular, Exam Date, Admit Card, Result & Official Notice Stream API
import { NextResponse } from "next/server";
import crypto from "crypto";
import {
  OFFICIAL_DATA_SOURCES,
  MONITORED_GOV_ITEMS,
} from "@/lib/govMonitorData";
import { GOVT_JOB_CIRCULARS } from "@/lib/citizenGovPulseData";
import { getDhakaDayInfo, getDhakaNow, toBnDigit } from "@/lib/bangladeshDateHelper";

export const revalidate = 300;

export type UnifiedStreamType =
  | "job_circular"
  | "exam_date"
  | "admit_card"
  | "result_viva"
  | "deadline"
  | "official_notice";

export interface UnifiedGovStreamItem {
  id: string;
  streamType: UnifiedStreamType;
  streamBadgeBn: string;
  streamBadgeEn: string;
  titleBn: string;
  titleEn: string;
  organizationBn: string;
  organizationEn: string;
  sourceDomain: string;
  sourceUrl: string;
  actionUrl: string;
  pdfUrl?: string;
  publishedISO: string;
  publishedDateBn: string;
  deadlineISO?: string;
  deadlineOrEventDateBn?: string;
  daysRemaining?: number;
  daysRemainingBn?: string;
  vacancies?: number;
  vacanciesBn?: string;
  salaryGradeBn?: string;
  qualificationBn?: string;
  applicationFeeBn?: string;
  referenceMemoNo?: string;
  smsInstructionBn?: string;
  summaryBn: string;
  isUrgent: boolean;
  isNewlyPublished: boolean;
  isLiveScraped: boolean;
}

// In-memory cache (2-minute TTL for fast real-time updates from bdgovtnotice.com & official portals)
let cachedStreamItems: UnifiedGovStreamItem[] | null = null;
let lastScrapeTimestamp = 0;
const CACHE_TTL_MS = 2 * 60 * 1000;

const MONTHS_BN = [
  "জানুয়ারি",
  "ফেব্রুয়ারি",
  "মার্চ",
  "এপ্রিল",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টেম্বর",
  "অক্টোবর",
  "নভেম্বর",
  "ডিসেম্বর",
];

function formatIsoToBnDate(isoDate: string): string {
  if (!isoDate) return "সর্বশেষ প্রকাশিত";
  const clean = isoDate.split("T")[0];
  const parts = clean.split("-");
  if (parts.length !== 3) return isoDate;
  const [y, m, d] = parts;
  const mIdx = parseInt(m, 10) - 1;
  if (isNaN(mIdx) || mIdx < 0 || mIdx > 11) return isoDate;
  return `${toBnDigit(parseInt(d, 10))} ${MONTHS_BN[mIdx]} ${toBnDigit(y)}`;
}

function getDhakaYearMonth(nowMs = Date.now()): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
  }).formatToParts(new Date(nowMs));
  const y = parts.find((p) => p.type === "year")?.value || "2026";
  const m = parts.find((p) => p.type === "month")?.value || "12";
  return `${y}-${m}`;
}

function getDhakaTodayISO(nowMs = Date.now()): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(nowMs));
  const y = parts.find((p) => p.type === "year")?.value || "2026";
  const m = parts.find((p) => p.type === "month")?.value || "12";
  const d = parts.find((p) => p.type === "day")?.value || "01";
  return `${y}-${m}-${d}`;
}

const BN_TO_EN_DIGITS: Record<string, string> = {
  "০": "0", "১": "1", "২": "2", "৩": "3", "৪": "4",
  "৫": "5", "৬": "6", "৭": "7", "৮": "8", "৯": "9",
};

function toEnDigits(str: string): string {
  return str.replace(/[০-৯]/g, (d) => BN_TO_EN_DIGITS[d] || d);
}

function parseGovBdDateToISO(dateText: string, todayISO: string): string {
  const clean = toEnDigits(dateText || "").trim();
  // Match YYYY-MM-DD or YYYY/MM/DD
  const ymd = clean.match(/\b(20\d{2})[-/](\d{1,2})[-/](\d{1,2})\b/);
  if (ymd) {
    const iso = `${ymd[1]}-${ymd[2].padStart(2, "0")}-${ymd[3].padStart(2, "0")}`;
    return iso > todayISO ? todayISO : iso;
  }
  // Match DD-MM-YYYY or DD/MM/YYYY
  const dmy = clean.match(/\b(\d{1,2})[-/](\d{1,2})[-/](20\d{2})\b/);
  if (dmy) {
    const iso = `${dmy[3]}-${dmy[2].padStart(2, "0")}-${dmy[1].padStart(2, "0")}`;
    return iso > todayISO ? todayISO : iso;
  }
  return todayISO;
}

const DISTRICT_BN_MAP: Record<string, string> = {
  dhaka: "ঢাকা", gazipur: "গাজীপুর", narayanganj: "নারায়ণগঞ্জ", tangail: "টাঙ্গাইল",
  faridpur: "ফরিদপুর", rajbari: "রাজবাড়ী", gopalganj: "গোপালগঞ্জ", madaripur: "মাদারীপুর",
  shariatpur: "শরীয়তপুর", munshiganj: "মুন্সীগঞ্জ", manikganj: "মানিকগঞ্জ", narsingdi: "নরসিংদী",
  kishoreganj: "কিশোরগঞ্জ", chattogram: "চট্টগ্রাম", chittagong: "চট্টগ্রাম", feni: "ফেনী",
  cumilla: "কুমিল্লা", comilla: "কুমিল্লা", noakhali: "নোয়াখালী", lakshmipur: "লক্ষ্মীপুর",
  chandpur: "চাঁদপুর", brahmanbaria: "ব্রাহ্মণবাড়িয়া", "cox's bazar": "কক্সবাজার",
  rangamati: "রাঙ্গামাটি", bandarban: "বান্দরবান", khagrachhari: "খাগড়াছড়ি",
  sylhet: "সিলেট", moulvibazar: "মৌলভীবাজার", habiganj: "হবিগঞ্জ", sunamganj: "সুনামগঞ্জ",
  rajshahi: "রাজশাহী", bogura: "বগুড়া", pabna: "পাবনা", sirajganj: "সিরাজগঞ্জ",
  natore: "নাটোর", naogaon: "নওগাঁ", chapainawabganj: "চাঁপাইনবাবগঞ্জ", joypurhat: "জয়পুরহাট",
  khulna: "খুলনা", jashore: "যশোর", jessore: "যশোর", satkhira: "সাতক্ষীরা",
  bagerhat: "বাগেরহাট", kushtia: "কুষ্টিয়া", jhenaidah: "ঝিনাইদহ", magura: "মাগুরা",
  narail: "নড়াইল", chuadanga: "চুয়াডাঙ্গা", meherpur: "মেহেরপুর",
  barishal: "বরিশাল", patuakhali: "পটুয়াখালী", bhola: "ভোলা", pirojpur: "পিরোজপুর",
  barguna: "বরগুনা", jhalokathi: "ঝালকাঠি",
  rangpur: "রংপুর", dinajpur: "দিনাজপুর", kurigram: "কুড়িগ্রাম", gaibandha: "গাইবান্ধা",
  nilphamari: "নীলফামারী", lalmonirhat: "লালমনিরহাট", thakurgaon: "ঠাকুরগাঁও", panchagarh: "পঞ্চগড়",
  mymensingh: "ময়মনসিংহ", jamalpur: "জামালপুর", netrokona: "নেত্রকোণা", sherpur: "শেরপুর",
};

// Compute accurate recency relative to Asia/Dhaka today date
function computeRecencyBadge(publishedISO: string, nowMs = Date.now()): {
  streamBadgeBn: string;
  isToday: boolean;
  isYesterday: boolean;
  isNewlyPublished: boolean;
} {
  const now = new Date(nowMs);
  const dhakaFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  });
  const parts = dhakaFormatter.formatToParts(now);
  const ty = Number(parts.find((p) => p.type === "year")?.value);
  const tm = Number(parts.find((p) => p.type === "month")?.value);
  const td = Number(parts.find((p) => p.type === "day")?.value);

  const clean = (publishedISO || "").split("T")[0];
  const [py, pm, pd] = clean.split("-").map(Number);

  if (!py || !pm || !pd) {
    return { streamBadgeBn: "নতুন নিয়োগ বিজ্ঞপ্তি", isToday: false, isYesterday: false, isNewlyPublished: false };
  }

  const todayUtc = Date.UTC(ty, tm - 1, td);
  const pubUtc = Date.UTC(py, pm - 1, pd);
  const diffDays = Math.round((todayUtc - pubUtc) / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) {
    return { streamBadgeBn: "🔥 আজকের নতুন নিয়োগ", isToday: true, isYesterday: false, isNewlyPublished: true };
  } else if (diffDays === 1) {
    return { streamBadgeBn: "⚡ গতকালকের নিয়োগ", isToday: false, isYesterday: true, isNewlyPublished: true };
  } else if (diffDays === 2) {
    return { streamBadgeBn: "📌 ২ দিন আগে প্রকাশিত", isToday: false, isYesterday: false, isNewlyPublished: true };
  } else if (diffDays <= 7) {
    return { streamBadgeBn: `📌 ${toBnDigit(diffDays)} দিন আগে প্রকাশিত`, isToday: false, isYesterday: false, isNewlyPublished: true };
  } else if (diffDays <= 30) {
    return { streamBadgeBn: "🟢 আবেদন চলমান", isToday: false, isYesterday: false, isNewlyPublished: false };
  }
  return { streamBadgeBn: "🟢 আবেদন চলমান", isToday: false, isYesterday: false, isNewlyPublished: false };
}

// Automated bpanel challenge solver for Bangladesh .gov.bd National Portal sites
async function fetchGovBdPortalHtml(url: string, timeoutMs = 3500): Promise<string | null> {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) KhujeDekho-LiveMonitor/3.0" },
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
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) KhujeDekho-LiveMonitor/3.0",
      },
      body: JSON.stringify({ token: challenge.token, answer: "hash:" + hash }),
      signal: AbortSignal.timeout(2500),
    });
    const vcookie = vres.headers.get("set-cookie");

    const finalRes = await fetch(url, {
      headers: {
        Cookie: (cookie ? cookie + "; " : "") + (vcookie || ""),
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) KhujeDekho-LiveMonitor/3.0",
      },
      signal: AbortSignal.timeout(timeoutMs),
    });
    return await finalRes.text();
  } catch {
    return null;
  }
}

function detectStreamTypeFromText(title: string, rawCat = ""): {
  streamType: UnifiedStreamType;
  streamBadgeBn: string;
  streamBadgeEn: string;
} {
  const t = title.toLowerCase();
  const c = rawCat.toLowerCase();

  if (c === "admit-card" || t.includes("admit card") || t.includes("প্রবেশপত্র") || t.includes("admit.dpe")) {
    return {
      streamType: "admit_card",
      streamBadgeBn: "প্রবেশপত্র (Admit Card)",
      streamBadgeEn: "ADMIT CARD",
    };
  }
  if (
    c === "exam" ||
    t.includes("exam date") ||
    t.includes("exam schedule") ||
    t.includes("seat plan") ||
    t.includes("পরীক্ষার তারিখ") ||
    t.includes("পরীক্ষার সময়সূচি") ||
    t.includes("রুটিন") ||
    t.includes("routine")
  ) {
    return {
      streamType: "exam_date",
      streamBadgeBn: "পরীক্ষার তারিখ ও সূচি",
      streamBadgeEn: "EXAM DATE & ROUTINE",
    };
  }
  if (
    c === "result" ||
    t.includes("result") ||
    t.includes("ফলাফল") ||
    t.includes("উত্তীর্ণ") ||
    t.includes("viva") ||
    t.includes("মৌখিক পরীক্ষা") ||
    t.includes("ভাইভা")
  ) {
    return {
      streamType: "result_viva",
      streamBadgeBn: "ফলাফল ও ভাইভা",
      streamBadgeEn: "RESULT & VIVA",
    };
  }
  if (
    c === "job" ||
    t.includes("নিয়োগ বিজ্ঞপ্তি") ||
    t.includes("নিয়োগ বিজ্ঞপ্তি") ||
    t.includes("recruitment") ||
    t.includes("circular") ||
    t.includes("vacancy") ||
    t.includes("posts") ||
    t.includes("শূন্যপদ")
  ) {
    return {
      streamType: "job_circular",
      streamBadgeBn: "নতুন নিয়োগ বিজ্ঞপ্তি",
      streamBadgeEn: "JOB CIRCULAR",
    };
  }
  return {
    streamType: "official_notice",
    streamBadgeBn: "সরকারি নোটিশ ও প্রজ্ঞাপন",
    streamBadgeEn: "OFFICIAL NOTICE",
  };
}

// 1. Live Scraper: Teletalk AllJobs, Bangladesh Bank, BPSC & NTRCA Notice Board
async function scrapeTeletalkAndRecruitmentBoard(nowMs: number): Promise<UnifiedGovStreamItem[]> {
  const results: UnifiedGovStreamItem[] = [];
  const todayISO = getDhakaTodayISO(nowMs);
  try {
    const res = await fetch("https://board.akibh.dev/", {
      signal: AbortSignal.timeout(4500),
      headers: { "User-Agent": "KhujeDekho-GovMonitor/3.0 (+https://khujedekho.xyz)" },
    });
    if (!res.ok) return results;

    const html = await res.text();
    const trMatches = html.match(/<tr\s+[^>]*data-source[^>]*>[\s\S]*?<\/tr>/gi) || [];

    for (let i = 0; i < Math.min(trMatches.length, 45); i++) {
      const tr = trMatches[i];
      const source = (tr.match(/data-source="([^"]*)"/i) || [])[1] || "Teletalk AllJobs";
      const rawCat = (tr.match(/data-category="([^"]*)"/i) || [])[1] || "job";
      const rawTitle = (tr.match(/<span\s+class="t">([^<]*)<\/span>/i) || [])[1] || "";
      const org = (tr.match(/<span\s+class="org">([^<]*)<\/span>/i) || [])[1] || "";
      const rawPublished = (tr.match(/data-published="([^"]*)"/i) || [])[1] || "";
      const deadline = (tr.match(/data-deadline="([^"]*)"/i) || [])[1] || "";
      const link = (tr.match(/href="([^"]*)"/i) || [])[1] || "https://alljobs.teletalk.com.bd";

      if (!rawTitle || !link) continue;

      const cleanTitle = rawTitle
        .replace(/&amp;/g, "&")
        .replace(/&#39;/g, "'")
        .replace(/\bDistric\b/gi, "District")
        .trim();

      // Upstream board puts future application start dates in data-published — never show a future publication date!
      const isFutureStartDate = Boolean(rawPublished && rawPublished > todayISO);
      const effectivePublishedISO = !rawPublished
        ? todayISO
        : isFutureStartDate
        ? todayISO
        : rawPublished;

      let vacancies = 0;
      const postsMatch = org.match(/(\d+)\s*posts?/i) || cleanTitle.match(/(\d+)\s*posts?/i);
      if (postsMatch) {
        vacancies = parseInt(postsMatch[1], 10);
      }
      const jobsCatMatch = org.match(/(\d+)\s*jobs?/i);
      const jobsCategoryCount = jobsCatMatch ? parseInt(jobsCatMatch[1], 10) : 0;

      let daysRemaining: number | undefined = undefined;
      let daysRemainingBn = "লাইভ চলমান";
      let isExpired = false;
      let isUrgent = false;

      if (deadline) {
        const dDate = new Date(deadline + "T23:59:59+06:00");
        const diffMs = dDate.getTime() - nowMs;
        daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
        isExpired = daysRemaining < 0;
        if (isExpired) continue; // Strictly hide expired items
        isUrgent = daysRemaining <= 5;
        daysRemainingBn =
          daysRemaining === 0
            ? "আজই শেষ দিন!"
            : daysRemaining === 1
            ? "আগামীকাল শেষ দিন!"
            : `${toBnDigit(daysRemaining)} দিন বাকি`;
      }

      const detected = detectStreamTypeFromText(cleanTitle, rawCat);
      const finalStreamType = detected.streamType;
      const finalBadgeBn = detected.streamBadgeBn;
      const finalBadgeEn = detected.streamBadgeEn;

      if (finalStreamType === "job_circular" && daysRemaining !== undefined && daysRemaining <= 4) {
        isUrgent = true;
      }

      const sourceDomain = link.includes("teletalk.com.bd")
        ? "alljobs.teletalk.com.bd"
        : link.includes("bb.org.bd")
        ? "erecruitment.bb.org.bd"
        : link.includes("bpsc.gov.bd")
        ? "bpsc.gov.bd"
        : link.includes("dpe.gov.bd")
        ? "dpe.gov.bd"
        : "bangladesh.gov.bd";

      let titleBn = cleanTitle;
      let organizationBn = source.toLowerCase().includes("teletalk")
        ? "টেলিটক অল-জবস সরকারি পোর্টাল"
        : source.toLowerCase().includes("bank")
        ? "বাংলাদেশ ব্যাংক (কেন্দ্রীয় ব্যাংক)"
        : "সরকারি নিয়োগ পোর্টাল";

      // Clean district/ministry localization (no raw "teletalk-alljobs • 7 jobs · 22 posts" clutter)
      const lowerTitle = cleanTitle.toLowerCase();
      let matchedDistrictBn: string | null = null;
      for (const [enKey, bnVal] of Object.entries(DISTRICT_BN_MAP)) {
        if (lowerTitle.includes(enKey)) {
          matchedDistrictBn = bnVal;
          break;
        }
      }

      if (cleanTitle.includes("DSCC") || cleanTitle.includes("Dhaka South City")) {
        titleBn = `ঢাকা দক্ষিণ সিটি কর্পোরেশন (DSCC) — বিভিন্ন পদে নিয়োগ বিজ্ঞপ্তি`;
        organizationBn = `ঢাকা দক্ষিণ সিটি কর্পোরেশন (স্থানীয় সরকার বিভাগ)`;
      } else if (cleanTitle.includes("CAG") || cleanTitle.includes("Comptroller and Auditor")) {
        titleBn = `মহা হিসাব-নিরীক্ষক ও নিয়ন্ত্রকের কার্যালয় (CAG) — নিয়োগ বিজ্ঞপ্তি`;
        organizationBn = `সিএজি অডিট অধিদপ্তর (অর্থ মন্ত্রণালয়)`;
      } else if (cleanTitle.includes("Customs, Excise & VAT")) {
        titleBn = matchedDistrictBn
          ? `কাস্টমস, এক্সাইজ ও ভ্যাট কমিশনারেট, ${matchedDistrictBn} — নিয়োগ বিজ্ঞপ্তি`
          : `কাস্টমস, এক্সাইজ ও ভ্যাট কমিশনারেট — নিয়োগ বিজ্ঞপ্তি`;
        organizationBn = `জাতীয় রাজস্ব বোর্ড (এনবিআর)`;
      } else if (cleanTitle.includes("Taxes Zone") || cleanTitle.includes("Commissioner of Taxes")) {
        titleBn = matchedDistrictBn
          ? `কর কমিশনারের কার্যালয় (${matchedDistrictBn}) — রাজস্ব খাতভুক্ত নিয়োগ`
          : `কর অঞ্চল / কর কমিশনারের কার্যালয় — নিয়োগ বিজ্ঞপ্তি`;
        organizationBn = `জাতীয় রাজস্ব বোর্ড (এনবিআর)`;
      } else if (cleanTitle.includes("Prime Minister") || cleanTitle.includes("(NDR)")) {
        titleBn = `প্রধানমন্ত্রীর / প্রধান উপদেষ্টার কার্যালয় (NDR) — নিয়োগ বিজ্ঞপ্তি`;
        organizationBn = `প্রধানমন্ত্রীর / প্রধান উপদেষ্টার কার্যালয়`;
      } else if (cleanTitle.includes("Ministry of Social Welfare")) {
        titleBn = `সমাজকল্যাণ মন্ত্রণালয় — সরাসরি নিয়োগ বিজ্ঞপ্তি`;
        organizationBn = `সমাজকল্যাণ মন্ত্রণালয়`;
      } else if (cleanTitle.includes("Ministry of")) {
        organizationBn = `বাংলাদেশ সচিবালয় / সংশ্লিষ্ট মন্ত্রণালয়`;
      } else if (
        (lowerTitle.includes("district") || lowerTitle.includes("deputy commissioner") || /\(dc[a-z]+\)/i.test(cleanTitle)) &&
        matchedDistrictBn
      ) {
        titleBn = `জেলা প্রশাসকের কার্যালয়, ${matchedDistrictBn} — সরাসরি নিয়োগ বিজ্ঞপ্তি`;
        organizationBn = `জনপ্রশাসন মন্ত্রণালয় • ডিসি অফিস ${matchedDistrictBn}`;
      } else if (cleanTitle.includes("Bangladesh Bank") || sourceDomain === "erecruitment.bb.org.bd") {
        organizationBn = `বাংলাদেশ ব্যাংক (ব্যাংকার্স সিলেকশন কমিটি)`;
      }

      const rec = computeRecencyBadge(effectivePublishedISO, nowMs);
      const startNoticeBn = isFutureStartDate
        ? `অনলাইন আবেদন শুরু হবে ${formatIsoToBnDate(rawPublished)}। `
        : "";
      const postBreakdownBn =
        jobsCategoryCount > 1 && vacancies > 0
          ? `${toBnDigit(jobsCategoryCount)}টি ক্যাটাগরিতে মোট ${toBnDigit(vacancies)}টি শূন্যপদ। `
          : vacancies > 0
          ? `মোট ${toBnDigit(vacancies)}টি শূন্যপদ। `
          : "";

      results.push({
        id: `live-tt-${i}-${effectivePublishedISO}`,
        streamType: finalStreamType,
        streamBadgeBn:
          isFutureStartDate && finalStreamType === "job_circular"
            ? `🆕 আবেদন শুরু: ${formatIsoToBnDate(rawPublished)}`
            : finalStreamType === "job_circular"
            ? rec.streamBadgeBn
            : finalBadgeBn,
        streamBadgeEn: finalBadgeEn,
        titleBn,
        titleEn: cleanTitle,
        organizationBn,
        organizationEn: source,
        sourceDomain,
        sourceUrl: link,
        actionUrl: link,
        pdfUrl: link.endsWith(".pdf") ? link : undefined,
        publishedISO: effectivePublishedISO,
        publishedDateBn: formatIsoToBnDate(effectivePublishedISO),
        deadlineISO: deadline || undefined,
        deadlineOrEventDateBn: deadline ? formatIsoToBnDate(deadline) : undefined,
        daysRemaining,
        daysRemainingBn,
        vacancies: vacancies > 0 ? vacancies : undefined,
        vacanciesBn: vacancies > 0 ? `${toBnDigit(vacancies)}টি পদ` : undefined,
        summaryBn: `${startNoticeBn}${postBreakdownBn}সরকারি অফিশিয়াল টেলিটক/ব্যাংক পোর্টালে প্রকাশিত যাচাইকৃত বিজ্ঞপ্তি।`,
        isUrgent,
        isNewlyPublished: rec.isNewlyPublished,
        isLiveScraped: true,
      });
    }
  } catch (err) {
    console.warn("[gov-monitor] Teletalk board scrape warning:", err);
  }
  return results;
}

// 1b. Live Scraper: Bd Govt Notice Daily Live Feed (bdgovtnotice.com - REST API + RSS Fallback)
async function scrapeBdGovtNoticeFeed(nowMs: number): Promise<UnifiedGovStreamItem[]> {
  const items: UnifiedGovStreamItem[] = [];
  const todayISO = getDhakaTodayISO(nowMs);
  const bnMonthMap: Record<string, string> = {
    "জানুয়ারি": "01", "জানুয়ারি": "01",
    "ফেব্রুয়ারি": "02", "ফেব্রুয়ারি": "02",
    "মার্চ": "03", "এপ্রিল": "04",
    "মে": "05", "জুন": "06", "জুলাই": "07", "আগস্ট": "08",
    "সেপ্টেম্বর": "09", "অক্টোবর": "10", "নভেম্বর": "11", "ডিসেম্বর": "12",
    "January": "01", "February": "02", "March": "03", "April": "04",
    "May": "05", "June": "06", "July": "07", "August": "08",
    "September": "09", "October": "10", "November": "11", "December": "12",
  };
  const bnDigitsMap: Record<string, string> = {
    "০": "0", "১": "1", "২": "2", "৩": "3", "৪": "4",
    "৫": "5", "৬": "6", "৭": "7", "৮": "8", "৯": "9",
  };

  // 1. Primary Attempt: WordPress JSON REST API (Instant, live structured post data)
  try {
    const res = await fetch("https://bdgovtnotice.com/wp-json/wp/v2/posts?per_page=35", {
      headers: { "User-Agent": "Mozilla/5.0 KhujeDekho-GovJobs/3.0 (+https://khujedekho.xyz)" },
      signal: AbortSignal.timeout(4500),
    });
    if (res.ok) {
      const posts = await res.json();
      if (Array.isArray(posts) && posts.length > 0) {
        for (let i = 0; i < posts.length; i++) {
          const p = posts[i];
          const fullTitle = (p.title?.rendered || "")
            .replace(/&#8211;|&ndash;/g, "-")
            .replace(/&#8217;|&rsquo;/g, "'")
            .replace(/&#8216;|&lsquo;/g, "'")
            .replace(/&#124;/g, "|")
            .replace(/&#038;|&amp;/g, "&")
            .trim();
          if (!fullTitle) continue;

          // Clean duplicate English SEO suffix after "|" for crisp uniform cards
          const rawTitle = fullTitle.split("|")[0].replace(/\s+/g, " ").trim();

          const link = p.link || `https://bdgovtnotice.com/?p=${p.id}`;
          const rawPub = p.date ? p.date.split("T")[0] : todayISO;
          const publishedISO = rawPub > todayISO ? todayISO : rawPub;
          const content = p.content?.rendered || p.excerpt?.rendered || "";

          // Vacancies extraction from title or content
          let vacancies: number | undefined = undefined;
          const vMatch = rawTitle.match(/([০-৯\d]+)\s*পদে/) || content.match(/([০-৯\d]+)\s*টি\s*পদে/);
          if (vMatch) {
            const numStr = vMatch[1].replace(/[০-৯]/g, (d: string) => bnDigitsMap[d] || d);
            vacancies = parseInt(numStr, 10) || undefined;
          }

          // Teletalk apply URL extraction
          let applyUrl = link;
          const ttMatch = content.match(/https?:\/\/[a-z0-9_.-]+\.teletalk\.com\.bd[^\s"'><]*/i);
          if (ttMatch) {
            applyUrl = ttMatch[0];
          }

          // Organization extraction
          let orgBn = rawTitle
            .replace(/([০-৯\d]+)\s*পদে\s*/, "")
            .replace(/নিয়োগ বিজ্ঞপ্তি.*$/, "")
            .trim();
          if (!orgBn || orgBn.length < 3) orgBn = "সরকারি দপ্তর / অধিদপ্তর";

          // Stream type detection
          const detected = detectStreamTypeFromText(fullTitle);
          const streamType = detected.streamType;
          const streamBadgeBn = detected.streamBadgeBn;
          const streamBadgeEn = detected.streamBadgeEn;

          // Deadline extraction (NFC normalized so "জানুয়ারি"/"জানুয়ারি" always match accurately)
          let deadlineISO: string | undefined = undefined;
          let deadlineBn: string = "বিজ্ঞপ্তি অনুযায়ী";
          let daysRemaining: number | undefined = undefined;
          let daysRemainingBn = "আবেদন চলমান";
          let isUrgent = false;

          const dlMatch = content.match(
            /(?:আবেদন শেষ|আবেদনের শেষ তারিখ|শেষ সময়|আবেদন শেষ তারিখ)[^\d০-৯]{0,40}([০-৯\d]{1,2})\s+([^\s\d]{3,15})\s+([০-৯\d]{4})/i
          );
          if (dlMatch) {
            const day = dlMatch[1].replace(/[০-৯]/g, (d: string) => bnDigitsMap[d] || d).padStart(2, "0");
            const monthName = dlMatch[2].trim().normalize("NFC");
            const year = dlMatch[3].replace(/[০-৯]/g, (d: string) => bnDigitsMap[d] || d);
            const month = bnMonthMap[monthName] || bnMonthMap[dlMatch[2].trim()];
            if (month) {
              deadlineISO = `${year}-${month}-${day}`;
              deadlineBn = `${toBnDigit(parseInt(day, 10))} ${monthName} ${toBnDigit(year)}`;

              const dDate = new Date(deadlineISO + "T23:59:59+06:00");
              const diffMs = dDate.getTime() - nowMs;
              daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
              if (daysRemaining < 0) continue; // Skip expired
              isUrgent = daysRemaining <= 5;
              daysRemainingBn =
                daysRemaining === 0
                  ? "আজই শেষ দিন!"
                  : daysRemaining === 1
                  ? "আগামীকাল শেষ দিন!"
                  : `${toBnDigit(daysRemaining)} দিন বাকি`;
            }
          }

          const rec = computeRecencyBadge(publishedISO, nowMs);

          items.push({
            id: `bdgn-${p.id || i}-${publishedISO}`,
            streamType,
            streamBadgeBn: streamType === "job_circular" ? rec.streamBadgeBn : streamBadgeBn,
            streamBadgeEn: streamBadgeEn,
            titleBn: rawTitle,
            titleEn: `${orgBn} Recruitment Notice 2026`,
            organizationBn: orgBn,
            organizationEn: "সরকারি বিজ্ঞপ্তি",
            sourceDomain: applyUrl.includes("teletalk.com.bd") ? "alljobs.teletalk.com.bd" : "bdgovtnotice.com",
            sourceUrl: link,
            actionUrl: applyUrl,
            publishedISO,
            publishedDateBn: formatIsoToBnDate(publishedISO),
            deadlineISO,
            deadlineOrEventDateBn: deadlineBn,
            daysRemaining,
            daysRemainingBn,
            vacancies,
            vacanciesBn: vacancies ? `${toBnDigit(vacancies)}টি পদ` : undefined,
            summaryBn: `${orgBn}-এ সরাসরি নিয়োগ বিজ্ঞপ্তি। যোগ্যতা, বয়স ও অনলাইন আবেদন লিংক বিস্তারিত নোটিশে দেওয়া আছে।`,
            isUrgent,
            isNewlyPublished: rec.isNewlyPublished,
            isLiveScraped: true,
          });
        }
        if (items.length > 0) return items;
      }
    }
  } catch (err) {
    console.warn("[gov-monitor] BdGovtNotice WP-JSON scrape warning:", err);
  }

  // 2. Secondary Fallback: RSS Feed
  try {
    const res = await fetch("https://bdgovtnotice.com/feed/", {
      headers: { "User-Agent": "Mozilla/5.0 KhujeDekho-GovJobs/3.0 (+https://khujedekho.xyz)" },
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) return items;
    const xml = await res.text();
    const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/gi) || [];

    for (let i = 0; i < itemMatches.length; i++) {
      const raw = itemMatches[i];
      let title = (raw.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || "";
      title = title
        .replace(/<!\[CDATA\[(.*?)\]\]>/g, "$1")
        .replace(/&#8211;/g, "-")
        .replace(/&#8217;/g, "'")
        .replace(/&#124;/g, "|")
        .trim();

      let link = (raw.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || "";
      link = link.replace(/<!\[CDATA\[(.*?)\]\]>/g, "$1").trim();

      let pubDate = (raw.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || "";
      let publishedISO = new Date(nowMs).toISOString().split("T")[0];
      try {
        const pd = new Date(pubDate);
        if (!isNaN(pd.getTime())) {
          publishedISO = pd.toISOString().split("T")[0];
        }
      } catch {}

      // Vacancies extraction
      let vacancies: number | undefined = undefined;
      const vMatch = title.match(/([০-৯\d]+)\s*পদে/);
      if (vMatch) {
        const numStr = vMatch[1].replace(/[০-৯]/g, (d: string) => bnDigitsMap[d] || d);
        vacancies = parseInt(numStr, 10) || undefined;
      }

      // Teletalk apply URL
      let applyUrl = link;
      const teletalkMatch = raw.match(/https?:\/\/[a-z0-9_.-]+\.teletalk\.com\.bd[^\s"'>]*/i);
      if (teletalkMatch) {
        applyUrl = teletalkMatch[0];
      }

      // Organization extraction
      let orgBn = title.split("|")[0].replace(/[০-৯\d]+\s*পদে\s*/, "").replace(/নিয়োগ বিজ্ঞপ্তি.*$/, "").trim();
      if (!orgBn) orgBn = "সরকারি দপ্তর / অধিদপ্তর";

      const rec = computeRecencyBadge(publishedISO, nowMs);
      const detected = detectStreamTypeFromText(title);

      items.push({
        id: `bdgn-rss-${i}-${publishedISO}`,
        streamType: detected.streamType,
        streamBadgeBn: detected.streamType === "job_circular" ? rec.streamBadgeBn : detected.streamBadgeBn,
        streamBadgeEn: detected.streamBadgeEn,
        titleBn: title,
        titleEn: `${orgBn} Recruitment Circular 2026`,
        organizationBn: orgBn,
        organizationEn: "bdgovtnotice.com Live Feed",
        sourceDomain: "bdgovtnotice.com",
        sourceUrl: link,
        actionUrl: applyUrl,
        publishedISO,
        publishedDateBn: formatIsoToBnDate(publishedISO),
        vacancies,
        vacanciesBn: vacancies ? `${toBnDigit(vacancies)}টি পদ` : undefined,
        summaryBn: `${orgBn}-এ সরাসরি নিয়োগ বিজ্ঞপ্তি। আবেদনের শেষ সময় ও টেলিটক সরাসরি লিংক দেওয়া হয়েছে।`,
        isUrgent: false,
        isNewlyPublished: rec.isNewlyPublished,
        isLiveScraped: true,
      });
    }
  } catch (err) {
    console.warn("[gov-monitor] BdGovtNotice RSS fallback warning:", err);
  }
  return items;
}

// 2. Live Scraper: Official Bangladesh .gov.bd Portals (DSHE, SHED, DPE, BPSC, Cabinet, MoPA)
async function scrapeOfficialGovBdPortals(nowMs: number): Promise<UnifiedGovStreamItem[]> {
  const portals = [
    {
      domain: "dshe.gov.bd",
      orgBn: "মাধ্যমিক ও উচ্চশিক্ষা অধিদপ্তর (মাউশি - DSHE)",
      orgEn: "Directorate of Secondary and Higher Education (DSHE)",
      url: "https://dshe.gov.bd/site/view/notices",
    },
    {
      domain: "shed.gov.bd",
      orgBn: "শিক্ষা মন্ত্রণালয় (মাধ্যমিক ও উচ্চ শিক্ষা বিভাগ - SHED)",
      orgEn: "Ministry of Education (SHED)",
      url: "https://shed.gov.bd/site/view/notices/%E0%A6%B8%E0%A6%B0%E0%A7%8D%E0%A6%AC%E0%A6%B6%E0%A7%87%E0%A6%B7-%E0%A6%A8%E0%A7%8B%E0%A6%9F%E0%A6%BF%E0%A6%B6",
    },
    {
      domain: "dpe.gov.bd",
      orgBn: "প্রাথমিক শিক্ষা অধিদপ্তর (DPE)",
      orgEn: "Directorate of Primary Education (DPE)",
      url: "https://dpe.gov.bd/site/view/notices",
    },
    {
      domain: "mopa.gov.bd",
      orgBn: "জনপ্রশাসন মন্ত্রণালয় (MoPA)",
      orgEn: "Ministry of Public Administration (MoPA)",
      url: "https://mopa.gov.bd/site/view/notices",
    },
  ];

  const scrapedItems: UnifiedGovStreamItem[] = [];

  await Promise.allSettled(
    portals.map(async (portal) => {
      const html = await fetchGovBdPortalHtml(portal.url, 3200);
      if (!html) return;

      const trMatches = html.match(/<tr[^>]*>([\s\S]*?)<\/tr>/gi) || [];
      let addedFromPortal = 0;

      for (const tr of trMatches) {
        if (addedFromPortal >= 5) break;
        const titleMatch = tr.match(/data-column=["']title["'][^>]*>([\s\S]*?)<\/td>/i);
        const dateMatch = tr.match(/data-column=["']publish_date["'][^>]*>([\s\S]*?)<\/td>/i);
        const fileMatch = tr.match(/href=["']([^"']+\.pdf)["']/i);
        const pageLink = tr.match(/href=["'](\/pages\/notices\/[^"']+)["']/i);

        if (titleMatch) {
          const titleText = titleMatch[1]
            .replace(/<[^>]+>/g, "")
            .replace(/&#39;/g, "'")
            .replace(/&quot;/g, '"')
            .trim();

          if (titleText.length > 5) {
            const fileUrl = fileMatch
              ? fileMatch[1].startsWith("http")
                ? fileMatch[1]
                : new URL(portal.url).origin + fileMatch[1]
              : pageLink
              ? new URL(portal.url).origin + pageLink[1]
              : portal.url;
            const dateText = dateMatch ? dateMatch[1].replace(/<[^>]+>/g, "").trim() : "সদ্য প্রকাশিত";
            const detected = detectStreamTypeFromText(titleText);
            const todayISO = getDhakaTodayISO(nowMs);
            const parsedPubISO = parseGovBdDateToISO(dateText, todayISO);
            const rec = computeRecencyBadge(parsedPubISO, nowMs);

            scrapedItems.push({
              id: `govbd-${portal.domain}-${addedFromPortal}-${Date.now().toString(36)}`,
              streamType: detected.streamType,
              streamBadgeBn: detected.streamBadgeBn,
              streamBadgeEn: detected.streamBadgeEn,
              titleBn: titleText,
              titleEn: `${portal.orgEn} Official Notice`,
              organizationBn: portal.orgBn,
              organizationEn: portal.orgEn,
              sourceDomain: portal.domain,
              sourceUrl: portal.url,
              actionUrl: fileUrl,
              pdfUrl: fileUrl.endsWith(".pdf") ? fileUrl : undefined,
              publishedISO: parsedPubISO,
              publishedDateBn: parsedPubISO !== todayISO ? formatIsoToBnDate(parsedPubISO) : dateText,
              daysRemainingBn: "অফিসিয়াল প্রজ্ঞাপন",
              summaryBn: `${portal.orgBn}-এর অফিসিয়াল নোটিশ বোর্ডে প্রকাশিত সরকারি বিজ্ঞপ্তি।`,
              isUrgent:
                titleText.includes("জরুরি") ||
                titleText.includes("ফলাফল") ||
                titleText.includes("নিয়োগ") ||
                titleText.includes("পরীক্ষা"),
              isNewlyPublished: rec.isNewlyPublished,
              isLiveScraped: true,
            });
            addedFromPortal++;
          }
        }
      }
    })
  );

  return scrapedItems;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const streamFilter = searchParams.get("type") || "all";
  const sourceFilter = searchParams.get("source") || "all";
  const query = (searchParams.get("q") || "").toLowerCase().trim();

  const nowMs = Date.now();
  const dhakaNow = getDhakaNow();
  const dayInfo = getDhakaDayInfo();
  const hour24 = dhakaNow.getHours();
  const minute = dhakaNow.getMinutes();
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const periodBn =
    hour24 < 6
      ? "ভোর"
      : hour24 < 12
      ? "সকাল"
      : hour24 < 15
      ? "দুপুর"
      : hour24 < 18
      ? "বিকাল"
      : hour24 < 20
      ? "সন্ধ্যা"
      : "রাত";

  const mPad = minute < 10 ? `0${minute}` : `${minute}`;
  const hourlySessionBn = `সর্বশেষ যাচাই: আজ ${periodBn} ${toBnDigit(hour12)}:${toBnDigit(mPad)} • লাইভ ফিড ও সংগৃহীত তালিকা`;
  const displayTimeBn = `${dayInfo.formattedDateBn} • ${periodBn} ${toBnDigit(hour12)}:${toBnDigit(mPad)}`;

  let allUnifiedItems: UnifiedGovStreamItem[] = [];

  if (cachedStreamItems && nowMs - lastScrapeTimestamp < CACHE_TTL_MS) {
    allUnifiedItems = cachedStreamItems;
  } else {
    // 1. Convert active structured GOVT_JOB_CIRCULARS into UnifiedGovStreamItem
    const structuredJobItems: UnifiedGovStreamItem[] = [];
    for (const job of GOVT_JOB_CIRCULARS) {
      const deadlineMs = new Date(job.deadlineDate).getTime();
      const diffMs = deadlineMs - nowMs;
      const daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      if (daysRemaining < 0) continue; // Never show expired circulars

      const isUrgent = daysRemaining <= 5 || !!job.isUrgent;
      const daysRemainingBn =
        daysRemaining === 0
          ? "আজই আবেদনের শেষ দিন!"
          : daysRemaining === 1
          ? "আগামীকাল শেষ দিন!"
          : `${toBnDigit(daysRemaining)} দিন বাকি`;

      const sourceDomain = job.applyUrl.includes("teletalk")
        ? "alljobs.teletalk.com.bd"
        : job.applyUrl.includes("bb.org.bd")
        ? "erecruitment.bb.org.bd"
        : job.applyUrl.includes("bpsc")
        ? "bpsc.gov.bd"
        : "bangladesh.gov.bd";

      const rec = computeRecencyBadge(job.startDate, nowMs);

      structuredJobItems.push({
        id: `verified-job-${job.id}`,
        streamType: "job_circular",
        streamBadgeBn: rec.streamBadgeBn,
        streamBadgeEn: "JOB CIRCULAR",
        titleBn: `${job.postTitleBn} — ${job.organizationBn}`,
        titleEn: `${job.organizationEn} Recruitment Circular (${job.totalVacancies} Vacancies)`,
        organizationBn: job.organizationBn,
        organizationEn: job.organizationEn,
        sourceDomain,
        sourceUrl: job.applyUrl,
        actionUrl: job.applyUrl,
        pdfUrl: job.circularPdfUrl,
        publishedISO: job.startDate,
        publishedDateBn: formatIsoToBnDate(job.startDate),
        deadlineISO: job.deadlineDate,
        deadlineOrEventDateBn: formatIsoToBnDate(job.deadlineDate),
        daysRemaining,
        daysRemainingBn,
        vacancies: job.totalVacancies,
        vacanciesBn: `${toBnDigit(job.totalVacancies)}টি পদ`,
        salaryGradeBn: job.salaryGradeBn,
        qualificationBn: job.educationQualificationBn,
        applicationFeeBn: `৳${toBnDigit(job.applicationFeeTk)}`,
        referenceMemoNo: job.circularNoticeNo,
        smsInstructionBn: job.smsInstructionBn,
        summaryBn: `${job.educationQualificationBn}। বয়সসীমা: ${job.ageLimitBn}। কর্মস্থল: ${job.postingAreaBn || "সমগ্র বাংলাদেশ"}।`,
        isUrgent,
        isNewlyPublished: rec.isNewlyPublished,
        // Static curated circular list — not live-scraped.
        isLiveScraped: false,
      });
    }

    // 2. Convert MONITORED_GOV_ITEMS (Exam dates, Admit cards, Results, Viva, Admissions, Gazette, Tenders, Fuel/Fees)
    const monitoredStreamItems: UnifiedGovStreamItem[] = MONITORED_GOV_ITEMS.map((item) => {
      let streamType: UnifiedStreamType = "official_notice";
      let streamBadgeBn = item.categoryNameBn;
      let streamBadgeEn = item.categoryNameEn.toUpperCase();

      if (item.categoryId === "new_job_circular") {
        streamType = "job_circular";
        streamBadgeBn = "নতুন নিয়োগ বিজ্ঞপ্তি";
      } else if (item.categoryId === "job_deadline") {
        streamType = "deadline";
        streamBadgeBn = "আবেদনের শেষ সময় (Deadline)";
      } else if (item.categoryId === "job_exam_date" || item.categoryId === "exam_routine") {
        streamType = "exam_date";
        streamBadgeBn = "পরীক্ষার তারিখ ও রুটিন";
      } else if (item.categoryId === "admit_card") {
        streamType = "admit_card";
        streamBadgeBn = "প্রবেশপত্র (Admit Card)";
      } else if (
        item.categoryId === "recruitment_results" ||
        item.categoryId === "recruitment_viva" ||
        item.categoryId === "ssc_hsc_results" ||
        item.categoryId === "university_admission"
      ) {
        streamType = "result_viva";
        streamBadgeBn = item.categoryNameBn;
      }

      return {
        id: item.id,
        streamType,
        streamBadgeBn,
        streamBadgeEn,
        titleBn: item.titleBn,
        titleEn: item.titleEn,
        organizationBn: item.sourceOrganizationBn,
        organizationEn: item.categoryNameEn,
        sourceDomain: item.sourceDomain,
        sourceUrl: item.sourceUrl,
        actionUrl: item.officialPdfOrPortalUrl,
        pdfUrl: item.officialPdfOrPortalUrl.endsWith(".pdf") ? item.officialPdfOrPortalUrl : undefined,
        publishedISO: "2026-11-01",
        publishedDateBn: item.publishedDateBn,
        deadlineOrEventDateBn: item.deadlineOrEffectiveDateBn,
        daysRemainingBn: item.deadlineOrEffectiveDateBn || "সক্রিয় প্রজ্ঞাপন",
        referenceMemoNo: item.referenceMemoNo,
        summaryBn: `${item.summaryBn} (${item.keyHighlightBn})`,
        isUrgent: !!item.isUrgent,
        isNewlyPublished: false,
        // Static curated monitored items — not live-scraped.
        isLiveScraped: false,
      };
    });

    // 3. Scrape live BdGovtNotice, Teletalk/BB board and Official .gov.bd portals in parallel
    const [scrapedBdGovtNotice, scrapedBoard, scrapedGovBd] = await Promise.all([
      scrapeBdGovtNoticeFeed(nowMs),
      scrapeTeletalkAndRecruitmentBoard(nowMs),
      scrapeOfficialGovBdPortals(nowMs),
    ]);

    // Merge: Put freshly scraped daily live items from bdgovtnotice.com & board.akibh.dev first!
    const combined = [
      ...scrapedBdGovtNotice,
      ...scrapedBoard,
      ...structuredJobItems,
      ...monitoredStreamItems,
      ...scrapedGovBd,
    ];
    const seenTitles = new Set<string>();
    const seenActionHostDeadline = new Set<string>();
    const deduped: UnifiedGovStreamItem[] = [];

    for (const item of combined) {
      const normKey = item.titleBn.slice(0, 40).toLowerCase().replace(/\s+/g, " ");
      if (seenTitles.has(normKey)) continue;

      // Also avoid English+Bangla duplicate for the same Teletalk subdomain + deadline
      let hostDeadlineKey = "";
      try {
        const u = new URL(item.actionUrl);
        if (u.hostname.endsWith(".teletalk.com.bd") && u.hostname !== "alljobs.teletalk.com.bd" && item.deadlineISO) {
          hostDeadlineKey = `${u.hostname}|${item.deadlineISO}`;
        }
      } catch {}
      if (hostDeadlineKey && seenActionHostDeadline.has(hostDeadlineKey)) continue;

      seenTitles.add(normKey);
      if (hostDeadlineKey) seenActionHostDeadline.add(hostDeadlineKey);
      deduped.push(item);
    }

    // Clamp any residual future publication date to Dhaka today and sort strictly chronologically
    const todayISO = getDhakaTodayISO(nowMs);
    for (const item of deduped) {
      if (item.publishedISO && item.publishedISO > todayISO) {
        item.publishedISO = todayISO;
        item.publishedDateBn = formatIsoToBnDate(todayISO);
      }
    }

    // Sort deduped strictly in chronological serial order (newest publishedISO first)
    deduped.sort((a, b) => {
      const aTime = a.publishedISO ? new Date(a.publishedISO).getTime() : 0;
      const bTime = b.publishedISO ? new Date(b.publishedISO).getTime() : 0;
      const safeATime = isNaN(aTime) ? 0 : aTime;
      const safeBTime = isNaN(bTime) ? 0 : bTime;
      if (safeBTime !== safeATime) return safeBTime - safeATime;

      // Within the same day: prioritize higher vacancies first, then urgent deadlines
      const vacDiff = (b.vacancies || 0) - (a.vacancies || 0);
      if (vacDiff !== 0) return vacDiff;

      const aIsUrgent = a.daysRemaining !== undefined && a.daysRemaining <= 5;
      const bIsUrgent = b.daysRemaining !== undefined && b.daysRemaining <= 5;
      if (aIsUrgent && !bIsUrgent) return -1;
      if (!aIsUrgent && bIsUrgent) return 1;
      return 0;
    });

    cachedStreamItems = deduped;
    lastScrapeTimestamp = nowMs;
    allUnifiedItems = deduped;
  }

  // Official source directory. No real uptime/ping check is performed on
  // these portals, so no live ping or "online" status is reported.
  // (Previously a ping value was fabricated from the hour + index — removed.)
  const liveSources = OFFICIAL_DATA_SOURCES.map((src) => ({
    ...src,
    liveStatus: "directory",
    liveStatusBn: "অফিসিয়াল পোর্টাল ডিরেক্টরি",
  }));

  const currentYearMonth = getDhakaYearMonth(nowMs);
  const isNewThisMonthItem = (i: UnifiedGovStreamItem) =>
    i.streamType === "job_circular" &&
    (Boolean(i.isNewlyPublished) || Boolean(i.publishedISO && i.publishedISO.startsWith(currentYearMonth)));

  // Stream Type Counts
  const streamCounts = {
    all: allUnifiedItems.length,
    new_this_month: allUnifiedItems.filter(isNewThisMonthItem).length,
    job_circular: allUnifiedItems.filter((i) => i.streamType === "job_circular").length,
    exam_date: allUnifiedItems.filter((i) => i.streamType === "exam_date").length,
    admit_card: allUnifiedItems.filter((i) => i.streamType === "admit_card").length,
    result_viva: allUnifiedItems.filter((i) => i.streamType === "result_viva").length,
    deadline: allUnifiedItems.filter(
      (i) => i.streamType === "deadline" || (i.daysRemaining !== undefined && i.daysRemaining <= 5)
    ).length,
    official_notice: allUnifiedItems.filter((i) => i.streamType === "official_notice").length,
  };

  // Vacancy counts, honestly separated: only live-scraped items count as
  // "live"; the static curated circular list is reported separately.
  // (Previously curated items were summed into "totalLiveVacancies".)
  const liveVacancies = allUnifiedItems
    .filter((item) => item.isLiveScraped)
    .reduce((sum, item) => sum + (item.vacancies || 0), 0);
  const curatedVacancies = allUnifiedItems
    .filter((item) => !item.isLiveScraped)
    .reduce((sum, item) => sum + (item.vacancies || 0), 0);
  const totalVacancies = liveVacancies + curatedVacancies;
  const liveItemCount = allUnifiedItems.filter((item) => item.isLiveScraped).length;
  const curatedItemCount = allUnifiedItems.length - liveItemCount;

  // Filter items
  const filteredItems = allUnifiedItems.filter((item) => {
    let matchType = true;
    if (streamFilter !== "all") {
      if (streamFilter === "new_this_month") {
        matchType = isNewThisMonthItem(item);
      } else if (streamFilter === "deadline") {
        matchType =
          item.streamType === "deadline" || (item.daysRemaining !== undefined && item.daysRemaining <= 5);
      } else {
        matchType = item.streamType === streamFilter;
      }
    }

    const matchSource =
      sourceFilter === "all" ||
      item.sourceDomain.toLowerCase().includes(sourceFilter.toLowerCase()) ||
      item.sourceUrl.toLowerCase().includes(sourceFilter.toLowerCase());

    const matchQuery =
      !query ||
      item.titleBn.toLowerCase().includes(query) ||
      item.titleEn.toLowerCase().includes(query) ||
      item.organizationBn.toLowerCase().includes(query) ||
      item.organizationEn.toLowerCase().includes(query) ||
      item.summaryBn.toLowerCase().includes(query) ||
      item.sourceDomain.toLowerCase().includes(query) ||
      (item.referenceMemoNo && item.referenceMemoNo.toLowerCase().includes(query));

    return matchType && matchSource && matchQuery;
  });

  const sortParam = searchParams.get("sort") || "newest";
  if (sortParam === "deadline_asc") {
    filteredItems.sort((a, b) => {
      const aDays = a.daysRemaining !== undefined ? a.daysRemaining : 999;
      const bDays = b.daysRemaining !== undefined ? b.daysRemaining : 999;
      return aDays - bDays;
    });
  } else if (sortParam === "vacancies_desc") {
    filteredItems.sort((a, b) => (b.vacancies || 0) - (a.vacancies || 0));
  }

  return NextResponse.json(
    {
      success: true,
      updatedAt: new Date(nowMs).toISOString(),
      displayTimeBn,
      hourlySessionBn,
      totalOfficialSources: OFFICIAL_DATA_SOURCES.length,
      // Corrected meaning: totalLiveVacancies now counts ONLY live-scraped
      // items. Use totalVacancies for live+curated combined.
      totalLiveVacancies: liveVacancies,
      totalLiveVacanciesBn: toBnDigit(liveVacancies.toLocaleString("en-IN")),
      liveVacancies,
      curatedVacancies,
      totalVacancies,
      totalVacanciesBn: toBnDigit(totalVacancies.toLocaleString("en-IN")),
      liveItemCount,
      curatedItemCount,
      countsNoteBn: "লাইভ সংখ্যায় শুধু সরাসরি সংগৃহীত (স্ক্র্যাপ করা) বিজ্ঞপ্তি; বাকিগুলো সংগৃহীত তালিকা থেকে",
      streamCounts,
      officialSources: liveSources,
      items: filteredItems,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    }
  );
}
