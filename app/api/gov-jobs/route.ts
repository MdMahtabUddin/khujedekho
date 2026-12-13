// app/api/gov-jobs/route.ts - Real-Time Government Job Circulars & Automated Teletalk/BB Live Feed Scraper
import { NextResponse } from "next/server";
import { GOVT_JOB_CIRCULARS, GovtJobCircular } from "@/lib/citizenGovPulseData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

export const revalidate = 300;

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
  // These circulars come from the static curated list, not a live scrape.
  isLiveScraped: false;
  sourceLabelBn: string;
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
const CACHE_TTL_MS = 10 * 60 * 1000;

async function fetchLiveNoticeBoardFeed(): Promise<LiveNoticeBoardItem[]> {
  const now = Date.now();
  if (cachedLiveFeed && now - lastLiveFeedFetchTime < CACHE_TTL_MS) {
    return cachedLiveFeed;
  }

  const items: LiveNoticeBoardItem[] = [];
  const nowMs = Date.now();
  const monthsBn = [
    "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
    "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
  ];
  const bnMonthMap: Record<string, string> = {
    "জানুয়ারি": "01", "ফেব্রুয়ারি": "02", "মার্চ": "03", "এপ্রিল": "04",
    "মে": "05", "জুন": "06", "জুলাই": "07", "আগস্ট": "08",
    "সেপ্টেম্বর": "09", "অক্টোবর": "10", "নভেম্বর": "11", "ডিসেম্বর": "12",
  };
  const bnDigitsMap: Record<string, string> = {
    "০": "0", "১": "1", "২": "2", "৩": "3", "৪": "4",
    "৫": "5", "৬": "6", "৭": "7", "৮": "8", "৯": "9",
  };

  // 1. Fetch from bdgovtnotice.com live RSS feed
  try {
    const res = await fetch("https://bdgovtnotice.com/category/govt-job-circular/feed/", {
      signal: AbortSignal.timeout(4500),
      headers: { "User-Agent": "KhujeDekho-CivicApp/3.0 (+https://khujedekho.xyz)" },
    });
    if (res.ok) {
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
          if (!isNaN(pd.getTime())) publishedISO = pd.toISOString().split("T")[0];
        } catch {}

        let vacancies = 1;
        const vMatch = title.match(/([০-৯\d]+)\s*পদে/);
        if (vMatch) {
          const numStr = vMatch[1].replace(/[০-৯]/g, (d) => bnDigitsMap[d] || d);
          vacancies = parseInt(numStr, 10) || 1;
        }

        let applyUrl = link;
        const teletalkMatch = raw.match(/https?:\/\/[a-z0-9_.-]+\.teletalk\.com\.bd[^\s"'>]*/i);
        if (teletalkMatch) {
          applyUrl = teletalkMatch[0];
        }

        let orgBn = title.split("|")[0].replace(/[০-৯\d]+\s*পদে\s*/, "").replace(/নিয়োগ বিজ্ঞপ্তি.*$/, "").trim();

        const clean = raw.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ");
        const dlMatch = clean.match(
          /(?:আবেদন শেষ|আবেদনের শেষ তারিখ|শেষ সময়|আবেদন শেষ তারিখ)[^\d০-৯]{0,40}([০-৯\d]{1,2})\s+([^\s\d]{3,15})\s+([০-৯\d]{4})/i
        );

        let daysRemaining = 30;
        let isExpired = false;
        let isUrgent = false;
        let deadline = "";
        let deadlineBn = "বিজ্ঞপ্তি অনুযায়ী";

        if (dlMatch) {
          const day = dlMatch[1].replace(/[০-৯]/g, (d) => bnDigitsMap[d] || d).padStart(2, "0");
          const monthName = dlMatch[2].trim();
          const year = dlMatch[3].replace(/[০-৯]/g, (d) => bnDigitsMap[d] || d);
          const month = bnMonthMap[monthName] || "12";
          deadline = `${year}-${month}-${day}`;
          deadlineBn = `${toBnDigit(parseInt(day, 10))} ${monthName} ${toBnDigit(year)}`;

          const dDate = new Date(deadline + "T23:59:59+06:00");
          const diffMs = dDate.getTime() - nowMs;
          daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
          isExpired = daysRemaining < 0;
          if (isExpired) continue;
          isUrgent = daysRemaining <= 5;
        }

        let daysRemainingBn = `${toBnDigit(Math.max(0, daysRemaining))} দিন বাকি`;
        if (isExpired) {
          daysRemainingBn = "আবেদনের সময় শেষ";
        } else if (daysRemaining === 0) {
          daysRemainingBn = "আজই শেষ দিন!";
        } else if (daysRemaining === 1) {
          daysRemainingBn = "আগামীকাল শেষ দিন!";
        }

        items.push({
          id: `bdgn-live-${i}-${publishedISO}`,
          source: "bdgovtnotice.com",
          category: "job",
          title,
          titleBn: title,
          orgText: orgBn,
          vacancies,
          published: publishedISO,
          deadline,
          deadlineBn,
          daysRemaining,
          daysRemainingBn,
          link: applyUrl,
          isExpired,
          isUrgent,
        });
      }
    }
  } catch (err) {
    console.warn("BdGovtNotice feed error:", err);
  }

  // 2. Fetch from Teletalk / Bangladesh Bank live board (board.akibh.dev)
  try {
    const res = await fetch("https://board.akibh.dev/", {
      signal: AbortSignal.timeout(4500),
      headers: { "User-Agent": "KhujeDekho-CivicApp/2.0 (+https://khujedekho.xyz)" },
    });

    if (res.ok) {
      const html = await res.text();
      const trMatches = html.match(/<tr\s+[^>]*data-source[^>]*>[\s\S]*?<\/tr>/gi) || [];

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
          if (isExpired) continue;
          isUrgent = daysRemaining <= 5 && !isExpired;

          const [y, m, d] = deadline.split("-");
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
    }
  } catch (err) {
    console.warn("Live Notice Board scraper error:", err);
  }

  cachedLiveFeed = items;
  lastLiveFeedFetchTime = now;
  return items;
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
      isLiveScraped: false as const,
      sourceLabelBn: "সংগৃহীত তালিকা",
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
    liveFeedSource: "bdgovtnotice.com RSS ও board.akibh.dev থেকে সরাসরি সংগৃহীত",
    // Live = scraped feed only; curated = static circular list. Keep separate.
    liveFeedCount: liveBoardFeed.length,
    activeLiveFeedCount: liveBoardFeed.filter((n) => !n.isExpired).length,
    liveVacancies: liveBoardFeed
      .filter((n) => !n.isExpired)
      .reduce((sum, n) => sum + (n.vacancies || 0), 0),
    curatedCount: enriched.filter((j) => !j.isExpired).length,
    curatedVacancies: enriched
      .filter((j) => !j.isExpired)
      .reduce((sum, j) => sum + (j.totalVacancies || 0), 0),
    countsNoteBn: "লাইভ সংখ্যায় শুধু সরাসরি সংগৃহীত ফিড; সার্কুলার তালিকাটি সংগৃহীত (curated)",
    totalJobsCount: filtered.length,
    activeCount: enriched.filter((j) => !j.isExpired).length,
    urgentCount: enriched.filter((j) => j.isUrgent).length,
    megaCount: enriched.filter((j) => j.isMega && !j.isExpired).length,
    megaHighlights: megaHighlights.slice(0, 8),
    circulars: filtered,
    liveFeed: liveBoardFeed,
  }, { headers: { "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800" } });
}
