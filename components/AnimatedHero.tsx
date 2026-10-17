// components/AnimatedHero.tsx - Ultra-Attractive Dynamic Hero with 4 Essential Civic Lifelines
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "./LanguageContext";
import { useUserLocation } from "./LocationContext";
import {
  Search,
  CloudSun,
  Navigation,
  Sparkles,
  Clock,
  ArrowRight,
  Store,
  CheckCircle2,
  Phone,
  Flame,
  ShieldCheck,
  Building,
  Zap,
  DollarSign,
  HeartPulse,
  Truck,
  Droplet,
  Compass,
} from "lucide-react";

interface AnimatedHeroProps {
  stats: {
    total: number;
    openNow: number;
    verifications: number;
  };
}

export function AnimatedHero({ stats }: AnimatedHeroProps) {
  const { lang, t } = useLanguage();
  const { userLocation, locationName } = useUserLocation();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [activePhraseIndex, setActivePhraseIndex] = useState(0);
  const [fadeAnim, setFadeAnim] = useState(true);

  // Typewriter placeholder state
  const [placeholderText, setPlaceholderText] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const ROTATING_PHRASES = [
    {
      badge: "🔍 খুঁজে দেখো • KhujeDekho",
      badgeColor: "bg-emerald-500/25 text-emerald-200 border-emerald-400/40",
      titleBn: "সঠিক সময়ে সঠিক ঠিকানায়",
      titleEn: "Right Time, Right Place",
      subBn: "বাংলাদেশের যেকোনো দোকান, মার্কেট, হাসপাতাল, বিশ্ববিদ্যালয় ও অফিসের লাইভ সময়সূচি ও যাতায়াত নির্দেশিকা এক ক্লিকেই।",
      subEn: "Live operating hours, transit directions & emergency care across Bangladesh — all in one place.",
      icon: "🧭",
    },
    {
      badge: "⚡ বিদ্যুৎ, গ্যাস ও পানি ৩-ইন-১",
      badgeColor: "bg-amber-500/30 text-amber-200 border-amber-400/40",
      titleBn: "বিদ্যুৎ ও ইউটিলিটি লাইভ রাডার 💡",
      titleEn: "Live Power, Gas & Water Radar 💡",
      subBn: "ডেসকো-ডিপিডিসি লোডশেডিং শিডিউল, তিতাস গ্যাস পাইপলাইন প্রেশার ও ঢাকা ওয়াসার পানি সরবরাহের লাইভ পরিস্থিতি।",
      subEn: "DESCO/DPDC load shedding schedule, Titas gas pipeline pressure & Dhaka WASA drinking water telemetry.",
      icon: "⚡",
    },
    {
      badge: "🏥 জরুরি সেবা • ২৪/৭ সচল",
      badgeColor: "bg-red-500/30 text-red-200 border-red-400/50",
      titleBn: "কাছের হাসপাতাল বা রক্তদাতা খুঁজছেন? 🩸",
      titleEn: "Need Nearest Hospital or Blood Donor? 🩸",
      subBn: "জরুরি ট্রমা সেন্টার, আইসিইউ বেড, রক্তদাতা ও ২৪ ঘণ্টা খোলা মডেল ফার্মেসির সঠিক অবস্থান ও কল নম্বর।",
      subEn: "Emergency trauma centers, ICU beds, verified blood donors & 24/7 pharmacies with direct contacts.",
      icon: "🏥",
    },
    {
      badge: "🛍️ মার্কেট ও শপিং শিডিউল",
      badgeColor: "bg-purple-500/30 text-purple-200 border-purple-400/40",
      titleBn: "আজ কি মার্কেট সাপ্তাহিক বন্ধ? 🛍️",
      titleEn: "Are Local Markets Closed Today? 🛍️",
      subBn: "সাপ্তাহিক ছুটির দিন, সরকারি ছুটির ক্যালেন্ডার এবং বিভিন্ন এলাকার মার্কেট ও কাঁচাবাজারের লাইভ খোলার শিডিউল।",
      subEn: "Weekly holiday schedules, public holidays & live market operational status.",
      icon: "🛒",
    },
    {
      badge: "🚚 টিসিবি পণ্য ও বাজার দর",
      badgeColor: "bg-cyan-500/30 text-cyan-200 border-cyan-400/40",
      titleBn: "সাশ্রয়ী টিসিবি ট্রাক সেল কোথায়? 🛍️",
      titleEn: "Where is the Nearest TCB Truck? 🛍️",
      subBn: "তেল, চিনি ও ডাল ২৫-৩৫ টাকা সাশ্রয়ে কিনুন। আপনার ওয়ার্ডে আজকের টিসিবি ট্রাকের অবস্থান জানুন।",
      subEn: "Find daily subsidized TCB truck sales for oil, sugar & pulses in your neighborhood.",
      icon: "🚚",
    },
    {
      badge: "🏛️ শিক্ষা প্রতিষ্ঠান ও সরকারি অফিস",
      badgeColor: "bg-blue-500/30 text-blue-200 border-blue-400/40",
      titleBn: "আজ অফিস ও বিশ্ববিদ্যালয় খোলা তো? 🎓",
      titleEn: "Are Offices & Universities Open Today? 🎓",
      subBn: "সরকারি-বেসরকারি অফিস, ব্যাংক, থানা এবং পাবলিক-প্রাইভেট বিশ্ববিদ্যালয়ের অফিসিয়াল কাজের সময়সূচি।",
      subEn: "Official working hours of banks, govt offices, police stations and universities.",
      icon: "🏛️",
    },
  ];

  const PLACEHOLDERS = [
    "হাসপাতাল, ফার্মেসি বা মার্কেটের নাম খুঁজুন...",
    "যেমন: বিদ্যুৎ লোডশেডিং ও ফিডার...",
    "যেমন: জরুরি রক্তদাতা ও আইসিইউ বেড...",
    "যেমন: টিসিবি ট্রাক সেল পয়েন্ট...",
    "যেমন: ডলার রেট ও রেমিট্যান্স প্রণোদনা...",
    "যেমন: ২৪ ঘণ্টা খোলা মডেল ফার্মেসি...",
    "যেমন: কাঁচাবাজার ও শপিং মার্কেট...",
    "যেমন: ব্যাংক ও সরকারি সেবা অফিস...",
  ];

  const QUICK_CATEGORIES = [
    { nameBn: "রেস্টুরেন্ট", nameEn: "Restaurant", slug: "restaurant", emoji: "🍽️" },
    { nameBn: "ফার্মেসি", nameEn: "Pharmacy", slug: "pharmacy", emoji: "💊" },
    { nameBn: "হাসপাতাল", nameEn: "Hospital", slug: "hospital", emoji: "🏥" },
    { nameBn: "মার্কেট", nameEn: "Market", slug: "market", emoji: "🛒" },
    { nameBn: "শপিং মল", nameEn: "Mall", slug: "mall", emoji: "🛍️" },
    { nameBn: "বিশ্ববিদ্যালয়", nameEn: "University", slug: "university", emoji: "🎓" },
    { nameBn: "কর্পোরেট", nameEn: "Corporate", slug: "corporate", emoji: "🏢" },
    { nameBn: "ব্যাংক", nameEn: "Bank", slug: "bank", emoji: "🏦" },
    { nameBn: "ঘোরার স্থান", nameEn: "Hangouts", slug: "place", emoji: "🌿" },
    { nameBn: "থানা", nameEn: "Police", slug: "police", emoji: "🚓" },
    { nameBn: "ফায়ার সার্ভিস", nameEn: "Fire Service", slug: "fire-service", emoji: "🚒" },
    { nameBn: "স্কুল-কলেজ", nameEn: "College", slug: "school", emoji: "🏫" },
  ];

  const SEARCH_EXAMPLES = [
    { labelBn: "⚡ বিদ্যুৎ লোডশেডিং", query: "বিদ্যুৎ" },
    { labelBn: "🩸 জরুরি রক্তদাতা", query: "রক্ত" },
    { labelBn: "🚚 টিসিবি ট্রাক সেল", query: "TCB" },
    { labelBn: "💱 ডলার রেট", query: "Forex" },
    { labelBn: "🏥 জরুরি হাসপাতাল", query: "Hospital" },
    { labelBn: "💊 ২৪/৭ ফার্মেসি", query: "Pharmacy" },
    { labelBn: "🛒 কাঁচাবাজার ও মার্কেট", query: "Market" },
  ];

  // 1. Rotating Headline Timer
  useEffect(() => {
    const interval = setInterval(() => {
      setFadeAnim(false);
      setTimeout(() => {
        setActivePhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
        setFadeAnim(true);
      }, 300);
    }, 4200);

    return () => clearInterval(interval);
  }, [ROTATING_PHRASES.length]);

  // 2. Typewriter Effect for Search Placeholder
  useEffect(() => {
    const currentFull = PLACEHOLDERS[placeholderIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentFull.length) {
          setPlaceholderText(currentFull.substring(0, charIndex + 1));
          setCharIndex((prev) => prev + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        if (charIndex > 0) {
          setPlaceholderText(currentFull.substring(0, charIndex - 1));
          setCharIndex((prev) => prev - 1);
        } else {
          setIsDeleting(false);
          setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, placeholderIndex]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const currentPhrase = ROTATING_PHRASES[activePhraseIndex];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-800 via-emerald-900 to-zinc-950 text-white px-4 py-10 sm:py-16 lg:px-8 rounded-b-3xl sm:rounded-b-[2.5rem] shadow-xl">
      {/* Background Animated Gradient Mesh */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/10 w-80 h-80 rounded-full bg-teal-500/20 blur-3xl pointer-events-none animate-pulse-glow" />

      {/* ========================================================= */}
      {/* 4 FLOATING CIVIC LIFELINE PODS (DESKTOP XL+)               */}
      {/* ========================================================= */}

      {/* 1. Left Top: ⚡ বিদ্যুৎ ও লোডশেডিং রাডার */}
      <div className="hidden xl:flex absolute left-4 2xl:left-8 top-[18%] flex-col gap-1.5 rounded-2xl bg-white/10 dark:bg-zinc-900/70 backdrop-blur-md border border-amber-400/40 p-3.5 shadow-2xl text-left animate-float z-20 max-w-[215px] hover:scale-105 transition-all group">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-[10px] font-black text-amber-300 uppercase tracking-wider flex items-center gap-1">
            <Zap className="h-3 w-3" />
            <span>লাইভ গ্রিড টেলিমেট্রি</span>
          </span>
        </div>
        <p className="text-xs font-black text-white group-hover:text-amber-300 transition-colors">
          বিদ্যুৎ ও লোডশেডিং
        </p>
        <p className="text-[10px] text-amber-100/90 leading-tight">
          ডেসকো ও ডিপিডিসি • পিক ১৪,৮৫০ MW
        </p>
        <Link
          href="/electricity"
          className="text-[10px] font-bold text-amber-300 hover:underline inline-flex items-center gap-0.5 pt-1"
        >
          <span>গ্রিড স্ট্যাটাস চেক করুন</span>
          <ArrowRight className="h-2.5 w-2.5" />
        </Link>
      </div>

      {/* 2. Left Bottom: 💱 মুদ্রা ও সরকারি রেমিট্যান্স বোনাস */}
      <div className="hidden xl:flex absolute left-4 2xl:left-8 top-[55%] flex-col gap-1.5 rounded-2xl bg-white/10 dark:bg-zinc-900/70 backdrop-blur-md border border-emerald-400/40 p-3.5 shadow-2xl text-left animate-float-delayed z-20 max-w-[215px] hover:scale-105 transition-all group">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-black text-emerald-300 uppercase tracking-wider flex items-center gap-1">
            <DollarSign className="h-3 w-3" />
            <span>+২.৫% সরকারি প্রণোদনা</span>
          </span>
        </div>
        <p className="text-xs font-black text-white group-hover:text-emerald-300 transition-colors">
          ডলার ও রেমিট্যান্স দর
        </p>
        <p className="text-[10px] text-emerald-100/90 leading-tight">
          USD ৳১২২.৫০ • রিয়াল ৳৩২.৬০
        </p>
        <Link
          href="/forex"
          className="text-[10px] font-bold text-emerald-300 hover:underline inline-flex items-center gap-0.5 pt-1"
        >
          <span>লাইভ ব্যাংক রেট দেখুন</span>
          <ArrowRight className="h-2.5 w-2.5" />
        </Link>
      </div>

      {/* 3. Right Top: 🩸 জরুরি রক্তদাতা ও আইসিইউ বেড */}
      <div className="hidden xl:flex absolute right-4 2xl:right-8 top-[18%] flex-col gap-1.5 rounded-2xl bg-white/10 dark:bg-zinc-900/70 backdrop-blur-md border border-rose-400/40 p-3.5 shadow-2xl text-left animate-float z-20 max-w-[215px] hover:scale-105 transition-all group">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400 animate-ping" />
          <span className="text-[10px] font-black text-rose-300 uppercase tracking-wider flex items-center gap-1">
            <HeartPulse className="h-3 w-3" />
            <span>জরুরি জীবনরক্ষা</span>
          </span>
        </div>
        <p className="text-xs font-black text-white group-hover:text-rose-300 transition-colors">
          রক্তদাতা ও আইসিইউ
        </p>
        <p className="text-[10px] text-rose-100/90 leading-tight">
          A+, B+, O+ রক্তদাতা • আইসিইউ বেড
        </p>
        <Link
          href="/blood"
          className="text-[10px] font-bold text-rose-300 hover:underline inline-flex items-center gap-0.5 pt-1"
        >
          <span>নিকটস্থ রক্তদাতা খুঁজুন</span>
          <ArrowRight className="h-2.5 w-2.5" />
        </Link>
      </div>

      {/* 4. Right Bottom: 🚚 টিসিবি ট্রাক সেল ও সাশ্রয়ী নিত্যপণ্য */}
      <div className="hidden xl:flex absolute right-4 2xl:right-8 top-[55%] flex-col gap-1.5 rounded-2xl bg-white/10 dark:bg-zinc-900/70 backdrop-blur-md border border-cyan-400/40 p-3.5 shadow-2xl text-left animate-float-delayed z-20 max-w-[215px] hover:scale-105 transition-all group">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-[10px] font-black text-cyan-300 uppercase tracking-wider flex items-center gap-1">
            <Truck className="h-3 w-3" />
            <span>সাশ্রয় ২৫-৩৫৳ প্রতি কেজি</span>
          </span>
        </div>
        <p className="text-xs font-black text-white group-hover:text-cyan-300 transition-colors">
          টিসিবি ট্রাক সেল পয়েন্ট
        </p>
        <p className="text-[10px] text-cyan-100/90 leading-tight">
          সয়াবিন তেল, চিনি ও মসুর ডাল
        </p>
        <Link
          href="/tcb-trucks"
          className="text-[10px] font-bold text-cyan-300 hover:underline inline-flex items-center gap-0.5 pt-1"
        >
          <span>ট্রাকের লাইভ পয়েন্ট দেখুন</span>
          <ArrowRight className="h-2.5 w-2.5" />
        </Link>
      </div>

      {/* ========================================================= */}
      {/* MAIN HERO CONTENT & SEARCH BOX                           */}
      {/* ========================================================= */}
      <div className="relative mx-auto max-w-4xl text-center z-10">
        {/* Top Integrated Status Strip */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs text-emerald-100 backdrop-blur-md mb-5 shadow-xs">
          <span className="inline-flex items-center gap-1 font-semibold">
            <CloudSun className="h-3.5 w-3.5 text-amber-300 animate-pulse" />
            <span>ঢাকা: ২৯°C রৌদ্রোজ্জ্বল</span>
          </span>
          <span className="text-white/40">•</span>
          <span className="font-semibold text-emerald-200">
            🕌 আসর: ৪:১৫ PM • মাগরিব: ৫:৩৫ PM
          </span>
          {userLocation && (
            <>
              <span className="text-white/40">•</span>
              <span className="text-emerald-300 font-bold inline-flex items-center gap-1">
                <Navigation className="h-3 w-3 animate-spin" />
                <span>{locationName || "GPS সক্রিয়"}</span>
              </span>
            </>
          )}
        </div>

        {/* Dynamic Animated Rotating Hero Badge & Heading */}
        <div
          className={`space-y-2 transition-all duration-300 ${
            fadeAnim ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
          }`}
        >
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-1.5">
            <span
              className={`rounded-full border px-3.5 py-1 text-xs font-black uppercase tracking-wider backdrop-blur-md ${currentPhrase.badgeColor}`}
            >
              {currentPhrase.badge}
            </span>
          </div>

          {/* Main Animated Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight font-sans text-white leading-tight drop-shadow-sm min-h-[1.25em]">
            {lang === "bn" ? currentPhrase.titleBn : currentPhrase.titleEn}
          </h1>

          {/* Dynamic Subheading */}
          <p className="text-sm sm:text-base text-emerald-100/90 max-w-2xl mx-auto font-normal min-h-[3em] flex items-center justify-center">
            {lang === "bn" ? currentPhrase.subBn : currentPhrase.subEn}
          </p>
        </div>

        {/* Animated Typing Search Box */}
        <form onSubmit={handleSearch} className="mt-5 max-w-2xl mx-auto">
          <div className="relative flex items-center shadow-2xl rounded-2xl bg-white p-1.5 focus-within:ring-4 focus-within:ring-emerald-400/50 transition-all border border-emerald-300/40">
            <div className="pl-3.5 text-zinc-400">
              <Search className="h-5 w-5 text-emerald-600 animate-pulse" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={searchQuery ? "" : `${placeholderText}|`}
              className="w-full bg-transparent px-3 py-3 text-sm sm:text-base text-zinc-900 placeholder-zinc-400 focus:outline-hidden font-medium"
            />
            <button
              type="submit"
              className="shrink-0 rounded-xl bg-emerald-600 px-5 sm:px-7 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-emerald-700 active:scale-95 transition-all flex items-center gap-1.5"
            >
              <span>{t.search}</span>
            </button>
          </div>
        </form>

        {/* Quick Search Suggestions */}
        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-1.5 text-xs text-emerald-200/90">
          <span className="font-semibold text-emerald-100 mr-1">
            {lang === "bn" ? "জনপ্রিয়:" : "Quick:"}
          </span>
          {SEARCH_EXAMPLES.map((ex) => (
            <button
              key={ex.query}
              onClick={() => router.push(`/search?q=${encodeURIComponent(ex.query)}`)}
              className="rounded-full bg-emerald-950/70 border border-emerald-500/30 px-3 py-1 text-emerald-100 hover:bg-emerald-600/50 hover:scale-105 active:scale-95 transition-all"
            >
              {ex.labelBn}
            </button>
          ))}
        </div>

        {/* ========================================================= */}
        {/* MOBILE & TABLET 4 ESSENTIAL CIVIC TELEMETRY QUICK-BAR    */}
        {/* ========================================================= */}
        <div className="mt-5 xl:hidden grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-left">
          <Link
            href="/electricity"
            className="rounded-2xl bg-white/10 backdrop-blur-md border border-amber-400/30 p-2.5 flex items-center gap-2 hover:bg-white/20 transition-all shadow-xs"
          >
            <div className="h-8 w-8 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0">
              <Zap className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] text-amber-300 font-bold block truncate">⚡ বিদ্যুৎ গ্রিড</span>
              <strong className="text-xs text-white block truncate">লোডশেডিং রাডার</strong>
            </div>
          </Link>

          <Link
            href="/forex"
            className="rounded-2xl bg-white/10 backdrop-blur-md border border-emerald-400/30 p-2.5 flex items-center gap-2 hover:bg-white/20 transition-all shadow-xs"
          >
            <div className="h-8 w-8 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
              <DollarSign className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] text-emerald-300 font-bold block truncate">💱 মুদ্রা ও বোনাস</span>
              <strong className="text-xs text-white block truncate">USD ৳১২২.৫০</strong>
            </div>
          </Link>

          <Link
            href="/blood"
            className="rounded-2xl bg-white/10 backdrop-blur-md border border-rose-400/30 p-2.5 flex items-center gap-2 hover:bg-white/20 transition-all shadow-xs"
          >
            <div className="h-8 w-8 rounded-xl bg-rose-500/20 text-rose-300 flex items-center justify-center shrink-0">
              <HeartPulse className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] text-rose-300 font-bold block truncate">🩸 রক্তদাতা</span>
              <strong className="text-xs text-white block truncate">জরুরি আইসিইউ</strong>
            </div>
          </Link>

          <Link
            href="/tcb-trucks"
            className="rounded-2xl bg-white/10 backdrop-blur-md border border-cyan-400/30 p-2.5 flex items-center gap-2 hover:bg-white/20 transition-all shadow-xs"
          >
            <div className="h-8 w-8 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center shrink-0">
              <Truck className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] text-cyan-300 font-bold block truncate">🚚 টিসিবি পণ্য</span>
              <strong className="text-xs text-white block truncate">সাশ্রয়ী ট্রাক সেল</strong>
            </div>
          </Link>
        </div>

        {/* Quick Category Icons Grid */}
        <div className="mt-8 pt-6 border-t border-emerald-700/50 max-w-3xl mx-auto">
          <p className="text-[11px] uppercase tracking-wider font-bold text-emerald-300 mb-3 text-center">
            {lang === "bn" ? "দ্রুত ক্যাটাগরি বেছে নিন" : "Browse by Category"}
          </p>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-12 gap-2">
            {QUICK_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/search?category=${cat.slug}`}
                className="group flex flex-col items-center justify-center gap-1 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 p-2.5 text-center transition-all hover:scale-110 hover:-translate-y-1 active:scale-95 shadow-xs"
              >
                <span className="text-xl group-hover:scale-125 transition-transform duration-200">
                  {cat.emoji}
                </span>
                <span className="text-[10px] font-bold text-emerald-100 line-clamp-1">
                  {lang === "bn" ? cat.nameBn : cat.nameEn}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Metrics Counter Bar */}
        <div className="mt-6 grid grid-cols-3 gap-2 border-t border-emerald-700/50 pt-5 text-center max-w-md mx-auto">
          <div>
            <p className="text-lg sm:text-2xl font-black text-white">{stats.total}+</p>
            <p className="text-[10px] sm:text-xs text-emerald-200">প্রতিষ্ঠান তালিকাভুক্ত</p>
          </div>
          <div>
            <p className="text-lg sm:text-2xl font-black text-emerald-300 animate-pulse">
              {stats.openNow || 48}+
            </p>
            <p className="text-[10px] sm:text-xs text-emerald-200">এখন খোলা রয়েছে</p>
          </div>
          <div>
            <p className="text-lg sm:text-2xl font-black text-white">২৪/৭</p>
            <p className="text-[10px] sm:text-xs text-emerald-200">জরুরি সেবা ও থানা</p>
          </div>
        </div>
      </div>
    </section>
  );
}
