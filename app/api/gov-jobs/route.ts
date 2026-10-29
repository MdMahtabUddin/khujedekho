// app/api/gov-jobs/route.ts - Real-Time Government Job Circulars & Automated Teletalk/BB Live Feed Scraper
import { NextResponse } from "next/server";
import { GOVT_JOB_CIRCULARS, GovtJobCircular } from "@/lib/citizenGovPulseData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export interface LiveNoticeBoardItem {
  id: string;
  source: string;
  category: string;
  title: string;
  titleBn: string;
  orgText: string;
  vacancies: number;
  published: string;
  deadline: string;
  deadlineBn: string;
  daysRemaining: number;
  daysRemainingBn: string;
  link: string;
  isExpired: boolean;
  isUrgent: boolean;
}

export interface EnrichedJobCircular extends GovtJobCircular {
  daysRemaining: number;
  daysRemainingBn: string;
  isExpired: boolean;
  isUrgent: boolean;
  statusBadgeBn: string;
  isMega: boolean;
}

// In-memory cache for Notice Board feed (15-minute TTL)
let cachedLiveFeed: LiveNoticeBoardItem[] | null = null;
let lastLiveFeedFetchTime = 0;
const CACHE_TTL_MS = 15 * 60 * 1000;

async function fetchLiveNoticeBoardFeed(): Promise<LiveNoticeBoardItem[]> {
  const now = Date.now();
  if (cachedLiveFeed && now - lastLiveFeedFetchTime < CACHE_TTL_MS) {
    return cachedLiveFeed;
  }

  try {
    const res = await fetch("https://board.akibh.dev/", {
      signal: AbortSignal.timeout(4500),
      headers: { "User-Agent": "KhujeDekho-CivicApp/2.0 (+https://khujedekho.vercel.app)" },
    });

    if (!res.ok) return cachedLiveFeed || [];
    const html = await res.text();
    const trMatches = html.match(/<tr\s+[^>]*data-source[^>]*>[\s\S]*?<\/tr>/gi) || [];

    const nowMs = Date.now();
    const items: LiveNoticeBoardItem[] = [];

    for (let i = 0; i < trMatches.length; i++) {
      const tr = trMatches[i];
      const source = (tr.match(/data-source="([^"]*)"/i) || [])[1] || "";
      const category = (tr.match(/data-category="([^"]*)"/i) || [])[1] || "job";
      const rawTitle = (tr.match(/<span\s+class="t">([^<]*)<\/span>/i) || [])[1] || "";
      const org = (tr.match(/<span\s+class="org">([^<]*)<\/span>/i) || [])[1] || "";
      const published = (tr.match(/data-published="([^"]*)"/i) || [])[1] || "";
      const deadline = (tr.match(/data-deadline="([^"]*)"/i) || [])[1] || "";
      const link = (tr.match(/href="([^"]*)"/i) || [])[1] || "";

      if (!rawTitle || !link) continue;

      const title = rawTitle.replace(/&amp;/g, "&").trim();

      // Extract vacancies if present in org, e.g. "36 jobs · 753 posts"
      let vacancies = 1;
      const postsMatch = org.match(/(\d+)\s*posts?/i);
      if (postsMatch) {
        vacancies = parseInt(postsMatch[1], 10);
      }

      // Calculate days remaining
      let daysRemaining = 30;
      let isExpired = false;
      let isUrgent = false;
      let deadlineBn = deadline;

      if (deadline) {
        const dDate = new Date(deadline + "T23:59:59");
        const diffMs = dDate.getTime() - nowMs;
        daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
        isExpired = daysRemaining < 0;
        isUrgent = daysRemaining <= 5 && !isExpired;

        const [y, m, d] = deadline.split("-");
        const monthsBn = [
          "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
          "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
        ];
        if (y && m && d) {
          deadlineBn = `${toBnDigit(parseInt(d, 10))} ${monthsBn[parseInt(m, 10) - 1]} ${toBnDigit(y)}`;
        }
      }

      let daysRemainingBn = `${toBnDigit(Math.max(0, daysRemaining))} দিন বাকি`;
      if (isExpired) {
        daysRemainingBn = "আবেদনের সময় শেষ";
      } else if (daysRemaining === 0) {
        daysRemainingBn = "আজই শেষ দিন!";
      }

      // Bengali translation/summary
      let titleBn = title;
      if (title.includes("Petrobangla") || title.includes("BOGMC")) {
        titleBn = `পেট্রোবাংলা (Petrobangla) — ৩৬টি ক্যাটাগরিতে মোট ৭৫৩টি পদে নিয়োগ`;
      } else if (title.includes("BCIC") || title.includes("Chemical Industries")) {
        titleBn = `বাংলাদেশ কেমিক্যাল ইন্ডাস্ট্রিজ কর্পোরেশন (BCIC) — ৩৯০টি পদে নিয়োগ`;
      } else if (title.includes("Deputy Commissioner") || title.includes("DC Office")) {
        titleBn = `ডিসি অফিস নিয়োগ বিজ্ঞপ্তি (${org || "বিভিন্ন পদ"})`;
      } else if (title.includes("Superintendent of Police")) {
        titleBn = `পুলিশ সুপার কার্যালয় নিয়োগ বিজ্ঞপ্তি (${org || "বিভিন্ন পদ"})`;
      } else if (title.includes("Taxes Zone")) {
        titleBn = `কর কমিশনারের কার্যালয় নিয়োগ বিজ্ঞপ্তি (${org || "বিভিন্ন পদ"})`;
      }

      items.push({
        id: `live-feed-${i}-${deadline}`,
        source,
        category,
        title,
        titleBn,
        orgText: org.trim(),
        vacancies,
        published,
        deadline,
        deadlineBn,
        daysRemaining,
        daysRemainingBn,
        link,
        isExpired,
        isUrgent,
      });
    }

    cachedLiveFeed = items;
    lastLiveFeedFetchTime = now;
    return items;
  } catch (err) {
    console.warn("Live Notice Board scraper error:", err);
    return cachedLiveFeed || [];
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "all";
  const status = searchParams.get("status") || "active"; // "active" | "urgent" | "mega" | "all"
  const search = searchParams.get("q") || "";
  const includeLiveFeed = searchParams.get("includeFeed") !== "false";

  const now = new Date();
  const nowMs = now.getTime();

  // 1. Fetch live notices from Notice Board (automated scraper)
  let liveBoardFeed: LiveNoticeBoardItem[] = [];
  if (includeLiveFeed) {
    liveBoardFeed = await fetchLiveNoticeBoardFeed();
  }

  // 2. Dynamically enrich rich circulars
  const enriched: EnrichedJobCircular[] = GOVT_JOB_CIRCULARS.map((job) => {
    const deadlineMs = new Date(job.deadlineDate).getTime();
    const diffMs = deadlineMs - nowMs;
    const daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    const isExpired = daysRemaining < 0;
    const isUrgent = daysRemaining <= 5 && !isExpired;
    const isMega = job.totalVacancies >= 80;

    let daysRemainingBn = `${toBnDigit(Math.max(0, daysRemaining))} দিন বাকি`;
    if (isExpired) {
      daysRemainingBn = "আবেদনের সময় শেষ";
    } else if (daysRemaining === 0) {
      daysRemainingBn = "আজই আবেদনের শেষ দিন!";
    } else if (daysRemaining === 1) {
      daysRemainingBn = "আগামীকাল শেষ দিন!";
    }

    let statusBadgeBn = "আবেদন চলমান";
    if (isExpired) {
      statusBadgeBn = "সময় সমাপ্ত";
    } else if (daysRemaining <= 3) {
      statusBadgeBn = "জরুরি শেষ ৩ দিন";
    } else if (daysRemaining <= 7) {
      statusBadgeBn = "শেষ ৭ দিন";
    }

    return {
      ...job,
      daysRemaining,
      daysRemainingBn,
      isExpired,
      isUrgent,
      statusBadgeBn,
      isMega,
    };
  });

  // Filter structured circulars
  let filtered = enriched;

  if (category !== "all") {
    filtered = filtered.filter((j) => j.category === category);
  }

  if (status === "active") {
    filtered = filtered.filter((j) => !j.isExpired);
  } else if (status === "urgent") {
    filtered = filtered.filter((j) => j.isUrgent && !j.isExpired);
  } else if (status === "mega") {
    filtered = filtered.filter((j) => j.isMega && !j.isExpired);
  }

  if (search.trim()) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (j) =>
        j.organizationBn.toLowerCase().includes(q) ||
        j.organizationEn.toLowerCase().includes(q) ||
        j.postTitleBn.toLowerCase().includes(q) ||
        j.categoryBn.toLowerCase().includes(q) ||
        (j.circularNoticeNo && j.circularNoticeNo.toLowerCase().includes(q))
    );
  }

  // Mega Highlights for top banner
  const megaHighlights = enriched
    .filter((j) => !j.isExpired && j.isMega)
    .sort((a, b) => b.totalVacancies - a.totalVacancies);

  const dhakaTimeStr = now.toLocaleTimeString("bn-BD", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return NextResponse.json({
    success: true,
    lastUpdated: now.toISOString(),
    displayTimeBn: `আজ ${dhakaTimeStr}`,
    liveFeedSource: "Notice Board (board.akibh.dev) • Teletalk AllJobs & Bangladesh Bank Live Feed",
    liveFeedCount: liveBoardFeed.length,
    activeLiveFeedCount: liveBoardFeed.filter((n) => !n.isExpired).length,
    totalJobsCount: filtered.length,
    activeCount: enriched.filter((j) => !j.isExpired).length,
    urgentCount: enriched.filter((j) => j.isUrgent).length,
    megaCount: enriched.filter((j) => j.isMega && !j.isExpired).length,
    megaHighlights: megaHighlights.slice(0, 8),
    circulars: filtered,
    liveFeed: liveBoardFeed,
  });
}
