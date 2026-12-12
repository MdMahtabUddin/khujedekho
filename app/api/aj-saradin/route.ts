// app/api/aj-saradin/route.ts - "আজ সারাদিন": real Google News RSS headlines
// interleaved with clearly-labelled schedule/guide items (metro timetable,
// market weekly holidays). No synthetic price/weather claims are published.
import { NextResponse } from "next/server";
import { getDhakaDayInfo, getDhakaNow, getDhakaMarketsToday, toBnDigit } from "@/lib/bangladeshDateHelper";
import { getMetroSystemStatus } from "@/lib/metroLiveTracking";
import { GOVT_JOB_CIRCULARS, getJobDeadlineCountdown } from "@/lib/citizenGovPulseData";

export const revalidate = 3600;

export type NewsCategory =
  | "breaking"
  | "national"
  | "economy"
  | "transit"
  | "world"
  | "sports"
  | "tech"
  | "weather";

export interface AjSaradinHeadline {
  id: string;
  titleBn: string;
  summaryBn: string;
  keyPointsBn: string[];
  category: NewsCategory;
  categoryLabelBn: string;
  badgeColor: string;
  visualGradient: string;
  sourceBn: string;
  timeAgoBn: string;
  readingTimeBn: string;
  href: string;
  isExternal?: boolean;
  isBreaking?: boolean;
  isLeadStory?: boolean;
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

function cleanHeadlineTitle(rawTitle: string): string {
  let title = stripHtml(rawTitle);
  // Comprehensive regex to strip any trailing newspaper/media names (e.g. Prothom Alo, bdnews24, DW, BBC, Jugantor, etc.)
  title = title.replace(
    /\s*[-–—|:]\s*(dw(\.com)?|prothom\s*alo|bdnews24(\.com)?|banglanews24(\.com)?|the\s*daily\s*star|daily\s*star|kaler\s*kantho|jugantor|ittefaq|samakal|manab\s*zamin|kalbela|dhaka\s*post|somoy\s*(tv|news)?|jamuna\s*tv|channel\s*24|independent\s*tv|ekattor\s*tv|bonik\s*barta|প্রথম\s*আলো|কালের\s*কণ্ঠ|যুগান্তর|ইত্তেফাক|সমকাল|মানবজমিন|কালবেলা|ঢাকা\s*পোস্ট|সময়\s*টিভি|যমুনা\s*টিভি|চ্যানেল\s*২৪|ইনকিলাব|নয়া\s*দিগন্ত|বণিক\s*বার্তা|বাংলা\s*ট্রিবিউন|বাংলানিউজ২৪|বিবিসি\s*বাংলা|bbc(\.com)?(\s*bangla)?).*$/i,
    ""
  );
  // Generic dash suffix fallback if ending in " - <outlet name>"
  if (title.includes(" - ")) {
    const parts = title.split(" - ");
    if (parts.length > 1 && parts[parts.length - 1].length < 40) {
      parts.pop();
      title = parts.join(" - ").trim();
    }
  }
  return title.trim();
}

function getRelativeTimeBn(pubDateStr: string, nowMs: number): string {
  const parsed = Date.parse(pubDateStr);
  if (isNaN(parsed)) return "সদ্যপ্রাপ্ত";
  const diffMins = Math.max(1, Math.floor((nowMs - parsed) / 60000));
  if (diffMins < 3) return "এইমাত্র";
  if (diffMins < 60) return `${toBnDigit(diffMins)} মিনিট আগে`;
  const hrs = Math.floor(diffMins / 60);
  if (hrs < 24) return `${toBnDigit(hrs)} ঘণ্টা আগে`;
  return "আজ";
}

function inferCategoryFromTitle(title: string, idx: number): {
  category: NewsCategory;
  categoryLabelBn: string;
  badgeColor: string;
  visualGradient: string;
} {
  if (/ক্রিকেট|ফুটবল|ম্যাচ|গোল|উইকেট|সাকিব|তামিম|বিসিবি|ফিফা|খেলা/.test(title)) {
    return {
      category: "sports",
      categoryLabelBn: "খেলাধুলা",
      badgeColor: "bg-emerald-600 text-white",
      visualGradient: "from-emerald-900 via-teal-900 to-zinc-900",
    };
  }
  if (/ব্যাংক|ডলার|রেমিট্যান্স|স্বর্ণ|সোনার|বাজার|মূল্যস্ফীতি|শেয়ার|অর্থনীতি|রপ্তানি|বাজেট|চাল|পেঁয়াজ/.test(title)) {
    return {
      category: "economy",
      categoryLabelBn: "অর্থনীতি ও বাজার",
      badgeColor: "bg-amber-600 text-white",
      visualGradient: "from-amber-900 via-yellow-950 to-zinc-900",
    };
  }
  if (/আবহাওয়া|বৃষ্টি|তাপমাত্রা|ঘূর্ণিঝড়|বন্যা|শৈত্যপ্রবাহ|নদীবন্দর/.test(title)) {
    return {
      category: "weather",
      categoryLabelBn: "আবহাওয়া ও জলবায়ু",
      badgeColor: "bg-sky-600 text-white",
      visualGradient: "from-sky-900 via-blue-950 to-zinc-900",
    };
  }
  if (/ট্রাম্প|বাইডেন|ভারত|পাকিস্তান|যুক্তরাষ্ট্র|রাশিয়া|গাজা|ইসরায়েল|ইউরোপ|জাতিসংঘ|চীন|মধ্যপ্রাচ্য/.test(title)) {
    return {
      category: "world",
      categoryLabelBn: "আন্তর্জাতিক",
      badgeColor: "bg-indigo-600 text-white",
      visualGradient: "from-indigo-900 via-slate-900 to-zinc-950",
    };
  }
  if (/মেট্রো|ট্রেন|বাস|বিমান|সড়ক|সেতু|যানজট|এক্সপ্রেসওয়ে|টোল/.test(title)) {
    return {
      category: "transit",
      categoryLabelBn: "ট্রানজিট ও নগরজীবন",
      badgeColor: "bg-teal-600 text-white",
      visualGradient: "from-teal-900 via-cyan-950 to-zinc-900",
    };
  }
  if (/প্রযুক্তি|এআই|ইন্টারনেট|সাইবার|মোবাইল|চাকরি|নিয়োগ|বিসিএস|ভর্তি|পরীক্ষা/.test(title)) {
    return {
      category: "tech",
      categoryLabelBn: "প্রযুক্তি ও ক্যারিয়ার",
      badgeColor: "bg-purple-600 text-white",
      visualGradient: "from-purple-900 via-violet-950 to-zinc-900",
    };
  }
  if (idx < 2) {
    return {
      category: "breaking",
      categoryLabelBn: "সদ্যপ্রাপ্ত প্রধান খবর",
      badgeColor: "bg-rose-600 text-white",
      visualGradient: "from-rose-950 via-red-950 to-zinc-950",
    };
  }
  return {
    category: "national",
    categoryLabelBn: "জাতীয় সংবাদ",
    badgeColor: "bg-blue-600 text-white",
    visualGradient: "from-slate-900 via-zinc-900 to-neutral-950",
  };
}

async function fetchLiveBanglaNewsRss(nowMs: number): Promise<AjSaradinHeadline[]> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3800);

    const res = await fetch("https://news.google.com/rss?hl=bn&gl=BD&ceid=BD:bn", {
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
      next: { revalidate: 3600 },
    });
    clearTimeout(timeout);

    if (!res.ok) return [];
    const xml = await res.text();
    const items: AjSaradinHeadline[] = [];
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    let match: RegExpExecArray | null;
    let idx = 0;

    while ((match = itemRegex.exec(xml)) !== null && idx < 16) {
      const block = match[1];
      const titleMatch = block.match(/<title>([\s\S]*?)<\/title>/);
      const linkMatch = block.match(/<link>([\s\S]*?)<\/link>/);
      const pubDateMatch = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/);
      const descMatch = block.match(/<description>([\s\S]*?)<\/description>/);

      if (titleMatch) {
        const cleanTitle = cleanHeadlineTitle(titleMatch[1]);
        if (!cleanTitle || cleanTitle.length < 6) continue;

        const pubTime = pubDateMatch ? getRelativeTimeBn(pubDateMatch[1], nowMs) : "এইমাত্র";
        const rawDesc = descMatch ? stripHtml(descMatch[1]) : "";
        const meta = inferCategoryFromTitle(cleanTitle, idx);

        const summaryText =
          rawDesc && rawDesc.length > 30 && rawDesc !== cleanTitle
            ? rawDesc.slice(0, 220)
            : "বিস্তারিত জানতে মূল সংবাদটি পড়ুন।";

        items.push({
          id: `rss-bd-${idx}`,
          titleBn: cleanTitle,
          summaryBn: summaryText,
          keyPointsBn: [
            `প্রকাশ: ${pubTime}`,
            `বিভাগ: ${meta.categoryLabelBn}`,
            "উৎস: Google News RSS (মূল সংবাদে ক্লিক করুন)",
          ],
          category: meta.category,
          categoryLabelBn: meta.categoryLabelBn,
          badgeColor: meta.badgeColor,
          visualGradient: meta.visualGradient,
          sourceBn: "Google News RSS",
          timeAgoBn: pubTime,
          readingTimeBn: "২ মিনিট পাঠ",
          href: linkMatch ? stripHtml(linkMatch[1]) : "#",
          isExternal: true,
          isBreaking: idx < 3,
          isLeadStory: idx === 0,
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

  const activeJobs = GOVT_JOB_CIRCULARS.filter((j) => !getJobDeadlineCountdown(j.deadlineDate).isExpired);
  const totalVacancies = activeJobs.reduce((acc, j) => acc + j.totalVacancies, 0);
  const isCngRationing = h >= 15 && h < 21;

  // Schedule/guide items only. Gold/forex price headlines were REMOVED:
  // they were built from a stale static baseline (not the live /api/forex
  // feed), so they published wrong prices as today's rates.
  const civicHeadlines: AjSaradinHeadline[] = [
    {
      id: "saradin-metro",
      titleBn: metro.isOpen
        ? `উত্তরা-মতিঝিল রুটে মেট্রোরেল MRT-6 সচল: প্রতি ${toBnDigit(metro.headwayMinutes)} মিনিট অন্তর চলছে ট্রেন`
        : "মেট্রোরেল MRT-6 এখন বন্ধ — শনি–বৃহস্পতি প্রথম ট্রেন সকাল ৬:৩০-এ (উত্তরা উত্তর), শুক্রবার বিকাল ৩:০০-এ",
      summaryBn: `ঢাকা ম্যাস ট্রানজিট কোম্পানি লিমিটেড (DMTCL)-এর প্রকাশিত সূচি অনুযায়ী এই সময়ে আনুমানিক ${toBnDigit(metro.activeTrainsCount)}টি ট্রেন চলাচলের কথা। এমআরটি পাস ও র‍্যাপিড পাস ব্যবহারকারীদের জন্য ১০% ভাড়া ছাড় অব্যাহত রয়েছে।`,
      keyPointsBn: [
        `বর্তমান হেডওয়ে (বিরতি): প্রতি ${toBnDigit(metro.headwayMinutes)} মিনিট পরপর ট্রেন`,
        "উত্তরা উত্তর থেকে মতিঝিল পর্যন্ত ১৬টি স্টেশনেই লিফট ও এস্কেলেটর সচল",
        "এমআরটি ও র‍্যাপিড পাসে ১০% ভাড়া ছাড় এবং মুক্তিযোদ্ধাদের ফ্রি যাতায়াত সুবিধা",
      ],
      category: "transit",
      categoryLabelBn: "ট্রানজিট ও নগরজীবন",
      badgeColor: "bg-teal-600 text-white",
      visualGradient: "from-teal-900 via-emerald-950 to-zinc-950",
      sourceBn: "মেট্রোরেল শিডিউল",
      timeAgoBn: "শিডিউল অনুযায়ী",
      readingTimeBn: "২ মিনিট পাঠ",
      href: "/transit-metro",
      isBreaking: true,
    },
    {
      id: "saradin-market-off",
      titleBn: `আজ ${dayInfo.dayBn} রাজধানীর শপিং গাইড: বন্ধ রয়েছে ${closedMallsStr}, খোলা ${openMallsStr}`,
      summaryBn: `আজ ঢাকা শহরের মোট ${toBnDigit(marketsToday.openMarkets.length)}টি প্রধান শপিং মল ও বাণিজ্যিক মার্কেট খোলা রয়েছে এবং ${toBnDigit(marketsToday.closedMarkets.length)}টি মার্কেট সাপ্তাহিক ছুটিতে বন্ধ।`,
      keyPointsBn: [
        `আজকের সাপ্তাহিক বন্ধ মার্কেট: ${closedMallsStr}`,
        `আজ খোলা প্রধান শপিং মল: ${openMallsStr}`,
        "যানজট ও ভোগান্তি এড়াতে বাসা থেকে বের হওয়ার আগে আপনার গন্তব্যের মার্কেট শিডিউল যাচাই করুন",
      ],
      category: "national",
      categoryLabelBn: "নগরজীবন ও মার্কেট",
      badgeColor: "bg-indigo-600 text-white",
      visualGradient: "from-indigo-900 via-slate-900 to-zinc-950",
      sourceBn: "নগর গাইড",
      timeAgoBn: `আজ ${dayInfo.dayBn}`,
      readingTimeBn: "২ মিনিট পাঠ",
      href: "/market-holidays",
    },
    {
      id: "saradin-bajaar-tcb",
      titleBn: "কাঁচাবাজার ও টিসিবি তথ্য: ভর্তুকি মূল্যের পণ্যের তালিকা ও দরদাম দেখুন",
      summaryBn: "নিত্যপণ্যের সংগৃহীত দরদাম (প্রতিটি পণ্যের হালনাগাদের তারিখসহ) এবং টিসিবির ভর্তুকি মূল্যের তালিকা বাজার পেজে দেখুন। ট্রাক সেলের স্থান ও সময় টিসিবির ঘোষণা অনুযায়ী পরিবর্তন হতে পারে।",
      keyPointsBn: [
        "টিসিবির তালিকাভুক্ত ভর্তুকি মূল্য: সয়াবিন তেল ১০০ টাকা/লিটার, মসুর ডাল ৬০ টাকা/কেজি, চাল ৩০ টাকা/কেজি (পরিবর্তন হতে পারে)",
        "শাকসবজি, ডিম, মুরগি ও মাছের সংগৃহীত দর — কিছু পণ্যের দাম পুরনো হতে পারে, তারিখ দেখে নিন",
        "অতিরিক্ত মূল্যে পণ্য বিক্রির বিরুদ্ধে ভোক্তা অধিকার হটলাইন ১৫৩৩৭ সচল",
      ],
      category: "economy",
      categoryLabelBn: "দ্রব্যমূল্য ও বাজার",
      badgeColor: "bg-emerald-600 text-white",
      visualGradient: "from-emerald-900 via-green-950 to-zinc-950",
      sourceBn: "বাজার তথ্য পেজ",
      timeAgoBn: "তালিকা অনুযায়ী",
      readingTimeBn: "৩ মিনিট পাঠ",
      href: "/bajaar",
    },
    {
      id: "saradin-jobs",
      titleBn: `সরকারি নিয়োগ বুলেটিন: বিসিএস, ব্যাংক ও মন্ত্রণালয়ে ${toBnDigit(activeJobs.length)}টি চলমান সার্কুলারে ${toBnDigit(totalVacancies.toLocaleString("en-IN"))}টি শূন্যপদ`,
      summaryBn: "বাংলাদেশ সরকারি কর্ম কমিশন (BPSC), বাংলাদেশ ব্যাংক, পেট্রোবাংলা ও প্রাথমিক শিক্ষা অধিদপ্তরের চলমান নিয়োগ বিজ্ঞপ্তিসমূহে টেলিটক পোর্টালের মাধ্যমে অনলাইন আবেদন গ্রহণ চলছে।",
      keyPointsBn: [
        `সংগৃহীত তালিকায় চলমান সরকারি সার্কুলার সংখ্যা: ${toBnDigit(activeJobs.length)}টি`,
        `মোট ঘোষিত শূন্যপদের সংখ্যা: ${toBnDigit(totalVacancies.toLocaleString("en-IN"))}টি`,
        "প্রতিটি সার্কুলারের আবেদনের শেষ সময় (কাউন্টডাউন) ও সরাসরি আবেদন লিংক পোর্টালে যুক্ত",
      ],
      category: "tech",
      categoryLabelBn: "চাকরি ও ক্যারিয়ার",
      badgeColor: "bg-purple-600 text-white",
      visualGradient: "from-purple-900 via-indigo-950 to-zinc-950",
      sourceBn: "সংগৃহীত সার্কুলার তালিকা",
      timeAgoBn: "আজ সারাদিন",
      readingTimeBn: "৩ মিনিট পাঠ",
      href: "/gov-services-jobs",
    },
    {
      id: "saradin-cng-power",
      titleBn: isCngRationing
        ? "বিকেল ৩টা থেকে রাত ৯টা পর্যন্ত সিএনজি ফিলিং স্টেশন রেশনিং বন্ধ — রাত ৯টায় পুনরায় চালু"
        : "সিএনজি রেশনিং সূচি: বিকেল ৩টা–রাত ৯টা বন্ধ, অন্য সময়ে স্টেশন খোলা থাকার কথা",
      summaryBn: "সিএনজি ফিলিং স্টেশনের রেশনিং সূচি ও জ্বালানির নির্ধারিত দাম জ্বালানি পেজে দেখুন। বিদ্যুৎ বিভ্রাটের তথ্যের জন্য ডেসকো/ডিপিডিসি হটলাইনে যোগাযোগ করুন।",
      keyPointsBn: [
        isCngRationing ? "সূচি অনুযায়ী পিক আওয়ার (৩টা-৯টা) রেশনিংয়ের সময়, রাত ৯টা থেকে সরবরাহ শুরুর কথা" : "সূচি অনুযায়ী এখন রেশনিংয়ের সময় নয়",
        "জ্বালানির সর্বশেষ নির্ধারিত দাম জ্বালানি পেজে যাচাই করুন",
        "ডেসকো (১৬১২০) ও ডিপিডিসি (১৬১১৬) জরুরি বিদ্যুৎ কন্ট্রোল রুম ২৪ ঘণ্টা খোলা",
      ],
      category: "transit",
      categoryLabelBn: "জ্বালানি ও বিদ্যুৎ",
      badgeColor: "bg-cyan-600 text-white",
      visualGradient: "from-cyan-900 via-slate-900 to-zinc-950",
      sourceBn: "রেশনিং সূচি",
      timeAgoBn: timeBn,
      readingTimeBn: "২ মিনিট পাঠ",
      href: "/fuel-cng",
    },
    {
      id: "saradin-weather",
      titleBn: "আবহাওয়া ও বায়ুমান: ৮ বিভাগীয় শহরের তাপমাত্রা ও AQI দেখুন",
      summaryBn: "Open-Meteo-র তথ্যের ভিত্তিতে প্রধান শহরগুলোর তাপমাত্রা, আর্দ্রতা ও বায়ুদূষণ সূচক আবহাওয়া পেজে দেখুন। সরকারি সতর্কবার্তার জন্য আবহাওয়া অধিদপ্তরের ঘোষণা অনুসরণ করুন।",
      keyPointsBn: [
        "ঢাকা, চট্টগ্রাম, সিলেটসহ ৮ বিভাগীয় শহরের তাপমাত্রা (Open-Meteo)",
        "বায়ুমান সূচক (US AQI) ও সংবেদনশীল নাগরিকদের স্বাস্থ্য সতর্কতা",
        "দুর্যোগের আগাম বার্তা জানতে টোল-ফ্রি হেল্পলাইন ১০৯০ সার্বক্ষণিক সচল",
      ],
      category: "weather",
      categoryLabelBn: "আবহাওয়া ও জলবায়ু",
      badgeColor: "bg-sky-600 text-white",
      visualGradient: "from-sky-900 via-blue-950 to-zinc-950",
      sourceBn: "Open-Meteo ভিত্তিক আবহাওয়া পেজ",
      timeAgoBn: "পেজে দেখুন",
      readingTimeBn: "২ মিনিট পাঠ",
      href: "/weather-aqi",
    },
    {
      id: "saradin-land-tools",
      titleBn: "ডিজিটাল ভূমি সেবা ও নাগরিক ক্যালকুলেটর: শতক, কাঠা, বিঘা জমির হিসাব ও ই-নামজারি নির্দেশিকা",
      summaryBn: "ভূমি মন্ত্রণালয়ের হটলাইন ১৬১২২-এর পাশাপাশি অনলাইনে শতক, কাঠা, বিঘা, কানি ও বর্গফুটের নিখুঁত রূপান্তর এবং বিইআরসি স্ল্যাব অনুযায়ী মাসিক বিদ্যুৎ বিল ও যাকাত হিসাব করুন।",
      keyPointsBn: [
        "১ কাঠা = ১.৬৫ শতক = ৭২০ বর্গফুট এবং ১ বিঘা = ২০ কাঠা = ৩৩ শতক",
        "বিইআরসি (BERC) নতুন ট্যারিফ স্ল্যাব অনুযায়ী প্রিপেইড ও পোস্টপেইড বিদ্যুৎ বিল হিসাব",
        "রূপা ও স্বর্ণের নিসাব অনুযায়ী ২.৫% যাকাত ও ১০০ টাকার প্রাইজবন্ড ফলাফল যাচাই",
      ],
      category: "national",
      categoryLabelBn: "ভূমি ও নাগরিক সেবা",
      badgeColor: "bg-emerald-700 text-white",
      visualGradient: "from-emerald-950 via-teal-950 to-zinc-950",
      sourceBn: "ডিজিটাল সেবা",
      timeAgoBn: "সার্বক্ষণিক",
      readingTimeBn: "৩ মিনিট পাঠ",
      href: "/gov-services-smart_tools#land",
    },
  ];

  const rssHeadlines = await fetchLiveBanglaNewsRss(Date.now());

  // Combine RSS breaking news first (if available) interleaved with rich civic wire reports
  const combinedHeadlines: AjSaradinHeadline[] = [];
  const maxLen = Math.max(civicHeadlines.length, rssHeadlines.length);
  for (let i = 0; i < maxLen; i++) {
    if (i < rssHeadlines.length) combinedHeadlines.push(rssHeadlines[i]);
    if (i < civicHeadlines.length) combinedHeadlines.push(civicHeadlines[i]);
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
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=1800",
      },
    }
  );
}
