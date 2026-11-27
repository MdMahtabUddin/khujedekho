// components/DhakaLiveAlertTicker.tsx - Alternating National Toll-Free Helplines & "আজ সারাদিন" Live News Headlines Ticker
"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ChevronLeft,
  Phone,
  ShieldAlert,
  Newspaper,
  Radio,
  ExternalLink,
  Sparkles,
  Play,
  Pause,
} from "lucide-react";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import { useSectionSettings } from "@/components/SectionSettingsContext";
import { showMaintenanceWarning } from "@/components/MaintenanceWarningModal";

interface DhakaLiveAlertTickerProps {
  isNightMode?: boolean;
  onToggleNightMode?: (active: boolean) => void;
}

export interface HelplineAlertCard {
  id: string;
  shortCode: string;
  nameBn: string;
  whyCallBn: string;
  badgeBn: string;
  isTollFree: boolean;
  colorScheme: {
    bg: string;
    border: string;
    codeBg: string;
  };
}

export interface SaradinHeadlineItem {
  id: string;
  titleBn: string;
  categoryLabelBn: string;
  badgeColor: string;
  sourceBn: string;
  timeAgoBn: string;
  href: string;
  isExternal?: boolean;
}

// 14 National Toll-Free Helplines
const ALL_14_HELPLINES: HelplineAlertCard[] = [
  {
    id: "hl-999",
    shortCode: "999",
    nameBn: "জাতীয় জরুরি সেবা",
    whyCallBn: "পুলিশের নিরাপত্তা, অগ্নিকাণ্ডে উদ্ধার বা রোগীর অ্যাম্বুলেন্স পাঠানোর জরুরি প্রয়োজনে",
    badgeBn: "🚨 জরুরি সেবা",
    isTollFree: true,
    colorScheme: {
      bg: "from-rose-950/95 via-zinc-950 to-rose-950/95",
      border: "border-rose-500/40",
      codeBg: "bg-rose-600 text-white shadow-rose-600/30",
    },
  },
  {
    id: "hl-16263",
    shortCode: "16263",
    nameBn: "স্বাস্থ্য বাতায়ন",
    whyCallBn: "২৪ ঘণ্টা অভিজ্ঞ এমবিবিএস ডাক্তারের সরাসরি ফ্রি চিকিৎসা পরামর্শ ও সরকারি হাসপাতালের তথ্যে",
    badgeBn: "🩺 স্বাস্থ্য",
    isTollFree: true,
    colorScheme: {
      bg: "from-emerald-950/95 via-zinc-950 to-emerald-950/95",
      border: "border-emerald-500/40",
      codeBg: "bg-emerald-600 text-white shadow-emerald-600/30",
    },
  },
  {
    id: "hl-333",
    shortCode: "333",
    nameBn: "জাতীয় তথ্য ও নাগরিক সেবা",
    whyCallBn: "সরকারি সামাজিক ভাতা, সেবা পাওয়ার নিয়ম, জেলা প্রশাসন ও নাগরিক সমস্যার প্রতিকারে",
    badgeBn: "🏛️ নাগরিক সেবা",
    isTollFree: true,
    colorScheme: {
      bg: "from-teal-950/95 via-zinc-950 to-teal-950/95",
      border: "border-teal-500/40",
      codeBg: "bg-teal-600 text-white shadow-teal-600/30",
    },
  },
  {
    id: "hl-109",
    shortCode: "109",
    nameBn: "নারী ও শিশু নির্যাতন প্রতিরোধ",
    whyCallBn: "পারিবারিক সহিংসতা, বাল্যবিয়ে প্রতিরোধ ও নির্যাতিত নারী-শিশুর তাৎক্ষণিক আইনি সুরক্ষায়",
    badgeBn: "🛡️ নারী ও শিশু",
    isTollFree: true,
    colorScheme: {
      bg: "from-purple-950/95 via-zinc-950 to-purple-950/95",
      border: "border-purple-500/40",
      codeBg: "bg-purple-600 text-white shadow-purple-600/30",
    },
  },
  {
    id: "hl-1098",
    shortCode: "1098",
    nameBn: "চাইল্ড হেল্পলাইন",
    whyCallBn: "ঝুঁকিতে থাকা শিশু উদ্ধার, শিশুশ্রম ও বাল্যবিয়ে বন্ধ এবং অবহেলিত শিশুর জরুরি আশ্রয়ে",
    badgeBn: "👶 শিশু সহায়তা",
    isTollFree: true,
    colorScheme: {
      bg: "from-pink-950/95 via-zinc-950 to-pink-950/95",
      border: "border-pink-500/40",
      codeBg: "bg-pink-600 text-white shadow-pink-600/30",
    },
  },
  {
    id: "hl-1090",
    shortCode: "1090",
    nameBn: "দুর্যোগের আগাম বার্তা ও সতর্কতা",
    whyCallBn: "বন্যা, ঘূর্ণিঝড় পূর্বাভাস ও সমুদ্র ও নদীবন্দরের লাইভ সতর্কতা সংকেত জানতে",
    badgeBn: "🌪️ দুর্যোগ বার্তা",
    isTollFree: true,
    colorScheme: {
      bg: "from-amber-950/95 via-zinc-950 to-amber-950/95",
      border: "border-amber-500/40",
      codeBg: "bg-amber-500 text-zinc-950 shadow-amber-500/30",
    },
  },
  {
    id: "hl-16122",
    shortCode: "16122",
    nameBn: "ভূমি সেবা ও খতিয়ান",
    whyCallBn: "ই-নামজারি, খতিয়ান (পর্চা), জমির খাজনা প্রদান ও দাগের তথ্য অনলাইনে যাচাই করতে",
    badgeBn: "📜 ভূমি সেবা",
    isTollFree: true,
    colorScheme: {
      bg: "from-emerald-950/95 via-zinc-950 to-emerald-950/95",
      border: "border-emerald-600/40",
      codeBg: "bg-emerald-700 text-white shadow-emerald-700/30",
    },
  },
  {
    id: "hl-105",
    shortCode: "105",
    nameBn: "জাতীয় পরিচয়পত্র এনআইডি",
    whyCallBn: "নতুন ভোটার আবেদন, এনআইডি সংশোধন, রিইস্যু ও স্মার্ট কার্ড পাওয়ার তথ্যে",
    badgeBn: "🪪 জাতীয় পরিচয়পত্র",
    isTollFree: true,
    colorScheme: {
      bg: "from-blue-950/95 via-zinc-950 to-blue-950/95",
      border: "border-blue-500/40",
      codeBg: "bg-blue-600 text-white shadow-blue-600/30",
    },
  },
  {
    id: "hl-106",
    shortCode: "106",
    nameBn: "দুদক হটলাইন",
    whyCallBn: "সরকারি সেবা পেতে ঘুষ বা দুর্নীতির মুখোমুখি হলে সরাসরি টোল-ফ্রি অভিযোগ জানাতে",
    badgeBn: "⚖️ দুদক হটলাইন",
    isTollFree: true,
    colorScheme: {
      bg: "from-red-950/95 via-zinc-950 to-red-950/95",
      border: "border-red-600/40",
      codeBg: "bg-red-700 text-white shadow-red-700/30",
    },
  },
  {
    id: "hl-15337",
    shortCode: "15337",
    nameBn: "ভোক্তা অধিকার সংরক্ষণ",
    whyCallBn: "দোকানে অতিরিক্ত দাম নেওয়া বা ভেজাল পণ্যের বিরুদ্ধে অভিযোগ জানাতে (জরিমানার ২৫% পাবেন গ্রাহক)",
    badgeBn: "🛍️ ভোক্তা অধিকার",
    isTollFree: true,
    colorScheme: {
      bg: "from-cyan-950/95 via-zinc-950 to-cyan-950/95",
      border: "border-cyan-500/40",
      codeBg: "bg-cyan-600 text-white shadow-cyan-600/30",
    },
  },
  {
    id: "hl-16445",
    shortCode: "16445",
    nameBn: "কৃষি কল সেন্টার",
    whyCallBn: "ফসলের রোগবালাই দমন, আধুনিক বীজ, সার ও মৎস্য-গবাদিপশুর তাৎক্ষণিক বিশেষজ্ঞ পরামর্শে",
    badgeBn: "🌾 কৃষি ও মৎস্য",
    isTollFree: true,
    colorScheme: {
      bg: "from-lime-950/95 via-zinc-950 to-lime-950/95",
      border: "border-lime-600/40",
      codeBg: "bg-lime-700 text-white shadow-lime-700/30",
    },
  },
  {
    id: "hl-16575",
    shortCode: "16575",
    nameBn: "প্রবাসী কল্যাণ ও অভিবাসী",
    whyCallBn: "বিদেশে কর্মী সহায়তা, ভিসা যাচাই, মরদেহ দেশে আনা ও কল্যাণ তহবিলের আর্থিক অনুদানে",
    badgeBn: "✈️ প্রবাসী কল্যাণ",
    isTollFree: true,
    colorScheme: {
      bg: "from-sky-950/95 via-zinc-950 to-sky-950/95",
      border: "border-sky-600/40",
      codeBg: "bg-sky-700 text-white shadow-sky-700/30",
    },
  },
  {
    id: "hl-16430",
    shortCode: "16430",
    nameBn: "বিনামূল্যে সরকারি আইনি সহায়তা",
    whyCallBn: "আদালতে অসচ্ছল নাগরিকদের সম্পূর্ণ বিনামূল্যে সরকারি খরচে আইনজীবী ও আইনি সহায়তায়",
    badgeBn: "⚖️ ফ্রি আইনি সহায়তা",
    isTollFree: true,
    colorScheme: {
      bg: "from-indigo-950/95 via-zinc-950 to-indigo-950/95",
      border: "border-indigo-500/40",
      codeBg: "bg-indigo-600 text-white shadow-indigo-600/30",
    },
  },
  {
    id: "hl-kan-pete-roi",
    shortCode: "01779-554391",
    nameBn: "মানসিক স্বাস্থ্য ও ক্রাইসিস সাপোর্ট",
    whyCallBn: "তীব্র মানসিক বিষণ্নতা, একাকীত্ব বা দুশ্চিন্তায় অভিজ্ঞদের গোপনীয় মানসিক সহায়তা পেতে",
    badgeBn: "🧠 মানসিক স্বাস্থ্য",
    isTollFree: false,
    colorScheme: {
      bg: "from-violet-950/95 via-zinc-950 to-violet-950/95",
      border: "border-violet-500/40",
      codeBg: "bg-violet-600 text-white shadow-violet-600/30",
    },
  },
];

// Initial fallback headlines before live /api/aj-saradin response arrives
const INITIAL_SARADIN_HEADLINES: SaradinHeadlineItem[] = [
  {
    id: "init-1",
    titleBn: "মেট্রোরেল MRT-6 উত্তরা-মতিঝিল রুটে চলাচল স্বাভাবিক — এমআরটি ও র‍্যাপিড পাসে ১০% ভাড়া ছাড়",
    categoryLabelBn: "🚇 ট্রানজিট লাইভ",
    badgeColor: "bg-teal-600 text-white",
    sourceBn: "লাইভ আপডেট",
    timeAgoBn: "লাইভ টেলিমেট্রি",
    href: "/metro",
  },
  {
    id: "init-2",
    titleBn: "বাজুস স্বর্ণের বাজারদর: ২২ ক্যারেট প্রতি ভরি ৳১,৩৯,৭৯৩ এবং বৈধ রেমিট্যান্সে ২.৫% সরকারি প্রণোদনা",
    categoryLabelBn: "🥇 স্বর্ণ ও রেমিট্যান্স",
    badgeColor: "bg-amber-600 text-white",
    sourceBn: "লাইভ আপডেট",
    timeAgoBn: "আজকের দর",
    href: "/forex",
  },
  {
    id: "init-3",
    titleBn: "ঢাকা ও বিভাগীয় শহরে টিসিবির ভর্তুকি মূল্যে নিত্যপণ্য বিক্রি চলমান — কাঁচাবাজারের সর্বশেষ দরদাম",
    categoryLabelBn: "🛒 বাজারদর ও টিসিবি",
    badgeColor: "bg-emerald-600 text-white",
    sourceBn: "লাইভ আপডেট",
    timeAgoBn: "আজ সারাদিন",
    href: "/bajaar",
  },
  {
    id: "init-4",
    titleBn: "বিসিএস, ব্যাংক ও সরকারি দপ্তরে চলমান নিয়োগ বিজ্ঞপ্তি — ডেডলাইন কাউন্টডাউন ও অনলাইন আবেদন",
    categoryLabelBn: "💼 চাকরি ও ক্যারিয়ার",
    badgeColor: "bg-purple-600 text-white",
    sourceBn: "লাইভ আপডেট",
    timeAgoBn: "চলমান",
    href: "/gov-services-jobs",
  },
  {
    id: "init-5",
    titleBn: "৬৪ জেলার লাইভ আবহাওয়া রাডার, তাপমাত্রা ও ঢাকার বায়ুমান (AQI) সতর্কবার্তা এক নজরে দেখুন",
    categoryLabelBn: "⛈️ আবহাওয়া ও বায়ুমান",
    badgeColor: "bg-sky-600 text-white",
    sourceBn: "লাইভ আপডেট",
    timeAgoBn: "লাইভ রাডার",
    href: "/weather-aqi",
  },
  {
    id: "init-6",
    titleBn: "ডিজিটাল ভূমি সেবা ও স্মার্ট ক্যালকুলেটর: শতক, কাঠা, বিঘা জমির হিসাব, বিদ্যুৎ বিল ও যাকাত নির্ণয়",
    categoryLabelBn: "📐 জমির হিসাব ও টুলস",
    badgeColor: "bg-emerald-700 text-white",
    sourceBn: "লাইভ আপডেট",
    timeAgoBn: "সার্বক্ষণিক",
    href: "/gov-services-smart_tools?tool=land",
  },
];

export function DhakaLiveAlertTicker({
  isNightMode = false,
}: DhakaLiveAlertTickerProps) {
  const { settings } = useSectionSettings();
  // Mode alternates strictly: "helpline" (1..14) -> "saradin" (1..N) -> "helpline" (1..14)
  const [tickerMode, setTickerMode] = useState<"helpline" | "saradin">("helpline");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [headlines, setHeadlines] = useState<SaradinHeadlineItem[]>(INITIAL_SARADIN_HEADLINES);

  const effectiveHeadlines: SaradinHeadlineItem[] = React.useMemo(() => {
    if (settings?.maintenanceNoticeActive) {
      return [
        {
          id: "maint-live-ticker-alert",
          titleBn:
            settings.maintenanceNoticeText ||
            "সার্ভার আপগ্রেডেশন ও সিস্টেম আধুনিকায়নের কাজ চলছে। সাময়িক অসুবিধার জন্য আন্তরিক দুঃখ প্রকাশ করছি। জরুরি সেবা সচল রয়েছে।",
          categoryLabelBn: "🛠️ আপগ্রেড নোটিশ",
          badgeColor: "bg-amber-500 text-zinc-950 font-black",
          sourceBn: "খুঁজেদেখো সাপোর্ট",
          timeAgoBn: "এখনই",
          href: "#maintenance",
        },
        ...headlines,
      ];
    }
    return headlines;
  }, [settings?.maintenanceNoticeActive, settings?.maintenanceNoticeText, headlines]);

  const loadLiveHeadlines = useCallback(async () => {
    try {
      const res = await fetch(`/api/aj-saradin?_t=${Date.now()}`, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.headlines) && data.headlines.length > 0) {
          setHeadlines(data.headlines);
        }
      }
    } catch {
      // Keep fallback headlines silently
    }
  }, []);

  useEffect(() => {
    loadLiveHeadlines();
    const poll = setInterval(loadLiveHeadlines, 60 * 60 * 1000);
    return () => clearInterval(poll);
  }, [loadLiveHeadlines]);

  const currentListLength =
    tickerMode === "helpline" ? ALL_14_HELPLINES.length : effectiveHeadlines.length;

  // Sequential cycle: Helpline 1..14 -> then Aj Saradin 1..N -> then Helpline 1..14
  const stepForward = useCallback(() => {
    if (tickerMode === "helpline") {
      if (activeIndex + 1 < ALL_14_HELPLINES.length) {
        setActiveIndex(activeIndex + 1);
      } else {
        // Helpline finished -> Switch to "আজ সারাদিন" News Headlines!
        setTickerMode("saradin");
        setActiveIndex(0);
      }
    } else {
      if (activeIndex + 1 < effectiveHeadlines.length) {
        setActiveIndex(activeIndex + 1);
      } else {
        // "আজ সারাদিন" Headlines finished -> Switch back to Helplines!
        setTickerMode("helpline");
        setActiveIndex(0);
      }
    }
  }, [tickerMode, activeIndex, effectiveHeadlines.length]);

  const stepBackward = useCallback(() => {
    if (tickerMode === "helpline") {
      if (activeIndex > 0) {
        setActiveIndex(activeIndex - 1);
      } else {
        setTickerMode("saradin");
        setActiveIndex(Math.max(0, effectiveHeadlines.length - 1));
      }
    } else {
      if (activeIndex > 0) {
        setActiveIndex(activeIndex - 1);
      } else {
        setTickerMode("helpline");
        setActiveIndex(ALL_14_HELPLINES.length - 1);
      }
    }
  }, [tickerMode, activeIndex, effectiveHeadlines.length]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(stepForward, 4200);
    return () => clearInterval(timer);
  }, [isPaused, stepForward]);

  const currentHelpline =
    ALL_14_HELPLINES[activeIndex % ALL_14_HELPLINES.length] || ALL_14_HELPLINES[0];
  const currentHeadline =
    effectiveHeadlines[activeIndex % effectiveHeadlines.length] || effectiveHeadlines[0];

  const toggleModeDirectly = () => {
    setTickerMode((prev) => (prev === "helpline" ? "saradin" : "helpline"));
    setActiveIndex(0);
  };

  return (
    <>
      {/* ⚠️ LIVE SYSTEM UPGRADE & MAINTENANCE BROADCAST NOTICE */}
      {settings?.maintenanceNoticeActive && (
        <div
          onClick={() =>
            showMaintenanceWarning(
              "ওয়েবসাইট আপগ্রেড ও রক্ষণাবেক্ষণ",
              settings?.maintenanceNoticeText ||
                "সার্ভার ও ডাটাবেজ আপগ্রেডের কাজ চলমান থাকায় সাময়িকভাবে কয়েকটি সেবা বিঘ্নিত হতে পারে। সাময়িক এই অসুবিধার জন্য আমরা আন্তরিকভাবে দুঃখ প্রকাশ করছি।"
            )
          }
          className="w-full bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-zinc-950 px-3 sm:px-6 py-2 text-xs font-black flex items-center justify-between gap-2 shadow-inner border-b border-amber-400/40 cursor-pointer hover:bg-amber-500 transition-colors select-none"
        >
          <div className="mx-auto max-w-7xl w-full flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 truncate">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-90" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-zinc-950" />
              </span>
              <span className="bg-zinc-950 text-amber-300 px-2 py-0.5 rounded-full text-[10px] font-black shrink-0">
                ⚠️ জরুরি আপগ্রেড বিজ্ঞপ্তি
              </span>
              <span className="truncate text-white font-bold text-xs sm:text-[13px]">
                {settings?.maintenanceNoticeText}
              </span>
            </div>
            <span className="shrink-0 text-[10px] font-black text-zinc-950 bg-white/95 px-2.5 py-1 rounded-lg hover:bg-white shadow-2xs">
              বিস্তারিত দেখুন ↗
            </span>
          </div>
        </div>
      )}

      <div
        role="region"
        aria-label="জাতীয় জরুরি হেল্পলাইন ও সংবাদ শিরোনাম"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className={`w-full relative overflow-hidden py-1.5 sm:py-2 transition-all duration-700 select-none border-b ${
          isNightMode
            ? "bg-zinc-950 border-rose-500/30 text-rose-100"
            : tickerMode === "helpline"
            ? `bg-gradient-to-r ${currentHelpline.colorScheme.bg} text-white ${currentHelpline.colorScheme.border}`
            : "bg-zinc-950/95 dark:bg-black/95 text-white border-zinc-800/80 backdrop-blur-xl"
        }`}
      >
      {/* Animated bottom progress/shimmer accent */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r ${
          tickerMode === "helpline"
            ? "from-transparent via-amber-400 via-yellow-300 to-transparent"
            : "from-transparent via-red-500 via-rose-400 to-transparent"
        } animate-pulse`}
      />

      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-3 text-xs">
        {/* Left: Mode Indicator Badge */}
        <div className="flex items-center gap-1.5 shrink-0">
          {tickerMode === "helpline" ? (
            <Link
              href="/ambulance"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-950/90 via-yellow-950/80 to-zinc-950/90 border border-amber-500/40 px-2.5 py-1 text-[11px] font-black text-amber-200 hover:bg-amber-900/90 transition-all cursor-pointer shadow-xs select-none"
              title="জাতীয় জরুরি সেবা ও টোল-ফ্রি হেল্পলাইন ডিরেক্টরি দেখুন"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-90" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
              </span>
              <ShieldAlert className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              <span className="tracking-tight text-white font-black">জরুরি হেল্পলাইন</span>
              <span className="hidden sm:inline-block text-[9px] font-black uppercase tracking-wider bg-amber-500 text-zinc-950 px-1.5 py-0.2 rounded font-black shadow-xs shadow-amber-500/40">
                ২৪/৭
              </span>
            </Link>
          ) : (
            <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-red-950/90 via-rose-950/80 to-zinc-950/90 border border-red-500/40 px-2.5 py-1 text-[11px] font-black text-rose-200 shadow-xs select-none">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-90" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
              </span>
              <Radio className="h-3.5 w-3.5 text-rose-400 shrink-0 animate-pulse" />
              <span className="text-white font-black tracking-tight">সংবাদ শিরোনাম</span>
              <span className="hidden sm:inline-block text-[9px] font-black uppercase tracking-wider bg-red-600 text-white px-1.5 py-0.2 rounded shadow-xs shadow-red-600/40 font-extrabold">
                LIVE
              </span>
            </div>
          )}
        </div>

        {/* Center: Dynamic Alternating Content Area (Helplines OR Aj Saradin News Headlines) */}
        <div className="relative overflow-hidden flex-1 min-w-0 h-6 flex items-center">
          {tickerMode === "helpline" ? (
            ALL_14_HELPLINES.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={item.id}
                  className={`absolute inset-0 flex items-center gap-2 transition-all duration-700 ease-in-out ${
                    isActive
                      ? "opacity-100 blur-0 translate-y-0 pointer-events-auto"
                      : "opacity-0 blur-[2px] -translate-y-1 pointer-events-none"
                  }`}
                  aria-hidden={!isActive}
                >
                  {/* Dial Number Pill */}
                  <a
                    href={`tel:${item.shortCode.replace(/-/g, "")}`}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-black text-xs shadow-sm transition-transform active:scale-95 shrink-0 cursor-pointer ${item.colorScheme.codeBg}`}
                    title={`${item.nameBn} ডায়াল করুন: ${item.shortCode}`}
                  >
                    <Phone className="h-2.5 w-2.5 fill-current" />
                    <span className="font-mono tracking-wider">{item.shortCode}</span>
                  </a>

                  {/* Single-Line Message: Service Name + Why Call */}
                  <div className="min-w-0 flex-1 flex items-center gap-1.5 truncate">
                    <span className="font-black text-white text-xs sm:text-[13px] shrink-0 whitespace-nowrap">
                      {item.nameBn}:
                    </span>
                    <span className="text-zinc-100 text-xs sm:text-[12.5px] truncate font-medium whitespace-nowrap">
                      {item.whyCallBn}
                    </span>
                  </div>
                </div>
              );
            })
          ) : (
            effectiveHeadlines.map((news, index) => {
              const isActive = index === activeIndex;
              const isMaintenanceItem = news.id === "maint-live-ticker-alert";
              return (
                <div
                  key={news.id}
                  className={`absolute inset-0 flex items-center gap-2 transition-all duration-700 ease-in-out ${
                    isActive
                      ? "opacity-100 blur-0 translate-y-0 pointer-events-auto"
                      : "opacity-0 blur-[2px] translate-y-1 pointer-events-none"
                  }`}
                  aria-hidden={!isActive}
                >
                  {/* Category Pill */}
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-black text-[10px] sm:text-[11px] shadow-xs shrink-0 ${news.badgeColor}`}
                  >
                    <span>{news.categoryLabelBn}</span>
                  </span>

                  {/* Clickable Headline */}
                  {isMaintenanceItem ? (
                    <div
                      onClick={() =>
                        showMaintenanceWarning(
                          "ওয়েবসাইট আপগ্রেড ও রক্ষণাবেক্ষণ",
                          settings?.maintenanceNoticeText ||
                            "সার্ভার ও ডাটাবেজ আপগ্রেডের কাজ চলমান থাকায় সাময়িকভাবে কয়েকটি সেবা বিঘ্নিত হতে পারে। সাময়িক এই অসুবিধার জন্য আমরা আন্তরিকভাবে দুঃখ প্রকাশ করছি।"
                        )
                      }
                      className="min-w-0 flex-1 flex items-center gap-2 truncate cursor-pointer group"
                      title="আপগ্রেড বিজ্ঞপ্তি — বিস্তারিত জানতে ক্লিক করুন"
                    >
                      <span className="font-black text-amber-200 group-hover:underline text-xs sm:text-[13px] truncate">
                        {news.titleBn}
                      </span>
                      <span className="hidden sm:inline-block text-[10px] bg-white/20 text-white px-2 py-0.2 rounded-full font-bold">
                        বিস্তারিত ↗
                      </span>
                    </div>
                  ) : news.href && news.href.startsWith("http") ? (
                    <a
                      href={news.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-w-0 flex-1 flex items-center gap-2 truncate group"
                      title={`${news.titleBn} (${news.timeAgoBn})`}
                    >
                      <span className="font-medium sm:font-semibold text-zinc-100 group-hover:text-amber-200 text-xs sm:text-[13px] truncate transition-colors">
                        {news.titleBn}
                      </span>
                      <span className="hidden lg:inline-flex items-center gap-1.5 text-[10px] sm:text-[10.5px] font-semibold text-zinc-300 bg-white/10 hover:bg-white/15 px-2.5 py-0.5 rounded-full border border-white/10 shrink-0 select-none transition-colors">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                        </span>
                        <span>{news.timeAgoBn}</span>
                        <span className="text-zinc-500">•</span>
                        <span className="text-emerald-400 font-bold tracking-wider uppercase text-[9.5px]">লাইভ</span>
                      </span>
                    </a>
                  ) : news.href && !news.href.includes("aj-saradin") && news.href !== "#" ? (
                    <Link
                      href={news.href}
                      className="min-w-0 flex-1 flex items-center gap-2 truncate group"
                      title={`${news.titleBn} (${news.timeAgoBn})`}
                    >
                      <span className="font-medium sm:font-semibold text-zinc-100 group-hover:text-amber-200 text-xs sm:text-[13px] truncate transition-colors">
                        {news.titleBn}
                      </span>
                      <span className="hidden lg:inline-flex items-center gap-1.5 text-[10px] sm:text-[10.5px] font-semibold text-zinc-300 bg-white/10 hover:bg-white/15 px-2.5 py-0.5 rounded-full border border-white/10 shrink-0 select-none transition-colors">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                        </span>
                        <span>{news.timeAgoBn}</span>
                        <span className="text-zinc-500">•</span>
                        <span className="text-emerald-400 font-bold tracking-wider uppercase text-[9.5px]">লাইভ</span>
                      </span>
                    </Link>
                  ) : (
                    <div
                      className="min-w-0 flex-1 flex items-center gap-2 truncate group"
                      title={`${news.titleBn} (${news.timeAgoBn})`}
                    >
                      <span className="font-medium sm:font-semibold text-zinc-100 group-hover:text-amber-200 text-xs sm:text-[13px] truncate transition-colors">
                        {news.titleBn}
                      </span>
                      <span className="hidden lg:inline-flex items-center gap-1.5 text-[10px] sm:text-[10.5px] font-semibold text-zinc-300 bg-white/10 hover:bg-white/15 px-2.5 py-0.5 rounded-full border border-white/10 shrink-0 select-none transition-colors">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                        </span>
                        <span>{news.timeAgoBn}</span>
                        <span className="text-zinc-500">•</span>
                        <span className="text-emerald-400 font-bold tracking-wider uppercase text-[9.5px]">লাইভ</span>
                      </span>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Right: Instant Mode Switcher, Pause/Play & Carousel Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Quick Mode Toggle Button */}
          <button
            type="button"
            onClick={toggleModeDirectly}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] sm:text-[11px] font-black border transition-all cursor-pointer shadow-xs active:scale-95 ${
              tickerMode === "helpline"
                ? "bg-rose-950/80 hover:bg-rose-900 border-rose-500/40 text-rose-200"
                : "bg-amber-950/80 hover:bg-amber-900 border-amber-500/40 text-amber-200"
            }`}
            title={
              tickerMode === "helpline"
                ? "সংবাদ শিরোনাম দেখুন"
                : "জরুরি হেল্পলাইন দেখুন"
            }
          >
            {tickerMode === "helpline" ? (
              <>
                <Radio className="h-3 w-3 text-rose-400 animate-pulse" />
                <span>সংবাদ শিরোনাম</span>
              </>
            ) : (
              <>
                <Phone className="h-2.5 w-2.5 text-amber-400" />
                <span>টোল-ফ্রি হেল্পলাইন</span>
              </>
            )}
          </button>

          {/* Pause / Play Button */}
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white transition-colors cursor-pointer active:scale-90"
            title={isPaused ? "শিরোনাম চালু করুন (Play)" : "শিরোনাম পজ করুন (Pause)"}
            aria-label={isPaused ? "Play" : "Pause"}
          >
            {isPaused ? (
              <Play className="h-3 w-3 text-emerald-400" />
            ) : (
              <Pause className="h-3 w-3 text-amber-300" />
            )}
          </button>

          {/* Counter */}
          <span className="text-[10px] font-mono text-zinc-300 font-bold bg-white/10 px-2 py-0.5 rounded-md border border-white/10 hidden md:inline shrink-0 min-w-[38px] text-center">
            {toBnDigit((activeIndex % currentListLength) + 1)}/{toBnDigit(currentListLength)}
          </span>

          {/* Chevrons */}
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={stepBackward}
              className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-zinc-200 hover:text-white transition-colors cursor-pointer active:scale-90"
              aria-label="পূর্ববর্তী"
              title="পূর্ববর্তী"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={stepForward}
              className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-zinc-200 hover:text-white transition-colors cursor-pointer active:scale-90"
              aria-label="পরবর্তী"
              title="পরবর্তী"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
