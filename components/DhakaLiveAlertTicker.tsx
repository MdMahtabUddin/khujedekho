// components/DhakaLiveAlertTicker.tsx - National Emergency & Toll-Free Citizen Helplines Scrolling Alert Ticker
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight, ChevronLeft, Phone, ShieldAlert, Sparkles, HeartPulse } from "lucide-react";
import { NATIONAL_HELPLINES, HelplineItem } from "@/components/NationalEmergencyHelplinesSection";

interface DhakaLiveAlertTickerProps {
  isNightMode?: boolean;
  onToggleNightMode?: (active: boolean) => void;
}

export interface HelplineAlertCard {
  id: string;
  shortCode: string;
  nameBn: string;
  serviceBn: string;
  whyCallBn: string;
  badgeBn: string;
  isTollFree: boolean;
  colorScheme: {
    bg: string;
    border: string;
    badge: string;
    codeBg: string;
  };
}

// 999 first, followed by essential national helplines explaining why & when to call
const HELPLINE_ALERT_ITEMS: HelplineAlertCard[] = [
  {
    id: "hl-999",
    shortCode: "999",
    nameBn: "জাতীয় জরুরি সেবা",
    serviceBn: "বাংলাদেশ পুলিশ, ফায়ার সার্ভিস ও অ্যাম্বুলেন্স",
    whyCallBn: "তাৎক্ষণিক পুলিশি নিরাপত্তা, অগ্নিকাণ্ডে উদ্ধার বা রোগীর জন্য অ্যাম্বুলেন্সের প্রয়োজনে",
    badgeBn: "🚨 জীবনরক্ষা ও জরুরি",
    isTollFree: true,
    colorScheme: {
      bg: "from-rose-950/90 via-zinc-950 to-rose-950/90",
      border: "border-rose-500/40",
      badge: "bg-rose-600 text-white shadow-rose-600/30",
      codeBg: "bg-rose-500 text-white",
    },
  },
  {
    id: "hl-16263",
    shortCode: "16263",
    nameBn: "স্বাস্থ্য বাতায়ন",
    serviceBn: "স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়",
    whyCallBn: "২৪ ঘণ্টা অভিজ্ঞ এমবিবিএস ডাক্তারের সরাসরি ফ্রি চিকিৎসা পরামর্শ ও সরকারি হাসপাতালের তথ্যে",
    badgeBn: "🩺 চিকিৎসা ও ডাক্তার",
    isTollFree: true,
    colorScheme: {
      bg: "from-emerald-950/90 via-zinc-950 to-emerald-950/90",
      border: "border-emerald-500/40",
      badge: "bg-emerald-600 text-white shadow-emerald-600/30",
      codeBg: "bg-emerald-500 text-white",
    },
  },
  {
    id: "hl-333",
    shortCode: "333",
    nameBn: "জাতীয় তথ্য ও নাগরিক সেবা",
    serviceBn: "এটুআই (a2i) ও মন্ত্রিপরিষদ বিভাগ",
    whyCallBn: "সরকারি সামাজিক ভাতা, সেবা প্রাপ্তির নিয়ম, জেলা প্রশাসন ও সামাজিক সমস্যার প্রতিকারে",
    badgeBn: "🏛️ নাগরিক সেবা ও ভাতা",
    isTollFree: true,
    colorScheme: {
      bg: "from-teal-950/90 via-zinc-950 to-teal-950/90",
      border: "border-teal-500/40",
      badge: "bg-teal-600 text-white shadow-teal-600/30",
      codeBg: "bg-teal-500 text-white",
    },
  },
  {
    id: "hl-109",
    shortCode: "109",
    nameBn: "নারী ও শিশু নির্যাতন প্রতিরোধ সেল",
    serviceBn: "মহিলা ও শিশু বিষয়ক মন্ত্রণালয়",
    whyCallBn: "পারিবারিক সহিংসতা, বাল্যবিয়ে প্রতিরোধ ও নির্যাতিত নারী-শিশুর তাৎক্ষণিক পুলিশি ও আইনি সুরক্ষায়",
    badgeBn: "🛡️ নারী ও শিশু সুরক্ষা",
    isTollFree: true,
    colorScheme: {
      bg: "from-purple-950/90 via-zinc-950 to-purple-950/90",
      border: "border-purple-500/40",
      badge: "bg-purple-600 text-white shadow-purple-600/30",
      codeBg: "bg-purple-500 text-white",
    },
  },
  {
    id: "hl-1098",
    shortCode: "1098",
    nameBn: "চাইল্ড হেল্পলাইন",
    serviceBn: "সমাজসেবা অধিদপ্তর ও ইউনিসেফ",
    whyCallBn: "ঝুঁকিতে থাকা শিশু উদ্ধার, শিশুশ্রম ও বাল্যবিয়ে বন্ধ এবং অবহেলিত শিশুর জরুরি আশ্রয়ে",
    badgeBn: "👶 শিশু অধিকার রক্ষা",
    isTollFree: true,
    colorScheme: {
      bg: "from-pink-950/90 via-zinc-950 to-pink-950/90",
      border: "border-pink-500/40",
      badge: "bg-pink-600 text-white shadow-pink-600/30",
      codeBg: "bg-pink-500 text-white",
    },
  },
  {
    id: "hl-1090",
    shortCode: "1090",
    nameBn: "দুর্যোগের আগাম বার্তা ও সতর্কতা",
    serviceBn: "দুর্যোগ ব্যবস্থাপনা ও ত্রাণ মন্ত্রণালয়",
    whyCallBn: "বন্যা, ঘূর্ণিঝড়, সাইক্লোন পূর্বাভাস ও সমুদ্র ও নদীবন্দরের লাইভ সতর্কতা সংকেত জানতে",
    badgeBn: "🌪️ দুর্যোগের পূর্বাভাস",
    isTollFree: true,
    colorScheme: {
      bg: "from-amber-950/90 via-zinc-950 to-amber-950/90",
      border: "border-amber-500/40",
      badge: "bg-amber-600 text-zinc-950 font-black shadow-amber-600/30",
      codeBg: "bg-amber-500 text-zinc-950",
    },
  },
  {
    id: "hl-16122",
    shortCode: "16122",
    nameBn: "ভূমি সেবা ও খতিয়ান হেল্পলাইন",
    serviceBn: "ভূমি মন্ত্রণালয়",
    whyCallBn: "ই-নামজারি, খতিয়ান (পর্চা), জমির খাজনা প্রদান ও দাগের তথ্য অনলাইনে যাচাই করতে",
    badgeBn: "📜 ভূমি ও খতিয়ান",
    isTollFree: true,
    colorScheme: {
      bg: "from-emerald-950/90 via-zinc-950 to-emerald-950/90",
      border: "border-emerald-600/40",
      badge: "bg-emerald-700 text-white shadow-emerald-700/30",
      codeBg: "bg-emerald-600 text-white",
    },
  },
  {
    id: "hl-106",
    shortCode: "106",
    nameBn: "দুদক অভিযোগ কেন্দ্র",
    serviceBn: "দুর্নীতি দমন কমিশন (ACC)",
    whyCallBn: "সরকারি সেবা পেতে ঘুষ বা দুর্নীতির মুখোমুখি হলে সরাসরি টোল-ফ্রি অভিযোগ জানাতে",
    badgeBn: "⚖️ দুর্নীতি প্রতিরোধ",
    isTollFree: true,
    colorScheme: {
      bg: "from-red-950/90 via-zinc-950 to-red-950/90",
      border: "border-red-600/40",
      badge: "bg-red-700 text-white shadow-red-700/30",
      codeBg: "bg-red-600 text-white",
    },
  },
  {
    id: "hl-16430",
    shortCode: "16430",
    nameBn: "বিনামূল্যে সরকারি আইনি সহায়তা",
    serviceBn: "জাতীয় আইনগত সহায়তা সংস্থা",
    whyCallBn: "আদালতে মামলা পরিচালনায় অসচ্ছল নাগরিকদের সম্পূর্ণ বিনামূল্যে সরকারি উকিল ও পরামর্শে",
    badgeBn: "⚖️ ফ্রি আইনি সহায়তা",
    isTollFree: true,
    colorScheme: {
      bg: "from-indigo-950/90 via-zinc-950 to-indigo-950/90",
      border: "border-indigo-500/40",
      badge: "bg-indigo-600 text-white shadow-indigo-600/30",
      codeBg: "bg-indigo-500 text-white",
    },
  },
];

export function DhakaLiveAlertTicker({
  isNightMode = false,
}: DhakaLiveAlertTickerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-scroll through national helplines every 4.8 seconds (smooth reading cadence)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HELPLINE_ALERT_ITEMS.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HELPLINE_ALERT_ITEMS.length) % HELPLINE_ALERT_ITEMS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HELPLINE_ALERT_ITEMS.length);
  };

  const current = HELPLINE_ALERT_ITEMS[activeIndex] || HELPLINE_ALERT_ITEMS[0];

  return (
    <div
      role="region"
      aria-label="জাতীয় জরুরি সেবা ও টোল-ফ্রি হেল্পলাইন ডিরেক্টরি"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`w-full relative overflow-hidden py-2 sm:py-2.5 transition-all duration-700 select-none border-b ${
        isNightMode
          ? "bg-zinc-950 border-rose-500/30 text-rose-100"
          : `bg-gradient-to-r ${current.colorScheme.bg} text-white ${current.colorScheme.border}`
      }`}
    >
      {/* Animated subtle shimmer line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-rose-400/60 to-transparent animate-pulse" />

      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-3 text-xs">
        {/* Left: Static Live Section Title & Toll-Free Indicator */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-600" />
          </span>

          <Link
            href="/ambulance"
            className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-2.5 py-1 text-[11px] font-black text-white transition-all shadow-xs cursor-pointer active:scale-95"
            title="জাতীয় জরুরি সেবা ও টোল-ফ্রি হেল্পলাইন ডিরেক্টরি দেখুন"
          >
            <ShieldAlert className="h-3.5 w-3.5 text-rose-400 shrink-0" />
            <span className="hidden sm:inline">জাতীয় জরুরি সেবা ও টোল-ফ্রি হেল্পলাইন</span>
            <span className="sm:hidden font-black">জরুরি হেল্পলাইন</span>
            <span className="hidden md:inline text-[9px] px-1.5 py-0.2 rounded-full bg-emerald-500/80 text-white font-bold">
              ১০০% টোল-ফ্রি
            </span>
          </Link>
        </div>

        {/* Center: Dynamic Scrolling Helpline Content (999 & others in sequence) */}
        <div className="flex items-center gap-2 overflow-hidden flex-1 min-w-0 transition-all duration-500">
          {/* Quick Call Pill */}
          <a
            href={`tel:${current.shortCode}`}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1 font-black text-xs sm:text-[13px] shadow-sm transition-transform active:scale-95 shrink-0 ${current.colorScheme.codeBg}`}
            title={`${current.nameBn} ডায়াল করুন: ${current.shortCode}`}
          >
            <Phone className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current animate-pulse" />
            <span className="font-mono tracking-wider">{current.shortCode}</span>
          </a>

          {/* Badge */}
          <span className={`hidden md:inline-block text-[10px] font-black px-2 py-0.5 rounded-full shrink-0 ${current.colorScheme.badge}`}>
            {current.badgeBn}
          </span>

          {/* Why & When To Use (Educational Scroll) */}
          <div className="min-w-0 flex-1 flex items-center gap-1.5 truncate">
            <span className="font-black text-white text-xs sm:text-[13px] shrink-0 truncate">
              {current.nameBn}:
            </span>
            <span className="text-zinc-200 text-xs sm:text-[12.5px] truncate font-medium">
              {current.whyCallBn}
            </span>
          </div>

          {/* Details Link */}
          <Link
            href="/ambulance"
            className="hidden lg:inline-flex items-center gap-0.5 text-[11px] font-bold text-amber-300 hover:text-white hover:underline shrink-0 ml-1 transition-colors"
          >
            <span>ডিরেক্টরি</span>
            <ChevronRight className="h-3 w-3" />
          </Link>
        </div>

        {/* Right: Carousel Dots & Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Number indicator */}
          <span className="text-[10px] font-mono text-zinc-300 hidden xs:inline shrink-0">
            {activeIndex + 1}/{HELPLINE_ALERT_ITEMS.length}
          </span>

          {/* Arrow navigation buttons */}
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
