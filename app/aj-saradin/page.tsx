// app/aj-saradin/page.tsx - International-Standard Digital News Portal ("আজ সারাদিন" — Aj Saradin Live Newsroom)
"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import {
  Newspaper,
  Radio,
  RefreshCw,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Search,
  Clock,
  Coins,
  Calculator,
  Phone,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  Flame,
  BookOpen,
  Share2,
  X,
  ChevronRight,
  ChevronLeft,
  Globe,
  Bookmark,
  Check,
  Volume2,
} from "lucide-react";
import { BAJUS_GOLD_SILVER_RATES, BANGLADESH_FOREX_RATES } from "@/lib/forexRatesData";
import { getDhakaDayInfo, toBnDigit } from "@/lib/bangladeshDateHelper";

interface HeadlineItem {
  id: string;
  titleBn: string;
  summaryBn: string;
  keyPointsBn?: string[];
  category: "breaking" | "national" | "economy" | "transit" | "world" | "sports" | "tech" | "weather";
  categoryLabelBn: string;
  badgeColor: string;
  visualGradient?: string;
  sourceBn: string;
  timeAgoBn: string;
  readingTimeBn?: string;
  href: string;
  isExternal?: boolean;
  isBreaking?: boolean;
  isLeadStory?: boolean;
}

const INSTANT_FALLBACK_NEWS: HeadlineItem[] = [
  {
    id: "fallback-gold",
    titleBn: "বাজুস স্বর্ণের বাজারদর: ২২ ক্যারেট প্রতি ভরি ৳১,৩৯,৭৯৩, রেমিট্যান্সে ডলার ৳১২৩.৫১",
    summaryBn:
      "দেশের বাজারে হলমার্ককৃত ২২ ক্যারেট স্বর্ণ প্রতি ভরি (১১.৬৬৪ গ্রাম) ১ লাখ ৩৯ হাজার ৭৯৩ টাকা এবং ২১ ক্যারেট ১ লাখ ৩৩ হাজার ৪৩৬ টাকায় বিক্রি হচ্ছে। পাশাপাশি বৈধ ব্যাংকিং চ্যানেলে ২.৫% সরকারি প্রণোদনাসহ প্রবাসী রেমিট্যান্সের নতুন হার কার্যকর রয়েছে।",
    keyPointsBn: [
      "২২ ক্যারেট হলমার্ক স্বর্ণ: প্রতি ভরি ৳১,৩৯,৭৯৩ (প্রতি গ্রাম ৳১১,৯৮৫)",
      "২১ ক্যারেট হলমার্ক স্বর্ণ: প্রতি ভরি ৳১,৩৩,৪৩৬ (প্রতি গ্রাম ৳১১,৪৪০)",
      "রেমিট্যান্স প্রণোদনা রেট (+২.৫%): মার্কিন ডলার ৳১২৩.৫১, সৌদি রিয়াল ৳৩২.৯২",
    ],
    category: "economy",
    categoryLabelBn: "অর্থনীতি ও বাজার",
    badgeColor: "bg-amber-600 text-white",
    visualGradient: "from-amber-900 via-yellow-950 to-zinc-950",
    sourceBn: "বাজুস ও বাংলাদেশ ব্যাংক ডেস্ক",
    timeAgoBn: "লাইভ বাজারদর",
    readingTimeBn: "২ মিনিট পাঠ",
    href: "/forex",
    isBreaking: true,
    isLeadStory: true,
  },
  {
    id: "fallback-metro",
    titleBn: "উত্তরা-মতিঝিল রুটে মেট্রোরেল MRT-6 চলাচল স্বাভাবিক: এমআরটি ও র‍্যাপিড পাসে ১০% ভাড়া ছাড়",
    summaryBn:
      "ঢাকা ম্যাস ট্রানজিট কোম্পানি লিমিটেড (DMTCL) সূচি অনুযায়ী উত্তরা উত্তর থেকে মতিঝিল পর্যন্ত ১৬টি স্টেশনে মেট্রোরেল নিয়মিত চলাচল করছে। পিক আওয়ারে প্রতি ৬ থেকে ৮ মিনিট পরপর ট্রেন পাওয়া যাচ্ছে।",
    keyPointsBn: [
      "উত্তরা উত্তর থেকে মতিঝিল পর্যন্ত মাত্র ৩৮ মিনিটে শীতাতপ নিয়ন্ত্রিত যাতায়াত",
      "এমআরটি পাস ও র‍্যাপিড পাস ব্যবহারকারীদের জন্য ১০% ভাড়া ছাড়",
      "স্টেশনগুলোর লিফট, এস্কেলেটর ও টিকিট ভেন্ডিং মেশিন সচল",
    ],
    category: "transit",
    categoryLabelBn: "ট্রানজিট ও নগরজীবন",
    badgeColor: "bg-teal-600 text-white",
    visualGradient: "from-teal-900 via-emerald-950 to-zinc-950",
    sourceBn: "ডিএমটিসিএল ট্রানজিট ডেস্ক",
    timeAgoBn: "লাইভ টেলিমেট্রি",
    readingTimeBn: "২ মিনিট পাঠ",
    href: "/metro",
    isBreaking: true,
  },
  {
    id: "fallback-bajaar",
    titleBn: "রাজধানীর কাঁচাবাজার ও টিসিবি আপডেট: ভর্তুকি মূল্যে তেল, ডাল ও চাল বিক্রি চলমান",
    summaryBn:
      "কারওয়ান বাজার ও শ্যামবাজারের পাইকারি দরের সাথে খুচরা বাজারের নিত্যপণ্যের তালিকা এবং টিসিবির ট্রাক সেলের লোকেশন প্রকাশ করা হয়েছে।",
    keyPointsBn: [
      "টিসিবি ট্রাকে সয়াবিন তেল প্রতি লিটার ১০০ টাকা, মসুর ডাল ৬০ টাকা ও চাল ৩০ টাকা কেজি",
      "কাঁচাবাজারে শাকসবজি, ডিম, ব্রয়লার মুরগি ও মাছের আজকের পাইকারি ও খুচরা দর",
      "অতিরিক্ত মূল্যে পণ্য বিক্রির বিরুদ্ধে ভোক্তা অধিকার হটলাইন ১৫৩৩৭ সচল",
    ],
    category: "economy",
    categoryLabelBn: "দ্রব্যমূল্য ও বাজার",
    badgeColor: "bg-emerald-600 text-white",
    visualGradient: "from-emerald-900 via-green-950 to-zinc-950",
    sourceBn: "টিসিবি ও বাজার মনিটরিং সেল",
    timeAgoBn: "৩০ মিনিট আগে",
    readingTimeBn: "৩ মিনিট পাঠ",
    href: "/bajaar",
  },
  {
    id: "fallback-jobs",
    titleBn: "সরকারি নিয়োগ বুলেটিন: বিসিএস, ব্যাংক ও মন্ত্রণালয়ে চলমান সার্কুলারে অনলাইন আবেদন",
    summaryBn:
      "বাংলাদেশ সরকারি কর্ম কমিশন (BPSC), বাংলাদেশ ব্যাংক ও বিভিন্ন মন্ত্রণালয়ের চলমান নিয়োগ বিজ্ঞপ্তিসমূহে টেলিটক পোর্টালের মাধ্যমে অনলাইন আবেদন গ্রহণ চলছে।",
    keyPointsBn: [
      "বিসিএস, সরকারি ব্যাংক, পেট্রোবাংলা ও প্রাথমিক শিক্ষা অধিদপ্তরের চলমান সার্কুলার",
      "প্রতিটি বিজ্ঞপ্তির আবেদনের শেষ সময় (ডেডলাইন কাউন্টডাউন) ও সরাসরি আবেদন লিংক",
      "টেলিটক প্রিপেইড সিমের মাধ্যমে পরীক্ষার ফি জমাদানের পূর্ণাঙ্গ নিয়মাবলি",
    ],
    category: "tech",
    categoryLabelBn: "চাকরি ও ক্যারিয়ার",
    badgeColor: "bg-purple-600 text-white",
    visualGradient: "from-purple-900 via-indigo-950 to-zinc-950",
    sourceBn: "ক্যারিয়ার ও নিয়োগ ডেস্ক",
    timeAgoBn: "আজ সারাদিন",
    readingTimeBn: "৩ মিনিট পাঠ",
    href: "/gov-services?tab=jobs",
  },
  {
    id: "fallback-weather",
    titleBn: "আবহাওয়া অধিদপ্তরের পূর্বাভাস: ৮ বিভাগ ও ৬৪ জেলার লাইভ তাপমাত্রা, বায়ুমান (AQI) ও সতর্কবার্তা",
    summaryBn:
      "বাংলাদেশ আবহাওয়া অধিদপ্তর (BMD)-এর সিনপটিক ও রাডার পর্যবেক্ষণ অনুযায়ী দেশের প্রধান শহরগুলোর তাপমাত্রা, আর্দ্রতা ও বায়ুদূষণ সূচক লাইভ হালনাগাদ করা হয়েছে।",
    keyPointsBn: [
      "ঢাকা, চট্টগ্রাম, সিলেটসহ ৬৪ জেলার তাৎক্ষণিক তাপমাত্রা ও বৃষ্টির সম্ভাবনা",
      "বায়ুমান সূচক (US AQI) ও সংবেদনশীল নাগরিকদের স্বাস্থ্য সতর্কতা",
      "দুর্যোগের আগাম বার্তা জানতে টোল-ফ্রি হেল্পলাইন ১০৯০ সার্বক্ষণিক সচল",
    ],
    category: "weather",
    categoryLabelBn: "আবহাওয়া ও জলবায়ু",
    badgeColor: "bg-sky-600 text-white",
    visualGradient: "from-sky-900 via-blue-950 to-zinc-950",
    sourceBn: "আবহাওয়া অধিদপ্তর (BMD)",
    timeAgoBn: "লাইভ রাডার",
    readingTimeBn: "২ মিনিট পাঠ",
    href: "/weather-aqi",
  },
];

export default function AjSaradinPage() {
  const [headlines, setHeadlines] = useState<HeadlineItem[]>(INSTANT_FALLBACK_NEWS);
  const [updatedAtBn, setUpdatedAtBn] = useState<string>("লাইভ সংস্করণ");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [liveClockBn, setLiveClockBn] = useState<string>("");
  const [breakingTickerIdx, setBreakingTickerIdx] = useState<number>(0);

  // Live Gold & Remittance state for Market Watch & Top Wire
  const [liveGoldRates, setLiveGoldRates] = useState(BAJUS_GOLD_SILVER_RATES);
  const [liveForexRates, setLiveForexRates] = useState(BANGLADESH_FOREX_RATES);

  // Instant Reader Modal State
  const [selectedArticle, setSelectedArticle] = useState<HeadlineItem | null>(null);
  const [readerFontSize, setReaderFontSize] = useState<"normal" | "large">("normal");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const dayInfo = useMemo(() => getDhakaDayInfo(), []);

  const fetchHeadlines = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const [newsRes, forexRes] = await Promise.allSettled([
        fetch(`/api/aj-saradin?_t=${Date.now()}`, { cache: "no-store" }),
        fetch(`/api/forex?_t=${Date.now()}`, { cache: "no-store" }),
      ]);

      if (newsRes.status === "fulfilled" && newsRes.value.ok) {
        const data = await newsRes.value.json();
        if (Array.isArray(data.headlines) && data.headlines.length > 0) {
          setHeadlines(data.headlines);
        }
        if (data.updatedAtBn) {
          setUpdatedAtBn(data.updatedAtBn);
        }
      }

      if (forexRes.status === "fulfilled" && forexRes.value.ok) {
        const fData = await forexRes.value.json();
        if (fData.success) {
          if (Array.isArray(fData.goldRates) && fData.goldRates.length > 0) {
            setLiveGoldRates(fData.goldRates);
          }
          if (Array.isArray(fData.currencies) && fData.currencies.length > 0) {
            setLiveForexRates(fData.currencies);
          }
        }
      }
    } catch (err) {
      console.warn("Failed to load /api/aj-saradin:", err);
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchHeadlines();
    const poll = setInterval(fetchHeadlines, 60000);
    return () => clearInterval(poll);
  }, [fetchHeadlines]);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setLiveClockBn(
        now.toLocaleTimeString("bn-BD", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateClock();
    const t = setInterval(updateClock, 1000);
    return () => clearInterval(t);
  }, []);

  const breakingStories = useMemo(() => {
    const brk = headlines.filter((h) => h.isBreaking || h.category === "breaking");
    return brk.length > 0 ? brk : headlines.slice(0, 5);
  }, [headlines]);

  useEffect(() => {
    if (breakingStories.length <= 1) return;
    const t = setInterval(() => {
      setBreakingTickerIdx((prev) => (prev + 1) % breakingStories.length);
    }, 4500);
    return () => clearInterval(t);
  }, [breakingStories.length]);

  const categories = [
    { id: "all", label: "প্রচ্ছদ (Top Stories)" },
    { id: "breaking", label: "সদ্যপ্রাপ্ত (Breaking)" },
    { id: "national", label: "জাতীয় ও নগর" },
    { id: "economy", label: "অর্থনীতি ও বাজার" },
    { id: "transit", label: "ট্রানজিট ও জ্বালানি" },
    { id: "world", label: "আন্তর্জাতিক" },
    { id: "sports", label: "খেলাধুলা" },
    { id: "tech", label: "প্রযুক্তি ও ক্যারিয়ার" },
    { id: "weather", label: "আবহাওয়া ও জলবায়ু" },
  ];

  const filteredHeadlines = useMemo(() => {
    return headlines.filter((item) => {
      const matchCat =
        activeCategory === "all" ||
        (activeCategory === "breaking"
          ? item.isBreaking || item.category === "breaking"
          : item.category === activeCategory);
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.titleBn.toLowerCase().includes(q) ||
        item.summaryBn.toLowerCase().includes(q) ||
        item.sourceBn.toLowerCase().includes(q) ||
        item.categoryLabelBn.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [headlines, activeCategory, searchQuery]);

  const leadStory = filteredHeadlines[0] || headlines[0];
  const topBriefingStories = filteredHeadlines.slice(1, 5);
  const gridFeedStories = filteredHeadlines.slice(5);
  const mostReadStories = useMemo(() => headlines.slice(0, 6), [headlines]);

  const handleShareStory = async (story: HeadlineItem) => {
    const shareText = `📰 ${story.titleBn} — (${story.sourceBn})\nবিস্তারিত: https://khujedekho.vercel.app/aj-saradin`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: story.titleBn, text: shareText, url: "https://khujedekho.vercel.app/aj-saradin" });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
      setCopiedId(story.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const gold22k = liveGoldRates[0] || BAJUS_GOLD_SILVER_RATES[0];
  const usdRate = liveForexRates[0] || BANGLADESH_FOREX_RATES[0];
  const sarRate = liveForexRates[1] || BANGLADESH_FOREX_RATES[1];

  return (
    <div className="min-h-screen bg-[#f8f9fa] dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 pb-24">
      {/* ===================================================================== */}
      {/* 1. TOP FINANCIAL & TELEMETRY WIRE BAR (BLOOMBERG / REUTERS STYLE)     */}
      {/* ===================================================================== */}
      <div className="bg-zinc-950 text-zinc-300 border-b border-zinc-800 text-[11px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <Link
              href="/"
              className="inline-flex items-center gap-1 font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>মূল পাতা</span>
            </Link>
            <span className="text-zinc-700">|</span>
            <span className="font-bold text-zinc-200">{dayInfo.formattedDateBn}</span>
            {liveClockBn && (
              <>
                <span className="text-zinc-700">|</span>
                <span className="inline-flex items-center gap-1 font-mono font-bold text-amber-400">
                  <Clock className="h-3 w-3" />
                  <span>ঢাকা সময়: {liveClockBn}</span>
                </span>
              </>
            )}
          </div>

          {/* Live Financial & Market Ticker Pills */}
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <Link href="/forex#gold" className="hover:text-amber-300 transition-colors flex items-center gap-1">
              <span className="text-zinc-400">স্বর্ণ (২২ ক্যারেট):</span>
              <span className="font-mono font-black text-amber-400">
                ৳{gold22k.pricePerBhoriTk.toLocaleString("bn-BD")}
              </span>
              <span className={`text-[10px] font-bold ${gold22k.trend === "down" ? "text-rose-400" : "text-emerald-400"}`}>
                ({gold22k.trend === "down" ? "▼ -" : "▲ +"}৳{(gold22k.changeTkPerBhori || 1750).toLocaleString("bn-BD")})
              </span>
            </Link>
            <span className="text-zinc-800 hidden sm:inline">•</span>
            <Link href="/forex" className="hover:text-emerald-300 transition-colors flex items-center gap-1">
              <span className="text-zinc-400">রেমিট্যান্স ডলার:</span>
              <span className="font-mono font-black text-emerald-400">
                ৳{toBnDigit(usdRate.remittanceIncentiveRateTk.toFixed(2))}
              </span>
              <span className={`text-[10px] font-bold ${usdRate.trend === "down" ? "text-rose-400" : "text-emerald-400"}`}>
                ({usdRate.trend === "down" ? "▼ -" : "▲ +"}৳{toBnDigit((usdRate.changeTk || 0.45).toFixed(2))})
              </span>
            </Link>
            <span className="text-zinc-800 hidden md:inline">•</span>
            <Link href="/forex" className="hidden md:flex hover:text-emerald-300 transition-colors items-center gap-1">
              <span className="text-zinc-400">সৌদি রিয়াল:</span>
              <span className="font-mono font-black text-emerald-400">
                ৳{toBnDigit(sarRate.remittanceIncentiveRateTk.toFixed(2))}
              </span>
            </Link>
            <button
              type="button"
              onClick={fetchHeadlines}
              className="inline-flex items-center gap-1 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 px-2.5 py-0.5 font-bold transition-all cursor-pointer active:scale-95"
              title="সংবাদ ফিড রিফ্রেশ করুন"
            >
              <RefreshCw className={`h-3 w-3 text-emerald-400 ${isRefreshing ? "animate-spin" : ""}`} />
              <span>লাইভ সিঙ্ক</span>
            </button>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. INTERNATIONAL NEWSPAPER MASTHEAD HEADER                            */}
      {/* ===================================================================== */}
      <header className="bg-white dark:bg-zinc-900 border-b-2 border-zinc-900 dark:border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 sm:py-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Left Edition Info */}
            <div className="lg:col-span-3 flex items-center lg:items-start flex-row lg:flex-col justify-between gap-2 text-xs border-b lg:border-b-0 pb-3 lg:pb-0 border-zinc-200 dark:border-zinc-800">
              <div className="inline-flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-600" />
                </span>
                <span className="font-black uppercase tracking-wider text-rose-600 dark:text-rose-400 text-[11px]">
                  LIVE DIGITAL EDITION
                </span>
              </div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">
                জাতীয় গণমাধ্যম ও রিয়েল-টাইম নাগরিক টেলিমেট্রি সমন্বিত ২৪ ঘণ্টার সংবাদ প্রবাহ
              </p>
            </div>

            {/* Center Masthead Title */}
            <div className="lg:col-span-6 text-center space-y-1.5">
              <div className="inline-flex items-center justify-center gap-2">
                <span className="h-[1px] w-8 bg-zinc-300 dark:bg-zinc-700 hidden sm:inline-block" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                  AJ SARADIN • BANGLADESH NATIONAL NEWS WIRE
                </span>
                <span className="h-[1px] w-8 bg-zinc-300 dark:bg-zinc-700 hidden sm:inline-block" />
              </div>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white flex items-center justify-center gap-3">
                <span>আজ সারাদিন</span>
                <span className="text-xs sm:text-sm align-middle rounded-full bg-rose-600 text-white px-3 py-1 font-black tracking-wide shadow-sm">
                  সরাসরি
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-medium">
                সত্য ও তাৎক্ষণিক সংবাদের সাথে বাংলাদেশের নাগরিক তথ্যের নির্ভরযোগ্য জার্নাল
              </p>
            </div>

            {/* Right Search Box */}
            <div className="lg:col-span-3 flex flex-col items-stretch lg:items-end gap-2">
              <div className="relative w-full">
                <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="শিরোনাম, বিষয় বা সূত্র খুঁজুন..."
                  className="w-full rounded-full border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 py-2 pl-9 pr-8 text-xs font-bold text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-rose-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-2.5 text-zinc-400 hover:text-zinc-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              <span className="text-[10px] text-zinc-400 font-medium text-right">
                হালনাগাদ: {updatedAtBn} • মোট {toBnDigit(headlines.length)}টি প্রতিবেদন
              </span>
            </div>
          </div>
        </div>

        {/* Sticky Editorial Category Navigation Bar */}
        <div className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-900/95 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-xs"
                      : "text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* 3. BREAKING NEWS BROADCAST RIBBON (CNN / BBC / SOMOY STYLE)           */}
      {/* ===================================================================== */}
      {breakingStories.length > 0 && (
        <div className="bg-gradient-to-r from-rose-700 via-red-700 to-rose-800 text-white shadow-xs">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-white text-rose-700 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-black uppercase tracking-wider shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-rose-600 animate-ping" />
                <span>সদ্যপ্রাপ্ত</span>
              </span>
            </div>

            <div className="flex-1 min-w-0 truncate">
              <button
                type="button"
                onClick={() => setSelectedArticle(breakingStories[breakingTickerIdx % breakingStories.length])}
                className="w-full text-left truncate font-bold hover:text-amber-200 transition-colors cursor-pointer"
              >
                <span>
                  {breakingStories[breakingTickerIdx % breakingStories.length]?.titleBn}
                </span>
                <span className="ml-2 text-[10px] text-rose-200 font-normal">
                  — {breakingStories[breakingTickerIdx % breakingStories.length]?.sourceBn} (
                  {breakingStories[breakingTickerIdx % breakingStories.length]?.timeAgoBn})
                </span>
              </button>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setBreakingTickerIdx(
                    (prev) => (prev - 1 + breakingStories.length) % breakingStories.length
                  )
                }
                className="p-1 rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                aria-label="পূর্ববর্তী ব্রেকিং নিউজ"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setBreakingTickerIdx((prev) => (prev + 1) % breakingStories.length)
                }
                className="p-1 rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                aria-label="পরবর্তী ব্রেকিং নিউজ"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 4. MAIN NEWSROOM CONTAINER                                            */}
      {/* ===================================================================== */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-10">
        {filteredHeadlines.length === 0 ? (
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-12 text-center space-y-3">
            <Newspaper className="h-10 w-10 text-zinc-400 mx-auto" />
            <h2 className="text-lg font-black text-zinc-900 dark:text-white">
              আপনার অনুসন্ধানের সাথে মিলে এমন কোনো সংবাদ পাওয়া যায়নি
            </h2>
            <p className="text-xs text-zinc-500">
              অন্য বিভাগ নির্বাচন করুন অথবা সার্চ বক্স রিসেট করুন।
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 px-4 py-2 text-xs font-black cursor-pointer"
            >
              <span>সব শিরোনাম দেখুন</span>
            </button>
          </div>
        ) : (
          <>
            {/* =============================================================== */}
            {/* SECTION A: ABOVE-THE-FOLD FRONT PAGE (LEAD STORY + TOP 4 STACK) */}
            {/* =============================================================== */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left 7 Columns: Lead Cover Story */}
              {leadStory && (
                <article className="lg:col-span-7 rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
                  {/* Editorial Visual Cover Header */}
                  <div
                    className={`bg-gradient-to-br ${
                      leadStory.visualGradient || "from-slate-900 via-zinc-900 to-neutral-950"
                    } text-white p-6 sm:p-8 relative overflow-hidden`}
                  >
                    <div className="absolute -right-10 -bottom-10 h-56 w-56 rounded-full bg-white/5 blur-2xl pointer-events-none" />
                    <div className="relative z-10 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="rounded-md bg-rose-600 text-white px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider">
                            প্রধান শিরোনাম • LEAD STORY
                          </span>
                          <span
                            className={`rounded-md px-2.5 py-0.5 text-[10px] font-black ${leadStory.badgeColor}`}
                          >
                            {leadStory.categoryLabelBn}
                          </span>
                        </div>
                        <span className="text-[11px] font-bold text-zinc-300 bg-white/10 px-2.5 py-0.5 rounded-full">
                          ⏱️ {leadStory.timeAgoBn} • {leadStory.readingTimeBn || "২ মিনিট পাঠ"}
                        </span>
                      </div>

                      <h2
                        onClick={() => setSelectedArticle(leadStory)}
                        className="text-xl sm:text-3xl font-black leading-snug tracking-tight text-white hover:text-amber-200 transition-colors cursor-pointer"
                      >
                        {leadStory.titleBn}
                      </h2>

                      <div className="flex items-center gap-2 text-xs text-zinc-300 pt-1">
                        <span className="font-black text-amber-300">{leadStory.sourceBn}</span>
                        <span>•</span>
                        <span>আজ সারাদিন ভেরিফাইড নিউজ ডেস্ক</span>
                      </div>
                    </div>
                  </div>

                  {/* Lead Story Deck, Bullet Takeaways & Action Bar */}
                  <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-4">
                      <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">
                        {leadStory.summaryBn}
                      </p>

                      {leadStory.keyPointsBn && leadStory.keyPointsBn.length > 0 && (
                        <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-800 p-4 space-y-2">
                          <span className="text-[11px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
                            📌 প্রতিবেদনের মূল তথ্যসমূহ (Key Highlights)
                          </span>
                          <ul className="space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                            {leadStory.keyPointsBn.map((pt, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="text-rose-600 dark:text-rose-400 font-black mt-0.5">
                                  ▪
                                </span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedArticle(leadStory)}
                        className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-950 px-4 py-2.5 text-xs font-black transition-all cursor-pointer shadow-xs"
                      >
                        <BookOpen className="h-4 w-4" />
                        <span>পাঠক ভিউতে বিস্তারিত পড়ুন</span>
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleShareStory(leadStory)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 px-3 py-2 text-xs font-bold text-zinc-700 dark:text-zinc-300 cursor-pointer"
                        >
                          {copiedId === leadStory.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                              <span>কপি হয়েছে</span>
                            </>
                          ) : (
                            <>
                              <Share2 className="h-3.5 w-3.5" />
                              <span>শেয়ার</span>
                            </>
                          )}
                        </button>

                        {leadStory.isExternal ? (
                          <a
                            href={leadStory.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 px-3.5 py-2 text-xs font-black text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 transition-colors"
                          >
                            <span>মূল সংবাদপত্র</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <Link
                            href={leadStory.href}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 px-3.5 py-2 text-xs font-black text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 transition-colors"
                          >
                            <span>সংশ্লিষ্ট লাইভ সেবা</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              )}

              {/* Right 5 Columns: Top 4 Developing Stories Stack (Reuters / BBC Briefing Style) */}
              <div className="lg:col-span-5 rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between border-b-2 border-zinc-900 dark:border-zinc-700 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-600" />
                    <h3 className="font-black text-sm sm:text-base uppercase tracking-tight text-zinc-950 dark:text-white">
                      শীর্ষ সংবাদ ব্রিফিং (Top Briefing)
                    </h3>
                  </div>
                  <span className="text-[11px] font-bold text-zinc-500">আজকের প্রধান ৪</span>
                </div>

                <div className="divide-y divide-zinc-100 dark:divide-zinc-800 flex-1 flex flex-col justify-around">
                  {topBriefingStories.map((story, i) => (
                    <div
                      key={story.id}
                      onClick={() => setSelectedArticle(story)}
                      className="py-3.5 first:pt-1 last:pb-1 group cursor-pointer flex items-start gap-3.5"
                    >
                      <span className="text-2xl font-black font-mono text-zinc-300 dark:text-zinc-700 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors leading-none mt-0.5 select-none">
                        ০{toBnDigit(i + 1)}
                      </span>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center gap-2 text-[10px]">
                          <span
                            className={`rounded-sm px-1.5 py-0.2 font-black ${story.badgeColor}`}
                          >
                            {story.categoryLabelBn}
                          </span>
                          <span className="font-bold text-zinc-500 dark:text-zinc-400 truncate">
                            {story.sourceBn}
                          </span>
                          <span className="text-zinc-400">• {story.timeAgoBn}</span>
                        </div>
                        <h4 className="font-black text-sm sm:text-[15px] text-zinc-900 dark:text-zinc-100 group-hover:text-rose-600 dark:group-hover:text-amber-300 transition-colors leading-snug line-clamp-2">
                          {story.titleBn}
                        </h4>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
                  <span>যেকোনো শিরোনামে ক্লিক করে সংক্ষেপে পড়ুন</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    ২৪/৭ অটো-আপডেট
                  </span>
                </div>
              </div>
            </section>

            {/* =============================================================== */}
            {/* SECTION B: 12-COLUMN EDITORIAL GRID + TRENDING/MARKET SIDEBAR   */}
            {/* =============================================================== */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left 8 Columns: Newspaper Story Cards Grid */}
              <div className="lg:col-span-8 space-y-5">
                <div className="flex items-center justify-between border-b-2 border-zinc-900 dark:border-zinc-700 pb-2.5">
                  <h2 className="text-lg sm:text-xl font-black text-zinc-950 dark:text-white flex items-center gap-2">
                    <Newspaper className="h-5 w-5 text-rose-600" />
                    <span>সর্বশেষ সংবাদ প্রবাহ ও নাগরিক প্রতিবেদন</span>
                  </h2>
                  <span className="text-xs font-bold text-zinc-500">
                    মোট {toBnDigit(filteredHeadlines.length)}টি সংবাদ
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {(gridFeedStories.length > 0 ? gridFeedStories : filteredHeadlines).map(
                    (item) => (
                      <article
                        key={item.id}
                        className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
                      >
                        {/* Top Accent Strip */}
                        <div>
                          <div
                            className={`h-1.5 w-full bg-gradient-to-r ${
                              item.visualGradient || "from-emerald-600 to-teal-700"
                            }`}
                          />
                          <div className="p-5 space-y-3">
                            <div className="flex items-center justify-between gap-2 text-[11px]">
                              <span
                                className={`rounded-md px-2 py-0.5 text-[10px] font-black ${item.badgeColor}`}
                              >
                                {item.categoryLabelBn}
                              </span>
                              <span className="text-zinc-400 font-semibold">
                                {item.timeAgoBn} • {item.readingTimeBn || "২ মিনিট পাঠ"}
                              </span>
                            </div>

                            <h3
                              onClick={() => setSelectedArticle(item)}
                              className="text-base font-black text-zinc-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-amber-300 transition-colors leading-snug cursor-pointer"
                            >
                              {item.titleBn}
                            </h3>

                            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                              {item.summaryBn}
                            </p>
                          </div>
                        </div>

                        <div className="px-5 py-3 bg-zinc-50/70 dark:bg-zinc-800/40 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs">
                          <span className="font-bold text-zinc-500 dark:text-zinc-400 truncate max-w-[140px]">
                            সূত্র: {item.sourceBn}
                          </span>

                          <div className="flex items-center gap-2.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => setSelectedArticle(item)}
                              className="font-black text-zinc-800 dark:text-zinc-200 hover:text-rose-600 dark:hover:text-amber-300 cursor-pointer"
                            >
                              পাঠক ভিউ
                            </button>
                            <span className="text-zinc-300 dark:text-zinc-700">|</span>
                            {item.isExternal ? (
                              <a
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-black text-emerald-700 dark:text-emerald-400 hover:underline"
                              >
                                <span>মূল সূত্র</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            ) : (
                              <Link
                                href={item.href}
                                className="inline-flex items-center gap-1 font-black text-emerald-700 dark:text-emerald-400 hover:underline"
                              >
                                <span>সেবা দেখুন</span>
                                <ArrowRight className="h-3 w-3" />
                              </Link>
                            )}
                          </div>
                        </div>
                      </article>
                    )
                  )}
                </div>
              </div>

              {/* Right 4 Columns: Sticky International News Sidebar */}
              <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
                {/* 1. MOST READ / TRENDING RANKED LIST (BBC / Prothom Alo Style) */}
                <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between border-b-2 border-zinc-900 dark:border-zinc-700 pb-2.5">
                    <h3 className="font-black text-sm uppercase tracking-tight text-zinc-950 dark:text-white flex items-center gap-1.5">
                      <Flame className="h-4 w-4 text-rose-600" />
                      <span>সর্বাধিক পঠিত (Most Read)</span>
                    </h3>
                    <span className="text-[10px] font-bold text-rose-600 bg-rose-50 dark:bg-rose-950/60 px-2 py-0.5 rounded-full">
                      ট্রেন্ডিং
                    </span>
                  </div>

                  <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {mostReadStories.map((item, idx) => (
                      <div
                        key={`most-${item.id}`}
                        onClick={() => setSelectedArticle(item)}
                        className="py-3 first:pt-0 last:pb-0 flex items-start gap-3 group cursor-pointer"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800 font-mono text-xs font-black text-zinc-700 dark:text-zinc-300 group-hover:bg-rose-600 group-hover:text-white transition-colors mt-0.5">
                          {toBnDigit(idx + 1)}
                        </span>
                        <div className="min-w-0 space-y-0.5">
                          <p className="text-xs font-black text-zinc-900 dark:text-zinc-100 group-hover:text-rose-600 dark:group-hover:text-amber-300 transition-colors leading-snug line-clamp-2">
                            {item.titleBn}
                          </p>
                          <span className="text-[10px] text-zinc-400 block">
                            {item.sourceBn} • {item.timeAgoBn}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. MARKET WATCH: BAJUS GOLD & FOREX TERMINAL */}
                <div className="rounded-3xl border border-amber-300/80 dark:border-amber-800/70 bg-gradient-to-b from-amber-50/60 to-white dark:from-amber-950/25 dark:to-zinc-900 p-5 shadow-2xs space-y-3.5">
                  <div className="flex items-center justify-between border-b border-amber-200/70 dark:border-zinc-800 pb-2.5">
                    <span className="font-black text-sm text-zinc-900 dark:text-white flex items-center gap-1.5">
                      <Coins className="h-4 w-4 text-amber-600" />
                      <span>মার্কেট ওয়াচ: স্বর্ণ ও মুদ্রা</span>
                    </span>
                    <Link
                      href="/forex"
                      className="text-[11px] font-black text-amber-700 dark:text-amber-400 hover:underline"
                    >
                      ক্যালকুলেটর →
                    </Link>
                  </div>

                  <div className="space-y-2 text-xs">
                    {liveGoldRates.slice(0, 2).map((g) => {
                      const isDown = g.trend === "down";
                      const delta = Math.abs(g.changeTkPerBhori || 0);
                      return (
                        <div
                          key={g.id}
                          className="flex items-center justify-between rounded-xl bg-white dark:bg-zinc-800/80 p-2.5 border border-amber-200/60 dark:border-zinc-700"
                        >
                          <div>
                            <span className="font-bold text-zinc-900 dark:text-white block">
                              🥇 {g.caratBn}
                            </span>
                            <span className="text-[10px] text-zinc-500">
                              প্রতি গ্রাম: ৳{g.pricePerGramTk.toLocaleString("bn-BD")}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="font-black font-mono text-amber-700 dark:text-amber-400 block">
                              ৳{g.pricePerBhoriTk.toLocaleString("bn-BD")}/ভরি
                            </span>
                            <span
                              className={`text-[10px] font-black ${
                                isDown ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400"
                              }`}
                            >
                              {isDown ? `▼ -৳${delta.toLocaleString("bn-BD")} কমলো` : `▲ +৳${delta.toLocaleString("bn-BD")} বাড়লো`}
                            </span>
                          </div>
                        </div>
                      );
                    })}

                    {liveForexRates.slice(0, 3).map((c) => {
                      const isDown = c.trend === "down";
                      const delta = Math.abs(c.changeTk || 0);
                      return (
                        <div
                          key={c.code}
                          className="flex items-center justify-between rounded-xl bg-emerald-50/60 dark:bg-zinc-800/80 p-2.5 border border-emerald-200/60 dark:border-zinc-700"
                        >
                          <div>
                            <span className="font-bold text-zinc-900 dark:text-white block">
                              {c.flagEmoji} {c.nameBn} ({c.code})
                            </span>
                            <span className="text-[10px] text-zinc-500">২.৫% প্রণোদনাসহ</span>
                          </div>
                          <div className="text-right">
                            <span className="font-black font-mono text-emerald-700 dark:text-emerald-400 block">
                              ৳{toBnDigit(c.remittanceIncentiveRateTk.toFixed(2))}
                            </span>
                            <span
                              className={`text-[10px] font-black ${
                                isDown ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400"
                              }`}
                            >
                              {isDown
                                ? `▼ -৳${toBnDigit(delta.toFixed(2))} কমলো`
                                : `▲ +৳${toBnDigit(delta.toFixed(2))} বাড়লো`}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 3. CIVIC CALCULATORS & EMERGENCY DESK */}
                <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-2xs space-y-3">
                  <h3 className="font-black text-sm text-zinc-900 dark:text-white flex items-center gap-1.5">
                    <Calculator className="h-4 w-4 text-emerald-600" />
                    <span>নাগরিক ক্যালকুলেটর ও সেবা ডক</span>
                  </h3>
                  <div className="grid grid-cols-1 gap-2 text-xs">
                    <Link
                      href="/gov-services?tab=smart_tools&tool=land"
                      className="flex items-center justify-between rounded-xl bg-zinc-50 dark:bg-zinc-800 hover:bg-emerald-50 dark:hover:bg-zinc-750 p-3 border border-zinc-200/80 dark:border-zinc-700 transition-colors"
                    >
                      <span className="font-bold text-zinc-900 dark:text-white">
                        📐 জমির হিসাব (শতক, কাঠা ও বিঘা)
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-emerald-600" />
                    </Link>
                    <Link
                      href="/gov-services?tab=smart_tools&tool=electricity"
                      className="flex items-center justify-between rounded-xl bg-zinc-50 dark:bg-zinc-800 hover:bg-emerald-50 dark:hover:bg-zinc-750 p-3 border border-zinc-200/80 dark:border-zinc-700 transition-colors"
                    >
                      <span className="font-bold text-zinc-900 dark:text-white">
                        ⚡ বিদ্যুৎ বিল ও যাকাত ক্যালকুলেটর
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-emerald-600" />
                    </Link>
                    <Link
                      href="/gov-services?tab=prizebond"
                      className="flex items-center justify-between rounded-xl bg-zinc-50 dark:bg-zinc-800 hover:bg-emerald-50 dark:hover:bg-zinc-750 p-3 border border-zinc-200/80 dark:border-zinc-700 transition-colors"
                    >
                      <span className="font-bold text-zinc-900 dark:text-white">
                        🏆 ১০০ টাকার প্রাইজবন্ড ফলাফল চেকার
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-emerald-600" />
                    </Link>
                  </div>
                </div>
              </aside>
            </section>
          </>
        )}
      </main>

      {/* ===================================================================== */}
      {/* 5. INSTANT ARTICLE READER MODAL (সংবাদ পাঠক ভিউ)                      */}
      {/* ===================================================================== */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="px-6 py-4 bg-zinc-950 text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className={`rounded-md px-2.5 py-0.5 text-[10px] font-black ${selectedArticle.badgeColor}`}>
                  {selectedArticle.categoryLabelBn}
                </span>
                <span className="text-xs font-bold text-zinc-300">
                  {selectedArticle.sourceBn} • {selectedArticle.timeAgoBn}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setReaderFontSize((prev) => (prev === "normal" ? "large" : "normal"))
                  }
                  className="rounded-lg bg-white/10 hover:bg-white/20 px-2.5 py-1 text-xs font-black text-white cursor-pointer"
                  title="লেখার আকার পরিবর্তন করুন"
                >
                  {readerFontSize === "normal" ? "A+" : "A-"}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="rounded-lg bg-white/10 hover:bg-rose-600 p-1.5 text-white transition-colors cursor-pointer"
                  aria-label="বন্ধ করুন"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-5">
              <h2
                className={`font-black text-zinc-950 dark:text-white leading-snug ${
                  readerFontSize === "large" ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                }`}
              >
                {selectedArticle.titleBn}
              </h2>

              <p
                className={`text-zinc-700 dark:text-zinc-300 leading-relaxed ${
                  readerFontSize === "large" ? "text-base sm:text-lg" : "text-sm sm:text-base"
                }`}
              >
                {selectedArticle.summaryBn}
              </p>

              {selectedArticle.keyPointsBn && selectedArticle.keyPointsBn.length > 0 && (
                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/70 border border-zinc-200 dark:border-zinc-700 p-4 space-y-2">
                  <span className="text-xs font-black text-zinc-900 dark:text-white block">
                    📌 সারসংক্ষেপ ও মূল তথ্য:
                  </span>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                    {selectedArticle.keyPointsBn.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-emerald-600 font-black">✓</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleShareStory(selectedArticle)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2.5 text-xs font-bold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 cursor-pointer"
                >
                  <Share2 className="h-4 w-4" />
                  <span>{copiedId === selectedArticle.id ? "লিংক কপি হয়েছে!" : "সংবাদটি শেয়ার করুন"}</span>
                </button>

                {selectedArticle.isExternal ? (
                  <a
                    href={selectedArticle.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 text-xs font-black shadow-sm transition-all"
                  >
                    <span>মূল সংবাদপত্রে সম্পূর্ণ প্রতিবেদন পড়ুন</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <Link
                    href={selectedArticle.href}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 text-xs font-black shadow-sm transition-all"
                  >
                    <span>সংশ্লিষ্ট লাইভ সেবা ও বিস্তারিত দেখুন</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
