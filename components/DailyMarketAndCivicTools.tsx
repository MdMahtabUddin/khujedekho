// components/DailyMarketAndCivicTools.tsx - International Standard Live Commodity & Kitchen Produce Market Hub
"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Minus,
  Search,
  RefreshCw,
  Clock,
  ArrowRight,
  Sparkles,
  Truck,
  ExternalLink,
  ShieldCheck,
  Tag,
  CheckCircle2,
  Store,
  LayoutGrid,
  List,
} from "lucide-react";
import { DAILY_KITCHEN_MARKET, KitchenMarketItem } from "@/lib/extraCivicData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

export function DailyMarketAndCivicTools() {
  const [items, setItems] = useState<KitchenMarketItem[]>(DAILY_KITCHEN_MARKET);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState<"trend_down" | "tcb" | "price_asc" | "price_desc">("trend_down");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [isSyncing, setIsSyncing] = useState(false);
  const [sessionTimeBn, setSessionTimeBn] = useState<string>("আজকের লাইভ সেশন");
  const [hourlySessionBn, setHourlySessionBn] = useState<string>("প্রতি ঘণ্টায় লাইভ আপডেট");

  // Load real-time scraped commodity data from /api/bajaar
  const fetchLiveBajaar = useCallback(async () => {
    setIsSyncing(true);
    try {
      const res = await fetch("/api/bajaar?_t=" + Date.now(), { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data.items && Array.isArray(data.items) && data.items.length > 0) {
          setItems(data.items);
          if (data.displayDateBn) setSessionTimeBn(data.displayDateBn);
          if (data.hourlySessionBn) setHourlySessionBn(data.hourlySessionBn);
        }
      }
    } catch (err) {
      console.warn("Failed to fetch /api/bajaar telemetry:", err);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveBajaar();
    const interval = setInterval(fetchLiveBajaar, 60 * 60 * 1000); // 60s live auto-refresh
    return () => clearInterval(interval);
  }, [fetchLiveBajaar]);

  // Market Metrics
  const downCount = useMemo(() => items.filter((i) => i.trend === "down").length, [items]);
  const upCount = useMemo(() => items.filter((i) => i.trend === "up").length, [items]);
  const tcbCount = useMemo(() => items.filter((i) => Boolean(i.tcbPrice)).length, [items]);
  const stableCount = useMemo(() => items.filter((i) => i.trend === "stable").length, [items]);

  // Categories with counts
  const categories = useMemo(() => [
    { id: "all", labelBn: "🌐 সব পণ্য", count: items.length },
    { id: "শাকসবজি", labelBn: "🥬 শাকসবজি", count: items.filter((i) => i.categoryBn === "শাকসবজি").length },
    { id: "মসলা", labelBn: "🧅 পেঁয়াজ ও মসলা", count: items.filter((i) => i.categoryBn === "মসলা").length },
    { id: "চাল", labelBn: "🍚 চাল ও খাদ্যশস্য", count: items.filter((i) => i.categoryBn === "চাল").length },
    { id: "ডিম", labelBn: "🥚 ডিম ও পোল্ট্রি", count: items.filter((i) => i.categoryBn === "ডিম").length },
    { id: "মাংস", labelBn: "🥩 মাংস", count: items.filter((i) => i.categoryBn === "মাংস").length },
    { id: "মাছ", labelBn: "🐟 মাছ", count: items.filter((i) => i.categoryBn === "মাছ").length },
    { id: "মুদি", labelBn: "🛢️ তেল, চিনি ও ডাল", count: items.filter((i) => i.categoryBn === "মুদি").length },
    { id: "tcb", labelBn: "🚚 টিসিবি সাশ্রয়ী পণ্য", count: tcbCount },
  ], [items, tcbCount]);

  // Filtered and Sorted list
  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    let list = items.filter((item) => {
      let matchCat = true;
      if (selectedCategory === "tcb") {
        matchCat = Boolean(item.tcbPrice);
      } else if (selectedCategory !== "all") {
        matchCat = item.categoryBn === selectedCategory;
      }

      const matchQuery =
        !q ||
        item.nameBn.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        (item.categoryBn && item.categoryBn.toLowerCase().includes(q));

      return matchCat && matchQuery;
    });

    if (sortBy === "trend_down") {
      // Prioritize price drop items first, then stable, then up
      return [...list].sort((a, b) => {
        const order = { down: 0, stable: 1, up: 2 };
        return (order[a.trend] ?? 1) - (order[b.trend] ?? 1);
      });
    } else if (sortBy === "tcb") {
      return [...list].sort((a, b) => (b.tcbPrice ? 1 : 0) - (a.tcbPrice ? 1 : 0));
    } else if (sortBy === "price_asc") {
      return [...list].sort((a, b) => a.retailPriceNum - b.retailPriceNum);
    } else if (sortBy === "price_desc") {
      return [...list].sort((a, b) => b.retailPriceNum - a.retailPriceNum);
    }
    return list;
  }, [items, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="space-y-5">
      {/* ========================================================================= */}
      {/* 1. EXECUTIVE INTERNATIONAL STANDARD HEADER BAR                           */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-emerald-500/30 dark:border-emerald-800/40 bg-gradient-to-br from-emerald-950/80 via-zinc-900 to-zinc-950 p-5 sm:p-6 text-white shadow-lg space-y-4 relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-56 h-56 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="p-2 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400">
                <ShoppingCart className="h-5 w-5" />
              </span>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
                <span>কারওয়ান বাজার ও শ্যামবাজার লাইভ কাঁচাবাজার দরদাম</span>
              </h2>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-black">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                <span>লাইভ সেশন সচল</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-2xl">
              প্রতিদিনের তাজা শাকসবজি, ডিম, পেঁয়াজ, মাংস, মাছ ও টিসিবির সাশ্রয়ী ভর্তুকি মূল্যের পাইকারি ও খুচরা বাজারদর।
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={fetchLiveBajaar}
              disabled={isSyncing}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs font-bold text-zinc-100 transition-all cursor-pointer shadow-xs disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? "animate-spin text-emerald-400" : ""}`} />
              <span>{isSyncing ? "সিঙ্ক হচ্ছে..." : "লাইভ রিফ্রেশ"}</span>
            </button>

            <Link
              href="/tcb-trucks"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-amber-500 hover:bg-amber-600 text-zinc-950 text-xs font-black transition-all shadow-md"
            >
              <Truck className="h-3.5 w-3.5" />
              <span>টিসিবি ট্রাক সেল</span>
            </Link>

            <Link
              href="/bajaar"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-zinc-950 text-xs font-black transition-all shadow-md"
            >
              <span>সকল ১১২+ পণ্য</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* 4-Stat Metric Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-zinc-800/80">
          <div className="p-3 rounded-2xl bg-zinc-900/80 border border-zinc-800/80 space-y-0.5">
            <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
              <TrendingDown className="h-3 w-3" />
              <span>দাম কমেছে (সাশ্রয়)</span>
            </span>
            <p className="text-lg sm:text-xl font-black text-white font-mono">
              {toBnDigit(downCount)}টি পণ্য
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-zinc-900/80 border border-zinc-800/80 space-y-0.5">
            <span className="text-[10px] text-amber-400 font-bold flex items-center gap-1">
              <Truck className="h-3 w-3" />
              <span>টিসিবি ভর্তুকি পণ্য</span>
            </span>
            <p className="text-lg sm:text-xl font-black text-white font-mono">
              {toBnDigit(tcbCount)}টি পণ্য
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-zinc-900/80 border border-zinc-800/80 space-y-0.5">
            <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
              <Minus className="h-3 w-3" />
              <span>দাম স্থিতিশীল</span>
            </span>
            <p className="text-lg sm:text-xl font-black text-white font-mono">
              {toBnDigit(stableCount)}টি পণ্য
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-zinc-900/80 border border-zinc-800/80 space-y-0.5">
            <span className="text-[10px] text-cyan-400 font-bold flex items-center gap-1">
              <Store className="h-3 w-3" />
              <span>মোট মনিটরকৃত পণ্য</span>
            </span>
            <p className="text-lg sm:text-xl font-black text-white font-mono">
              {toBnDigit(items.length)}টি নিত্যপণ্য
            </p>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. PILL CAPSULE CATEGORY BAR & SEARCH CONTROLS                           */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 sm:p-4 shadow-xs space-y-3.5">
        {/* Row 1: Pill Capsule Category Filter (Exact Screenshot Style) */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="bg-zinc-100/90 dark:bg-zinc-800/90 p-1 sm:p-1.5 rounded-full border border-zinc-200/90 dark:border-zinc-700/80 inline-flex items-center gap-1 shadow-2xs overflow-x-auto scrollbar-none max-w-full">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? "bg-white dark:bg-zinc-900 text-teal-700 dark:text-teal-400 font-extrabold shadow-xs border border-zinc-200/90 dark:border-zinc-700"
                      : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-zinc-700/50"
                  }`}
                >
                  <span>{cat.labelBn}</span>
                  <span
                    className={`text-[11px] font-mono px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? "bg-teal-500/15 text-teal-700 dark:text-teal-300"
                        : "bg-zinc-200/80 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {toBnDigit(cat.count)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Grid vs Table View Toggle */}
          <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 p-1 rounded-full border border-zinc-200 dark:border-zinc-700 shrink-0 self-end lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              title="কার্ড ভিউ"
              className={`p-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                viewMode === "grid"
                  ? "bg-white dark:bg-zinc-900 text-teal-700 dark:text-teal-400 shadow-2xs"
                  : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              title="টেবিল ভিউ"
              className={`p-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                viewMode === "table"
                  ? "bg-white dark:bg-zinc-900 text-teal-700 dark:text-teal-400 shadow-2xs"
                  : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Row 2: Search Input & Sort Pills */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1 border-t border-zinc-100 dark:border-zinc-800">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="আলু, পেঁয়াজ, ডিম, সয়াবিন তেল বা মাছ খুঁজুন..."
              className="w-full pl-9 pr-8 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-teal-500 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-zinc-600 cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          {/* Sort Buttons */}
          <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-2xl border border-zinc-200 dark:border-zinc-700 text-xs shrink-0 overflow-x-auto scrollbar-none">
            <button
              type="button"
              onClick={() => setSortBy("trend_down")}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap ${
                sortBy === "trend_down"
                  ? "bg-white dark:bg-zinc-900 text-emerald-600 shadow-2xs font-black"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900"
              }`}
            >
              📉 দাম কমেছে
            </button>
            <button
              type="button"
              onClick={() => setSortBy("tcb")}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap ${
                sortBy === "tcb"
                  ? "bg-white dark:bg-zinc-900 text-amber-600 shadow-2xs font-black"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900"
              }`}
            >
              🚚 টিসিবি
            </button>
            <button
              type="button"
              onClick={() => setSortBy("price_asc")}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap ${
                sortBy === "price_asc"
                  ? "bg-white dark:bg-zinc-900 text-teal-600 shadow-2xs font-black"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900"
              }`}
            >
              মূল্য ⬇️
            </button>
            <button
              type="button"
              onClick={() => setSortBy("price_desc")}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap ${
                sortBy === "price_desc"
                  ? "bg-white dark:bg-zinc-900 text-teal-600 shadow-2xs font-black"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900"
              }`}
            >
              মূল্য ⬆️
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. COMMODITY CARDS GRID / TABLE (INTERNATIONAL STANDARD DISPLAY)         */}
      {/* ========================================================================= */}
      {filteredItems.length === 0 ? (
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-12 text-center space-y-3">
          <p className="text-zinc-400 text-sm">আপনার অনুসন্ধানের সাথে কোনো পণ্য মেলেনি।</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
          >
            ফিল্টার রিসেট করুন
          </button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.slice(0, 24).map((item) => {
            const isDown = item.trend === "down";
            const isUp = item.trend === "up";

            return (
              <div
                key={item.id}
                className="group rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 flex flex-col justify-between gap-3 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                {/* Top Badge & Source */}
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-[10px] font-bold text-zinc-600 dark:text-zinc-400">
                    {item.categoryBn}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black ${
                      isDown
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20"
                        : isUp
                        ? "bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/20"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700"
                    }`}
                  >
                    {isDown ? (
                      <>
                        <TrendingDown className="h-3 w-3" />
                        <span>{item.trendAmountBn || "দাম কমেছে"}</span>
                      </>
                    ) : isUp ? (
                      <>
                        <TrendingUp className="h-3 w-3" />
                        <span>{item.trendAmountBn || "দাম বেড়েছে"}</span>
                      </>
                    ) : (
                      <>
                        <Minus className="h-3 w-3" />
                        <span>অপরিবর্তিত</span>
                      </>
                    )}
                  </span>
                </div>

                {/* Product Info & Visual */}
                <div className="flex items-center gap-3">
                  <div className="relative h-14 w-14 shrink-0 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/60 dark:border-zinc-700/60 overflow-hidden flex items-center justify-center">
                    {item.imageUrl && item.imageUrl.startsWith("http") ? (
                      <Image
                        src={item.imageUrl}
                        alt={item.nameBn}
                        fill
                        sizes="56px"
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <span className="text-2xl">🥬</span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-black text-sm sm:text-base text-zinc-900 dark:text-zinc-100 truncate">
                      {item.nameBn}
                    </h3>
                    <p className="text-[11px] text-zinc-400 truncate">{item.nameEn}</p>
                    <p className="text-[10px] text-zinc-500 font-bold mt-0.5">একক: {item.unitBn}</p>
                  </div>
                </div>

                {/* Pricing Box (Wholesale vs Retail + TCB) */}
                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-850/80 p-3 space-y-1.5 border border-zinc-100 dark:border-zinc-800">
                  <div className="flex items-baseline justify-between gap-1">
                    <span className="text-[11px] text-zinc-500 font-medium">খুচরা দর:</span>
                    <span className="text-base font-black text-zinc-900 dark:text-white font-mono">
                      {item.retailPrice}
                    </span>
                  </div>

                  {item.wholesalePrice && item.wholesalePrice !== "N/A" && (
                    <div className="flex items-baseline justify-between gap-1 text-[11px]">
                      <span className="text-zinc-400">পাইকারি আড়ত:</span>
                      <span className="font-bold text-emerald-700 dark:text-emerald-400 font-mono">
                        {item.wholesalePrice}
                      </span>
                    </div>
                  )}

                  {item.tcbPrice && (
                    <div className="flex items-center justify-between gap-1 pt-1 border-t border-dashed border-amber-300/40 dark:border-amber-700/40 text-[11px]">
                      <span className="text-amber-700 dark:text-amber-400 font-bold flex items-center gap-1">
                        <Truck className="h-3 w-3" />
                        <span>টিসিবি সাশ্রয়:</span>
                      </span>
                      <span className="font-black text-amber-600 dark:text-amber-300 font-mono bg-amber-500/10 px-1.5 py-0.2 rounded-md">
                        {item.tcbPrice}
                      </span>
                    </div>
                  )}
                </div>

                {/* Footer Source Marker */}
                <div className="flex items-center justify-between text-[10px] text-zinc-400 pt-1">
                  <span className="truncate">📍 {item.marketSourceBn || "কারওয়ান বাজার পাইকারি আড়ত"}</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0">যাচাইকৃত দর</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-50 dark:bg-zinc-850/80 border-b border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 font-bold uppercase text-[10px]">
                <tr>
                  <th className="py-3 px-4">পণ্যের নাম</th>
                  <th className="py-3 px-3">ক্যাটাগরি</th>
                  <th className="py-3 px-3">একক</th>
                  <th className="py-3 px-3 text-right">খুচরা বাজারদর</th>
                  <th className="py-3 px-3 text-right">পাইকারি দর</th>
                  <th className="py-3 px-3 text-right">টিসিবি দর</th>
                  <th className="py-3 px-4 text-center">বাজার ট্রেন্ড</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 text-zinc-800 dark:text-zinc-200">
                {filteredItems.slice(0, 30).map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                    <td className="py-3 px-4 font-bold flex items-center gap-2.5">
                      <span className="text-lg">🥬</span>
                      <div>
                        <span className="font-black block">{item.nameBn}</span>
                        <span className="text-[10px] text-zinc-400">{item.nameEn}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-[10px]">
                        {item.categoryBn}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-medium">{item.unitBn}</td>
                    <td className="py-3 px-3 text-right font-black font-mono text-zinc-900 dark:text-white">
                      {item.retailPrice}
                    </td>
                    <td className="py-3 px-3 text-right font-bold font-mono text-emerald-600 dark:text-emerald-400">
                      {item.wholesalePrice || "—"}
                    </td>
                    <td className="py-3 px-3 text-right font-bold font-mono text-amber-600 dark:text-amber-400">
                      {item.tcbPrice || "—"}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black ${
                          item.trend === "down"
                            ? "bg-emerald-500/15 text-emerald-600"
                            : item.trend === "up"
                            ? "bg-rose-500/15 text-rose-600"
                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500"
                        }`}
                      >
                        {item.trend === "down" ? "দাম কমেছে" : item.trend === "up" ? "দাম বেড়েছে" : "স্থিতিশীল"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. SHOWCASE BOTTOM BANNER (CALLOUT TO FULL 112+ ITEMS & TCB TRUCKS)       */}
      {/* ========================================================================= */}
      <div className="rounded-3xl bg-gradient-to-r from-amber-500/10 via-emerald-500/10 to-teal-500/10 border border-amber-300/40 dark:border-amber-700/40 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <span className="p-3 rounded-2xl bg-amber-500/20 text-amber-700 dark:text-amber-300 text-xl shrink-0">
            🛒
          </span>
          <div>
            <h4 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white">
              ঢাকার সকল বাজারের পূর্ণাঙ্গ ১১২+ পণ্যের পাইকারি ও খুচরা দর তালিকা চান?
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              কাঁচাবাজার ও টিসিবি পেইজে পাবেন লাইভ ক্যালকুলেটর, ডিজিটাল শপিং লিস্ট ও মূল্য কমার লাইভ নোটিফিকেশন।
            </p>
          </div>
        </div>

        <Link
          href="/bajaar"
          className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs transition-all shadow-md shrink-0 flex items-center gap-1.5"
        >
          <span>সম্পূর্ণ কাঁচাবাজার ওপেন করুন</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
