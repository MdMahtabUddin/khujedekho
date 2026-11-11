// app/api/aj-saradin/route.ts - Multi-Category Real-Time "আজ সারাদিন" Digital Newsroom & Civic Wire API
import { NextResponse } from "next/server";
import { getDhakaDayInfo, getDhakaNow, getDhakaMarketsToday, toBnDigit } from "@/lib/bangladeshDateHelper";
import { getMetroSystemStatus } from "@/lib/metroLiveTracking";
import { BAJUS_GOLD_SILVER_RATES, BANGLADESH_FOREX_RATES } from "@/lib/forexRatesData";
import { GOVT_JOB_CIRCULARS, getJobDeadlineCountdown } from "@/lib/citizenGovPulseData";

export const dynamic = "force-dynamic";
export const revalidate = 0;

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
      cache: "no-store",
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
            : "সর্বশেষ যাচাইকৃত লাইভ জাতীয় বুলেটিন ও আপডেট। তাৎক্ষণিক পরিস্থিতির নির্ভরযোগ্য তথ্য বিবরণী।";

        items.push({
          id: `rss-bd-${idx}`,
          titleBn: cleanTitle,
          summaryBn: summaryText,
          keyPointsBn: [
            `সময়কাল: ${pubTime} • লাইভ বুলেটিন`,
            `বিভাগ: ${meta.categoryLabelBn} • তাৎক্ষণিক ডিজিটাল নিউজরুম`,
            "দেশের সর্বশেষ নির্ভরযোগ্য পরিস্থিতি ও তথ্য বিবরণী।",
          ],
          category: meta.category,
          categoryLabelBn: meta.categoryLabelBn,
          badgeColor: meta.badgeColor,
          visualGradient: meta.visualGradient,
          sourceBn: "লাইভ আপডেট",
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

  const gold22k = BAJUS_GOLD_SILVER_RATES[0];
  const gold21k = BAJUS_GOLD_SILVER_RATES[1];
  const usdRate = BANGLADESH_FOREX_RATES[0];
  const sarRate = BANGLADESH_FOREX_RATES[1];
  const aedRate = BANGLADESH_FOREX_RATES[2];
  const activeJobs = GOVT_JOB_CIRCULARS.filter((j) => !getJobDeadlineCountdown(j.deadlineDate).isExpired);
  const totalVacancies = activeJobs.reduce((acc, j) => acc + j.totalVacancies, 0);
  const isCngRationing = h >= 15 && h < 21;

  // Journalistic Civic & Economic Wire Reports
  const civicHeadlines: AjSaradinHeadline[] = [
    {
      id: "saradin-gold-forex",
      titleBn: `বাজুস স্বর্ণের বাজারদর: ২২ ক্যারেট প্রতি ভরি ৳${gold22k.pricePerBhoriTk.toLocaleString("bn-BD")}, রেমিট্যান্সে ডলার ৳${toBnDigit(usdRate.remittanceIncentiveRateTk.toFixed(2))}`,
      summaryBn: `দেশের বাজারে হলমার্ককৃত ২২ ক্যারেট স্বর্ণ প্রতি ভরি (১১.৬৬৪ গ্রাম) ৳${gold22k.pricePerBhoriTk.toLocaleString("bn-BD")} এবং ২১ ক্যারেট ৳${gold21k.pricePerBhoriTk.toLocaleString("bn-BD")} দরে বিক্রি হচ্ছে। পাশাপাশি বৈধ ব্যাংকিং চ্যানেলে ২.৫% সরকারি প্রণোদনাসহ সৌদি রিয়াল ৳${toBnDigit(sarRate.remittanceIncentiveRateTk.toFixed(2))} এবং দুবাই দিরহাম ৳${toBnDigit(aedRate.remittanceIncentiveRateTk.toFixed(2))} পাওয়া যাচ্ছে।`,
      keyPointsBn: [
        `২২ ক্যারেট স্বর্ণ: প্রতি ভরি ৳${gold22k.pricePerBhoriTk.toLocaleString("bn-BD")} (প্রতি গ্রাম ৳${gold22k.pricePerGramTk.toLocaleString("bn-BD")})`,
        `২১ ক্যারেট স্বর্ণ: প্রতি ভরি ৳${gold21k.pricePerBhoriTk.toLocaleString("bn-BD")} (প্রতি গ্রাম ৳${gold21k.pricePerGramTk.toLocaleString("bn-BD")})`,
        `রেমিট্যান্স রেট (+২.৫% প্রণোদনা): মার্কিন ডলার ৳${toBnDigit(usdRate.remittanceIncentiveRateTk.toFixed(2))}, সৌদি রিয়াল ৳${toBnDigit(sarRate.remittanceIncentiveRateTk.toFixed(2))}`,
      ],
      category: "economy",
      categoryLabelBn: "অর্থনীতি ও বাজার",
      badgeColor: "bg-amber-600 text-white",
      visualGradient: "from-amber-900 via-yellow-950 to-zinc-950",
      sourceBn: "লাইভ বাজারদর",
      timeAgoBn: "লাইভ বাজারদর",
      readingTimeBn: "২ মিনিট পাঠ",
      href: "/forex",
      isBreaking: true,
      isLeadStory: true,
    },
    {
      id: "saradin-metro",
      titleBn: metro.isOpen
        ? `উত্তরা-মতিঝিল রুটে মেট্রোরেল MRT-6 সচল: প্রতি ${toBnDigit(metro.headwayMinutes)} মিনিট অন্তর চলছে ট্রেন`
        : "মেট্রোরেল MRT-6-এর আজকের নিয়মিত চলাচল সমাপ্ত — আগামীকাল সকাল ৭:১০ মিনিটে প্রথম ট্রেন",
      summaryBn: `ঢাকা ম্যাস ট্রানজিট কোম্পানি লিমিটেড (DMTCL) সূচি অনুযায়ী বর্তমানে লাইনে ${toBnDigit(metro.activeTrainsCount)}টি ট্রেন চলাচল করছে। এমআরটি পাস ও র‍্যাপিড পাস ব্যবহারকারীদের জন্য ১০% ভাড়া ছাড় অব্যাহত রয়েছে।`,
      keyPointsBn: [
        `বর্তমান হেডওয়ে (বিরতি): প্রতি ${toBnDigit(metro.headwayMinutes)} মিনিট পরপর ট্রেন`,
        "উত্তরা উত্তর থেকে মতিঝিল পর্যন্ত ১৬টি স্টেশনেই লিফট ও এস্কেলেটর সচল",
        "এমআরটি ও র‍্যাপিড পাসে ১০% ভাড়া ছাড় এবং মুক্তিযোদ্ধাদের ফ্রি যাতায়াত সুবিধা",
      ],
      category: "transit",
      categoryLabelBn: "ট্রানজিট ও নগরজীবন",
      badgeColor: "bg-teal-600 text-white",
      visualGradient: "from-teal-900 via-emerald-950 to-zinc-950",
      sourceBn: "লাইভ টেলিমেট্রি",
      timeAgoBn: "লাইভ টেলিমেট্রি",
      readingTimeBn: "২ মিনিট পাঠ",
      href: "/metro",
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
      titleBn: "রাজধানীর কাঁচাবাজার ও টিসিবি আপডেট: ভর্তুকি মূল্যে তেল, ডাল ও চাল বিক্রি চলমান",
      summaryBn: "কারওয়ান বাজার, শ্যামবাজার ও মোহাম্মদপুর কৃষি মার্কেটের পাইকারি দরের সাথে খুচরা বাজারের নিত্যপণ্যের তালিকা এবং টিসিবির ট্রাক সেলের ওয়ার্ডভিত্তিক লোকেশন প্রকাশ করা হয়েছে।",
      keyPointsBn: [
        "টিসিবি ট্রাকে সয়াবিন তেল প্রতি লিটার ১০০ টাকা, মসুর ডাল ৬০ টাকা ও চাল ৩০ টাকা কেজি",
        "কাঁচাবাজারে শাকসবজি, ডিম, ব্রয়লার মুরগি ও মাছের আজকের পাইকারি ও খুচরা দর",
        "অতিরিক্ত মূল্যে পণ্য বিক্রির বিরুদ্ধে ভোক্তা অধিকার হটলাইন ১৫৩৩৭ সচল",
      ],
      category: "economy",
      categoryLabelBn: "দ্রব্যমূল্য ও বাজার",
      badgeColor: "bg-emerald-600 text-white",
      visualGradient: "from-emerald-900 via-green-950 to-zinc-950",
      sourceBn: "ভোক্তা মনিটরিং",
      timeAgoBn: "৩০ মিনিট আগে",
      readingTimeBn: "৩ মিনিট পাঠ",
      href: "/bajaar",
    },
    {
      id: "saradin-jobs",
      titleBn: `সরকারি নিয়োগ বুলেটিন: বিসিএস, ব্যাংক ও মন্ত্রণালয়ে ${toBnDigit(activeJobs.length)}টি চলমান সার্কুলারে ${toBnDigit(totalVacancies.toLocaleString("en-IN"))}টি শূন্যপদ`,
      summaryBn: "বাংলাদেশ সরকারি কর্ম কমিশন (BPSC), বাংলাদেশ ব্যাংক, পেট্রোবাংলা ও প্রাথমিক শিক্ষা অধিদপ্তরের চলমান নিয়োগ বিজ্ঞপ্তিসমূহে টেলিটক পোর্টালের মাধ্যমে অনলাইন আবেদন গ্রহণ চলছে।",
      keyPointsBn: [
        `চলমান যাচাইকৃত সরকারি সার্কুলার সংখ্যা: ${toBnDigit(activeJobs.length)}টি`,
        `মোট ঘোষিত শূন্যপদের সংখ্যা: ${toBnDigit(totalVacancies.toLocaleString("en-IN"))}টি`,
        "প্রতিটি সার্কুলারের আবেদনের শেষ সময় (কাউন্টডাউন) ও সরাসরি আবেদন লিংক পোর্টালে যুক্ত",
      ],
      category: "tech",
      categoryLabelBn: "চাকরি ও ক্যারিয়ার",
      badgeColor: "bg-purple-600 text-white",
      visualGradient: "from-purple-900 via-indigo-950 to-zinc-950",
      sourceBn: "নিয়োগ বুলেটিন",
      timeAgoBn: "আজ সারাদিন",
      readingTimeBn: "৩ মিনিট পাঠ",
      href: "/gov-services?tab=jobs",
    },
    {
      id: "saradin-cng-power",
      titleBn: isCngRationing
        ? "বিকেল ৩টা থেকে রাত ৯টা পর্যন্ত সিএনজি ফিলিং স্টেশন রেশনিং বন্ধ — রাত ৯টায় পুনরায় চালু"
        : "সারাদেশে সিএনজি স্টেশন ও পেট্রোল পাম্পে জ্বালানি সরবরাহ স্বাভাবিক, বিদ্যুৎ গ্রিড সচল",
      summaryBn: "বিদ্যুৎ উন্নয়ন বোর্ড (BPDB) ও পেট্রোবাংলার সর্বশেষ তথ্য অনুযায়ী জাতীয় গ্রিডে ফ্রিকোয়েন্সি স্বাভাবিক রয়েছে এবং ডেসকো-ডিপিডিসি ফিডার স্ট্যাটাস অনলাইনে দেখা যাচ্ছে।",
      keyPointsBn: [
        isCngRationing ? "পিক আওয়ার (৩টা-৯টা) রেশনিং চলছে, রাত ৯টা থেকে গ্যাস সরবরাহ শুরু" : "সিএনজি ও অকটেন/ডিজেল পাম্পগুলোতে এখন স্বাভাবিক সরবরাহ চলছে",
        "অকটেন ১২৫ টাকা/লিটার, ডিজেল ১০৫ টাকা/লিটার ও সিএনজি ৪৩ টাকা/ঘনমিটার",
        "ডেসকো (১৬১২০) ও ডিপিডিসি (১৬১১৬) জরুরি বিদ্যুৎ কন্ট্রোল রুম ২৪ ঘণ্টা খোলা",
      ],
      category: "transit",
      categoryLabelBn: "জ্বালানি ও বিদ্যুৎ",
      badgeColor: "bg-cyan-600 text-white",
      visualGradient: "from-cyan-900 via-slate-900 to-zinc-950",
      sourceBn: "জ্বালানি ডেস্ক",
      timeAgoBn: timeBn,
      readingTimeBn: "২ মিনিট পাঠ",
      href: "/fuel-cng",
    },
    {
      id: "saradin-weather",
      titleBn: "আবহাওয়া অধিদপ্তরের পূর্বাভাস: ৮ বিভাগ ও ৬৪ জেলার লাইভ তাপমাত্রা, বায়ুমান (AQI) ও সতর্কবার্তা",
      summaryBn: "বাংলাদেশ আবহাওয়া অধিদপ্তর (BMD)-এর সিনপটিক ও রাডার পর্যবেক্ষণ অনুযায়ী দেশের প্রধান শহরগুলোর তাপমাত্রা, আর্দ্রতা ও বায়ুদূষণ সূচক লাইভ হালনাগাদ করা হয়েছে।",
      keyPointsBn: [
        "ঢাকা, চট্টগ্রাম, সিলেটসহ ৬৪ জেলার তাৎক্ষণিক তাপমাত্রা ও বৃষ্টির সম্ভাবনা",
        "বায়ুমান সূচক (US AQI) ও সংবেদনশীল নাগরিকদের স্বাস্থ্য সতর্কতা",
        "দুর্যোগের আগাম বার্তা জানতে টোল-ফ্রি হেল্পলাইন ১০৯০ সার্বক্ষণিক সচল",
      ],
      category: "weather",
      categoryLabelBn: "আবহাওয়া ও জলবায়ু",
      badgeColor: "bg-sky-600 text-white",
      visualGradient: "from-sky-900 via-blue-950 to-zinc-950",
      sourceBn: "লাইভ রাডার",
      timeAgoBn: "লাইভ রাডার",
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
      href: "/gov-services?tab=smart_tools&tool=land",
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
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      },
    }
  );
}
