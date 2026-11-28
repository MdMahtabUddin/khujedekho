// app/tourist-places/page.tsx - Modern International Standard Tourist Places Directory & Sightseeing Guide
"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  BANGLADESH_TOURIST_PLACES,
  TOURIST_DIVISIONS,
  TOURIST_CATEGORIES,
  TouristPlace,
} from "@/lib/touristPlacesData";
import {
  Compass,
  MapPin,
  Clock,
  PhoneCall,
  Search,
  ArrowLeft,
  Calendar,
  Sparkles,
  Ticket,
  Navigation,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  Car,
  Palmtree,
  Mountain,
  Waves,
  Building,
  Landmark,
  Share2,
  Check,
  LayoutGrid,
  List,
  ShieldAlert,
  ArrowUpRight,
  Info,
  HelpCircle,
  X,
  HeartHandshake,
  ExternalLink,
} from "lucide-react";

export default function TouristPlacesPage() {
  const { lang } = useLanguage();
  const [selectedDivision, setSelectedDivision] = useState<string>("all");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const [sortBy, setSortBy] = useState<"featured" | "name" | "division">("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [expandedRouteId, setExpandedRouteId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Sync with URL query parameters on initial mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get("category");
      const div = params.get("division");
      const dist = params.get("district");
      const q = params.get("q");
      if (cat) setSelectedCategory(cat);
      if (div) setSelectedDivision(div);
      if (dist) setSelectedDistrict(dist);
      if (q) setSearch(q);
    }
  }, []);

  // Available districts based on selectedDivision
  const availableDistricts = useMemo(() => {
    const set = new Set<string>();
    BANGLADESH_TOURIST_PLACES.forEach((p) => {
      if (selectedDivision === "all" || p.divisionId === selectedDivision) {
        set.add(p.districtBn);
      }
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b, "bn"));
  }, [selectedDivision]);

  // Filtered tourist places
  const filteredPlaces = useMemo(() => {
    return BANGLADESH_TOURIST_PLACES.filter((p) => {
      if (selectedDivision !== "all" && p.divisionId !== selectedDivision) {
        return false;
      }
      if (selectedDistrict !== "all" && p.districtBn !== selectedDistrict) {
        return false;
      }
      if (selectedCategory !== "all") {
        if (selectedCategory === "leisure" && !p.categoryBn.includes("অবসর") && !p.categoryBn.includes("পার্ক") && !p.categoryBn.includes("নদীতীর")) return false;
        if (selectedCategory === "nature" && !p.categoryBn.includes("পাহাড়")) return false;
        if (selectedCategory === "beach" && !p.categoryBn.includes("সমুদ্র") && !p.categoryBn.includes("দ্বীপ")) return false;
        if (selectedCategory === "water" && !p.categoryBn.includes("হাওর") && !p.categoryBn.includes("জলপ্রপাত")) return false;
        if (selectedCategory === "heritage" && !p.categoryBn.includes("ঐতিহাসিক") && !p.categoryBn.includes("দুর্গ")) return false;
        if (selectedCategory === "tea" && !p.categoryBn.includes("চা বাগান") && !p.categoryBn.includes("প্রকৃতি")) return false;
        if (selectedCategory === "spiritual" && !p.categoryBn.includes("মাজার") && !p.categoryBn.includes("তীর্থ")) return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        const matches =
          p.nameBn.toLowerCase().includes(q) ||
          p.nameEn.toLowerCase().includes(q) ||
          p.districtBn.toLowerCase().includes(q) ||
          p.districtEn.toLowerCase().includes(q) ||
          p.famousForBn.toLowerCase().includes(q) ||
          p.specialtyBn.toLowerCase().includes(q) ||
          p.divisionBn.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [selectedDivision, selectedDistrict, selectedCategory, search]);

  // Sorted list
  const sortedPlaces = useMemo(() => {
    const list = [...filteredPlaces];
    if (sortBy === "name") {
      return list.sort((a, b) => a.nameBn.localeCompare(b.nameBn, "bn"));
    }
    if (sortBy === "division") {
      return list.sort((a, b) => a.divisionBn.localeCompare(b.divisionBn, "bn"));
    }
    return list;
  }, [filteredPlaces, sortBy]);

  // Division counts (all 8 divisions)
  const divisionCounts = useMemo<Record<string, number>>(() => {
    const counts: Record<string, number> = { all: BANGLADESH_TOURIST_PLACES.length };
    TOURIST_DIVISIONS.forEach((d) => {
      if (d.id !== "all") {
        counts[d.id] = BANGLADESH_TOURIST_PLACES.filter((p) => p.divisionId === d.id).length;
      }
    });
    return counts;
  }, []);

  // Category Theme Meta Resolver
  const getCategoryTheme = (categoryBn: string) => {
    if (categoryBn.includes("অবসর") || categoryBn.includes("পার্ক") || categoryBn.includes("নদীতীর")) {
      return {
        icon: <Palmtree className="h-3.5 w-3.5" />,
        badgeCls: "bg-teal-500/10 text-teal-800 dark:text-teal-300 border-teal-300/60 dark:border-teal-800",
        accentCls: "from-teal-500 to-emerald-600",
        tagLabel: "অবসর, পার্ক ও নদীতীর",
        glowCls: "group-hover:border-teal-400 dark:group-hover:border-teal-600",
      };
    }
    if (categoryBn.includes("পাহাড়")) {
      return {
        icon: <Mountain className="h-3.5 w-3.5" />,
        badgeCls: "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border-emerald-300/60 dark:border-emerald-800",
        accentCls: "from-emerald-500 to-teal-600",
        tagLabel: "পাহাড় ও মেঘ",
        glowCls: "group-hover:border-emerald-400 dark:group-hover:border-emerald-600",
      };
    }
    if (categoryBn.includes("সমুদ্র") || categoryBn.includes("দ্বীপ")) {
      return {
        icon: <Waves className="h-3.5 w-3.5" />,
        badgeCls: "bg-sky-500/10 text-sky-800 dark:text-sky-300 border-sky-300/60 dark:border-sky-800",
        accentCls: "from-sky-500 to-blue-600",
        tagLabel: "সমুদ্র ও সৈকত",
        glowCls: "group-hover:border-sky-400 dark:group-hover:border-sky-600",
      };
    }
    if (categoryBn.includes("হাওর") || categoryBn.includes("জলপ্রপাত")) {
      return {
        icon: <Compass className="h-3.5 w-3.5" />,
        badgeCls: "bg-blue-500/10 text-blue-800 dark:text-blue-300 border-blue-300/60 dark:border-blue-800",
        accentCls: "from-blue-500 to-indigo-600",
        tagLabel: "হাওর ও জলপ্রপাত",
        glowCls: "group-hover:border-blue-400 dark:group-hover:border-blue-600",
      };
    }
    if (categoryBn.includes("ঐতিহাসিক") || categoryBn.includes("দুর্গ")) {
      return {
        icon: <Landmark className="h-3.5 w-3.5" />,
        badgeCls: "bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-300/60 dark:border-amber-800",
        accentCls: "from-amber-500 to-orange-600",
        tagLabel: "ঐতিহাসিক ও দুর্গ",
        glowCls: "group-hover:border-amber-400 dark:group-hover:border-amber-600",
      };
    }
    if (categoryBn.includes("চা বাগান") || categoryBn.includes("প্রকৃতি")) {
      return {
        icon: <Palmtree className="h-3.5 w-3.5" />,
        badgeCls: "bg-teal-500/10 text-teal-800 dark:text-teal-300 border-teal-300/60 dark:border-teal-800",
        accentCls: "from-teal-500 to-emerald-600",
        tagLabel: "চা বাগান ও প্রকৃতি",
        glowCls: "group-hover:border-teal-400 dark:group-hover:border-teal-600",
      };
    }
    return {
      icon: <Sparkles className="h-3.5 w-3.5" />,
      badgeCls: "bg-purple-500/10 text-purple-800 dark:text-purple-300 border-purple-300/60 dark:border-purple-800",
      accentCls: "from-purple-500 to-indigo-600",
      tagLabel: categoryBn,
      glowCls: "group-hover:border-purple-400 dark:group-hover:border-purple-600",
    };
  };

  // Share handler
  const handleShare = (place: TouristPlace) => {
    if (navigator.share) {
      navigator
        .share({
          title: place.nameBn,
          text: `${place.nameBn} (${place.districtBn}, ${place.divisionBn}) - দর্শনের সময়সূচি, টিকেট ফি ও জরুরি গাইড।`,
          url: place.googleMapsUrl || window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(`${place.nameBn} - ${place.googleMapsUrl || window.location.href}`);
      setCopiedId(place.id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  // Structured Data (JSON-LD) for Search Engine Top Ranking
  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "বাংলাদেশের সেরা দর্শনীয় স্থান ও পর্যটন আকর্ষণ তালিকা",
    description: "ঢাকা, চট্টগ্রাম ও সিলেট বিভাগের জনপ্রিয় দর্শনীয় স্থান, সময়সূচি, টিকেট ফি ও জরুরি গাইড।",
    itemListElement: BANGLADESH_TOURIST_PLACES.slice(0, 20).map((place, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "TouristAttraction",
        name: place.nameBn,
        alternateName: place.nameEn,
        description: place.famousForBn,
        address: {
          "@type": "PostalAddress",
          addressLocality: place.districtBn,
          addressRegion: place.divisionBn,
          addressCountry: "BD",
        },
        telephone: place.emergencyPhone,
      },
    })),
  };

  const faqData = [
    {
      q: "সাজেক ভ্যালি যাওয়ার নিয়ম ও সেনাবাহিনীর এসকর্ট সময়সূচি কি?",
      a: "খাগড়াছড়ি দীঘিনালা থেকে বাংলাদেশ সেনাবাহিনীর বিশেষ নিরাপত্তা এসকর্ট নিয়ে সাজেক ভ্যালিতে পৌঁছাতে হয়। এসকর্ট প্রতিদিন সকাল ১০:০০ এবং বিকাল ৩:০০ টায় ছাড়ে। নিজস্ব বা চান্দের গাড়ি নিয়ে নির্দিষ্ট সময়ের আগে দীঘিনালা এসকর্ট পয়েন্টে উপস্থিত থাকা বাধ্যতামূলক।",
    },
    {
      q: "রাতারগুল সোয়াম্প ফরেস্ট ভ্রমণের সেরা সময় কখন?",
      a: "রাতারগুল মিঠাপানির জলাবনে ভ্রমণের সেরা সময় জুলাই থেকে অক্টোবর (বর্ষা ও শরৎকাল)। বর্ষাকালে হিজল ও করচ গাছগুলো সম্পূর্ণ জলে নিমজ্জিত হয়ে আসল বনরূপ ধারণ করে এবং ডিঙ্গি নৌকায় ভেতরে ঘুরে বেড়ানো যায়।",
    },
    {
      q: "লালবাগ কেল্লা কবে কবে বন্ধ থাকে এবং টিকেট ফি কত?",
      a: "লালবাগ কেল্লা প্রতি রবিবার পূর্ণদিবস এবং প্রতি সোমবার দুপুর ২:০০ টা পর্যন্ত সাপ্তাহিক বন্ধ থাকে। সাধারণ দিনগুলোতে সকাল ১০:০০ থেকে বিকাল ৫:০০/৬:০০ টা পর্যন্ত খোলা থাকে। বাংলাদেশি নাগরিকদের প্রবেশ ফি ২০ টাকা, সার্ক পর্যটকদের ১০০ টাকা এবং বিদেশি নাগরিকদের ২০০ টাকা।",
    },
    {
      q: "টাঙ্গুয়ার হাওরে হাউসবোট ভাড়ার আনুমানিক খরচ ও বুকিং নিয়ম কি?",
      a: "সুনামগঞ্জের তাহিরপুর থেকে টাঙ্গুয়ার হাওরে ২ দিন ১ রাতের হাউসবোট প্যাকেজে জনপ্রতি ৬,০০০ থেকে ১০,০০০ টাকা খরচ হয়, যার মধ্যে হাউসবোট কেবিন, খাবার, চা-নাস্তা ও দর্শনীয় স্পট ভ্রমণ অন্তর্ভুক্ত। বর্ষা মৌসুমে (জুলাই-সেপ্টেম্বর) অন্তত ২ সপ্তাহ আগে বুকিং দেওয়া নিরাপদ।",
    },
    {
      q: "সেন্ট মার্টিন দ্বীপ ভ্রমণের বর্তমান সরকারি নিয়ম ও জাহাজ চলাচল সময়সূচি কি?",
      a: "পরিবেশ সুরক্ষায় সরকারি নির্দেশনা অনুযায়ী সেন্ট মার্টিনে নভেম্বর থেকে ফেব্রুয়ারি পর্যন্ত পর্যটকবাহী জাহাজ চলাচল করে। কক্সবাজার নুনিয়ারছড়া ও টেকনাফ ঘাট থেকে সকাল ৯:০০/৯:৩০ টায় জাহাজ ছাড়ে এবং সেন্ট মার্টিন থেকে দুপুর ৩:০০ টায় ফেরত আসে। অনলাইন ট্রাভেল পাস নিশ্চিত করে যাওয়া বাধ্যতামূলক।",
    },
  ];

  const POPULAR_SEARCH_TAGS = [
    "সাজেক ভ্যালি",
    "কক্সবাজার সৈকত",
    "রাতারগুল বন",
    "শ্রীমঙ্গল চা বাগান",
    "লালবাগ কেল্লা",
    "সেন্ট মার্টিন",
    "পানাম নগর",
    "টাঙ্গুয়ার হাওর",
    "জাফলং",
  ];

  // Spotlight destination (Featured Editor's Pick)
  const spotlightSpot = BANGLADESH_TOURIST_PLACES.find((p) => p.id === "tourist-coxs-bazar") || BANGLADESH_TOURIST_PLACES[0];

  return (
    <div className="min-h-screen bg-zinc-50 pb-24 dark:bg-zinc-950 font-sans selection:bg-teal-500 selection:text-white">
      {/* Schema.org Injections */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />

      {/* =========================================================================
          1. ULTRA MODERN HERO SECTION (International Travel Portal Standard)
          ========================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-950 via-zinc-900 to-zinc-950 text-white border-b border-teal-900/40">
        {/* Ambient Gradient Glows */}
        <div className="absolute -top-24 -left-20 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-24 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-cyan-500/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-200/70 mb-5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতা" : "Home"}</span>
            </Link>
            <span>/</span>
            <span className="text-teal-300 font-bold">
              {lang === "bn" ? "নাগরিক ডিরেক্টরি" : "Civic Directory"}
            </span>
            <span>/</span>
            <span className="text-white font-black">
              {lang === "bn" ? "দর্শনীয় স্থান ও পর্যটন গাইড" : "Tourist Places"}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              {/* Category Sub-badge */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/20 border border-teal-400/30 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-teal-200 backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                  <span>{lang === "bn" ? "জাতীয় পর্যটন ও দর্শনীয় স্থান ডিরেক্টরি" : "National Tourism Directory"}</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 text-[10px] font-bold text-emerald-200">
                  <ShieldCheck className="h-3 w-3 text-emerald-300" />
                  <span>ভেরিফায়েড টিকেট ফি ও সময়সূচি</span>
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                {lang === "bn"
                  ? "বাংলাদেশের দর্শনীয় স্থান ও পর্যটন নির্দেশিকা"
                  : "Discover Bangladesh: Iconic Tourist Attractions & Guide"}
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
                {lang === "bn"
                  ? "ঢাকা, চট্টগ্রাম ও সিলেট বিভাগের শীর্ষ প্রত্নতাত্ত্বিক কেল্লা, পাহাড়, সমুদ্র সৈকত ও হাওরের প্রবেশ ফি, দর্শনের সঠিক সময়সূচি, রুট নির্দেশিকা এবং ট্যুরিস্ট পুলিশ সাপোর্ট।"
                  : "Comprehensive directory of 43+ curated historical forts, sea beaches, hills, and wetlands with verified ticket fees, operating hours, transit directions & 24/7 security contacts."}
              </p>
            </div>

            {/* Quick Cross-hub Emergency Badges */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
              <a
                href="tel:01320-107998"
                className="inline-flex items-center gap-2 rounded-2xl bg-rose-500/20 border border-rose-400/40 px-4 py-2.5 text-xs font-black text-rose-200 hover:bg-rose-500/30 transition-all shadow-sm active:scale-95"
              >
                <PhoneCall className="h-4 w-4 text-rose-300 animate-pulse" />
                <span>ট্যুরিস্ট পুলিশ হটলাইন: 01320-107998</span>
              </a>

              <div className="flex items-center gap-2">
                <Link
                  href="/hospitals"
                  className="inline-flex items-center justify-center gap-1.5 flex-1 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 px-3 py-2 text-xs font-bold text-teal-100 transition-colors"
                >
                  <Building className="h-3.5 w-3.5 text-teal-300" />
                  <span>হাসপাতাল</span>
                </Link>
                <Link
                  href="/market-holidays"
                  className="inline-flex items-center justify-center gap-1.5 flex-1 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 px-3 py-2 text-xs font-bold text-teal-100 transition-colors"
                >
                  <Calendar className="h-3.5 w-3.5 text-indigo-300" />
                  <span>মার্কেট ছুটি</span>
                </Link>
              </div>
            </div>
          </div>

          {/* 4-Stat Metric Strip */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-6 border-t border-teal-800/40">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-3 sm:p-4 backdrop-blur-md">
              <div className="text-xl sm:text-2xl font-black text-teal-300">৪৩+</div>
              <div className="text-xs text-zinc-300 font-semibold mt-0.5">নিবন্ধিত দর্শনীয় আকর্ষণ</div>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-3 sm:p-4 backdrop-blur-md">
              <div className="text-xl sm:text-2xl font-black text-emerald-300">৩টি বিভাগ ও ২৮+ জেলা</div>
              <div className="text-xs text-zinc-300 font-semibold mt-0.5">সম্পূর্ণ লাইভ কভারেজ</div>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-3 sm:p-4 backdrop-blur-md">
              <div className="text-xl sm:text-2xl font-black text-amber-300">১০০% ভেরিফায়েড</div>
              <div className="text-xs text-zinc-300 font-semibold mt-0.5">সরকারি টিকেট ফি ও সময়</div>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-3 sm:p-4 backdrop-blur-md">
              <div className="text-xl sm:text-2xl font-black text-rose-300">২৪/৭ জরুরি হেল্প</div>
              <div className="text-xs text-zinc-300 font-semibold mt-0.5">ট্যুরিস্ট পুলিশ ও ৯৯৯ সাপোর্ট</div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. FEATURED SPOTLIGHT CARD (Editor's Choice Highlight)
          ========================================================================= */}
      {spotlightSpot && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
          <div className="rounded-3xl border border-teal-300/80 dark:border-teal-800/80 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6 backdrop-blur-md">
            <div className="space-y-3 max-w-3xl">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-300/80 px-2.5 py-0.5 text-[10px] font-black uppercase text-amber-700 dark:text-amber-300">
                  <Sparkles className="h-3 w-3 text-amber-500" />
                  <span>সপ্তাহের নির্বাচিত আকর্ষণ • Spotlight</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-[10px] font-bold text-teal-800 dark:bg-teal-950 dark:border-teal-800 dark:text-teal-300">
                  <MapPin className="h-3 w-3 text-teal-600" />
                  <span>{spotlightSpot.districtBn}, {spotlightSpot.divisionBn}</span>
                </span>
                <span className="rounded-full bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-[10px] font-bold text-zinc-600 dark:text-zinc-400">
                  {spotlightSpot.badgeBn}
                </span>
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100">
                  {spotlightSpot.nameBn}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 line-clamp-2">
                  {spotlightSpot.famousForBn} — {spotlightSpot.specialtyBn}
                </p>
              </div>

              <div className="flex items-center gap-4 text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex-wrap">
                <span className="inline-flex items-center gap-1 text-teal-700 dark:text-teal-400 font-bold">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>সেরা সময়: {spotlightSpot.bestTimeToVisitBn}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-indigo-700 dark:text-indigo-400 font-bold">
                  <Ticket className="h-3.5 w-3.5" />
                  <span>টিকেট: {spotlightSpot.entryFeeBn}</span>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={spotlightSpot.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-black text-xs shadow-md transition-all active:scale-95"
              >
                <Navigation className="h-4 w-4" />
                <span>ম্যাপে লোকেশন দেখুন</span>
              </a>
              <button
                onClick={() => handleShare(spotlightSpot)}
                className="h-11 w-11 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 flex items-center justify-center text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer"
                title="শেয়ার করুন"
              >
                {copiedId === spotlightSpot.id ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Share2 className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          3. COMMAND SEARCH & MULTI-FILTER TOOLBAR (International Travel Controls)
          ========================================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8 space-y-4">
        {/* Floating Search Input */}
        <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="স্পটের নাম, জেলা, বিভাগ বা আকর্ষণ খুঁজুন (যেমন: সাজেক, রাতারগুল, লালবাগ, সেন্ট মার্টিন)..."
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-3 pl-11 pr-10 text-xs sm:text-sm font-semibold text-zinc-900 placeholder:text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3.5 top-3.5 h-4 w-4 rounded-full bg-zinc-200 dark:bg-zinc-700 text-zinc-500 flex items-center justify-center hover:bg-zinc-300"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            {/* View Switcher, District & Sort Selector */}
            <div className="flex flex-wrap items-center gap-2 self-end sm:self-auto">
              {/* District Filter */}
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-3 py-2 text-xs font-bold text-zinc-800 dark:text-zinc-200 focus:outline-none"
              >
                <option value="all">সকল জেলা ({availableDistricts.length})</option>
                {availableDistricts.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist} জেলা
                  </option>
                ))}
              </select>

              {/* Sort Selector */}
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-3 py-2 text-xs font-bold text-zinc-800 dark:text-zinc-200 focus:outline-none"
              >
                <option value="featured">জনপ্রিয়তা অনুযায়ী</option>
                <option value="name">নাম অনুযায়ী (A-Z)</option>
                <option value="division">বিভাগ অনুযায়ী</option>
              </select>

              {/* View Mode Toggle */}
              <div className="flex items-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-white dark:bg-zinc-700 text-teal-600 dark:text-teal-400 shadow-xs"
                      : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                  title="গ্রিড ভিউ"
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === "list"
                      ? "bg-white dark:bg-zinc-700 text-teal-600 dark:text-teal-400 shadow-xs"
                      : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                  title="লিস্ট ভিউ"
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Search Suggestions */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pt-1 text-[11px]">
            <span className="text-zinc-400 font-bold shrink-0">জনপ্রিয় সার্চ:</span>
            {POPULAR_SEARCH_TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => setSearch(tag)}
                className="rounded-full bg-zinc-100 hover:bg-teal-50 hover:text-teal-800 dark:bg-zinc-800 dark:hover:bg-teal-950/60 dark:hover:text-teal-300 text-zinc-600 dark:text-zinc-400 px-3 py-1 font-semibold whitespace-nowrap transition-colors cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Division Filter Tabs with Live Place Counts */}
          <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center gap-2 overflow-x-auto scrollbar-none">
            <span className="text-xs font-bold text-zinc-400 shrink-0">বিভাগ:</span>
            {TOURIST_DIVISIONS.map((div) => {
              const isSelected = selectedDivision === div.id;
              const count = divisionCounts[div.id] ?? 0;

              return (
                <button
                  key={div.id}
                  onClick={() => {
                    setSelectedDivision(div.id);
                    setSelectedDistrict("all");
                  }}
                  className={`rounded-2xl px-4 py-2 text-xs font-black whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 active:scale-95 ${
                    isSelected
                      ? "bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-md shadow-teal-600/25"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  <span>{div.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      isSelected
                        ? "bg-white/25 text-white"
                        : "bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pt-1">
            <span className="text-xs font-bold text-zinc-400 shrink-0">ক্যাটাগরি:</span>
            {TOURIST_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-all cursor-pointer active:scale-95 ${
                    isSelected
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-sm"
                      : "bg-white border border-zinc-200/90 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-800/80 dark:border-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. MAIN PLACES LISTING (Grid or List View with World-Class Aesthetics)
          ========================================================================= */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Results Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-teal-600" />
            <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
              {sortedPlaces.length} টি দর্শনীয় স্থান পাওয়া গেছে
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-zinc-500 font-semibold">
            <span>বিভাগ: {TOURIST_DIVISIONS.find((d) => d.id === selectedDivision)?.label}</span>
            <span>•</span>
            <span>ক্যাটাগরি: {TOURIST_CATEGORIES.find((c) => c.id === selectedCategory)?.label}</span>
          </div>
        </div>

        {/* Empty State */}
        {sortedPlaces.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-zinc-300 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 dark:bg-teal-950 dark:text-teal-400">
              <Compass className="h-7 w-7" />
            </div>
            <div className="max-w-md mx-auto">
              <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                কোনো দর্শনীয় স্থান খুঁজে পাওয়া যায়নি
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                আপনার দেওয়া সার্চ বা ফিল্টারের সাথে মিল রেখে কোনো স্পট পাওয়া যায়নি। ফিল্টার রিসেট করে আবার চেষ্টা করুন।
              </p>
            </div>
            <button
              onClick={() => {
                setSelectedDivision("all");
                setSelectedCategory("all");
                setSearch("");
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-teal-600 px-6 py-2.5 text-xs font-bold text-white shadow-md hover:bg-teal-700 transition-colors cursor-pointer"
            >
              <span>সকল দর্শনীয় স্থান দেখুন</span>
            </button>
          </div>
        ) : viewMode === "grid" ? (
          /* =========================================================================
             4A. MODERN GRID VIEW
             ========================================================================= */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedPlaces.map((place) => {
              const theme = getCategoryTheme(place.categoryBn);
              const isRouteExpanded = expandedRouteId === place.id;
              const isCopied = copiedId === place.id;

              return (
                <div
                  key={place.id}
                  className={`group rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-4 dark:border-zinc-800 dark:bg-zinc-900 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${theme.glowCls} relative overflow-hidden`}
                >
                  <div className="space-y-4">
                    {/* Top Bar: Category Pill & District Tag */}
                    <div className="flex items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                      <div className="flex items-center gap-1.5 text-xs font-black text-zinc-700 dark:text-zinc-300">
                        <MapPin className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                        <span>
                          {place.districtBn}, {place.divisionBn}
                        </span>
                      </div>

                      <div className="flex items-center gap-1">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider backdrop-blur-xs ${theme.badgeCls}`}
                        >
                          {theme.icon}
                          <span>{theme.tagLabel}</span>
                        </span>
                      </div>
                    </div>

                    {/* Spot Name */}
                    <div>
                      {place.badgeBn && (
                        <span className="inline-block rounded-md bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-300/60 px-2 py-0.5 text-[10px] font-black mb-1.5">
                          ✨ {place.badgeBn}
                        </span>
                      )}
                      <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-100 group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors leading-snug">
                        {place.nameBn}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium tracking-wide mt-0.5">
                        {place.nameEn}
                      </p>
                    </div>

                    {/* Highlight Box */}
                    <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 p-3.5 border border-zinc-200/60 dark:border-zinc-800 space-y-2 text-xs">
                      <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                        🌟 <strong>মূল আকর্ষণ:</strong> {place.famousForBn}
                      </p>
                      <p className="text-[11px] text-teal-800 dark:text-teal-300 font-semibold leading-relaxed">
                        ✨ <strong>বিশেষত্ব:</strong> {place.specialtyBn}
                      </p>
                    </div>

                    {/* Core Visiting Details Strip */}
                    <div className="space-y-2 text-xs text-zinc-700 dark:text-zinc-300">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                        <span>
                          <strong>ভ্রমণের সেরা সময়:</strong> {place.bestTimeToVisitBn}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Ticket className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                        <span>
                          <strong>প্রবেশ ফি:</strong> {place.entryFeeBn}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>
                          <strong>সময়সূচি:</strong> {place.timingsBn}
                        </span>
                      </div>
                    </div>

                    {/* Expandable Transit Accordion */}
                    <div className="pt-1">
                      <button
                        onClick={() => setExpandedRouteId(isRouteExpanded ? null : place.id)}
                        className="inline-flex items-center justify-between w-full rounded-xl bg-teal-50/70 hover:bg-teal-100/70 dark:bg-teal-950/40 dark:hover:bg-teal-900/50 border border-teal-200/70 dark:border-teal-800 px-3 py-2 text-xs font-bold text-teal-900 dark:text-teal-200 transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-1.5">
                          <Car className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                          <span>যাতায়াত নির্দেশিকা ও রুট</span>
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isRouteExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isRouteExpanded && (
                        <div className="mt-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 p-3 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed border border-zinc-200 dark:border-zinc-700 animate-in fade-in duration-200">
                          <p>{place.howToReachBn}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Bottom: Police & Maps Actions */}
                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">
                      <span className="truncate">নিরাপত্তা: {place.emergencyNearbyBn}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:${place.policePhone || place.emergencyPhone || "999"}`}
                        className="inline-flex items-center justify-center gap-1.5 flex-1 rounded-xl bg-rose-600 hover:bg-rose-700 text-white py-2.5 px-3 text-xs font-black transition-all shadow-xs active:scale-95"
                      >
                        <PhoneCall className="h-3.5 w-3.5" />
                        <span>জরুরি কল</span>
                      </a>

                      <a
                        href={place.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 flex-1 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 py-2.5 px-3 text-xs font-black transition-all active:scale-95"
                      >
                        <Navigation className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                        <span>গুগল ম্যাপস</span>
                      </a>

                      <button
                        onClick={() => handleShare(place)}
                        className="h-10 w-10 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 flex items-center justify-center text-zinc-600 dark:text-zinc-300 transition-colors shrink-0 cursor-pointer active:scale-95"
                        title="শেয়ার করুন"
                      >
                        {isCopied ? (
                          <Check className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <Share2 className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* =========================================================================
             4B. STREAMLINED LIST VIEW
             ========================================================================= */
          <div className="space-y-4">
            {sortedPlaces.map((place) => {
              const theme = getCategoryTheme(place.categoryBn);
              const isRouteExpanded = expandedRouteId === place.id;
              const isCopied = copiedId === place.id;

              return (
                <div
                  key={place.id}
                  className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs hover:shadow-md transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 dark:text-teal-400">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{place.districtBn}, {place.divisionBn}</span>
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-black uppercase ${theme.badgeCls}`}
                      >
                        {theme.icon}
                        <span>{theme.tagLabel}</span>
                      </span>
                      {place.badgeBn && (
                        <span className="rounded-md bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-300/60 px-2 py-0.2 text-[10px] font-black">
                          {place.badgeBn}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100">
                        {place.nameBn}
                      </h3>
                      <p className="text-xs text-zinc-500 font-medium">{place.nameEn}</p>
                    </div>

                    <p className="text-xs text-zinc-600 dark:text-zinc-300 line-clamp-1">
                      <strong>আকর্ষণ:</strong> {place.famousForBn}
                    </p>

                    <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400 flex-wrap">
                      <span>🗓️ সেরা সময়: {place.bestTimeToVisitBn}</span>
                      <span>•</span>
                      <span>🎟️ ফি: {place.entryFeeBn}</span>
                      <span>•</span>
                      <span>⏰ সময়সূচি: {place.timingsBn}</span>
                    </div>

                    {isRouteExpanded && (
                      <div className="mt-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 p-3 text-xs text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
                        <p><strong>যাতায়াত:</strong> {place.howToReachBn}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setExpandedRouteId(isRouteExpanded ? null : place.id)}
                      className="px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 text-xs font-bold text-zinc-700 dark:text-zinc-300 transition-colors"
                    >
                      {isRouteExpanded ? "রুট লুকান" : "রুট গাইড"}
                    </button>
                    <a
                      href={`tel:${place.policePhone || place.emergencyPhone || "999"}`}
                      className="px-3.5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-black transition-colors"
                    >
                      জরুরি কল
                    </a>
                    <a
                      href={place.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-black transition-colors flex items-center gap-1.5"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      <span>ম্যাপস</span>
                    </a>
                    <button
                      onClick={() => handleShare(place)}
                      className="h-10 w-10 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 flex items-center justify-center text-zinc-600 dark:text-zinc-300"
                    >
                      {isCopied ? <Check className="h-4 w-4 text-emerald-600" /> : <Share2 className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* =========================================================================
          5. TOURIST SAFETY & TRAVEL ADVISORY SECTION (World-Class Guidelines)
          ========================================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="rounded-3xl border border-teal-500/30 hover:border-teal-500/60 bg-gradient-to-br from-teal-900 via-emerald-950 to-zinc-950 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden transition-all duration-500">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-teal-400 via-emerald-300 to-transparent animate-beam-shimmer pointer-events-none" />
          <div className="pointer-events-none absolute -top-16 -right-16 h-72 w-72 rounded-full bg-teal-500/20 blur-3xl animate-aurora-glow" />
          <div className="pointer-events-none absolute bottom-0 left-1/4 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl animate-pulse-subtle" />
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="h-10 w-10 rounded-2xl bg-teal-500/20 border border-teal-400/30 flex items-center justify-center text-teal-300">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white">
                  ভ্রমণ নিরাপত্তা ও ট্যুরিস্ট পুলিশ জরুরি সহায়িকা
                </h3>
                <p className="text-xs text-teal-200/80 mt-0.5">
                  নিরাপদ ও আনন্দদায়ক ভ্রমণের জন্য সরকারি নির্দেশনা ও হেল্পলাইন
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-2">
                <h4 className="font-bold text-teal-300 flex items-center gap-1.5">
                  <PhoneCall className="h-4 w-4 text-rose-400" />
                  <span>ট্যুরিস্ট পুলিশ হটলাইন</span>
                </h4>
                <p className="text-zinc-300 leading-relaxed">
                  যেকোনো হয়রানি, দুর্ঘটনা বা সহায়তায় সরাসরি কল করুন: <strong>01320-107998</strong>, <strong>01320-222222</strong> অথবা জাতীয় হেল্পলাইন <strong>৯৯৯</strong> এ।
                </p>
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-2">
                <h4 className="font-bold text-amber-300 flex items-center gap-1.5">
                  <Mountain className="h-4 w-4 text-amber-400" />
                  <span>পাহাড় ও ঝর্ণা ভ্রমণ নিয়ম</span>
                </h4>
                <p className="text-zinc-300 leading-relaxed">
                  সাজেক ও বান্দরবানের দূরবর্তী ট্রেইলে সেনাবাহিনীর নির্ধারিত নিরাপত্তা এসকর্ট মেনে চলুন। ঝর্ণা ও পাহাড়ি খাদে লাইফ জ্যাকেট ও গ্রিপ জুতো ব্যবহার করুন।
                </p>
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-2">
                <h4 className="font-bold text-sky-300 flex items-center gap-1.5">
                  <Waves className="h-4 w-4 text-sky-400" />
                  <span>সমুদ্র ও হাওর সতর্কতা</span>
                </h4>
                <p className="text-zinc-300 leading-relaxed">
                  কক্সবাজার ও কুয়াকাটায় লাল নিশানের সময় সাগরে নামবেন না। টাঙ্গুয়ার হাওর ও কাপ্তাই লেকে ইঞ্জিন বোটে চড়ার সময় সর্বদা লাইফ জ্যাকেট পরিধান করুন।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. INTERACTIVE FAQ ACCORDION (SEO Boost & Traveler Guidance)
          ========================================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-teal-600 dark:text-teal-400" />
            <h3 className="text-xl font-black text-zinc-900 dark:text-zinc-100">
              ভ্রমণকারীদের সচরাচর জিজ্ঞাসিত প্রশ্নোত্তর (FAQ)
            </h3>
          </div>

          <div className="space-y-3">
            {faqData.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-3 bg-zinc-50/60 dark:bg-zinc-800/40 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-black text-zinc-900 dark:text-zinc-100">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-zinc-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-teal-600" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="p-4 bg-white dark:bg-zinc-900 border-t border-zinc-100 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
