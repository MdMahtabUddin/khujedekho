// components/DhakaLiveAlertTicker.tsx - National Emergency & Toll-Free Citizen Helplines Scrolling Alert Ticker
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight, ChevronLeft, Phone, ShieldAlert } from "lucide-react";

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

// Exactly 14 National Helplines with concise, 1-line copy
const ALL_14_HELPLINES: HelplineAlertCard[] = [
  {
    id: "hl-999",
    shortCode: "999",
    nameBn: "জাতীয় জরুরি সেবা",
    whyCallBn: "পুলিশের নিরাপত্তা, অগ্নিকাণ্ডে উদ্ধার বা রোগীর অ্যাম্বুলেন্স পাঠানোর জরুরি প্রয়োজনে",
    badgeBn: "🚨 জরুরি সেবা",
    isTollFree: true,
    colorScheme: {
      bg: "from-rose-950/90 via-zinc-950 to-rose-950/90",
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
      bg: "from-emerald-950/90 via-zinc-950 to-emerald-950/90",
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
      bg: "from-teal-950/90 via-zinc-950 to-teal-950/90",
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
      bg: "from-purple-950/90 via-zinc-950 to-purple-950/90",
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
      bg: "from-pink-950/90 via-zinc-950 to-pink-950/90",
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
      bg: "from-amber-950/90 via-zinc-950 to-amber-950/90",
      border: "border-amber-500/40",
      codeBg: "bg-amber-600 text-zinc-950 shadow-amber-600/30",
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
      bg: "from-emerald-950/90 via-zinc-950 to-emerald-950/90",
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
      bg: "from-blue-950/90 via-zinc-950 to-blue-950/90",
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
      bg: "from-red-950/90 via-zinc-950 to-red-950/90",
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
      bg: "from-cyan-950/90 via-zinc-950 to-cyan-950/90",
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
      bg: "from-lime-950/90 via-zinc-950 to-lime-950/90",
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
      bg: "from-sky-950/90 via-zinc-950 to-sky-950/90",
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
      bg: "from-indigo-950/90 via-zinc-950 to-indigo-950/90",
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
      bg: "from-violet-950/90 via-zinc-950 to-violet-950/90",
      border: "border-violet-500/40",
      codeBg: "bg-violet-600 text-white shadow-violet-600/30",
    },
  },
];

export function DhakaLiveAlertTicker({
  isNightMode = false,
}: DhakaLiveAlertTickerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-scroll through all 14 national helplines every 4.8 seconds
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ALL_14_HELPLINES.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + ALL_14_HELPLINES.length) % ALL_14_HELPLINES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % ALL_14_HELPLINES.length);
  };

  const current = ALL_14_HELPLINES[activeIndex] || ALL_14_HELPLINES[0];

  return (
    <div
      role="region"
      aria-label="জাতীয় জরুরি সেবা ও টোল-ফ্রি হেল্পলাইন ডিরেক্টরি"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`w-full relative overflow-hidden py-1.5 sm:py-2 transition-all duration-700 select-none border-b ${
        isNightMode
          ? "bg-zinc-950 border-rose-500/30 text-rose-100"
          : `bg-gradient-to-r ${current.colorScheme.bg} text-white ${current.colorScheme.border}`
      }`}
    >
      {/* Animated subtle shimmer line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-rose-400/60 to-transparent animate-pulse" />

      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-3 text-xs">
        {/* Left: Compact Label (Proportional to logo) */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600" />
          </span>

          <Link
            href="/ambulance"
            className="flex items-center gap-1 text-[11px] font-black text-rose-300 hover:text-white transition-colors cursor-pointer"
            title="জাতীয় জরুরি সেবা ও টোল-ফ্রি হেল্পলাইন ডিরেক্টরি দেখুন"
          >
            <ShieldAlert className="h-3.5 w-3.5 text-rose-400 shrink-0" />
            <span className="hidden sm:inline">জরুরি ও টোল-ফ্রি হেল্পলাইন</span>
            <span className="sm:hidden font-black">হেল্পলাইন</span>
          </Link>
        </div>

        {/* Center: Dynamic Scrolling Helpline Content (Number & Service in 1 Clean Line with Peaceful Transition) */}
        <div className="relative overflow-hidden flex-1 min-w-0 h-6 flex items-center">
          {ALL_14_HELPLINES.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={item.id}
                className={`absolute inset-0 flex items-center gap-2 transition-all duration-[1400ms] ease-in-out ${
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

                {/* Single-Line Message: Service Name + Why Call (Strictly 1 Line) */}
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
          })}
        </div>

        {/* Right: Carousel Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="text-[10px] font-mono text-zinc-300 hidden xs:inline shrink-0">
            {activeIndex + 1}/{ALL_14_HELPLINES.length}
          </span>

          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={handlePrev}
              className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-zinc-200 hover:text-white transition-colors cursor-pointer"
              aria-label="পূর্ববর্তী হেল্পলাইন"
              title="পূর্ববর্তী হেল্পলাইন"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-zinc-200 hover:text-white transition-colors cursor-pointer"
              aria-label="পরবর্তী হেল্পলাইন"
              title="পরবর্তী হেল্পলাইন"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
