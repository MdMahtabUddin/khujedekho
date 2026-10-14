// components/AnimatedHero.tsx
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
      badge: "🏥 জরুরি সেবা • ২৪/৭ সচল",
      badgeColor: "bg-red-500/30 text-red-200 border-red-400/50",
      titleBn: "কাছের হাসপাতাল বা ফার্মেসি খোলা তো? 🟢",
      titleEn: "Is Nearest Hospital or Pharmacy Open? 🟢",
      subBn: "জরুরি ট্রমা সেন্টার, আইসিইউ ও ২৪ ঘণ্টা খোলা মডেল ফার্মেসির সঠিক সময়সূচি ও সরাসরি কল নম্বর।",
      subEn: "Emergency trauma centers, ICU beds & 24/7 model pharmacies with verified contacts.",
      icon: "🏥",
    },
    {
      badge: "🛍️ মার্কেট ও শপিং শিডিউল",
      badgeColor: "bg-amber-500/30 text-amber-200 border-amber-400/40",
      titleBn: "আজ কি মার্কেট সাপ্তাহিক বন্ধ? 🛍️",
      titleEn: "Are Local Markets Closed Today? 🛍️",
      subBn: "সাপ্তাহিক ছুটির দিন, সরকারি ছুটির ক্যালেন্ডার এবং বিভিন্ন এলাকার মার্কেট ও কাঁচাবাজারের লাইভ খোলার শিডিউল।",
      subEn: "Weekly holiday schedules, public holidays & live market operational status.",
      icon: "🛒",
    },
    {
      badge: "🌙 গভীর রাতের ইমার্জেন্সি",
      badgeColor: "bg-indigo-500/30 text-indigo-200 border-indigo-400/40",
      titleBn: "রাত ২টায় জরুরি ওষুধ দরকার? 💊",
      titleEn: "Need Urgent Medicine at Late Night? 💊",
      subBn: "আপনার আশেপাশের রাত জাগা ২৪ ঘণ্টা খোলা ফার্মেসি ও ক্লিনিকের তালিকা ও লোকেশন এক নজরে।",
      subEn: "Round-the-clock 24/7 pharmacies, doctors and clinics near your location.",
      icon: "💊",
    },
    {
      badge: "🚊 পাবলিক ট্রান্সপোর্ট ও যাতায়াত",
      badgeColor: "bg-teal-500/30 text-teal-200 border-teal-400/40",
      titleBn: "মেট্রোরেল ও বাসে কীভাবে যাবেন? 🚗",
      titleEn: "How to Travel via Metro & Bus? 🚗",
      subBn: "উত্তরা থেকে মতিঝিল মেট্রোরেল, সিটিং বাস রুট, সম্ভাব্য ভাড়া ও জ্যাম এড়ানোর সহজ উপায়।",
      subEn: "MRT-6 metro timings, bus routes, CNG fares and easiest ways to beat city traffic.",
      icon: "🚊",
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
    "যেমন: জরুরি ট্রমা সেন্টার ও হাসপাতাল...",
    "যেমন: ২৪ ঘণ্টা খোলা মডেল ফার্মেসি...",
    "যেমন: কাঁচাবাজার ও শপিং মার্কেট...",
    "যেমন: মেট্রোরেল স্টেশন ও বাস স্টপ...",
    "যেমন: থানা বা ফায়ার সার্ভিস হেল্পলাইন...",
    "যেমন: পাবলিক বিশ্ববিদ্যালয় ও কলেজ...",
    "যেমন: ব্যাংক ও সরকারি অফিস...",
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
    { labelBn: "জরুরি হাসপাতাল", query: "Hospital" },
    { labelBn: "২৪/৭ ফার্মেসি", query: "Pharmacy" },
    { labelBn: "মেট্রোরেল স্টেশন", query: "Metro" },
    { labelBn: "কাঁচাবাজার ও মার্কেট", query: "Market" },
    { labelBn: "কাছের থানা", query: "Police" },
    { labelBn: "ফায়ার সার্ভিস", query: "Fire Service" },
    { labelBn: "পাবলিক বিশ্ববিদ্যালয়", query: "University" },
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
          // Pause before deleting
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

      {/* Floating Interactive Live Badge 1 (Left Desktop) - Civic Transit */}
      <div className="hidden xl:flex absolute left-6 top-1/3 -translate-y-1/2 flex-col gap-1.5 rounded-2xl bg-white/10 backdrop-blur-md border border-emerald-400/30 p-3.5 shadow-2xl text-left animate-float z-20 max-w-[215px] hover:scale-105 transition-transform">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[10px] font-black text-emerald-300 uppercase tracking-wider">
            🟢 জ্যামমুক্ত চলাচল
          </span>
        </div>
        <p className="text-xs font-black text-white">মেট্রোরেল (এমআরটি-৬)</p>
        <p className="text-[10px] text-emerald-200">উত্তরা ↔ মতিঝিল • প্রতি ৬ মিনিটে ট্রেন</p>
        <Link
          href="/search?q=Metro"
          className="text-[10px] font-bold text-emerald-300 hover:underline inline-flex items-center gap-0.5 pt-1"
        >
          <span>স্টেশন ও ভাড়ার তালিকা</span>
          <ArrowRight className="h-2.5 w-2.5" />
        </Link>
      </div>

      {/* Floating Interactive Live Badge 2 (Right Desktop) - National Emergency 999 */}
      <div className="hidden xl:flex absolute right-6 top-1/3 -translate-y-1/2 flex-col gap-1.5 rounded-2xl bg-white/10 backdrop-blur-md border border-rose-500/30 p-3.5 shadow-2xl text-left animate-float-delayed z-20 max-w-[215px] hover:scale-105 transition-transform">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400 animate-pulse" />
          <span className="text-[10px] font-black text-rose-300 uppercase tracking-wider">
            🔴 ২৪/৭ লাইভ হেল্পলাইন
          </span>
        </div>
        <p className="text-xs font-black text-white">জরুরি সেবা ৯৯৯</p>
        <p className="text-[10px] text-rose-200">পুলিশ • অ্যাম্বুলেন্স • ফায়ার সার্ভিস</p>
        <a
          href="tel:999"
          className="text-[10px] font-bold text-rose-300 hover:underline inline-flex items-center gap-0.5 pt-1"
        >
          <span>সরাসরি ফ্রি কল করুন 📞</span>
          <ArrowRight className="h-2.5 w-2.5" />
        </a>
      </div>

      <div className="relative mx-auto max-w-4xl text-center z-10">
        {/* Top Integrated Status Strip */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs text-emerald-100 backdrop-blur-md mb-5 shadow-xs">
          <span className="inline-flex items-center gap-1 font-semibold">
            <CloudSun className="h-3.5 w-3.5 text-amber-300 animate-pulse" />
            <span>ঢাকা: ২৯°C রৌদ্রোজ্জ্বল</span>
          </span>
          <span className="text-white/40">•</span>
          <span className="font-semibold text-emerald-200">
            🕌 জুমার বিরতি: ১:০০ - ২:১৫ PM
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

        {/* Quick Category Icons Grid (Directly inside Hero with Hover Animation) */}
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
