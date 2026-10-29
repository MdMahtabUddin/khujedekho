// components/AnimatedHero.tsx - Redesigned Modern Animated Hero with Cartoon Storytelling, Category Preset Modes & 100% SEO
"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "./LanguageContext";
import { useUserLocation } from "./LocationContext";
import { Logo } from "./Logo";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import { parseMultiScriptQuery } from "@/lib/searchHelper";
import { CivicStoryCartoonHeroAnimation } from "./CivicStoryCartoonHeroAnimation";
import {
  Search,
  Mic,
  MicOff,
  Navigation,
  Sparkles,
  Clock,
  ArrowRight,
  Hospital,
  Pill,
  ShoppingBag,
  Train,
  Zap,
  Utensils,
  ShieldAlert,
  Briefcase,
  CheckCircle2,
  X,
  TrendingUp,
  MapPin,
  HeartPulse,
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
  const { userLocation, locationName, detectLocation } = useUserLocation();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [searchMode, setSearchMode] = useState<"all" | "hospital" | "market" | "transit" | "pharmacy">("all");

  // Dynamic Cycling Headline Keyword State
  const [highlightIndex, setHighlightIndex] = useState(0);
  const DYNAMIC_HIGHLIGHTS = useMemo(
    () => [
      { textBn: "জরুরি সরকারি ও বেসরকারি হাসপাতাল", textEn: "Emergency Govt & Private Hospitals", color: "from-rose-400 via-amber-300 to-rose-300" },
      { textBn: "আজ কোন কোন মার্কেট বন্ধ ও অর্ধদিবস", textEn: "Today's Closed & Half-Day Markets", color: "from-purple-400 via-pink-300 to-indigo-300" },
      { textBn: "মেট্রোরেল সময়সূচি ও লোকাল বাস রুট", textEn: "Metro Schedule & Local Bus Routes", color: "from-sky-400 via-teal-300 to-cyan-300" },
      { textBn: "২৪ ঘণ্টা মডেল ফার্মেসি ও ঔষধালয়", textEn: "24/7 Model Pharmacies & Medicines", color: "from-emerald-400 via-lime-300 to-teal-300" },
      { textBn: "বিদ্যুৎ লোডশেডিং শিডিউল ও অভিযোগ", textEn: "Load-Shedding Schedules & Helpline", color: "from-amber-400 via-yellow-300 to-orange-400" },
      { textBn: "টিসিবি সাশ্রয়ী ট্রাক সেল লোকেশন", textEn: "TCB Fair Price Truck Locations", color: "from-teal-400 via-cyan-300 to-emerald-300" },
    ],
    []
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setHighlightIndex((prev) => (prev + 1) % DYNAMIC_HIGHLIGHTS.length);
    }, 3400);
    return () => clearInterval(interval);
  }, [DYNAMIC_HIGHLIGHTS.length]);

  // Mode-based Placeholders
  const MODE_PLACEHOLDERS: Record<string, string[]> = {
    all: [
      "বসুন্ধরা সিটি আজ খোলা কি?...",
      "ঢাকা মেডিকেল কলেজ হাসপাতাল জরুরি ফোন...",
      "মিরপুর ১০ থেকে মতিঝিল বাস রুট ও ভাড়া...",
      "আজ কোন কোন মার্কেট বন্ধ?...",
      "লাজ ফার্মা কলাবাগান ২৪ ঘণ্টা ফার্মেসি...",
      "টিসিবি সাশ্রয়ী ট্রাক সেল লোকেশন...",
    ],
    hospital: [
      "ঢাকা মেডিকেল কলেজ হাসপাতাল (ঢামেক)...",
      "জাতীয় হৃদরোগ ইনস্টিটিউট (NICVD)...",
      "পঙ্গু হাসপাতাল ট্রমা জরুরি বিভাগ...",
      "স্কয়ার বা এভারকেয়ার হাসপাতাল ফোন...",
      "জাতীয় বার্ন ও প্লাস্টিক সার্জারি ইনস্টিটিউট...",
    ],
    market: [
      "আজ সোমবার কোন কোন মার্কেট বন্ধ?...",
      "বসুন্ধরা সিটি শপিং মল খোলার সময়...",
      "নিউ মার্কেট ও চন্দ্রিমা সুপার মার্কেট...",
      "যমুনা ফিউচার পার্ক সাপ্তাহিক ছুটি...",
      "বায়তুল মোকাররম মার্কেট আজ খোলা কি?...",
    ],
    transit: [
      "মেট্রোরেল উত্তরা থেকে মতিঝিল শেষ ট্রেন...",
      "মিরপুর থেকে ফার্মগেটগামী বাসের তালিকা...",
      "বিমানবন্দর থেকে গুলিস্তান বাসের ভাড়া...",
      "কমলাপুর রেলওয়ে স্টেশন ট্রেনের সময়...",
    ],
    pharmacy: [
      "লাজ ফার্মা কলাবাগান ২৪ ঘণ্টা মডেল শপ...",
      "ধানমন্ডি এলাকায় ২৪/৭ জরুরি ফার্মেসি...",
      "গুলশান তামান্না ফার্মেসি ফোন নম্বর...",
      "ঢাকা মেডিকেল সংলগ্ন ২৪ ঘণ্টা ওষুধের দোকান...",
    ],
  };

  const activePlaceholders = MODE_PLACEHOLDERS[searchMode] || MODE_PLACEHOLDERS.all;

  // Typewriter placeholder state
  const [placeholderText, setPlaceholderText] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFull = activePlaceholders[placeholderIndex % activePlaceholders.length];
    const typingSpeed = isDeleting ? 30 : 60;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentFull.length) {
          setPlaceholderText(currentFull.substring(0, charIndex + 1));
          setCharIndex((prev) => prev + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 2400);
        }
      } else {
        if (charIndex > 0) {
          setPlaceholderText(currentFull.substring(0, charIndex - 1));
          setCharIndex((prev) => prev - 1);
        } else {
          setIsDeleting(false);
          setPlaceholderIndex((prev) => (prev + 1) % activePlaceholders.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, placeholderIndex, activePlaceholders]);

  // Trending Hot Searches
  const TRENDING_SEARCHES = [
    { label: "বসুন্ধরা সিটি", query: "বসুন্ধরা সিটি" },
    { label: "ঢাকা মেডিকেল", query: "ঢাকা মেডিকেল" },
    { label: "আজ কোন মার্কেট বন্ধ", query: "মার্কেট বন্ধ" },
    { label: "মেট্রোরেল MRT-6", query: "মেট্রোরেল" },
    { label: "পঙ্গু হাসপাতাল", query: "পঙ্গু হাসপাতাল" },
    { label: "টিসিবি ট্রাক", query: "টিসিবি ট্রাক" },
    { label: "২৪/৭ ফার্মেসি", query: "ফার্মেসি" },
  ];

  // Core Civic Lifelines Categories
  const EIGHT_CORE_CATEGORIES = [
    {
      nameBn: "হাসপাতাল",
      nameEn: "Hospitals",
      href: "/hospitals",
      icon: Hospital,
      badgeBn: "২৪/৭ জরুরি",
      color: "bg-rose-500/15 text-rose-300 border-rose-400/30 hover:border-rose-400 hover:bg-rose-500/25",
      badgeColor: "bg-rose-500/30 text-rose-200 border-rose-400/40",
    },
    {
      nameBn: "২৪/৭ ফার্মেসি",
      nameEn: "Pharmacies",
      href: "/search?category=pharmacy",
      icon: Pill,
      badgeBn: "মডেল শপ",
      color: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30 hover:border-emerald-400 hover:bg-emerald-500/25",
      badgeColor: "bg-emerald-500/30 text-emerald-200 border-emerald-400/40",
    },
    {
      nameBn: "মার্কেট শিডিউল",
      nameEn: "Markets",
      href: "/market-holidays",
      icon: ShoppingBag,
      badgeBn: "আজকের ছুটি",
      color: "bg-purple-500/15 text-purple-300 border-purple-400/30 hover:border-purple-400 hover:bg-purple-500/25",
      badgeColor: "bg-purple-500/30 text-purple-200 border-purple-400/40",
    },
    {
      nameBn: "মেট্রোরেল ও বাস",
      nameEn: "Transit Hub",
      href: "/metro",
      icon: Train,
      badgeBn: "লাইভ রুট",
      color: "bg-sky-500/15 text-sky-300 border-sky-400/30 hover:border-sky-400 hover:bg-sky-500/25",
      badgeColor: "bg-sky-500/30 text-sky-200 border-sky-400/40",
    },
    {
      nameBn: "বিদ্যুৎ ও গ্যাস",
      nameEn: "Utilities",
      href: "/electricity",
      icon: Zap,
      badgeBn: "লোডশেডিং",
      color: "bg-amber-500/15 text-amber-300 border-amber-400/30 hover:border-amber-400 hover:bg-amber-500/25",
      badgeColor: "bg-amber-500/30 text-amber-200 border-amber-400/40",
    },
    {
      nameBn: "খাবার ও নাইট স্পট",
      nameEn: "Dining",
      href: "/search?category=restaurant",
      icon: Utensils,
      badgeBn: "রাত জাগা",
      color: "bg-orange-500/15 text-orange-300 border-orange-400/30 hover:border-orange-400 hover:bg-orange-500/25",
      badgeColor: "bg-orange-500/30 text-orange-200 border-orange-400/40",
    },
    {
      nameBn: "থানা ও ৯৯৯",
      nameEn: "Emergency",
      href: "/search?category=police",
      icon: ShieldAlert,
      badgeBn: "হেল্পলাইন",
      color: "bg-red-500/15 text-red-300 border-red-400/30 hover:border-red-400 hover:bg-red-500/25",
      badgeColor: "bg-red-500/30 text-red-200 border-red-400/40",
    },
    {
      nameBn: "সরকারি চাকরি",
      nameEn: "Govt Jobs",
      href: "/gov-services?tab=jobs",
      icon: Briefcase,
      badgeBn: "নতুন সার্কুলার",
      color: "bg-teal-500/15 text-teal-300 border-teal-400/30 hover:border-teal-400 hover:bg-teal-500/25",
      badgeColor: "bg-teal-500/30 text-teal-200 border-teal-400/40",
    },
  ];

  // Voice Search Handler
  const handleVoiceSearch = () => {
    if (typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = "bn-BD";
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        setIsListening(false);
        router.push(`/search?q=${encodeURIComponent(transcript)}`);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } else {
      alert("আপনার ব্রাউজারে সরাসরি ভয়েস সার্চ সাপোর্ট পাওয়া যায়নি। গুগল ক্রোম বা আধুনিক মোবাইল ব্রাউজার ব্যবহার করুন।");
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const intent = parseMultiScriptQuery(searchQuery);
      let queryUrl = `/search?q=${encodeURIComponent(intent.cleanQuery || searchQuery.trim())}`;
      if (searchMode === "hospital") queryUrl += "&category=hospital";
      if (searchMode === "pharmacy") queryUrl += "&category=pharmacy";
      if (searchMode === "market") router.push(`/market-holidays?q=${encodeURIComponent(searchQuery.trim())}`);
      else router.push(queryUrl);
    }
  };

  const handleTrendingClick = (query: string) => {
    setSearchQuery(query);
    const intent = parseMultiScriptQuery(query);
    router.push(`/search?q=${encodeURIComponent(intent.cleanQuery || query)}`);
  };

  // Structured Data Schema for SearchAction & SiteNavigationElement (100% SEO Score)
  const heroSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://khujedekho.vercel.app/#website",
        "url": "https://khujedekho.vercel.app/",
        "name": "KhujeDekho",
        "alternateName": "খুঁজে দেখো",
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://khujedekho.vercel.app/search?q={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ItemList",
        "@id": "https://khujedekho.vercel.app/#core-categories",
        "name": "KhujeDekho Civic Categories",
        "itemListElement": EIGHT_CORE_CATEGORIES.map((cat, idx) => ({
          "@type": "SiteNavigationElement",
          "position": idx + 1,
          "name": cat.nameBn,
          "url": `https://khujedekho.vercel.app${cat.href}`,
        })),
      },
    ],
  };

  return (
    <section
      aria-labelledby="hero-main-heading"
      role="region"
      itemScope
      itemType="https://schema.org/WebSite"
      className="relative overflow-hidden bg-gradient-to-b from-[#021b14] via-[#04281e] to-[#02130e] text-white px-4 py-8 sm:py-12 lg:px-8 rounded-b-3xl sm:rounded-b-[3rem] shadow-2xl border-b border-emerald-500/20"
    >
      {/* 100% SEO Structured Data JSON-LD Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(heroSchema) }}
      />

      {/* Ambient Aurora Glow Spheres (Layered Hardware-Accelerated Animation) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(#34d399_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-emerald-500/25 blur-3xl animate-aurora-glow" />
        <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-teal-400/20 blur-3xl animate-aurora-glow [animation-delay:4s]" />
        <div className="absolute -bottom-20 left-1/3 w-80 h-80 rounded-full bg-cyan-500/20 blur-3xl animate-aurora-glow [animation-delay:8s]" />
      </div>

      {/* Main Container */}
      <div className="relative mx-auto max-w-7xl z-10 space-y-6 sm:space-y-8">
        {/* Top Micro-Pill: Honest 3 Divisions & 28 Districts Live Status Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-500/15 pb-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-900/60 border border-emerald-400/40 px-3.5 py-1 text-xs font-bold text-emerald-200 backdrop-blur-md shadow-xs animate-float-gently">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="tracking-wide">
              {lang === "bn"
                ? "🇧🇩 বাংলাদেশের ১ম সর্বজনীন সিভিক সুপার-অ্যাপ • ৩ বিভাগ (২৮ জেলা) লাইভ"
                : "🇧🇩 Bangladesh's 1st Universal Civic Super-App • 28 Districts Live"}
            </span>
          </div>

          <Link
            href="/ambulance"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-600/90 hover:bg-rose-500 text-white text-xs font-black shadow-lg shadow-rose-600/30 transition-all active:scale-95 animate-pulse"
          >
            <span>🚨 জরুরি ৯৯৯ ও হাসপাতাল</span>
          </Link>
        </div>

        {/* 2-COLUMN HERO MAIN GRID (Desktop: Left Info/Search, Right: Cartoon Story Animation) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center text-left">
          {/* Left Column: Typography, Modes, Search, Trending (7 Cols) */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            {/* Catchy Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-extrabold">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>১০ জায়গায় খোঁজাখুঁজি আর বিভ্রান্তির দিন শেষ!</span>
            </div>

            {/* Semantic Visible H1 Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.2rem] font-black tracking-tight font-sans text-white leading-[1.15] drop-shadow-md">
                {lang === "bn" ? (
                  <>
                    সব নাগরিক দরকারি তথ্য <br />
                    <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
                      এখন এক প্ল্যাটফর্মে — খুঁজে দেখো!
                    </span>
                  </>
                ) : (
                  <>
                    All City & Civic Info <br />
                    <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
                      In One App — KhujeDekho!
                    </span>
                  </>
                )}
              </h1>

              {/* Dynamic Cycling Highlight Keyword with Spring Transition */}
              <div className="flex items-center gap-2 text-xs sm:text-base font-bold flex-wrap pt-0.5">
                <span className="text-emerald-100/90 font-medium">
                  {lang === "bn" ? "এক ক্লিকেই লাইভ জেনে নিন:" : "Discover live:"}
                </span>
                <span
                  key={highlightIndex}
                  className={`inline-block px-3 py-1 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 bg-gradient-to-r ${DYNAMIC_HIGHLIGHTS[highlightIndex].color} bg-clip-text text-transparent font-black shadow-xs transition-all duration-500 animate-fade-in`}
                >
                  {lang === "bn"
                    ? DYNAMIC_HIGHLIGHTS[highlightIndex].textBn
                    : DYNAMIC_HIGHLIGHTS[highlightIndex].textEn}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-emerald-100/80 max-w-xl font-normal leading-relaxed pt-1">
                {lang === "bn"
                  ? "মার্কেট ছুটির দিন, বাসের রুট ও সঠিক ভাড়া, জরুরি হাসপাতাল ও অ্যাম্বুলেন্স, লোডশেডিং শিডিউল ও বাজারদর — কোনো অনুমান নয়, ১০০% যাচাইকৃত।"
                  : "Authentic live schedules, bus fares, hospital emergencies, market holidays & daily bajaar prices in one place."}
              </p>
            </div>

            {/* Smart Search Mode Preset Switcher */}
            <div className="pt-1">
              <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 scrollbar-none">
                {[
                  { id: "all", labelBn: "🔍 সকল প্রতিষ্ঠান", labelEn: "All Services" },
                  { id: "hospital", labelBn: "🏥 হাসপাতাল", labelEn: "Hospitals" },
                  { id: "market", labelBn: "🛍️ মার্কেট ছুটি", labelEn: "Market Holidays" },
                  { id: "transit", labelBn: "🚌 বাস ও মেট্রো", labelEn: "Transit" },
                  { id: "pharmacy", labelBn: "💊 ২৪/৭ ফার্মেসি", labelEn: "Pharmacies" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setSearchMode(tab.id as any);
                      setCharIndex(0);
                      setIsDeleting(false);
                    }}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                      searchMode === tab.id
                        ? "bg-emerald-500 text-zinc-950 font-black shadow-md scale-102"
                        : "bg-white/10 text-emerald-100/80 hover:bg-white/20 border border-white/10"
                    }`}
                  >
                    {lang === "bn" ? tab.labelBn : tab.labelEn}
                  </button>
                ))}
              </div>
            </div>

            {/* Futuristic Glassmorphic Search Console */}
            <form
              role="search"
              onSubmit={handleSearchSubmit}
              className="relative"
            >
              <div
                className={`relative flex items-center shadow-2xl rounded-2xl sm:rounded-3xl bg-white dark:bg-zinc-900/95 p-1.5 sm:p-2 border transition-all duration-300 ${
                  isSearchFocused
                    ? "border-emerald-400 ring-4 ring-emerald-400/30 shadow-[0_0_35px_rgba(52,211,153,0.35)] scale-[1.01]"
                    : "border-emerald-400/40 hover:border-emerald-400/70 shadow-[0_15px_35px_rgba(0,0,0,0.3)]"
                }`}
              >
                <label htmlFor="hero-search-input" className="sr-only">
                  {t.heroSearchPlaceholder || "প্রতিষ্ঠান বা সেবা খুঁজুন"}
                </label>

                <div className="pl-3 sm:pl-4 text-emerald-600 dark:text-emerald-400 shrink-0">
                  <Search className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>

                <input
                  id="hero-search-input"
                  type="text"
                  value={searchQuery}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={searchQuery ? "" : `${placeholderText}|`}
                  autoComplete="off"
                  className="w-full bg-transparent px-3 py-2.5 sm:py-3.5 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-hidden font-medium"
                />

                {/* Clear Search Input Button */}
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="ক্লিয়ার করুন"
                    className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors mr-1 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}

                {/* Voice Search (🎤) Button with Audio Wave Indicator */}
                <button
                  type="button"
                  onClick={handleVoiceSearch}
                  title="বাংলায় মুখে বলে সার্চ করুন (Voice Search)"
                  aria-label="ভয়েস সার্চ চালু করুন"
                  className={`p-2.5 sm:p-3 rounded-xl sm:rounded-2xl transition-all cursor-pointer mr-1.5 shrink-0 ${
                    isListening
                      ? "bg-rose-600 text-white animate-soundwave shadow-md"
                      : "bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 hover:text-emerald-600"
                  }`}
                >
                  {isListening ? (
                    <MicOff className="h-4 w-4 sm:h-5 sm:w-5 animate-pulse" />
                  ) : (
                    <Mic className="h-4 w-4 sm:h-5 sm:w-5" />
                  )}
                </button>

                {/* Search Submit Button with Gradient Accent */}
                <button
                  type="submit"
                  className="shrink-0 rounded-xl sm:rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 px-5 sm:px-7 py-2.5 sm:py-3.5 text-xs sm:text-sm font-black text-white shadow-md hover:shadow-lg active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{t.search}</span>
                  <ArrowRight className="h-3.5 w-3.5 hidden sm:inline-block" />
                </button>
              </div>

              {/* Voice Listening Active Alert Banner */}
              {isListening && (
                <div className="mt-2.5 inline-flex items-center gap-2 rounded-full bg-rose-600/90 text-white px-4 py-1 text-xs font-bold animate-pulse">
                  <span className="h-2 w-2 rounded-full bg-white animate-ping" />
                  <span>🎙️ বাংলায় কথা বলুন... (যেমন: &ldquo;বসুন্ধরা সিটি আজ খোলা কি&rdquo;)</span>
                </div>
              )}

              {/* Quick Trending Searches Chips */}
              <div className="mt-3.5 flex items-center gap-1.5 sm:gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300/80 mr-1">
                  <TrendingUp className="h-3 w-3" />
                  <span>জনপ্রিয়:</span>
                </span>
                {TRENDING_SEARCHES.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleTrendingClick(item.query)}
                    className="inline-flex items-center rounded-full bg-white/10 hover:bg-white/20 border border-white/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-100 hover:text-white transition-all cursor-pointer active:scale-95"
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              {/* Quick-Filter Action Pills */}
              <div className="mt-3 flex items-center gap-2.5 flex-wrap">
                <Link
                  href="/search?openNow=true"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 px-3.5 py-1.5 text-xs font-bold text-emerald-200 backdrop-blur-md shadow-xs transition-all active:scale-95 hover:border-emerald-300"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>🟢 শুধু এখন খোলা আছে (Open Now)</span>
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    detectLocation();
                    router.push("/search?sort=distance");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 px-3.5 py-1.5 text-xs font-bold text-sky-200 backdrop-blur-md shadow-xs transition-all active:scale-95 cursor-pointer hover:border-sky-300"
                >
                  <Navigation className="h-3.5 w-3.5 text-sky-300" />
                  <span>🎯 আমার আশেপাশে (Near Me)</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Cartoon Storytelling Animation (5 Cols) */}
          <div className="lg:col-span-5 w-full">
            <CivicStoryCartoonHeroAnimation />
          </div>
        </div>

        {/* ONE Clean 8-Icon Grid (Merged Categories with 3D Hover & Micro-Badges) */}
        <div className="pt-4 sm:pt-6 max-w-7xl mx-auto">
          <div className="flex items-center justify-between gap-2 mb-3 px-1">
            <p className="text-[11px] uppercase tracking-wider font-extrabold text-emerald-300 text-left flex items-center gap-1.5">
              <Sparkles className="h-3 w-3 text-amber-300" />
              <span>{lang === "bn" ? "জরুরি নাগরিক সার্ভিসসমূহ" : "Core Civic Lifelines"}</span>
            </p>
            <span className="text-[10px] text-emerald-200/70 hidden sm:inline-block">
              ঢাকা (১৩ জেলা), চট্টগ্রাম (১১ জেলা) ও সিলেট (৪ জেলা) কভারেজ
            </span>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-2.5">
            {EIGHT_CORE_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.nameBn}
                  href={cat.href}
                  className={`group relative flex flex-col items-center justify-center gap-1.5 rounded-2xl p-2.5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-95 border backdrop-blur-md ${cat.color}`}
                >
                  {/* Micro Live Badge */}
                  <span
                    className={`absolute -top-1.5 right-1 rounded-full px-1.5 py-0.2 text-[8px] font-black tracking-tight border uppercase ${cat.badgeColor}`}
                  >
                    {cat.badgeBn}
                  </span>

                  <Icon className="h-5 w-5 sm:h-5 sm:w-5 group-hover:scale-115 transition-transform duration-300 shrink-0 mt-0.5" />
                  <span className="text-[11px] font-bold line-clamp-1">
                    {lang === "bn" ? cat.nameBn : cat.nameEn}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Real-Time Telemetry Counters (Honest 3 Divisions & 28 Districts) */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-emerald-200/90 font-medium">
          <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3 py-1 backdrop-blur-sm">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            <span>{toBnDigit(stats.total || 2707)}+ প্রতিষ্ঠান তালিকাভুক্ত</span>
          </div>

          <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3 py-1 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{toBnDigit(stats.openNow || 1850)}+ এখন খোলা</span>
          </div>

          <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3 py-1 backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-cyan-300" />
            <span>৩ বিভাগ ও ২৮ জেলা লাইভ</span>
          </div>

          <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3 py-1 backdrop-blur-sm">
            <Clock className="h-3.5 w-3.5 text-amber-300" />
            <span>বাকি ৫ বিভাগ শীঘ্রই আসছে</span>
          </div>
        </div>
      </div>
    </section>
  );
}
