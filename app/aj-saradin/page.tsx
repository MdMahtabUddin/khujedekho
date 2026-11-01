// app/aj-saradin/page.tsx - "আজ সারাদিন" (Aj Saradin) Live Bangladesh News Headlines & National Civic Bulletin Portal
"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Newspaper,
  Radio,
  RefreshCw,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Search,
  Clock,
  Coins,
  Calculator,
  Phone,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";
import { BAJUS_GOLD_SILVER_RATES, BANGLADESH_FOREX_RATES } from "@/lib/forexRatesData";
import { getDhakaDayInfo, toBnDigit } from "@/lib/bangladeshDateHelper";

interface HeadlineItem {
  id: string;
  titleBn: string;
  summaryBn: string;
  category: "breaking" | "transit" | "economy" | "weather" | "career" | "market" | "national";
  categoryLabelBn: string;
  badgeColor: string;
  sourceBn: string;
  timeAgoBn: string;
  href: string;
  isExternal?: boolean;
  isBreaking?: boolean;
}

export default function AjSaradinPage() {
  const [headlines, setHeadlines] = useState<HeadlineItem[]>([]);
  const [updatedAtBn, setUpdatedAtBn] = useState<string>("লাইভ সিঙ্ক হচ্ছে...");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [liveClockBn, setLiveClockBn] = useState<string>("");

  const dayInfo = getDhakaDayInfo();

  const fetchHeadlines = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch(`/api/aj-saradin?_t=${Date.now()}`, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.headlines)) {
          setHeadlines(data.headlines);
        }
        if (data.updatedAtBn) {
          setUpdatedAtBn(data.updatedAtBn);
        }
      }
    } catch (err) {
      console.warn("Failed to load /api/aj-saradin:", err);
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchHeadlines();
    const poll = setInterval(fetchHeadlines, 60000);
    return () => clearInterval(poll);
  }, [fetchHeadlines]);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setLiveClockBn(
        now.toLocaleTimeString("bn-BD", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateClock();
    const t = setInterval(updateClock, 1000);
    return () => clearInterval(t);
  }, []);

  const categories = [
    { id: "all", label: "📰 সব শিরোনাম" },
    { id: "breaking", label: "🔴 ব্রেকিং ও প্রধান খবর" },
    { id: "national", label: "🇧🇩 জাতীয় ও জনগুরুত্বপূর্ণ" },
    { id: "transit", label: "🚇 ট্রানজিট ও জ্বালানি" },
    { id: "economy", label: "🥇 স্বর্ণ, রেমিট্যান্স ও অর্থনীতি" },
    { id: "market", label: "🛒 বাজারদর ও মার্কেট ছুটি" },
    { id: "career", label: "💼 চাকরি ও শিক্ষা" },
    { id: "weather", label: "⛈️ আবহাওয়া ও দুর্যোগ" },
  ];

  const filteredHeadlines = headlines.filter((item) => {
    const matchCat =
      activeCategory === "all" ||
      (activeCategory === "breaking" ? item.isBreaking || item.category === "breaking" : item.category === activeCategory);
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.titleBn.toLowerCase().includes(q) ||
      item.summaryBn.toLowerCase().includes(q) ||
      item.sourceBn.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-20">
      {/* Top Broadcast Hero Header */}
      <div className="bg-gradient-to-r from-zinc-950 via-emerald-950 to-slate-950 text-white border-b border-emerald-800/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>মূল পাতায় ফিরুন</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600/25 border border-rose-500/40 px-3 py-1 font-black text-rose-200">
                <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping" />
                <span>LIVE • সরাসরি সম্প্রচার ফিড</span>
              </span>
              {liveClockBn && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 font-mono font-bold text-amber-200">
                  <Clock className="h-3.5 w-3.5 text-amber-400" />
                  <span>{liveClockBn} (BST)</span>
                </span>
              )}
              <button
                type="button"
                onClick={fetchHeadlines}
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-1 font-black transition-all cursor-pointer active:scale-95"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
                <span>শিরোনাম রিফ্রেশ</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/20 border border-amber-400/40 px-3.5 py-1 text-xs font-black text-amber-300">
                <Newspaper className="h-3.5 w-3.5" />
                <span>আজ সারাদিন • বাংলাদেশ লাইভ সংবাদ শিরোনাম ও নাগরিক বুলেটিন</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                আজ সারাদিন — দেশের সর্বশেষ সংবাদ শিরোনাম ও নাগরিক আপডেট
              </h1>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                জাতীয় গণমাধ্যমের তাৎক্ষণিক সংবাদ শিরোনাম, মেট্রোরেল ও ট্রানজিট আপডেট, বাজুস স্বর্ণের দাম, প্রবাসী রেমিট্যান্স, আবহাওয়া এবং সরকারি চাকরির সর্বশেষ বুলেটিন।
              </p>
            </div>

            <div className="text-xs text-emerald-200/90 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 shrink-0 space-y-0.5">
              <p className="font-bold text-amber-300">{dayInfo.formattedDateBn}</p>
              <p className="text-[11px] text-zinc-400">সর্বশেষ সিঙ্ক: {updatedAtBn}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Category Filters & Instant Search Bar */}
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72 shrink-0">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="শিরোনাম বা বিষয় খুঁজুন..."
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 py-2 pl-9 pr-3 text-xs font-bold text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* 2-Column Layout: Live Headlines Left (8 cols) + Today at a Glance Right (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Live Headlines Feed */}
          <div className="lg:col-span-8 space-y-3.5">
            {filteredHeadlines.length === 0 ? (
              <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-10 text-center space-y-2">
                <Newspaper className="h-8 w-8 text-zinc-400 mx-auto" />
                <p className="font-black text-sm text-zinc-800 dark:text-zinc-200">
                  কোনো সংবাদ শিরোনাম পাওয়া যায়নি
                </p>
                <p className="text-xs text-zinc-500">
                  অন্য ক্যাটাগরি নির্বাচন করুন বা সার্চ বক্স রিসেট করুন।
                </p>
              </div>
            ) : (
              filteredHeadlines.map((item, idx) => (
                <div
                  key={item.id}
                  className={`rounded-3xl border p-5 transition-all shadow-2xs hover:shadow-md ${
                    item.isBreaking
                      ? "border-amber-300/90 dark:border-amber-800/70 bg-gradient-to-r from-amber-50/40 via-white to-white dark:from-amber-950/20 dark:via-zinc-900 dark:to-zinc-900"
                      : "border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono font-black text-zinc-400">
                        #{toBnDigit(idx + 1)}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-black ${item.badgeColor}`}
                      >
                        {item.categoryLabelBn}
                      </span>
                      <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
                        • {item.sourceBn}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full">
                      ⏱️ {item.timeAgoBn}
                    </span>
                  </div>

                  <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white leading-snug mb-1.5">
                    {item.titleBn}
                  </h2>

                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-3.5">
                    {item.summaryBn}
                  </p>

                  <div className="flex items-center justify-between pt-2.5 border-t border-zinc-100 dark:border-zinc-800/80 text-xs">
                    <span className="text-[11px] text-zinc-400 flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      <span>যাচাইকৃত লাইভ বুলেটিন</span>
                    </span>

                    {item.isExternal ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-black text-emerald-700 dark:text-emerald-400 hover:underline"
                      >
                        <span>মূল সংবাদ পড়ুন</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1.5 font-black text-emerald-700 dark:text-emerald-400 hover:underline"
                      >
                        <span>বিস্তারিত ও লাইভ সেবা দেখুন</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Right Column: "আজকের বাংলাদেশ — এক নজরে" Sidebar */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
            {/* Widget 1: BAJUS Gold & Remittance Snapshot */}
            <div className="rounded-3xl border border-amber-300/80 dark:border-amber-800/70 bg-gradient-to-b from-amber-50/70 to-white dark:from-amber-950/25 dark:to-zinc-900 p-5 shadow-xs space-y-3.5">
              <div className="flex items-center justify-between border-b border-amber-200/70 dark:border-zinc-800 pb-2.5">
                <span className="font-black text-sm text-zinc-900 dark:text-white flex items-center gap-1.5">
                  <Coins className="h-4 w-4 text-amber-600" />
                  <span>স্বর্ণের দাম ও রেমিট্যান্স</span>
                </span>
                <Link
                  href="/forex"
                  className="text-[11px] font-black text-amber-700 dark:text-amber-400 hover:underline"
                >
                  ক্যালকুলেটর →
                </Link>
              </div>

              <div className="space-y-2 text-xs">
                {BAJUS_GOLD_SILVER_RATES.slice(0, 2).map((g) => (
                  <div
                    key={g.id}
                    className="flex items-center justify-between rounded-xl bg-white dark:bg-zinc-800/80 p-2.5 border border-amber-200/60 dark:border-zinc-700"
                  >
                    <div>
                      <span className="font-bold text-zinc-900 dark:text-white block">
                        🥇 {g.caratBn}
                      </span>
                      <span className="text-[10px] text-zinc-500">
                        প্রতি গ্রাম: ৳{g.pricePerGramTk.toLocaleString("bn-BD")}
                      </span>
                    </div>
                    <span className="font-black font-mono text-amber-700 dark:text-amber-400">
                      ৳{g.pricePerBhoriTk.toLocaleString("bn-BD")}/ভরি
                    </span>
                  </div>
                ))}

                {BANGLADESH_FOREX_RATES.slice(0, 2).map((c) => (
                  <div
                    key={c.code}
                    className="flex items-center justify-between rounded-xl bg-emerald-50/60 dark:bg-zinc-800/80 p-2.5 border border-emerald-200/60 dark:border-zinc-700"
                  >
                    <div>
                      <span className="font-bold text-zinc-900 dark:text-white block">
                        {c.flagEmoji} {c.nameBn} ({c.code})
                      </span>
                      <span className="text-[10px] text-zinc-500">২.৫% প্রণোদনাসহ</span>
                    </div>
                    <span className="font-black font-mono text-emerald-700 dark:text-emerald-400">
                      ৳{c.remittanceIncentiveRateTk.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Widget 2: Quick Civic Calculators */}
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs space-y-3">
              <h3 className="font-black text-sm text-zinc-900 dark:text-white flex items-center gap-1.5">
                <Calculator className="h-4 w-4 text-emerald-600" />
                <span>জরুরি নাগরিক হিসাব ও টুলস</span>
              </h3>
              <div className="grid grid-cols-1 gap-2 text-xs">
                <Link
                  href="/gov-services?tab=smart_tools&tool=land"
                  className="flex items-center justify-between rounded-xl bg-zinc-50 dark:bg-zinc-800 hover:bg-emerald-50 dark:hover:bg-zinc-750 p-3 border border-zinc-200/80 dark:border-zinc-700 transition-colors"
                >
                  <span className="font-bold text-zinc-900 dark:text-white">
                    📐 জমির হিসাব (শতক, কাঠা ও বিঘা)
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-emerald-600" />
                </Link>
                <Link
                  href="/gov-services?tab=smart_tools&tool=electricity"
                  className="flex items-center justify-between rounded-xl bg-zinc-50 dark:bg-zinc-800 hover:bg-emerald-50 dark:hover:bg-zinc-750 p-3 border border-zinc-200/80 dark:border-zinc-700 transition-colors"
                >
                  <span className="font-bold text-zinc-900 dark:text-white">
                    ⚡ বিদ্যুৎ বিল ও যাকাত ক্যালকুলেটর
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-emerald-600" />
                </Link>
                <Link
                  href="/gov-services?tab=prizebond"
                  className="flex items-center justify-between rounded-xl bg-zinc-50 dark:bg-zinc-800 hover:bg-emerald-50 dark:hover:bg-zinc-750 p-3 border border-zinc-200/80 dark:border-zinc-700 transition-colors"
                >
                  <span className="font-bold text-zinc-900 dark:text-white">
                    🏆 ১০০ টাকার প্রাইজবন্ড ফলাফল চেকার
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-emerald-600" />
                </Link>
              </div>
            </div>

            {/* Widget 3: National Emergency Toll-Free Helplines */}
            <div className="rounded-3xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/40 dark:bg-rose-950/20 p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-sm text-rose-900 dark:text-rose-200 flex items-center gap-1.5">
                  <ShieldAlert className="h-4 w-4 text-rose-600" />
                  <span>জাতীয় টোল-ফ্রি হেল্পলাইন</span>
                </h3>
                <Link
                  href="/ambulance"
                  className="text-[11px] font-bold text-rose-600 hover:underline"
                >
                  সব নম্বর →
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { code: "999", label: "জরুরি পুলিশ/ফায়ার" },
                  { code: "16263", label: "স্বাস্থ্য বাতায়ন" },
                  { code: "333", label: "জাতীয় তথ্য সেবা" },
                  { code: "16122", label: "ভূমি সেবা হটলাইন" },
                  { code: "109", label: "নারী ও শিশু সুরক্ষা" },
                  { code: "106", label: "দুদক অভিযোগ" },
                ].map((hl) => (
                  <a
                    key={hl.code}
                    href={`tel:${hl.code}`}
                    className="flex items-center justify-between rounded-xl bg-white dark:bg-zinc-900 p-2.5 border border-rose-200/70 dark:border-rose-900/50 hover:border-rose-400 transition-colors"
                  >
                    <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 truncate">
                      {hl.label}
                    </span>
                    <span className="font-mono font-black text-rose-600 dark:text-rose-400 ml-1">
                      {hl.code}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
