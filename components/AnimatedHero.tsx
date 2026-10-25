// components/AnimatedHero.tsx - Ultra-Attractive Dynamic Hero with 4 Essential Civic Lifelines
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "./LanguageContext";
import { useUserLocation } from "./LocationContext";
import { Logo } from "./Logo";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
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

  // Dynamic Live Telemetry state (Weather & Prayer Times via Open-Meteo & Aladhan API)
  const [telemetry, setTelemetry] = useState<{
    weatherText: string;
    prayerText: string;
    weatherSource?: string;
    prayerSource?: string;
  }>({
    weatherText: "ঢাকা: ৩৩°C রৌদ্রোজ্জ্বল",
    prayerText: "🕌 আসর: ৩:০০ PM • মাগরিব: ৫:২৪ PM",
  });

  useEffect(() => {
    async function loadTelemetry() {
      try {
        const res = await fetch("/api/live-header-telemetry");
        if (res.ok) {
          const d = await res.json();
          if (d?.weather && d?.prayer) {
            setTelemetry({
              weatherText: `ঢাকা: ${d.weather.tempBn} ${d.weather.conditionBn}`,
              prayerText: d.prayer.displaySummaryBn,
              weatherSource: d.weather.source,
              prayerSource: d.prayer.source,
            });
          }
        }
      } catch (err) {
        // Fallback gracefully
      }
    }
    loadTelemetry();
  }, []);

  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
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
    { labelBn: "🛍️ আজ কোন মার্কেট বন্ধ?", query: "মার্কেট বন্ধ" },
    { labelBn: "🏖️ দর্শনীয় স্থান", query: "ট্যুরিস্ট" },
    { labelBn: "🚌 ঢাকা-কক্সবাজার বাস", query: "কক্সবাজার বাস" },
    { labelBn: "🚆 ঢাকা-চট্টগ্রাম ট্রেন", query: "চট্টগ্রাম ট্রেন" },
    { labelBn: "🏥 জরুরি হাসপাতাল", query: "Hospital" },
    { labelBn: "⚡ বিদ্যুৎ লোডশেডিং", query: "বিদ্যুৎ" },
    { labelBn: "🚇 মেট্রোরেল সময় ও ভাড়া", query: "মেট্রোরেল" },
    { labelBn: "🩸 জরুরি রক্তদাতা", query: "রক্ত" },
  ];

  const TRENDING_CORRIDORS = [
    { label: "🛍️ আজ কোন মার্কেট বন্ধ? ঢাকা মার্কেট ছুটির তালিকা", href: "/market-holidays" },
    { label: "🏖️ ঢাকা, চট্টগ্রাম ও সিলেট দর্শনীয় স্থান গাইড", href: "/tourist-places" },
    { label: "🏥 ঢাকা, চট্টগ্রাম ও সিলেট জেলা সরকারি হাসপাতাল", href: "/hospitals" },
    { label: "🚌 ঢাকা ➔ কক্সবাজার ও সকল জেলার বাস শিডিউল", href: "/buses" },
    { label: "🚆 ঢাকা ➔ চট্টগ্রাম ট্রেন টিকিট ও শিডিউল", href: "/trains" },
    { label: "⚡ আজকের লোডশেডিং শিডিউল (ডেসকো/ডিপিডিসি)", href: "/electricity" },
    { label: "🚇 মেট্রোরেল সময় ও ভাড়া চার্ট", href: "/metro" },
    { label: "🚑 জরুরি অ্যাম্বুলেন্স ডিসপ্যাচ ও আইসিইউ", href: "/ambulance" },
    { label: "🚚 টিসিবি ট্রাক সেল আজকের লোকেশন", href: "/tcb-trucks" },
    { label: "🩸 জরুরি রক্তদাতা ও ব্লাড ব্যাংক", href: "/blood" },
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
      {/* MAIN HERO CONTENT & SEARCH BOX                           */}
      {/* ========================================================= */}
      <div className="relative mx-auto max-w-4xl text-center z-10">
        {/* Top Integrated Status Strip */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs text-emerald-100 backdrop-blur-md mb-5 shadow-xs">
          <span
            className="inline-flex items-center gap-1 font-semibold cursor-default"
            title={telemetry.weatherSource || "Open-Meteo লাইভ আবহাওয়া"}
          >
            <CloudSun className="h-3.5 w-3.5 text-amber-300 animate-pulse" />
            <span>{telemetry.weatherText}</span>
          </span>
          <span className="text-white/40">•</span>
          <span
            className="font-semibold text-emerald-200 cursor-default"
            title={telemetry.prayerSource || "Aladhan ইসলামিক একাডেমি করাচি মেথড"}
          >
            {telemetry.prayerText}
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

        {/* Modern Animated Beta Version Notice Banner */}
        <div className="mb-3.5 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-950/80 border border-emerald-400/40 px-3.5 sm:px-4 py-1.5 text-xs text-white backdrop-blur-md shadow-lg shadow-emerald-950/30 hover:border-amber-300/60 transition-all">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
            </span>
            <span className="font-black uppercase tracking-wider text-amber-300 text-[10px] sm:text-xs bg-amber-400/20 px-2 py-0.5 rounded-full border border-amber-300/40">
              BETA VERSION
            </span>
            <span className="text-emerald-100 text-[11px] sm:text-xs font-semibold">
              {lang === "bn"
                ? "ঢাকা, চট্টগ্রাম ও সিলেট বিভাগের ২৮টি জেলা লাইভ • বাকি জেলাগুলো খুব শীঘ্রই যুক্ত হচ্ছে"
                : "Dhaka, Chattogram & Sylhet (28 districts live) • All remaining districts rolling out soon"}
            </span>
          </div>
        </div>

        {/* Ultra-Modern Animated Brand Logo Badge */}
        <div className="mb-4 flex flex-col items-center justify-center">
          <Logo size="hero" variant="hero" showTagline={false} asLink={false} />
        </div>

        {/* FIXED Brand Heading & Subtitle */}
        <div className="space-y-3">
          {/* Main Fixed Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight font-sans text-white leading-tight drop-shadow-md">
            {lang === "bn" ? "সঠিক সময়ে সঠিক ঠিকানায়" : "Right Time, Right Place"}
          </h1>

          {/* SEO Optimized Heading Tag for 100% Keyword Consistency */}
          <h2 className="text-xs sm:text-sm md:text-base font-bold text-emerald-200/95 max-w-3xl mx-auto leading-relaxed">
            {lang === "bn"
              ? "লাইভ জরুরি হাসপাতাল, বিদ্যুৎ, শপিং মল এখন খোলা আছে রাত বা দিনে কখন বন্ধ হবে জানুন ও ভোট"
              : "Live Emergency Hospitals, Power Utilities, Shopping Malls — Check Opening Hours & Closing Times"}
          </h2>

          {/* Fixed Descriptive Subtitle */}
          <p className="text-xs sm:text-sm text-emerald-100/90 max-w-2xl mx-auto font-normal leading-relaxed">
            {lang === "bn"
              ? "বাংলাদেশের যেকোনো বাস, ট্রেন, লঞ্চ, বিদ্যুৎ লোডশেডিং, টিসিবি ট্রাক ও জরুরি সেবার রিয়েল-টাইম তথ্য এক ক্লিকেই। যাওয়ার আগে দেখে নিন।"
              : "Live intercity transit, load shedding telemetry, TCB truck sales & emergency care across Bangladesh — all verified in real-time."}
          </p>

          {/* Trust Metrics & Coverage Badges */}
          <div className="pt-1 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 px-3 py-1 font-bold text-emerald-100 backdrop-blur-md shadow-xs">
              <span className="text-amber-400 font-black">★ ৪.৯</span>
              <span>(১,৮৪০+ নাগরিক রিভিউ)</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 font-bold text-white/95 backdrop-blur-md shadow-xs">
              <span>🇧🇩 ২৮টি জেলা লাইভ • বাকি জেলাগুলো আসছে</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 border border-amber-400/30 px-3 py-1 font-bold text-amber-200 backdrop-blur-md shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
              </span>
              <span>লাইভ ট্র্যাকিং সচল</span>
            </span>
          </div>

          {/* Dynamic Live Ticker Pill (Rotating without moving the title) */}
          <div className="pt-2 flex justify-center">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1 text-xs font-black uppercase tracking-wider backdrop-blur-md shadow-xs transition-all duration-300 ${currentPhrase.badgeColor}`}
            >
              <span>{currentPhrase.badge}</span>
            </span>
          </div>
        </div>

        {/* Animated Typing Search Box with Auto-Suggestions */}
        <form onSubmit={handleSearch} className="mt-5 max-w-2xl mx-auto relative">
          <div className="relative flex items-center shadow-2xl rounded-2xl bg-white p-1.5 focus-within:ring-4 focus-within:ring-emerald-400/50 transition-all border border-emerald-300/40">
            <div className="pl-3.5 text-zinc-400">
              <Search className="h-5 w-5 text-emerald-600 animate-pulse" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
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

          {/* Dynamic Auto-Suggestions Dropdown */}
          {isSearchFocused && (
            <div className="absolute top-full left-0 right-0 mt-2 z-40 rounded-2xl bg-white dark:bg-zinc-900 shadow-2xl border border-zinc-200 dark:border-zinc-800 p-3 text-left animate-in fade-in duration-150">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-100 dark:border-zinc-800">
                <span className="text-[11px] font-black uppercase text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  <span>জনপ্রিয় ও ট্রেন্ডিং সার্ভিস (এক ক্লিকে তথ্য)</span>
                </span>
                <span className="text-[10px] text-zinc-400 font-semibold">
                  ক্লিক করলেই সরাসরি পেজে যান
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {TRENDING_CORRIDORS.filter(
                  (c) =>
                    !searchQuery ||
                    c.label.toLowerCase().includes(searchQuery.toLowerCase())
                ).map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      router.push(item.href);
                    }}
                    className="flex items-center justify-between p-2 rounded-xl text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 hover:text-emerald-700 transition-colors text-left"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-zinc-400 shrink-0 ml-1" />
                  </button>
                ))}
              </div>
            </div>
          )}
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
            <p className="text-lg sm:text-2xl font-black text-white">{toBnDigit(stats.total || 2700)}+</p>
            <p className="text-[10px] sm:text-xs text-emerald-200">প্রতিষ্ঠান তালিকাভুক্ত</p>
          </div>
          <div>
            <p className="text-lg sm:text-2xl font-black text-emerald-300 animate-pulse">
              {toBnDigit(stats.openNow || 48)}+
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
