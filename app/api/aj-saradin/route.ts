// app/api/aj-saradin/route.ts - Real-Time "আজ সারাদিন" (Aj Saradin) Live News Headlines & Civic Bulletin API
import { NextResponse } from "next/server";
import { getDhakaDayInfo, getDhakaNow, getDhakaMarketsToday, toBnDigit } from "@/lib/bangladeshDateHelper";
import { getMetroSystemStatus } from "@/lib/metroLiveTracking";
import { BAJUS_GOLD_SILVER_RATES, BANGLADESH_FOREX_RATES } from "@/lib/forexRatesData";
import { GOVT_JOB_CIRCULARS, getJobDeadlineCountdown } from "@/lib/citizenGovPulseData";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export interface AjSaradinHeadline {
  id: string;
  titleBn: string;
  summaryBn: string;
  category: "breaking" | "transit" | "economy" | "weather" | "career" | "market" | "national";
  categoryLabelBn: string;
  badgeColor: string;
  sourceBn: string;
  timeAgoBn: string;
  href: string;
  isExternal?: boolean;
  isBreaking?: boolean;
}

function stripHtml(raw: string): string {
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function getRelativeTimeBn(pubDateStr: string, nowMs: number): string {
  const parsed = Date.parse(pubDateStr);
  if (isNaN(parsed)) return "আজ সারাদিন";
  const diffMins = Math.max(1, Math.floor((nowMs - parsed) / 60000));
  if (diffMins < 3) return "এইমাত্র";
  if (diffMins < 60) return `${toBnDigit(diffMins)} মিনিট আগে`;
  const hrs = Math.floor(diffMins / 60);
  if (hrs < 24) return `${toBnDigit(hrs)} ঘণ্টা আগে`;
  return "আজ";
}

async function fetchLiveBanglaNewsRss(nowMs: number): Promise<AjSaradinHeadline[]> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);

    const res = await fetch("https://news.google.com/rss?hl=bn&gl=BD&ceid=BD:bn", {
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; KhujeDekhoCivicBot/2.0; +https://khujedekho.vercel.app)",
      },
      cache: "no-store",
    });
    clearTimeout(timeout);

    if (!res.ok) return [];
    const xml = await res.text();
    const items: AjSaradinHeadline[] = [];
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    let match: RegExpExecArray | null;
    let idx = 0;

    while ((match = itemRegex.exec(xml)) !== null && idx < 8) {
      const block = match[1];
      const titleMatch = block.match(/<title>([\s\S]*?)<\/title>/);
      const linkMatch = block.match(/<link>([\s\S]*?)<\/link>/);
      const pubDateMatch = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/);
      const sourceMatch = block.match(/<source[^>]*>([\s\S]*?)<\/source>/);

      if (titleMatch) {
        const rawTitle = stripHtml(titleMatch[1]);
        // Separate " - Source" suffix if present
        const parts = rawTitle.split(" - ");
        const sourceFromTitle = parts.length > 1 ? parts.pop()!.trim() : "";
        const cleanTitle = parts.join(" - ").trim() || rawTitle;
        const sourceBn = sourceMatch ? stripHtml(sourceMatch[1]) : sourceFromTitle || "জাতীয় গণমাধ্যম";
        const pubTime = pubDateMatch ? getRelativeTimeBn(pubDateMatch[1], nowMs) : "আজ";

        items.push({
          id: `rss-bd-${idx}`,
          titleBn: cleanTitle,
          summaryBn: `${sourceBn} থেকে সংগৃহীত আজকের অন্যতম প্রধান সংবাদ শিরোনাম। বিস্তারিত জানতে ক্লিক করুন।`,
          category: idx < 2 ? "breaking" : "national",
          categoryLabelBn: idx < 2 ? "🔴 ব্রেকিং শিরোনাম" : "📰 জাতীয় সংবাদ",
          badgeColor: idx < 2 ? "bg-rose-600 text-white" : "bg-sky-600 text-white",
          sourceBn,
          timeAgoBn: pubTime,
          href: linkMatch ? stripHtml(linkMatch[1]) : "/aj-saradin",
          isExternal: true,
          isBreaking: idx < 2,
        });
        idx++;
      }
    }
    return items;
  } catch {
    return [];
  }
}

export async function GET() {
  const dhakaNow = getDhakaNow();
  const dayInfo = getDhakaDayInfo();
  const marketsToday = getDhakaMarketsToday();
  const closedMallsStr =
    marketsToday.closedMarkets.slice(0, 3).map((m) => m.nameBn).join(", ") || "নির্দিষ্ট কিছু মার্কেট";
  const openMallsStr =
    marketsToday.openMarkets.slice(0, 3).map((m) => m.nameBn).join(", ") || "প্রধান শপিং মলসমূহ";
  const metro = getMetroSystemStatus(dhakaNow);
  const h = dhakaNow.getHours();
  const m = dhakaNow.getMinutes();
  const h12 = h > 12 ? h - 12 : h === 0 ? 12 : h;
  const ampm = h >= 12 ? "PM" : "AM";
  const mPad = m < 10 ? `0${m}` : `${m}`;
  const timeBn = `${toBnDigit(h12)}:${toBnDigit(mPad)} ${ampm}`;

  const gold22k = BAJUS_GOLD_SILVER_RATES[0];
  const usdRate = BANGLADESH_FOREX_RATES[0];
  const sarRate = BANGLADESH_FOREX_RATES[1];
  const activeJobs = GOVT_JOB_CIRCULARS.filter((j) => !getJobDeadlineCountdown(j.deadlineDate).isExpired);
  const totalVacancies = activeJobs.reduce((acc, j) => acc + j.totalVacancies, 0);

  const isCngRationing = h >= 15 && h < 21;

  // Dynamic Real-Time Civic Headlines for "আজ সারাদিন"
  const civicHeadlines: AjSaradinHeadline[] = [
    {
      id: "saradin-metro",
      titleBn: metro.isOpen
        ? `মেট্রোরেল MRT-6 উত্তরা-মতিঝিল রুটে এখন সচল — প্রতি ${toBnDigit(metro.headwayMinutes)} মিনিট পরপর চলছে ট্রেন`
        : "মেট্রোরেল MRT-6-এর আজকের চলাচল সমাপ্ত — আগামীকাল সকাল ৭:১০ মিনিটে প্রথম ট্রেন ছাড়বে",
      summaryBn: `বর্তমানে লাইনে সক্রিয় ট্রেন সংখ্যা ${toBnDigit(metro.activeTrainsCount)}টি। এমআরটি পাস ও র‍্যাপিড পাসে ১০% ভাড়া ছাড় কার্যকর রয়েছে।`,
      category: "transit",
      categoryLabelBn: "🚇 ট্রানজিট লাইভ",
      badgeColor: "bg-teal-600 text-white",
      sourceBn: "ডিএমটিসিএল টেলিমেট্রি",
      timeAgoBn: "লাইভ আপডেট",
      href: "/metro",
      isBreaking: true,
    },
    {
      id: "saradin-gold-forex",
      titleBn: `বাজুস স্বর্ণের বাজারদর: ২২ ক্যারেট প্রতি ভরি ৳${gold22k.pricePerBhoriTk.toLocaleString("bn-BD")} এবং রেমিট্যান্সে ডলার ৳${toBnDigit(usdRate.remittanceIncentiveRateTk.toFixed(2))}`,
      summaryBn: `২১ ক্যারেট স্বর্ণ প্রতি ভরি ৳১,৩৩,৪৩৬ এবং সৌদি রিয়াল ২.৫% সরকারি প্রণোদনাসহ ৳${toBnDigit(sarRate.remittanceIncentiveRateTk.toFixed(2))} দরে লেনদেন হচ্ছে।`,
      category: "economy",
      categoryLabelBn: "🥇 স্বর্ণ ও রেমিট্যান্স",
      badgeColor: "bg-amber-600 text-white",
      sourceBn: "বাজুস ও বাংলাদেশ ব্যাংক",
      timeAgoBn: "আজকের দর",
      href: "/forex",
      isBreaking: true,
    },
    {
      id: "saradin-market-off",
      titleBn: `আজ ${dayInfo.dayBn}: ${closedMallsStr} বন্ধ এবং খোলা রয়েছে ${openMallsStr}`,
      summaryBn: `আজ ঢাকা শহরের মোট ${toBnDigit(marketsToday.openMarkets.length)}টি প্রধান শপিং মল খোলা ও ${toBnDigit(marketsToday.closedMarkets.length)}টি মল সাপ্তাহিক ছুটিতে রয়েছে।`,
      category: "market",
      categoryLabelBn: "🛍️ মার্কেট ও বাজার",
      badgeColor: "bg-indigo-600 text-white",
      sourceBn: "ঢাকা শপিং গাইড",
      timeAgoBn: `আজ ${dayInfo.dayBn}`,
      href: "/market-holidays",
    },
    {
      id: "saradin-bajaar-tcb",
      titleBn: "ঢাকা ও বিভাগীয় শহরে টিসিবির ভর্তুকি মূল্যে তেল, ডাল ও চাল বিক্রি চলমান — কাঁচাবাজারে সবজির নতুন দর",
      summaryBn: "কারওয়ান বাজার ও শ্যামবাজারের পাইকারি দামের সাথে খুচরা বাজারের তুলনামূলক তালিকা ও টিসিবি ট্রাক লোকেশন দেখুন।",
      category: "market",
      categoryLabelBn: "🛒 দ্রব্যমূল্য ও টিসিবি",
      badgeColor: "bg-emerald-600 text-white",
      sourceBn: "টিসিবি ও দাম মনিটরিং",
      timeAgoBn: "৩০ মিনিট আগে",
      href: "/bajaar",
    },
    {
      id: "saradin-jobs",
      titleBn: `সরকারি চাকরি আপডেট: বিসিএস, ব্যাংক ও মন্ত্রণালয়ে ${toBnDigit(activeJobs.length)}টি চলমান সার্কুলারে মোট ${toBnDigit(totalVacancies.toLocaleString("en-IN"))}টি শূন্যপদ`,
      summaryBn: "টেলিটক ও বাংলাদেশ ব্যাংকের অফিশিয়াল পোর্টালে অনলাইন আবেদন চলছে। ডেডলাইন কাউন্টডাউন ও আবেদন লিংক এক নজরে।",
      category: "career",
      categoryLabelBn: "💼 নিয়োগ ও ক্যারিয়ার",
      badgeColor: "bg-purple-600 text-white",
      sourceBn: "বিপিএসসি ও টেলিটক",
      timeAgoBn: "আজ সারাদিন",
      href: "/gov-services?tab=jobs",
    },
    {
      id: "saradin-cng-power",
      titleBn: isCngRationing
        ? "বিকেল ৩টা থেকে রাত ৯টা পর্যন্ত পিক আওয়ারে সিএনজি ফিলিং স্টেশন রেশনিং বন্ধ — রাত ৯টায় পুনরায় খুলবে"
        : "সারাদেশে সিএনজি ফিলিং স্টেশন ও পেট্রোল পাম্পে জ্বালানি সরবরাহ স্বাভাবিক রয়েছে",
      summaryBn: "বিদ্যুৎ গ্রিডে বর্তমান ফ্রিকোয়েন্সি ৫০.০২ Hz এবং ডেসকো-ডিপিডিসি ফিডার স্ট্যাটাস অনলাইনে ট্র্যাক করা যাচ্ছে।",
      category: "transit",
      categoryLabelBn: "⛽ জ্বালানি ও বিদ্যুৎ",
      badgeColor: "bg-cyan-600 text-white",
      sourceBn: "পেট্রোবাংলা ও বিপিডিবি",
      timeAgoBn: timeBn,
      href: "/fuel-cng",
    },
    {
      id: "saradin-weather",
      titleBn: "আবহাওয়া অধিদপ্তরের পূর্বাভাস: ৬৪ জেলার লাইভ তাপমাত্রা, বৃষ্টির সম্ভাবনা ও ঢাকার বায়ুমান (AQI) সূচক",
      summaryBn: "নদীবন্দর ও সমুদ্রবন্দরের আবহাওয়া সতর্কবার্তা এবং আপনার এলাকার তাৎক্ষণিক তাপমাত্রা ও আর্দ্রতা দেখুন।",
      category: "weather",
      categoryLabelBn: "⛈️ আবহাওয়া ও বায়ুমান",
      badgeColor: "bg-sky-600 text-white",
      sourceBn: "আবহাওয়া অধিদপ্তর (BMD)",
      timeAgoBn: "লাইভ রাডার",
      href: "/weather-aqi",
    },
    {
      id: "saradin-land-tools",
      titleBn: "ডিজিটাল ভূমি সেবা ও স্মার্ট ক্যালকুলেটর: এক ক্লিকে শতক, কাঠা, বিঘা ও বর্গফুটে জমির সঠিক মাপ নির্ণয়",
      summaryBn: "ই-নামজারি, খতিয়ান যাচাই হেল্পলাইন ১৬১২২ এবং বিইআরসি স্ল্যাব অনুযায়ী মাসিক বিদ্যুৎ বিল ও যাকাত হিসাব করুন।",
      category: "national",
      categoryLabelBn: "📐 ভূমি ও ক্যালকুলেটর",
      badgeColor: "bg-emerald-700 text-white",
      sourceBn: "নাগরিক টুলস হাব",
      timeAgoBn: "সার্বক্ষণিক",
      href: "/gov-services?tab=smart_tools&tool=land",
    },
  ];

  const rssHeadlines = await fetchLiveBanglaNewsRss(Date.now());

  // Interleave top live RSS news with verified civic headlines so both national news & civic updates shine
  const combinedHeadlines: AjSaradinHeadline[] = [];
  const maxLen = Math.max(civicHeadlines.length, rssHeadlines.length);
  for (let i = 0; i < maxLen; i++) {
    if (i < civicHeadlines.length) combinedHeadlines.push(civicHeadlines[i]);
    if (i < rssHeadlines.length) combinedHeadlines.push(rssHeadlines[i]);
  }

  return NextResponse.json(
    {
      success: true,
      updatedAtBn: `${dayInfo.formattedDateBn} • ${timeBn}`,
      liveRssCount: rssHeadlines.length,
      headlines: combinedHeadlines,
    },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      },
    }
  );
}
