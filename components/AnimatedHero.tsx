// components/AnimatedHero.tsx - Redesigned Modern Animated Hero with Cartoon Storytelling, Category Preset Modes & 100% SEO
"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "./LanguageContext";
import { useUserLocation } from "./LocationContext";
import { useSectionSettings } from "./SectionSettingsContext";
import { Logo } from "./Logo";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import { parseMultiScriptQuery } from "@/lib/searchHelper";
import { CivicStoryCartoonHeroAnimation } from "./CivicStoryCartoonHeroAnimation";
import {
  getSpecialDayForDate,
  getSpecialDayFormattedToday,
  getUpcomingSpecialDayBanner,
  type SpecialDayTheme,
} from "@/lib/specialDaysHelper";
import { SpecialDayArtwork } from "./SpecialDayArtwork";
import { CalendarDays } from "lucide-react";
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
  const { settings } = useSectionSettings();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [searchMode, setSearchMode] = useState<"all" | "hospital" | "market" | "transit" | "pharmacy">("all");

  // Dynamic Cycling Headline Keyword State
  const [highlightIndex, setHighlightIndex] = useState(0);
  // 2-phase badge cycling: phase 0 = "১০ জায়গায় খোঁজাখুঁজির দিন শেষ!", phase 1 = "বাংলাদেশের নাগরিক তথ্য সুপার-অ্যাপ খুঁজে দেখো-তে"
  const [badgeSlide, setBadgeSlide] = useState<0 | 1>(0);

  // Automatic Asia/Dhaka Special Day Theme (14 Dec, 16 Dec, 21 Feb, 26 Mar, Boishakh, Eid, etc.)
  const [specialDay, setSpecialDay] = useState<SpecialDayTheme | null>(null);
  const [specialDayDateText, setSpecialDayDateText] = useState<string>("");
  const [upcomingSpecialDay, setUpcomingSpecialDay] = useState<ReturnType<typeof getUpcomingSpecialDayBanner>>(null);

  useEffect(() => {
    const syncSpecialDay = () => {
      let overrideKey: string | null = null;
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        overrideKey = params.get("specialDay");
      }
      setSpecialDay(getSpecialDayForDate(overrideKey));
      setSpecialDayDateText(getSpecialDayFormattedToday(overrideKey));
      setUpcomingSpecialDay(getUpcomingSpecialDayBanner());
    };
    syncSpecialDay();
    const dayTimer = setInterval(syncSpecialDay, 60 * 1000);
    return () => clearInterval(dayTimer);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setBadgeSlide((p) => (p === 0 ? 1 : 0)), 5000);
    return () => clearInterval(t);
  }, []);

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

  const MODE_PLACEHOLDERS_EN: Record<string, string[]> = {
    all: [
      "Is Bashundhara City open today?...",
      "Dhaka Medical College emergency contact...",
      "Mirpur 10 to Motijheel bus route & fare...",
      "Which markets are closed today?...",
      "Lazz Pharma Kalabagan 24/7 pharmacy...",
      "TCB fair-price truck sale locations...",
    ],
    hospital: [
      "Dhaka Medical College Hospital (DMCH)...",
      "National Institute of Cardiovascular Diseases...",
      "NITOR Trauma & Emergency Center...",
      "Square or Evercare Hospital hotline...",
    ],
    market: [
      "Which markets are closed today?...",
      "Bashundhara City shopping mall hours...",
      "New Market & Chandrima Super Market...",
      "Jamuna Future Park weekly off day...",
    ],
    transit: [
      "Dhaka Metro Rail Uttara to Motijheel last train...",
      "Mirpur to Farmgate local bus list...",
      "Airport to Gulistan bus fare...",
      "Kamalapur Railway Station train schedule...",
    ],
    pharmacy: [
      "Lazz Pharma Kalabagan 24/7 model pharmacy...",
      "Dhanmondi 24/7 emergency pharmacy...",
      "Gulshan Tamanna Pharmacy phone number...",
    ],
  };

  const activePlaceholders =
    (lang === "en" ? MODE_PLACEHOLDERS_EN[searchMode] : MODE_PLACEHOLDERS[searchMode]) ||
    (lang === "en" ? MODE_PLACEHOLDERS_EN.all : MODE_PLACEHOLDERS.all);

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
  const TRENDING_SEARCHES =
    lang === "en"
      ? [
          { label: "Bashundhara City", query: "Bashundhara City" },
          { label: "Dhaka Medical", query: "Dhaka Medical" },
          { label: "Closed Markets Today", query: "মার্কেট বন্ধ" },
          { label: "Metro Rail MRT-6", query: "মেট্রোরেল" },
          { label: "Trauma Center", query: "পঙ্গু হাসপাতাল" },
          { label: "TCB Truck", query: "টিসিবি ট্রাক" },
          { label: "24/7 Pharmacy", query: "ফার্মেসি" },
        ]
      : [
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
      href: "/health_info",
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
      href: "/transit-metro",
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
      href: "/gov-services-police-services",
      icon: ShieldAlert,
      badgeBn: "হেল্পলাইন",
      color: "bg-red-500/15 text-red-300 border-red-400/30 hover:border-red-400 hover:bg-red-500/25",
      badgeColor: "bg-red-500/30 text-red-200 border-red-400/40",
    },
    {
      nameBn: "সরকারি চাকরি",
      nameEn: "Govt Jobs",
      href: "/gov-services-jobs",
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
        "@id": "https://khujedekho.xyz/#website",
        "url": "https://khujedekho.xyz/",
        "name": "KhujeDekho",
        "alternateName": "খুঁজে দেখো",
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://khujedekho.xyz/search?q={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ItemList",
        "@id": "https://khujedekho.xyz/#core-categories",
        "name": "KhujeDekho Civic Categories",
        "itemListElement": EIGHT_CORE_CATEGORIES.map((cat, idx) => ({
          "@type": "SiteNavigationElement",
          "position": idx + 1,
          "name": cat.nameBn,
          "url": `https://khujedekho.xyz${cat.href}`,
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
      className={`relative overflow-hidden text-zinc-900 dark:text-white px-4 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:px-8 transition-colors duration-500 ${
        specialDay
          ? specialDay.heroSectionClass
          : "bg-[#f7faf8] dark:bg-zinc-950 border-b border-zinc-200/70 dark:border-zinc-800/70"
      }`}
    >
      {/* Structured Data JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(heroSchema) }}
      />

      {/* Soft brand wash — adapts calmly to Special Day theme in light & dark mode */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className={`absolute -top-40 right-[-10%] h-96 w-96 rounded-full blur-3xl ${
            specialDay ? specialDay.washTopRightClass : "bg-emerald-100/60 dark:bg-emerald-500/10"
          }`}
        />
        <div
          className={`absolute -bottom-48 left-[-6%] h-80 w-80 rounded-full blur-3xl ${
            specialDay ? specialDay.washBottomLeftClass : "bg-teal-50 dark:bg-teal-500/5"
          }`}
        />
        {specialDay && (
          <div className="hidden lg:block absolute right-8 top-6 opacity-45 dark:opacity-30">
            <SpecialDayArtwork artwork={specialDay.artwork} className="h-52 w-52" variant="watermark" />
          </div>
        )}
      </div>

      <div className="relative mx-auto max-w-7xl z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center text-left">
          {/* Left: headline, search modes, search bar, trending */}
          <div className="lg:col-span-7 min-w-0 space-y-5 sm:space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              {specialDay ? (
                <>
                  <div
                    className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold shadow-sm ${specialDay.eyebrowClass}`}
                  >
                    <span className={`h-2 w-2 rounded-full ${specialDay.eyebrowDotClass}`} />
                    <span>{lang === "en" ? specialDay.eyebrowEn : specialDay.eyebrowBn}</span>
                  </div>
                  <Link
                    href="/holidays"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 transition-colors shadow-2xs"
                  >
                    <CalendarDays className="h-3.5 w-3.5 opacity-75" />
                    <span>
                      {specialDay.isPublicHoliday
                        ? lang === "en"
                          ? "Public Holiday Today"
                          : "আজ সরকারি ছুটি"
                        : lang === "en"
                        ? "National Observance"
                        : "রাষ্ট্রীয় স্মরণ দিবস"}
                    </span>
                  </Link>
                </>
              ) : (
                <>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-emerald-700 dark:text-emerald-300 text-xs font-semibold shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span>
                      {lang === "bn"
                        ? "বাংলাদেশের ৬৪ জেলার লাইভ নাগরিক সুপার-অ্যাপ"
                        : "Bangladesh's 64-District Live Civic Super-App"}
                    </span>
                  </div>
                  {upcomingSpecialDay && (
                    <Link
                      href="/holidays"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/25 text-[11px] font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-100/80 transition-colors"
                    >
                      <CalendarDays className="h-3.5 w-3.5" />
                      <span>
                        {lang === "en"
                          ? `${upcomingSpecialDay.nameEn} in ${upcomingSpecialDay.daysLeft}d`
                          : `${upcomingSpecialDay.dateLabelBn}: ${upcomingSpecialDay.nameBn} (${toBnDigit(upcomingSpecialDay.daysLeft)} দিন বাকি)`}
                      </span>
                    </Link>
                  )}
                </>
              )}
            </div>

            <div className="space-y-3.5">
              <h1
                id="hero-main-heading"
                className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.15]"
              >
                <span className="sr-only">KhujeDekho (খুঁজে দেখো) — </span>
                {specialDay ? (
                  lang === "bn" ? (
                    <>
                      <span>{specialDay.headlineTopBn}</span>
                      <br />
                      <span className={specialDay.headlineAccentClass}>{specialDay.headlineAccentBn}</span>
                    </>
                  ) : (
                    <>
                      <span>{specialDay.headlineTopEn}</span>
                      <br />
                      <span className={specialDay.headlineAccentClass}>{specialDay.headlineAccentEn}</span>
                    </>
                  )
                ) : lang === "bn" ? (
                  <>
                    <span>সব নাগরিক তথ্য ও সেবা</span>
                    <br />
                    <span className="text-emerald-600 dark:text-emerald-400">এক ঠিকানায়, লাইভ</span>
                  </>
                ) : (
                  <>
                    <span>Every Civic Service</span>
                    <br />
                    <span className="text-emerald-600 dark:text-emerald-400">In One Live Hub</span>
                  </>
                )}
              </h1>

              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-xl font-normal leading-relaxed">
                {specialDay
                  ? lang === "bn"
                    ? specialDay.tributeBn
                    : specialDay.tributeEn
                  : lang === "bn"
                  ? "KhujeDekho (খুঁজে দেখো): মেট্রোরেল ও বাস রুট, জরুরি হাসপাতাল ও হেল্পলাইন, মার্কেট ছুটির তালিকা, কাঁচাবাজার, স্বর্ণ-ফরেক্স এবং সরকারি চাকরির রিয়েল-টাইম তথ্য।"
                  : "KhujeDekho: Live Metro & bus routes, 24/7 hospitals & civic helplines, market schedules, daily bajaar, gold/forex & government services."}
              </p>
            </div>

            {/* Search mode switcher */}
            <div className="flex items-center gap-2 overflow-x-auto pb-0.5 scrollbar-none">
              {[
                { id: "all", labelBn: "সব সেবা", labelEn: "All" },
                { id: "hospital", labelBn: "হাসপাতাল", labelEn: "Hospitals" },
                { id: "market", labelBn: "মার্কেট ছুটি", labelEn: "Markets" },
                { id: "transit", labelBn: "বাস ও মেট্রো", labelEn: "Transit" },
                { id: "pharmacy", labelBn: "২৪/৭ ফার্মেসি", labelEn: "Pharmacies" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSearchMode(tab.id as any);
                    setCharIndex(0);
                    setIsDeleting(false);
                  }}
                  className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    searchMode === tab.id
                      ? specialDay
                        ? specialDay.modeActiveClass
                        : "bg-emerald-600 text-white shadow-sm"
                      : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:border-emerald-300 hover:text-emerald-700 dark:hover:text-emerald-300"
                  }`}
                >
                  {lang === "bn" ? tab.labelBn : tab.labelEn}
                </button>
              ))}
            </div>

            {/* Search */}
            <form role="search" onSubmit={handleSearchSubmit} className="relative">
              <div
                className={`relative flex items-center rounded-2xl sm:rounded-full bg-white dark:bg-zinc-900 p-1.5 border transition-all duration-200 shadow-[0_8px_30px_rgba(2,44,34,0.07)] ${
                  isSearchFocused
                    ? specialDay
                      ? specialDay.searchRingFocusClass
                      : "border-emerald-500 ring-4 ring-emerald-500/15"
                    : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300"
                }`}
              >
                <label htmlFor="hero-search-input" className="sr-only">
                  {t.heroSearchPlaceholder || "প্রতিষ্ঠান বা সেবা খুঁজুন"}
                </label>

                <div className="pl-3.5 text-emerald-600 dark:text-emerald-400 shrink-0">
                  <Search className="h-5 w-5" />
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
                  className="w-full min-w-0 bg-transparent px-3 py-3 text-sm sm:text-[15px] text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-hidden font-medium"
                />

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

                <button
                  type="button"
                  onClick={handleVoiceSearch}
                  title="বাংলায় মুখে বলে সার্চ করুন (Voice Search)"
                  aria-label="ভয়েস সার্চ চালু করুন"
                  className={`p-2.5 rounded-full transition-colors cursor-pointer mr-1.5 shrink-0 ${
                    isListening
                      ? "bg-rose-600 text-white"
                      : "bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
                  }`}
                >
                  {isListening ? <MicOff className="h-4 w-4 animate-pulse" /> : <Mic className="h-4 w-4" />}
                </button>

                <button
                  type="submit"
                  className={`shrink-0 rounded-xl sm:rounded-full transition-colors px-5 sm:px-7 py-3 text-sm font-bold shadow-sm active:scale-95 flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    specialDay
                      ? specialDay.searchSubmitClass
                      : "bg-emerald-600 hover:bg-emerald-700 text-white"
                  }`}
                >
                  <span>{t.search}</span>
                  <ArrowRight className="h-4 w-4 hidden sm:inline-block" />
                </button>
              </div>

              {isListening && (
                <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-rose-600 text-white px-4 py-1.5 text-xs font-bold animate-pulse">
                  <span className="h-2 w-2 rounded-full bg-white animate-ping" />
                  <span>বাংলায় কথা বলুন... (যেমন: &ldquo;বসুন্ধরা সিটি আজ খোলা কি&rdquo;)</span>
                </div>
              )}

              {/* Trending chips */}
              <div className="mt-4 flex items-center gap-1.5 flex-wrap">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400 mr-1">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span>{lang === "en" ? "Trending:" : "জনপ্রিয়:"}</span>
                </span>
                {TRENDING_SEARCHES.slice(0, 5).map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleTrendingClick(item.query)}
                    className="inline-flex items-center rounded-full bg-white dark:bg-zinc-900 hover:border-emerald-300 border border-zinc-200 dark:border-zinc-800 px-3 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors cursor-pointer"
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </form>
          </div>

          {/* Right: live civic quick hub + Special Day Observance Card */}
          <div className="lg:col-span-5 w-full min-w-0">
            <div className="rounded-[1.75rem] bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 p-5 sm:p-6 shadow-[0_12px_40px_rgba(2,44,34,0.08)] space-y-4">
              {specialDay && (
                <div className={`rounded-2xl border p-3.5 space-y-2 ${specialDay.bentoBannerClass}`}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-900 dark:bg-black/50 border border-black/10 dark:border-white/15 p-1.5">
                        <SpecialDayArtwork artwork={specialDay.artwork} className="h-8 w-8" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white truncate">
                          {lang === "en" ? specialDay.nameEn : specialDay.nameBn}
                        </div>
                        <div className="text-[11px] text-zinc-600 dark:text-zinc-300 truncate">
                          {specialDayDateText || (lang === "en" ? specialDay.dateLabelEn : specialDay.dateLabelBn)}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${specialDay.bentoBadgeClass}`}
                    >
                      {specialDay.isPublicHoliday
                        ? lang === "en"
                          ? "Holiday"
                          : "সরকারি ছুটি"
                        : lang === "en"
                        ? "Special Day"
                        : "বিশেষ দিবস"}
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-700 dark:text-zinc-300 leading-relaxed border-t border-black/10 dark:border-white/10 pt-2 flex items-center justify-between gap-2">
                    <span className="truncate">{lang === "en" ? specialDay.civicStatusEn : specialDay.civicStatusBn}</span>
                    <Link
                      href="/holidays"
                      className="shrink-0 text-[11px] font-bold text-zinc-900 dark:text-white hover:underline whitespace-nowrap"
                    >
                      {lang === "en" ? "Details →" : "বিস্তারিত →"}
                    </Link>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${specialDay ? specialDay.eyebrowDotClass : "bg-emerald-500"}`} />
                  <span className="text-sm font-bold text-zinc-900 dark:text-white tracking-wide">
                    {lang === "en" ? "Live Civic Quick Hub" : "লাইভ নাগরিক কুইক হাব"}
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 px-2.5 py-1 rounded-full">
                  {lang === "en" ? "64 Districts Live" : "৬৪ জেলা সচল"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    href: "/transit-metro",
                    icon: Train,
                    titleBn: "মেট্রো ও ট্রানজিট",
                    titleEn: "Metro & Transit",
                    subBn: "MRT-6, বাস, ট্রেন ও লঞ্চ",
                    subEn: "MRT-6, Bus, Train & Launch",
                    accent: "text-sky-600 bg-sky-50 border-sky-100 dark:text-sky-300 dark:bg-sky-500/10 dark:border-sky-500/20",
                  },
                  {
                    href: "/emergency-helpline",
                    icon: ShieldAlert,
                    titleBn: "জরুরি হেল্পলাইন",
                    titleEn: "999 & Helplines",
                    subBn: "২৬টি জরুরি নম্বর ও হাসপাতাল",
                    subEn: "26 Emergency Numbers & Hospitals",
                    accent: "text-rose-600 bg-rose-50 border-rose-100 dark:text-rose-300 dark:bg-rose-500/10 dark:border-rose-500/20",
                  },
                  {
                    href: "/gold",
                    icon: ShoppingBag,
                    titleBn: "স্বর্ণ ও বাজারদর",
                    titleEn: "Gold & Bajaar",
                    subBn: "BAJUS, ফরেক্স ও টিসিবি",
                    subEn: "BAJUS, Forex & TCB",
                    accent: "text-amber-600 bg-amber-50 border-amber-100 dark:text-amber-300 dark:bg-amber-500/10 dark:border-amber-500/20",
                  },
                  {
                    href: "/gov-services-jobs",
                    icon: Briefcase,
                    titleBn: "সরকারি সেবা ও চাকরি",
                    titleEn: "Gov Services",
                    subBn: "১২টি কাগজপত্র মডিউল ও সার্কুলার",
                    subEn: "12 Kagojpotro Modules & Circulars",
                    accent: "text-emerald-600 bg-emerald-50 border-emerald-100 dark:text-emerald-300 dark:bg-emerald-500/10 dark:border-emerald-500/20",
                  },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <Link
                      key={card.href}
                      href={card.href}
                      className="group rounded-2xl bg-zinc-50/80 dark:bg-zinc-800/50 hover:bg-white dark:hover:bg-zinc-800 border border-zinc-200/70 dark:border-zinc-800 hover:border-emerald-300 dark:hover:border-emerald-500/40 p-4 transition-colors flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${card.accent}`}>
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                        <ArrowRight className="h-4 w-4 text-zinc-300 dark:text-zinc-600 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-zinc-900 dark:text-white leading-snug">
                          {lang === "en" ? card.titleEn : card.titleBn}
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 truncate">
                          {lang === "en" ? card.subEn : card.subBn}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    {lang === "en"
                      ? stats.total > 0
                        ? `${stats.total}+ Listed Civic Places`
                        : "Listed Civic Places"
                      : stats.total > 0
                        ? `${toBnDigit(stats.total)}+ তালিকাভুক্ত প্রতিষ্ঠান`
                        : "তালিকাভুক্ত প্রতিষ্ঠান"}
                  </span>
                </span>
                <Link href="/post-codes" className="text-emerald-700 dark:text-emerald-300 hover:text-emerald-800 dark:hover:text-emerald-200 font-semibold transition-colors">
                  {lang === "en" ? "Post Codes & Map →" : "পোস্ট কোড ও ম্যাপ →"}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Admin-controlled hero sponsor slot */}
        {settings.heroAdActive && (
          <div className="mt-8 rounded-[1.75rem] border border-amber-200/80 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/30 p-4 sm:p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                {settings.heroAdImageUrl ? (
                  <img
                    src={settings.heroAdImageUrl}
                    alt={settings.heroAdTitle || "Sponsored"}
                    className="h-14 w-20 sm:h-16 sm:w-24 rounded-xl object-cover border border-amber-200/70 dark:border-amber-900/50 shrink-0"
                  />
                ) : null}
                <div className="min-w-0 space-y-1">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/25 text-amber-800 dark:text-amber-200 text-[10px] font-bold uppercase tracking-wider">
                    {settings.heroAdBadge || "বিজ্ঞাপন • Sponsored"}
                  </span>
                  <h2 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white truncate">
                    {settings.heroAdTitle || "স্পনসরড বিজ্ঞাপন"}
                  </h2>
                  {settings.heroAdDescription && (
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2">
                      {settings.heroAdDescription}
                    </p>
                  )}
                </div>
              </div>

              {settings.heroAdLink && (
                <a
                  href={settings.heroAdLink}
                  target={settings.heroAdLink.startsWith("http") ? "_blank" : undefined}
                  rel={settings.heroAdLink.startsWith("http") ? "noopener noreferrer sponsored" : undefined}
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-xs px-4 py-2.5 transition-colors shadow-sm"
                >
                  <span>{settings.heroAdCtaText || "বিস্তারিত দেখুন"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
