// app/bajaar/page.tsx - Daily Kitchen Market & Commodity Prices (ঢাকার কাঁচাবাজার দরদাম)
"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { DAILY_KITCHEN_MARKET, KitchenMarketItem } from "@/lib/extraCivicData";
import { getDhakaDayInfo, toBnDigit } from "@/lib/bangladeshDateHelper";
import {
  ArrowLeft,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Minus,
  Search,
  Sparkles,
  Store,
  RefreshCw,
  Plus,
  Trash2,
  Share2,
  Check,
  PhoneCall,
  Info,
  Clock,
  Layers,
  LayoutGrid,
  List,
  Tag,
  CheckCircle2,
  Calendar,
  Truck,
  Flame,
  ShieldAlert,
} from "lucide-react";

interface CartItem {
  item: KitchenMarketItem;
  quantity: number;
}

export default function KitchenMarketPage() {
  const { lang } = useLanguage();
  const todayInfo = useMemo(() => getDhakaDayInfo(), []);

  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("all");
  const [trendFilter, setTrendFilter] = useState<"all" | "down" | "up" | "tcb">("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [copiedList, setCopiedList] = useState(false);

  // Dynamic Market Payload from /api/bajaar
  const [marketData, setMarketData] = useState<{
    items: KitchenMarketItem[];
    displayDateBn: string;
    updateNoticeBn: string;
    downCount: number;
    upCount: number;
    tcbCount: number;
  }>({
    items: DAILY_KITCHEN_MARKET,
    displayDateBn: todayInfo.formattedDateBn,
    updateNoticeBn: "আজকের লাইভ দর — কারওয়ান বাজার ও শ্যামবাজার পাইকারি আড়ত",
    downCount: DAILY_KITCHEN_MARKET.filter((i) => i.trend === "down").length,
    upCount: DAILY_KITCHEN_MARKET.filter((i) => i.trend === "up").length,
    tcbCount: DAILY_KITCHEN_MARKET.filter((i) => Boolean(i.tcbPrice)).length,
  });

  const fetchLiveBajaar = React.useCallback(async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch("/api/bajaar", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.items) {
          setMarketData({
            items: json.items,
            displayDateBn: json.displayDateBn || todayInfo.formattedDateBn,
            updateNoticeBn: json.updateNoticeBn || "আজকের লাইভ দর — কারওয়ান বাজার ও শ্যামবাজার",
            downCount: json.downCount ?? DAILY_KITCHEN_MARKET.filter((i) => i.trend === "down").length,
            upCount: json.upCount ?? DAILY_KITCHEN_MARKET.filter((i) => i.trend === "up").length,
            tcbCount: json.tcbCount ?? DAILY_KITCHEN_MARKET.filter((i) => Boolean(i.tcbPrice)).length,
          });
        }
      }
    } catch (err) {
      console.warn("Failed to load /api/bajaar:", err);
    } finally {
      setIsRefreshing(false);
    }
  }, [todayInfo.formattedDateBn]);

  useEffect(() => {
    fetchLiveBajaar();
    const interval = setInterval(fetchLiveBajaar, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchLiveBajaar]);

  // Digital Bazar Bag / Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const categories = [
    { id: "all", label: "সব পণ্য" },
    { id: "সবজি", label: "🥬 শাকসবজি" },
    { id: "চাল ও খাদ্যশস্য", label: "🍚 চাল ও আটা" },
    { id: "পোল্ট্রি ও ডিম", label: "🥚 ডিম" },
    { id: "মাংস ও পোল্ট্রি", label: "🍗 মাংস ও মুরগি" },
    { id: "মাছ", label: "🐟 মাছ" },
    { id: "মসলা ও কন্দ", label: "🧅 পেঁয়াজ ও মসলা" },
    { id: "ভোজ্যতেল", label: "🛢️ ভোজ্যতেল" },
    { id: "ডাল", label: "🥣 ডাল" },
  ];

  const handleRefresh = () => {
    fetchLiveBajaar();
  };

  // Add / Remove from Cart
  const addToCart = (item: KitchenMarketItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => {
          if (c.item.id === id) {
            const nextQty = c.quantity + delta;
            return nextQty > 0 ? { ...c, quantity: nextQty } : null;
          }
          return c;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((c) => c.item.id !== id));
  };

  const clearCart = () => setCart([]);

  // Calculate Cart Totals
  const cartTotals = useMemo(() => {
    let retailTotal = 0;
    let wholesaleTotal = 0;
    for (const c of cart) {
      retailTotal += (c.item.retailPriceNum || 0) * c.quantity;
      wholesaleTotal += (c.item.wholesalePriceNum || 0) * c.quantity;
    }
    const savings = Math.max(0, retailTotal - wholesaleTotal);
    return { retailTotal, wholesaleTotal, savings };
  }, [cart]);

  // Copy grocery list
  const handleCopyList = () => {
    if (cart.length === 0) return;
    let text = `🛒 আমার বাজারের ফর্দ (${todayInfo.formattedDateBn}):\n`;
    cart.forEach((c, idx) => {
      text += `${idx + 1}. ${c.item.nameBn} - ${c.quantity} ${c.item.unitBn} (আনুমানিক ৳${(c.item.retailPriceNum || 0) * c.quantity})\n`;
    });
    text += `\nমোট আনুমানিক খরচ: ৳${toBnDigit(cartTotals.retailTotal)}\nপাইকারি আড়তে কিনলে সাশ্রয়: ৳${toBnDigit(cartTotals.savings)}\n\nউৎস: খুঁজে দেখো (khujedekho.vercel.app/bajaar)`;

    navigator.clipboard.writeText(text);
    setCopiedList(true);
    setTimeout(() => setCopiedList(false), 2000);
  };

  // Filter Items
  const filteredItems = useMemo(() => {
    return marketData.items.filter((item) => {
      // Category filter
      if (selectedCat !== "all" && item.categoryBn !== selectedCat) return false;

      // Trend filter
      if (trendFilter === "down" && item.trend !== "down") return false;
      if (trendFilter === "up" && item.trend !== "up") return false;
      if (trendFilter === "tcb" && !item.tcbPrice) return false;

      // Search filter
      if (search.trim()) {
        const q = search.toLowerCase();
        const match =
          item.nameBn.toLowerCase().includes(q) ||
          item.nameEn.toLowerCase().includes(q) ||
          item.categoryBn.toLowerCase().includes(q) ||
          (item.marketSourceBn && item.marketSourceBn.toLowerCase().includes(q));
        if (!match) return false;
      }
      return true;
    });
  }, [marketData.items, selectedCat, trendFilter, search]);

  // Metric counts
  const downCount = marketData.downCount;
  const upCount = marketData.upCount;
  const tcbCount = marketData.tcbCount;

  return (
    <div className="min-h-screen bg-zinc-50 pb-24 dark:bg-zinc-950 font-sans text-zinc-900 dark:text-zinc-100">
      {/* ========================================================================= */}
      {/* 1. TOP HEADER & LIVE REAL-TIME BADGE                                      */}
      {/* ========================================================================= */}
      <div className="border-b border-zinc-200/80 bg-white/95 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/95 sticky top-16 z-30 shadow-2xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 sm:py-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
            </Link>

            {/* Live Update Timestamp Pill */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-[11px] font-black text-emerald-700 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{marketData.updateNoticeBn}</span>
              </span>

              <button
                type="button"
                onClick={handleRefresh}
                title="রিফ্রেশ করুন"
                className={`p-1.5 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:text-emerald-600 transition-all cursor-pointer ${
                  isRefreshing ? "animate-spin" : ""
                }`}
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-700/20">
                <ShoppingCart className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight">
                  {lang === "bn"
                    ? "ঢাকার নিত্যপ্রয়োজনীয় পণ্যের কাঁচাবাজার দরদাম"
                    : "Dhaka Kitchen Market & Commodity Prices"}
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl">
                  কারওয়ান বাজার ও শ্যামবাজারের আজকের পাইকারি আড়ত দর, খুচরা বাজার ও টিসিবির সাশ্রয়ী মূল্যতালিকা।
                </p>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 flex items-center gap-2 pt-0.5">
                  <Calendar className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="font-bold text-zinc-700 dark:text-zinc-300">
                    {marketData.displayDateBn}
                  </span>
                  <span>• কৃষি বিপণন অধিদপ্তর ও টিসিবি লাইভ মনিটরিং</span>
                </div>
              </div>
            </div>

            {/* Quick Action: Gold/Forex Link + Cart Floating Drawer Trigger */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                href="/forex"
                className="inline-flex items-center gap-1.5 rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 text-amber-900 dark:text-amber-200 px-3.5 py-2.5 text-xs font-black transition-all shadow-2xs"
              >
                <span>🥇 স্বর্ণের দর ও রেমিট্যান্স</span>
              </Link>
              <button
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="relative inline-flex items-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 text-xs font-black transition-all shadow-md shadow-emerald-700/20 active:scale-95 cursor-pointer shrink-0"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>বাজারের ফর্দ ও বাজেট</span>
                {cart.length > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-zinc-950 text-[10px] font-black">
                    {cart.length}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* ======================================================================= */}
          {/* 2. REAL-TIME MARKET PULSE METRICS                                      */}
          {/* ======================================================================= */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
            <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/80 dark:border-zinc-800 dark:bg-zinc-850 p-2.5 text-left">
              <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 block">মোট ট্র্যাকড পণ্য</span>
              <span className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
                {toBnDigit(DAILY_KITCHEN_MARKET.length)} টি পণ্য
              </span>
            </div>

            <div
              onClick={() => setTrendFilter(trendFilter === "down" ? "all" : "down")}
              className={`rounded-2xl border p-2.5 text-left transition-all cursor-pointer ${
                trendFilter === "down"
                  ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40"
                  : "border-emerald-200/80 bg-emerald-50/40 dark:border-emerald-900/50 dark:bg-emerald-950/20 hover:border-emerald-400"
              }`}
            >
              <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
                <TrendingDown className="h-3 w-3" /> দাম কমেছে
              </span>
              <span className="text-base sm:text-lg font-black text-emerald-700 dark:text-emerald-300">
                {toBnDigit(downCount)} টি (সবজি ও পেঁয়াজ)
              </span>
            </div>

            <div
              onClick={() => setTrendFilter(trendFilter === "up" ? "all" : "up")}
              className={`rounded-2xl border p-2.5 text-left transition-all cursor-pointer ${
                trendFilter === "up"
                  ? "border-rose-500 bg-rose-50 dark:bg-rose-950/40"
                  : "border-rose-200/80 bg-rose-50/40 dark:border-rose-900/50 dark:bg-rose-950/20 hover:border-rose-400"
              }`}
            >
              <span className="text-[10px] font-bold text-rose-800 dark:text-rose-300 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> দাম কিছুটা বেড়েছে
              </span>
              <span className="text-base sm:text-lg font-black text-rose-700 dark:text-rose-300">
                {toBnDigit(upCount)} টি (রসুন ও ব্রয়লার)
              </span>
            </div>

            <div
              onClick={() => setTrendFilter(trendFilter === "tcb" ? "all" : "tcb")}
              className={`rounded-2xl border p-2.5 text-left transition-all cursor-pointer ${
                trendFilter === "tcb"
                  ? "border-amber-500 bg-amber-50 dark:bg-amber-950/40"
                  : "border-amber-200/80 bg-amber-50/40 dark:border-amber-900/50 dark:bg-amber-950/20 hover:border-amber-400"
              }`}
            >
              <span className="text-[10px] font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1">
                <Tag className="h-3 w-3" /> টিসিবি ভর্তুকি পণ্য
              </span>
              <span className="text-base sm:text-lg font-black text-amber-700 dark:text-amber-300">
                {toBnDigit(tcbCount)} টি পণ্য
              </span>
            </div>
          </div>

          {/* ======================================================================= */}
          {/* 3. SEARCH & CATEGORY FILTERS                                           */}
          {/* ======================================================================= */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="চাল, পেঁয়াজ, ডিম, আলু, মুরগি বা মাছ খুঁজুন..."
                className="w-full rounded-2xl border border-zinc-200/90 bg-zinc-50 py-2.5 pl-10 pr-10 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden focus:border-emerald-500"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-2.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 text-xs font-bold cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            {/* View Mode Toggle: Grid / List */}
            <div className="flex items-center gap-1 self-end sm:self-center">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
                title="গ্রিড কার্ড ভিউ"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  viewMode === "list"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
                title="তালিকা ও টেবিল ভিউ"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Category Chips Carousel */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full scrollbar-none pb-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCat === cat.id
                    ? "bg-emerald-600 text-white shadow-xs scale-102"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* ========================================================================= */}
        {/* 4. PRODUCT CARDS (GRID VIEW / LIST VIEW)                                 */}
        {/* ========================================================================= */}
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl border border-zinc-200 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900 space-y-3">
            <span className="text-3xl">🔍</span>
            <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-200">
              কোনো নিত্যপণ্য খুঁজে পাওয়া যায়নি
            </h3>
            <p className="text-xs text-zinc-500">
              অনুসন্ধানের বানান চেক করুন অথবা ক্যাটাগরি পরিবর্তন করে আবার চেষ্টা করুন।
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedCat("all");
                setTrendFilter("all");
              }}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors"
            >
              সকল পণ্য দেখুন
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group rounded-3xl border border-zinc-200/90 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900 flex flex-col justify-between overflow-hidden hover:border-emerald-500/60 hover:shadow-md transition-all duration-300 p-4"
              >
                <div>
                  {/* Top Header: Compact Single Thumbnail & Product Title / Badges */}
                  <div className="flex items-start gap-3.5">
                    {/* Compact Single Product Image Thumbnail */}
                    <div className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-2xl overflow-hidden shrink-0 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700/80 shadow-xs group-hover:shadow-md transition-all">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageUrl}
                        alt={item.nameBn}
                        loading="lazy"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80&auto=format";
                        }}
                        className="h-full w-full object-cover group-hover:scale-108 transition-transform duration-500"
                      />
                      <div className="absolute bottom-1 right-1 bg-black/70 backdrop-blur-xs text-[9px] text-white px-1.5 py-0.5 rounded-md font-bold tracking-tight">
                        {item.unitBn}
                      </div>
                    </div>

                    {/* Metadata beside thumbnail */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 flex-wrap">
                        <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-[10px] font-black border border-zinc-200/60 dark:border-zinc-700/60">
                          {item.categoryBn}
                        </span>

                        {item.trend === "down" ? (
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-black text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                            <TrendingDown className="h-3 w-3 text-emerald-500" />
                            {item.trendAmountBn || "কমেছে"}
                          </span>
                        ) : item.trend === "up" ? (
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-black text-rose-700 bg-rose-50 dark:text-rose-300 dark:bg-rose-950/80 px-2 py-0.5 rounded-full border border-rose-200 dark:border-rose-800">
                            <TrendingUp className="h-3 w-3 text-rose-500" />
                            {item.trendAmountBn || "বেড়েছে"}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-black text-zinc-600 bg-zinc-100 dark:text-zinc-400 dark:bg-zinc-800/80 px-2 py-0.5 rounded-full">
                            <Minus className="h-3 w-3" />
                            অপরিবর্তিত
                          </span>
                        )}
                      </div>

                      <h3 className="mt-1.5 text-base font-black text-zinc-900 dark:text-zinc-100 leading-snug truncate" title={item.nameBn}>
                        {item.nameBn}
                      </h3>
                      <p className="text-[11px] text-zinc-400 font-medium truncate">
                        {item.nameEn}
                      </p>

                      {item.tcbPrice && (
                        <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-900 dark:text-amber-300 text-[10px] font-black">
                          <Tag className="h-2.5 w-2.5 text-amber-600 dark:text-amber-400 shrink-0" />
                          <span>টিসিবি: {item.tcbPrice}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Price Comparison Block */}
                  <div className="mt-3.5 p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-100 dark:border-zinc-800 grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 block">
                        খুচরা বাজার দর
                      </span>
                      <span className="text-lg font-black text-emerald-700 dark:text-emerald-400 font-mono">
                        {item.retailPrice}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 block">
                        পাইকারি আড়ত দর
                      </span>
                      <span className="text-sm font-black text-zinc-700 dark:text-zinc-300 font-mono">
                        {item.wholesalePrice}
                      </span>
                    </div>
                  </div>

                  {/* Market Note */}
                  <div className="mt-2 text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed bg-zinc-100/60 dark:bg-zinc-850 p-2 rounded-xl border border-zinc-200/50 dark:border-zinc-800">
                    💡 {item.trendNoteBn}
                  </div>
                </div>

                {/* Source & Add to List Button */}
                <div className="mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
                  <span className="text-[10px] text-zinc-400 truncate max-w-[130px]" title={item.marketSourceBn}>
                    📍 {item.marketSourceBn || "কারওয়ান বাজার"}
                  </span>

                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 dark:text-emerald-300 text-xs font-bold transition-all cursor-pointer active:scale-95"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>ফর্দ-এ যোগ</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* LIST / TABLE VIEW */
          <div className="rounded-3xl border border-zinc-200 bg-white overflow-hidden shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-100/80 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-700">
                  <tr>
                    <th className="p-3.5 font-black">পণ্য ও ছবি</th>
                    <th className="p-3.5 font-black">ক্যাটাগরি</th>
                    <th className="p-3.5 font-black">একক</th>
                    <th className="p-3.5 font-black text-right">খুচরা দর</th>
                    <th className="p-3.5 font-black text-right">পাইকারি দর</th>
                    <th className="p-3.5 font-black text-center">টিসিবি দর</th>
                    <th className="p-3.5 font-black text-center">বাজার ট্রেন্ড</th>
                    <th className="p-3.5 font-black text-right">অ্যাকশন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {filteredItems.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-zinc-50 dark:hover:bg-zinc-850/60 transition-colors"
                    >
                      <td className="p-3.5">
                        <div className="flex items-center gap-2.5">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.imageUrl}
                            alt={item.nameBn}
                            className="h-10 w-10 rounded-xl object-cover shrink-0"
                          />
                          <div>
                            <span className="font-black text-zinc-900 dark:text-zinc-100 block">
                              {item.nameBn}
                            </span>
                            <span className="text-[10px] text-zinc-400">
                              {item.nameEn}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="p-3.5">
                        <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-[10px] font-bold">
                          {item.categoryBn}
                        </span>
                      </td>
                      <td className="p-3.5 font-bold text-zinc-600 dark:text-zinc-400">
                        {item.unitBn}
                      </td>
                      <td className="p-3.5 text-right font-black text-emerald-600 dark:text-emerald-400 font-mono text-sm">
                        {item.retailPrice}
                      </td>
                      <td className="p-3.5 text-right font-black text-zinc-700 dark:text-zinc-300 font-mono">
                        {item.wholesalePrice}
                      </td>
                      <td className="p-3.5 text-center">
                        {item.tcbPrice ? (
                          <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-300 font-black text-[10px]">
                            {item.tcbPrice}
                          </span>
                        ) : (
                          <span className="text-zinc-400">-</span>
                        )}
                      </td>
                      <td className="p-3.5 text-center">
                        {item.trend === "down" ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                            <TrendingDown className="h-3 w-3" />
                            {item.trendAmountBn || "কমেছে"}
                          </span>
                        ) : item.trend === "up" ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-600">
                            <TrendingUp className="h-3 w-3" />
                            {item.trendAmountBn || "বেড়েছে"}
                          </span>
                        ) : (
                          <span className="text-zinc-400">➖ স্বাভাবিক</span>
                        )}
                      </td>
                      <td className="p-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => addToCart(item)}
                          className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-bold text-[11px] cursor-pointer"
                        >
                          + যোগ
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 5. INTERACTIVE BAZAR BUDGET CALCULATOR (MODAL / EXPANDABLE DRAWER)        */}
        {/* ========================================================================= */}
        {isCartOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-xl rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                    <ShoppingCart className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                      বাজারের ফর্দ ও বাজেট ক্যালকুলেটর
                    </h3>
                    <p className="text-[11px] text-zinc-500">
                      আপনার নির্বাচিত পণ্যের আনুমানিক খুচরা ও পাইকারি খরচ
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Cart Items List */}
              {cart.length === 0 ? (
                <div className="py-8 text-center space-y-2 text-zinc-400">
                  <ShoppingCart className="h-8 w-8 mx-auto stroke-1" />
                  <p className="text-xs font-bold">আপনার ফর্দে এখনো কোনো পণ্য যোগ করেননি</p>
                  <p className="text-[10px]">
                    উপরে যেকোনো পণ্যের পাশে &ldquo;+ ফর্দ-এ যোগ&rdquo; বাটনে ট্যাপ করুন।
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="divide-y divide-zinc-100 dark:divide-zinc-800 max-h-60 overflow-y-auto pr-1">
                    {cart.map((c) => (
                      <div
                        key={c.item.id}
                        className="py-2.5 flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={c.item.imageUrl}
                            alt={c.item.nameBn}
                            className="h-9 w-9 rounded-lg object-cover shrink-0"
                          />
                          <div className="truncate">
                            <span className="font-black text-xs block text-zinc-900 dark:text-zinc-100 truncate">
                              {c.item.nameBn}
                            </span>
                            <span className="text-[10px] text-zinc-400">
                              একক: {c.item.retailPrice}
                            </span>
                          </div>
                        </div>

                        {/* Quantity Counter */}
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(c.item.id, -1)}
                            className="h-6 w-6 rounded-md bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-zinc-700 dark:text-zinc-300 font-bold text-xs"
                          >
                            -
                          </button>
                          <span className="text-xs font-black min-w-5 text-center">
                            {c.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(c.item.id, 1)}
                            className="h-6 w-6 rounded-md bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-zinc-700 dark:text-zinc-300 font-bold text-xs"
                          >
                            +
                          </button>
                          <button
                            type="button"
                            onClick={() => removeFromCart(c.item.id)}
                            className="p-1 text-zinc-400 hover:text-rose-500"
                            title="মুছে ফেলুন"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bill Breakdown Box */}
                  <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-800 space-y-2 text-xs">
                    <div className="flex justify-between text-zinc-600 dark:text-zinc-300">
                      <span>আনুমানিক সাধারণ খুচরা খরচ:</span>
                      <span className="font-bold font-mono">
                        ৳{toBnDigit(cartTotals.retailTotal)}
                      </span>
                    </div>
                    <div className="flex justify-between text-zinc-600 dark:text-zinc-300">
                      <span>কারওয়ান বাজার পাইকারি আড়ত খরচ:</span>
                      <span className="font-bold font-mono text-emerald-600">
                        ৳{toBnDigit(cartTotals.wholesaleTotal)}
                      </span>
                    </div>
                    <div className="border-t border-zinc-200 dark:border-zinc-700 pt-2 flex justify-between text-emerald-600 dark:text-emerald-400 font-black text-sm">
                      <span>আড়তে কিনলে সম্ভাব্য সাশ্রয়:</span>
                      <span className="font-mono">
                        ৳{toBnDigit(cartTotals.savings)}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between gap-2 pt-2">
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-xs text-rose-600 hover:underline font-bold"
                    >
                      সব মুছুন
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyList}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs transition-colors shadow-md cursor-pointer"
                    >
                      {copiedList ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>ফর্দ কপি হয়েছে!</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="h-4 w-4" />
                          <span>ফর্দ কপি / শেয়ার করুন</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 6. WHOLESALE MARKETS DIRECTORY & SHOPPING TIMINGS                         */}
        {/* ========================================================================= */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Store className="h-5 w-5 text-emerald-600" />
              <span>ঢাকার প্রধান পাইকারি আড়ত ও সবচেয়ে সাশ্রয়ী সময়সূচি</span>
            </h3>
            <span className="text-[10px] text-emerald-700 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-full font-bold">
              আড়তের লাইভ গাইড
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-zinc-600 dark:text-zinc-300">
            {/* Karwan Bazar */}
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-black text-zinc-900 dark:text-zinc-100 text-sm flex items-center gap-1">
                  <span>🥦</span> কারওয়ান বাজার
                </h4>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                  সবজি ও মাছ
                </span>
              </div>
              <p className="leading-relaxed">
                দেশের বৃহত্তম পাইকারি কাঁচাবাজার। ট্রাক থেকে নামানো টাটকা সবজি কেনার সবচেয়ে সুলভ সময় <strong>রাত ১২:০০ থেকে ভোর ৫:৩০ টা</strong> পর্যন্ত।
              </p>
              <div className="text-[11px] text-zinc-500 font-bold">
                📍 পান্থপথ ও কাওরান বাজার মোড়
              </div>
            </div>

            {/* Shyambazar */}
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-black text-zinc-900 dark:text-zinc-100 text-sm flex items-center gap-1">
                  <span>🧅</span> শ্যামবাজার (বুড়িগঙ্গা তীর)
                </h4>
                <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded">
                  পেঁয়াজ, রসুন ও আলু
                </span>
              </div>
              <p className="leading-relaxed">
                পেঁয়াজ, রসুন, আদা ও আলুর শীর্ষ মোকাম। সারা দেশের পাইকারি দর এখান থেকেই নির্ধারিত হয়। সেরা সময় <strong>ভোর ৪:০০ থেকে সকাল ৯:০০ টা</strong>।
              </p>
              <div className="text-[11px] text-zinc-500 font-bold">
                📍 সদরঘাট সংলগ্ন, পুরান ঢাকা
              </div>
            </div>

            {/* Kaptan Bazar & Badamtali */}
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-black text-zinc-900 dark:text-zinc-100 text-sm flex items-center gap-1">
                  <span>🥚</span> কাপ্তান বাজার ও তেজগাঁও
                </h4>
                <span className="text-[10px] bg-purple-100 text-purple-800 font-bold px-1.5 py-0.5 rounded">
                  ডিম ও পোল্ট্রি
                </span>
              </div>
              <p className="leading-relaxed">
                ডিম ও মুরগির পাইকারি আড়ত। ফার্ম ও খামারের সরাসরি রেট পাওয়া যায় গভীর রাত থেকে ভোর পর্যন্ত।
              </p>
              <div className="text-[11px] text-zinc-500 font-bold">
                📍 গুলিস্তান সংলগ্ন কাপ্তান বাজার ও তেজগাঁও রেললাইন
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 7. CONSUMER RIGHTS HELPLINE & FAIR PRICE STRIP                            */}
        {/* ========================================================================= */}
        <div className="rounded-3xl border border-rose-200/80 bg-rose-50/50 p-5 dark:border-rose-900/40 dark:bg-rose-950/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-xs">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                অতিরিক্ত দাম বা কারসাজিতে অভিযোগ করুন (ভোক্তা অধিকার সংরক্ষণ অধিদপ্তর)
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                কোনো ব্যবসায়ী নির্ধারিত মূল্যের চেয়ে বেশি নিলে সরাসরি সরকারি টোল-ফ্রি হেল্পলাইনে জানান।
              </p>
            </div>
          </div>

          <a
            href="tel:16121"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-black shadow-md shadow-rose-600/20 shrink-0 transition-colors"
          >
            <PhoneCall className="h-4 w-4" />
            <span>অভিযোগ হটলাইন: ১৬১২১</span>
          </a>
        </div>
      </main>
    </div>
  );
}
