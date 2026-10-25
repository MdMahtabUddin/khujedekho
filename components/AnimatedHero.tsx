// components/AnimatedHero.tsx - Ultra-Attractive Dynamic Hero with Voice Search & 8-Grid Categories
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "./LanguageContext";
import { useUserLocation } from "./LocationContext";
import { Logo } from "./Logo";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import { parseMultiScriptQuery } from "@/lib/searchHelper";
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

  // Typewriter placeholder state
  const [placeholderText, setPlaceholderText] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const PLACEHOLDERS = [
    "হাসপাতাল, ২৪/৭ ফার্মেসি বা মার্কেটের নাম খুঁজুন...",
    "যেমন: basundhara market, new market...",
    "যেমন: ঢাকা মেডিকেল, স্কয়ার, এভারকেয়ার...",
    "যেমন: মেট্রোরেল ভাড়া, বাস রুট...",
    "যেমন: বিদ্যুৎ লোডশেডিং শিডিউল...",
    "যেমন: টিসিবি ট্রাক সেল লোকেশন...",
  ];

  // 1-Line Clean Subtitle
  const HERO_SUBTITLE_BN = "জরুরি স্বাস্থ্যসেবা, বাস-মেট্রো ট্রানজিট, মার্কেট ছুটির শিডিউল ও নাগরিক তথ্য এক ঠিকানায়।";
  const HERO_SUBTITLE_EN = "Real-time emergency care, transit schedules, market holidays & civic directory in one place.";

  // ONE Clean 8-Icon Grid (Merged & Uncluttered)
  const EIGHT_CORE_CATEGORIES = [
    { nameBn: "হাসপাতাল", nameEn: "Hospital", href: "/hospitals", icon: Hospital, color: "bg-rose-500/20 text-rose-300 border-rose-400/30" },
    { nameBn: "২৪/৭ ফার্মেসি", nameEn: "24/7 Pharmacy", href: "/search?category=pharmacy", icon: Pill, color: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30" },
    { nameBn: "মার্কেট শিডিউল", nameEn: "Markets", href: "/market-holidays", icon: ShoppingBag, color: "bg-purple-500/20 text-purple-300 border-purple-400/30" },
    { nameBn: "মেট্রোরেল ও বাস", nameEn: "Transit Hub", href: "/metro", icon: Train, color: "bg-sky-500/20 text-sky-300 border-sky-400/30" },
    { nameBn: "বিদ্যুৎ ও গ্যাস", nameEn: "Utilities", href: "/electricity", icon: Zap, color: "bg-amber-500/20 text-amber-300 border-amber-400/30" },
    { nameBn: "খাবার ও রেস্টুরেন্ট", nameEn: "Dining", href: "/search?category=restaurant", icon: Utensils, color: "bg-orange-500/20 text-orange-300 border-orange-400/30" },
    { nameBn: "থানা ও ৯৯৯", nameEn: "Emergency", href: "/search?category=police", icon: ShieldAlert, color: "bg-red-500/20 text-red-300 border-red-400/30" },
    { nameBn: "সরকারি চাকরি", nameEn: "Govt Jobs", href: "/gov-services?tab=jobs", icon: Briefcase, color: "bg-teal-500/20 text-teal-300 border-teal-400/30" },
  ];

  // Typewriter effect
  useEffect(() => {
    const currentFull = PLACEHOLDERS[placeholderIndex];
    const typingSpeed = isDeleting ? 35 : 75;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentFull.length) {
          setPlaceholderText(currentFull.substring(0, charIndex + 1));
          setCharIndex((prev) => prev + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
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

  // Voice Search Handler (webkitSpeechRecognition)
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
      router.push(`/search?q=${encodeURIComponent(intent.cleanQuery || searchQuery.trim())}`);
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-800 via-emerald-900 to-zinc-950 text-white px-4 py-8 sm:py-12 lg:px-8 rounded-b-3xl sm:rounded-b-[2.5rem] shadow-xl">
      {/* Background Glow Mesh */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/10 w-64 h-64 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/10 w-72 h-72 rounded-full bg-teal-500/20 blur-3xl pointer-events-none animate-pulse-glow" />

      <div className="relative mx-auto max-w-4xl text-center z-10 space-y-4">
        {/* Animated Brand Logo Badge */}
        <div className="flex flex-col items-center justify-center">
          <Logo size="hero" variant="hero" showTagline={false} asLink={false} />
        </div>

        {/* Brand Heading & Concise 1-Line Subtitle */}
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight font-sans text-white leading-tight drop-shadow-md">
            {lang === "bn" ? "সঠিক সময়ে সঠিক ঠিকানায়" : "Right Time, Right Place"}
          </h1>

          <p className="text-xs sm:text-sm text-emerald-100/90 max-w-xl mx-auto font-medium leading-relaxed">
            {lang === "bn" ? HERO_SUBTITLE_BN : HERO_SUBTITLE_EN}
          </p>
        </div>

        {/* Smart Multi-Script Fuzzy Search Box with Voice Search */}
        <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto relative mt-3">
          <div className="relative flex items-center shadow-2xl rounded-2xl bg-white p-1.5 focus-within:ring-4 focus-within:ring-emerald-400/50 transition-all border border-emerald-300/40">
            <div className="pl-3.5 text-zinc-400">
              <Search className="h-5 w-5 text-emerald-600" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={searchQuery ? "" : `${placeholderText}|`}
              className="w-full bg-transparent px-3 py-3 text-xs sm:text-sm text-zinc-900 placeholder-zinc-400 focus:outline-hidden font-medium"
            />

            {/* Voice Search (🎤) Button */}
            <button
              type="button"
              onClick={handleVoiceSearch}
              title="বাংলায় মুখে বলে সার্চ করুন (Voice Search)"
              className={`p-2.5 rounded-xl transition-all cursor-pointer mr-1.5 ${
                isListening
                  ? "bg-rose-600 text-white animate-bounce shadow-md"
                  : "bg-zinc-100 hover:bg-zinc-200 text-zinc-600 hover:text-emerald-700"
              }`}
            >
              {isListening ? (
                <MicOff className="h-4 w-4 animate-pulse" />
              ) : (
                <Mic className="h-4 w-4" />
              )}
            </button>

            {/* Search Submit Button */}
            <button
              type="submit"
              className="shrink-0 rounded-xl bg-emerald-600 px-5 sm:px-6 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-emerald-700 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>{t.search}</span>
            </button>
          </div>

          {/* Quick-Filter Pills Right Below Search Bar */}
          <div className="mt-3 flex items-center justify-center gap-2 flex-wrap">
            <Link
              href="/search?openNow=true"
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 px-3.5 py-1 text-xs font-bold text-emerald-200 backdrop-blur-md shadow-xs transition-all active:scale-95"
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
              className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 px-3.5 py-1 text-xs font-bold text-sky-200 backdrop-blur-md shadow-xs transition-all active:scale-95 cursor-pointer"
            >
              <Navigation className="h-3 w-3 text-sky-300" />
              <span>🎯 আমার আশেপাশে (Near Me)</span>
            </button>
          </div>
        </form>

        {/* ONE Clean 8-Icon Quick Grid (Merged Categories) */}
        <div className="pt-4 max-w-3xl mx-auto">
          <p className="text-[11px] uppercase tracking-wider font-bold text-emerald-300 mb-2.5 text-center">
            {lang === "bn" ? "জরুরি নাগরিক সার্ভিসসমূহ" : "Core Civic Lifelines"}
          </p>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-2.5">
            {EIGHT_CORE_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.nameBn}
                  href={cat.href}
                  className={`group flex flex-col items-center justify-center gap-1.5 rounded-2xl p-2.5 text-center transition-all hover:scale-105 active:scale-95 border backdrop-blur-md shadow-xs ${cat.color}`}
                >
                  <Icon className="h-5 w-5 group-hover:scale-110 transition-transform duration-200 shrink-0" />
                  <span className="text-[11px] font-bold line-clamp-1">
                    {lang === "bn" ? cat.nameBn : cat.nameEn}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Concise Telemetry Metrics Bar */}
        <div className="pt-3 flex items-center justify-center gap-6 text-xs text-emerald-200/90 font-medium">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            <span>{toBnDigit(stats.total || 2707)}+ প্রতিষ্ঠান তালিকাভুক্ত</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{toBnDigit(stats.openNow || 1850)}+ এখন খোলা</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-amber-300" />
            <span>২৪/৭ লাইভ ট্র্যাকিং</span>
          </div>
        </div>
      </div>
    </section>
  );
}
