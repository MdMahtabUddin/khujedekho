// app/bajaar/page.tsx - Modern International Standard Kitchen Market & Commodity Exchange Hub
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
  ChevronRight,
  Printer,
  Copy,
  ExternalLink,
  Scale,
  Award,
  DollarSign,
  X,
} from "lucide-react";

interface CartItem {
  item: KitchenMarketItem;
  quantity: number;
}

// Per-item update date in Bengali. Static/initial items have no real date
// (their lastUpdated is a label, not a timestamp) — say so honestly.
function formatItemDateBn(lastUpdated?: string): string {
  const t = lastUpdated ? Date.parse(lastUpdated) : NaN;
  if (isNaN(t)) return "হালনাগাদের তারিখ জানা নেই";
  return `হালনাগাদ: ${new Date(t).toLocaleDateString("bn-BD", {
    timeZone: "Asia/Dhaka",
    day: "numeric",
    month: "long",
    year: "numeric",
  })}`;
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
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Dynamic Market Payload from /api/bajaar
  const [marketData, setMarketData] = useState<{
    items: KitchenMarketItem[];
    displayDateBn: string;
    updateNoticeBn: string;
    isLive: boolean;
    dataAsOfBn: string | null;
    downCount: number;
    upCount: number;
    tcbCount: number;
  }>({
    // Initial hardcoded list: a collected reference list, NOT today's live rate.
    items: DAILY_KITCHEN_MARKET,
    displayDateBn: todayInfo.formattedDateBn,
    updateNoticeBn: "সংগৃহীত তালিকা লোড হচ্ছে • কিছু পণ্যের দাম পুরনো হতে পারে",
    isLive: false,
    dataAsOfBn: null,
    downCount: DAILY_KITCHEN_MARKET.filter((i) => i.trend === "down").length,
    upCount: DAILY_KITCHEN_MARKET.filter((i) => i.trend === "up").length,
    tcbCount: DAILY_KITCHEN_MARKET.filter((i) => Boolean(i.tcbPrice)).length,
  });

  const fetchLiveBajaar = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch("/api/bajaar?_t=" + Date.now(), { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.items) {
          setMarketData({
            items: json.items,
            displayDateBn: json.displayDateBn || todayInfo.formattedDateBn,
            updateNoticeBn:
              json.updateNoticeBn ||
              "সংগৃহীত তালিকা • কিছু পণ্যের দাম পুরনো হতে পারে",
            isLive: Boolean(json.isLive),
            dataAsOfBn: json.dataAsOfBn || null,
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
    const interval = setInterval(fetchLiveBajaar, 60 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchLiveBajaar]);

  // Load / Save Cart from LocalStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("kholaache_bajaar_cart");
      if (saved) {
        setCart(JSON.parse(saved));
      }
    } catch (e) {
      console.warn(e);
    }
  }, []);

  const saveCartToStorage = (nextCart: CartItem[]) => {
    setCart(nextCart);
    try {
      localStorage.setItem("kholaache_bajaar_cart", JSON.stringify(nextCart));
    } catch (e) {
      console.warn(e);
    }
  };

  // Cart Operations
  const addToCart = (item: KitchenMarketItem) => {
    const existing = cart.find((c) => c.item.id === item.id);
    let updated: CartItem[];
    if (existing) {
      updated = cart.map((c) =>
        c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
      );
    } else {
      updated = [...cart, { item, quantity: 1 }];
    }
    saveCartToStorage(updated);
    setIsCartOpen(true);
  };

  const updateCartQuantity = (id: string, delta: number) => {
    const updated = cart
      .map((c) => {
        if (c.item.id === id) {
          const nextQty = c.quantity + delta;
          return nextQty > 0 ? { ...c, quantity: nextQty } : null;
        }
        return c;
      })
      .filter(Boolean) as CartItem[];
    saveCartToStorage(updated);
  };

  const removeFromCart = (id: string) => {
    const updated = cart.filter((c) => c.item.id !== id);
    saveCartToStorage(updated);
  };

  const clearCart = () => {
    saveCartToStorage([]);
  };

  // Cart Totals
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
    let text = `🛒 আমার কাঁচাবাজারের ফর্দ ও বাজেট (${marketData.displayDateBn}):\n\n`;
    cart.forEach((c, idx) => {
      text += `${idx + 1}. ${c.item.nameBn} — ${toBnDigit(c.quantity)} ${c.item.unitBn} (আনুমানিক ৳${toBnDigit((c.item.retailPriceNum || 0) * c.quantity)})\n`;
    });
    text += `\n--------------------------------\n`;
    text += `মোট খুচরা বাজার বাজেট: ৳${toBnDigit(cartTotals.retailTotal)}\n`;
    text += `পাইকারি আড়তে কিনলে আনুমানিক সাশ্রয়: ৳${toBnDigit(cartTotals.savings)}\n\n`;
    text += `উৎস: খুঁজে দেখো (khujedekho.xyz/bajaar)`;

    navigator.clipboard.writeText(text);
    setCopiedList(true);
    setTimeout(() => setCopiedList(false), 2500);
  };

  // Categories aligned with LivePrice.live & Kitchen Market
  const CATEGORIES = [
    { id: "all", labelBn: "সব পণ্য", emoji: "🛒" },
    { id: "শাকসবজি", labelBn: "শাকসবজি", emoji: "🥦" },
    { id: "মাছ", labelBn: "মাছ", emoji: "🐟" },
    { id: "মাংস", labelBn: "মাংস", emoji: "🥩" },
    { id: "ডিম", labelBn: "ডিম", emoji: "🥚" },
    { id: "চাল ডাল ও তেল", labelBn: "চাল, ডাল ও মুদি", emoji: "🍚" },
    { id: "মসলা ও পেঁয়াজ", labelBn: "মসলা ও পেঁয়াজ", emoji: "🧅" },
    { id: "ফলমূল", labelBn: "ফলমূল", emoji: "🍎" },
  ];

  // Filter Items
  const filteredItems = useMemo(() => {
    return marketData.items.filter((item) => {
      const cat = (item.categoryBn || "").toLowerCase();
      const name = `${item.nameBn || ""} ${item.nameEn || ""}`.toLowerCase();
      if (
        cat === "জ্বালানি" ||
        name.includes("এলপিজি") ||
        name.includes("সিলিন্ডার") ||
        name.includes("lpg") ||
        name.includes("cylinder")
      ) {
        return false;
      }

      if (selectedCat !== "all") {
        if (selectedCat === "শাকসবজি") {
          if (item.categoryBn !== "শাকসবজি" && item.categoryBn !== "সবজি") return false;
        } else if (selectedCat === "মাছ") {
          if (item.categoryBn !== "মাছ") return false;
        } else if (selectedCat === "মাংস") {
          if (item.categoryBn !== "মাংস") return false;
        } else if (selectedCat === "ডিম") {
          if (item.categoryBn !== "ডিম") return false;
        } else if (selectedCat === "চাল ডাল ও তেল") {
          if (item.categoryBn !== "চাল" && item.categoryBn !== "মুদি") return false;
        } else if (selectedCat === "মসলা ও পেঁয়াজ") {
          if (item.categoryBn !== "মসলা" && item.categoryBn !== "মসলা ও পেঁয়াজ") return false;
        } else if (selectedCat === "ফলমূল") {
          if (item.categoryBn !== "ফলমূল" && item.categoryBn !== "ফল") return false;
        } else if (item.categoryBn !== selectedCat) {
          return false;
        }
      }

      if (trendFilter === "down" && item.trend !== "down") return false;
      if (trendFilter === "up" && item.trend !== "up") return false;
      if (trendFilter === "tcb" && !item.tcbPrice) return false;

      if (search.trim()) {
        const q = search.toLowerCase();
        const matchNameBn = item.nameBn?.toLowerCase().includes(q);
        const matchNameEn = item.nameEn?.toLowerCase().includes(q);
        const matchCat = item.categoryBn?.toLowerCase().includes(q);
        if (!matchNameBn && !matchNameEn && !matchCat) return false;
      }
      return true;
    });
  }, [marketData.items, selectedCat, trendFilter, search]);

  // Featured marquee highlights dynamically sourced from live products
  const MARQUEE_HIGHLIGHTS = useMemo(() => {
    if (marketData.items && marketData.items.length > 0) {
      const keySlugs = ["আলু", "পেঁয়াজ", "ডিম", "মুরগি", "তেল", "চিনি", "রুই", "মরিচ", "গ্যাস", "চাল"];
      const matched = marketData.items.filter((item) =>
        keySlugs.some((k) => item.nameBn.includes(k))
      );
      if (matched.length >= 5) {
        return matched.slice(0, 10).map((it) => ({
          name: it.nameBn,
          price: `${it.retailPrice} /${it.unitBn}`,
          change: it.trendAmountBn || "স্থিতিশীল",
          trend: it.trend,
        }));
      }
    }
    return [
      { name: "আলু (গোল)", price: "৫৫ ৳/কেজি", change: "-৳৫ কমলো", trend: "down" },
      { name: "দেশি পেঁয়াজ", price: "১১০ ৳/কেজি", change: "-৳১০ কমলো", trend: "down" },
      { name: "ফার্মের ডিম", price: "১৪৫ ৳/ডজন", change: "+৳৫ বাড়লো", trend: "up" },
      { name: "ব্রয়লার মুরগি", price: "১৭৫ ৳/কেজি", change: "+৳১০ বাড়লো", trend: "up" },
      { name: "সয়াবিন তেল", price: "১৬৭ ৳/লি.", change: "স্থিতিশীল", trend: "stable" },
      { name: "টিসিবি চিনি", price: "১০০ ৳/কেজি", change: "সাশ্রয়ী ভর্তুকি", trend: "down" },
      { name: "রুই মাছ (মাঝারি)", price: "৩২০ ৳/কেজি", change: "স্থিতিশীল", trend: "stable" },
      { name: "কাঁচামরিচ", price: "১৪০ ৳/কেজি", change: "-৳২০ কমলো", trend: "down" },
    ];
  }, [marketData.items]);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors">
      {/* ========================================================================= */}
      {/* 1. TOP LIVE COMMODITY STREAM TICKER (BLOOMBERG STYLE)                    */}
      {/* ========================================================================= */}
      <section className="border-b border-emerald-200/70 dark:border-zinc-800 bg-emerald-950 text-emerald-100 text-[11px] overflow-hidden py-1.5 shadow-xs">
        <div className="mx-auto max-w-7xl px-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
            <span className="font-black text-white uppercase tracking-wider text-[10px]">
              {marketData.isLive ? "সাম্প্রতিক বাজারদর" : "সংগৃহীত বাজারদর"}
            </span>
            <span className="text-emerald-500 hidden sm:inline">•</span>
            <span className="text-emerald-300 font-bold hidden sm:inline">
              {marketData.dataAsOfBn
                ? `সর্বশেষ হালনাগাদ: ${marketData.dataAsOfBn} (liveprice.live)`
                : "উৎস: liveprice.live • কিছু পণ্যের দাম পুরনো হতে পারে"}
            </span>
          </div>

          <div className="flex items-center gap-4 overflow-x-auto no-scrollbar whitespace-nowrap text-xs font-semibold py-0.5">
            {MARQUEE_HIGHLIGHTS.map((item, idx) => (
              <div key={idx} className="flex items-center gap-1.5 shrink-0 px-2 py-0.5 rounded-lg bg-emerald-900/60 border border-emerald-800/80">
                <span className="text-zinc-200 font-medium">{item.name}:</span>
                <span className="font-mono font-bold text-white">{item.price}</span>
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                    item.trend === "down"
                      ? "bg-emerald-500/20 text-emerald-300"
                      : item.trend === "up"
                      ? "bg-rose-500/20 text-rose-300"
                      : "bg-zinc-700/50 text-zinc-300"
                  }`}
                >
                  {item.change}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. HERO SECTION & MARKET INTELLIGENCE HEADER                              */}
      {/* ========================================================================= */}
      <section className="border-b border-zinc-200 dark:border-zinc-800 bg-gradient-to-b from-emerald-500/10 via-emerald-500/5 to-transparent pt-6 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              <Link href="/" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                হোম
              </Link>
              <span>/</span>
              <span className="text-emerald-700 dark:text-emerald-300 font-bold">কাঁচাবাজার ও নিত্যপণ্য দরদাম</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-500 flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-emerald-600" />
                <span>{marketData.dataAsOfBn ? `সর্বশেষ হালনাগাদ: ${marketData.dataAsOfBn}` : "সংগৃহীত তালিকা"}</span>
              </span>
              <button
                type="button"
                onClick={fetchLiveBajaar}
                disabled={isRefreshing}
                className="p-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-zinc-100 text-zinc-600 dark:text-zinc-300 transition-all cursor-pointer disabled:opacity-50"
                title="রিফ্রেশ করুন"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="p-2.5 rounded-2xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xl border border-emerald-500/20">
                  🛒
                </span>
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-950 dark:text-white">
                  ঢাকার কাঁচাবাজার ও নিত্যপ্রয়োজনীয় পণ্যের বাজারদর
                </h1>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950 border border-emerald-300/80 dark:border-emerald-800 px-3 py-1 text-xs font-black text-emerald-800 dark:text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{marketData.isLive ? "সাম্প্রতিক দর (liveprice.live)" : "সংগৃহীত দর • তারিখ দেখুন"}</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
                liveprice.live থেকে সংগৃহীত পাইকারি ও খুচরা বাজারদর (প্রতিটি পণ্যের হালনাগাদের তারিখসহ — কিছু পণ্যের দাম পুরনো হতে পারে), টিসিবির ভর্তুকি মূল্যের তালিকা এবং ডিজিটাল বাজারের ফর্দ ও বাজেট ক্যালকুলেটর।
              </p>
              <p className="text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                {marketData.updateNoticeBn}
              </p>
            </div>

            {/* Bazar Bag / Cart Floating Drawer Trigger */}
            <div className="shrink-0 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative inline-flex items-center gap-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 text-xs sm:text-sm font-black transition-all shadow-md shadow-emerald-700/25 active:scale-95 cursor-pointer"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>বাজারের ফর্দ ও বাজেট প্ল্যানার</span>
                {cart.length > 0 && (
                  <span className="flex h-5 min-w-[20px] px-1.5 items-center justify-center rounded-full bg-amber-400 text-zinc-950 text-[10px] font-black">
                    {cart.length}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* ======================================================================= */}
          {/* 3. KEY METRICS CARDS (INTERNATIONAL COMMODITY KPI CARDS)                */}
          {/* ======================================================================= */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 p-4 space-y-1">
              <span className="text-[10px] font-bold text-zinc-400 block uppercase tracking-wider">
                মোট ট্র্যাকড নিত্যপণ্য
              </span>
              <div className="font-mono text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
                {toBnDigit(marketData.items.length)} টি আইটেম
              </div>
              <span className="text-[10px] text-zinc-500 block">দৈনিক ৭টি ক্যাটাগরি বিশ্লেষণ</span>
            </div>

            <div
              onClick={() => setTrendFilter(trendFilter === "down" ? "all" : "down")}
              className={`rounded-2xl border p-4 space-y-1 transition-all cursor-pointer ${
                trendFilter === "down"
                  ? "border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 shadow-sm ring-2 ring-emerald-500/20"
                  : "border-emerald-200 dark:border-emerald-950 bg-white/90 dark:bg-zinc-900/90 hover:border-emerald-400"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 block uppercase tracking-wider">
                  দাম কমেছে (ক্রেতাবান্ধব)
                </span>
                <TrendingDown className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="font-mono text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400">
                {toBnDigit(marketData.downCount)} টি পণ্য
              </div>
              <span className="text-[10px] text-emerald-700 dark:text-emerald-400 block">
                শাকসবজি, আলু ও পেঁয়াজে স্বস্তি
              </span>
            </div>

            <div
              onClick={() => setTrendFilter(trendFilter === "up" ? "all" : "up")}
              className={`rounded-2xl border p-4 space-y-1 transition-all cursor-pointer ${
                trendFilter === "up"
                  ? "border-rose-500 bg-rose-50/80 dark:bg-rose-950/40 shadow-sm ring-2 ring-rose-500/20"
                  : "border-rose-200 dark:border-rose-950 bg-white/90 dark:bg-zinc-900/90 hover:border-rose-400"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-rose-800 dark:text-rose-300 block uppercase tracking-wider">
                  দাম কিছুটা চড়া
                </span>
                <TrendingUp className="h-4 w-4 text-rose-600" />
              </div>
              <div className="font-mono text-xl sm:text-2xl font-black text-rose-600 dark:text-rose-400">
                {toBnDigit(marketData.upCount)} টি পণ্য
              </div>
              <span className="text-[10px] text-rose-700 dark:text-rose-400 block">
                রসুন ও মুরগির বাজারে কিছুটা চাপ
              </span>
            </div>

            <div
              onClick={() => setTrendFilter(trendFilter === "tcb" ? "all" : "tcb")}
              className={`rounded-2xl border p-4 space-y-1 transition-all cursor-pointer ${
                trendFilter === "tcb"
                  ? "border-amber-500 bg-amber-50/80 dark:bg-amber-950/40 shadow-sm ring-2 ring-amber-500/20"
                  : "border-amber-200 dark:border-amber-950 bg-white/90 dark:bg-zinc-900/90 hover:border-amber-400"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-amber-800 dark:text-amber-300 block uppercase tracking-wider">
                  টিসিবি সাশ্রয়ী সহায়তা
                </span>
                <Truck className="h-4 w-4 text-amber-600" />
              </div>
              <div className="font-mono text-xl sm:text-2xl font-black text-amber-600 dark:text-amber-400">
                {toBnDigit(marketData.tcbCount)} টি পণ্য
              </div>
              <span className="text-[10px] text-amber-700 dark:text-amber-400 block">
                ভর্তুকি মূল্যে খোলা ট্রাকে বিক্রি
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. SEARCH, CATEGORY PILLS & VIEW CONTROLS                                 */}
      {/* ========================================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="পণ্য বা শাকসবজির নাম দিয়ে খুঁজুন (যেমন: আলু, পেঁয়াজ, ডিম)..."
              className="w-full rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 pl-10 pr-9 py-2.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <div className="inline-flex rounded-xl bg-zinc-200/70 dark:bg-zinc-800 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-xs font-bold"
                    : "text-zinc-500 hover:text-zinc-900"
                }`}
                title="গ্রিড ভিউ"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === "list"
                    ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-xs font-bold"
                    : "text-zinc-500 hover:text-zinc-900"
                }`}
                title="লিস্ট ভিউ"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Pills Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20 scale-[1.02]"
                    : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.labelBn}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. PRODUCT CATALOG DISPLAY (GRID OR LIST)                                 */}
      {/* ========================================================================= */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-12 text-center space-y-3">
            <Store className="h-10 w-10 text-zinc-400 mx-auto" />
            <h3 className="text-base font-black text-zinc-900 dark:text-white">
              কোনো নিত্যপণ্য খুঁজে পাওয়া যায়নি
            </h3>
            <p className="text-xs text-zinc-500 max-w-md mx-auto">
              অন্য কোনো নাম দিয়ে সার্চ করুন অথবা ফিল্টার পরিবর্তন করে সব পণ্য প্রদর্শন করুন।
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCat("all");
                setTrendFilter("all");
              }}
              className="inline-flex px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold shadow-xs hover:bg-emerald-700"
            >
              ফিল্টার রিসেট করুন
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredItems.map((item) => {
              const inCart = cart.find((c) => c.item.id === item.id);
              const isDown = item.trend === "down";
              const isUp = item.trend === "up";

              return (
                <div
                  key={item.id}
                  className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 flex flex-col justify-between hover:border-emerald-300 dark:hover:border-emerald-800 hover:shadow-md transition-all group"
                >
                  <div className="space-y-3">
                    {/* Top Badges */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-full">
                        {item.categoryBn}
                      </span>

                      {/* Trend Badge */}
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-full ${
                          isDown
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                            : isUp
                            ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                            : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                        }`}
                      >
                        {isDown ? (
                          <TrendingDown className="h-3 w-3" />
                        ) : isUp ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <Minus className="h-3 w-3" />
                        )}
                        <span>{item.trendAmountBn || (isDown ? "দাম কমেছে" : isUp ? "দাম বেড়েছে" : "স্থিতিশীল")}</span>
                      </span>
                    </div>

                    {/* Product Image & Title Header */}
                    <div className="flex items-start gap-3">
                      {item.imageUrl ? (
                        <div className="relative h-14 w-14 shrink-0 rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-800">
                          <img
                            src={item.imageUrl}
                            alt={item.nameBn}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                            onError={(e) => {
                              // If image fails to load, gracefully hide container
                              (e.target as HTMLElement).parentElement?.classList.add("hidden");
                            }}
                          />
                        </div>
                      ) : (
                        <div className="h-14 w-14 shrink-0 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900/60 flex items-center justify-center text-xl">
                          🛒
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-black text-zinc-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                          {item.nameBn}
                        </h3>
                        <span className="text-[11px] text-zinc-400 font-medium line-clamp-1">
                          {item.nameEn}
                        </span>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-[9px] font-mono text-emerald-700 dark:text-emerald-400 font-bold">
                            {formatItemDateBn(item.lastUpdated)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Price Matrix Card */}
                    <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 space-y-2 border border-zinc-100 dark:border-zinc-800">
                      <div className="flex items-baseline justify-between">
                        <span className="text-[10px] font-bold text-zinc-500">খুচরা বাজারদর:</span>
                        <div className="text-right">
                          <span className="font-mono text-base font-black text-zinc-900 dark:text-white">
                            {item.retailPrice}
                          </span>
                          <span className="text-[10px] text-zinc-400 ml-1">/ {item.unitBn}</span>
                        </div>
                      </div>

                      <div className="flex items-baseline justify-between text-xs text-zinc-500 pt-1 border-t border-zinc-200/50 dark:border-zinc-700/50">
                        <span className="text-[10px]">পাইকারি আড়ত দর:</span>
                        <span className="font-mono font-bold text-zinc-700 dark:text-zinc-300 text-[11px]">
                          {item.wholesalePrice}
                        </span>
                      </div>

                      {/* TCB Subsidy Price (If Available) */}
                      {item.tcbPrice && (
                        <div className="flex items-center justify-between text-[11px] text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 px-2 py-1 rounded-xl font-bold">
                          <span className="flex items-center gap-1">
                            <Truck className="h-3 w-3 text-emerald-600" />
                            <span>টিসিবি খোলা ট্রাক:</span>
                          </span>
                          <span className="font-mono font-black">{item.tcbPrice}</span>
                        </div>
                      )}
                    </div>

                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug">
                      {item.trendNoteBn}
                    </p>
                  </div>

                  {/* Bottom Action: Stepper or Add to Cart Button */}
                  <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                    {inCart ? (
                      <div className="flex items-center justify-between bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-800 rounded-xl p-1">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, -1)}
                          className="h-7 w-7 rounded-lg bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 flex items-center justify-center font-bold shadow-xs hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                        >
                          -
                        </button>
                        <span className="font-mono font-black text-xs text-emerald-900 dark:text-emerald-200">
                          {toBnDigit(inCart.quantity)} {item.unitBn}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, 1)}
                          className="h-7 w-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold shadow-xs hover:bg-emerald-500 cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => addToCart(item)}
                        className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-emerald-600 hover:text-white text-zinc-800 dark:text-zinc-200 text-xs font-bold transition-all cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>ফর্দে যোগ করুন</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* LIST VIEW */
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-50 dark:bg-zinc-800/70 text-zinc-600 dark:text-zinc-400 font-bold border-b border-zinc-200 dark:border-zinc-800">
                  <tr>
                    <th className="py-3 px-4">পণ্যের নাম</th>
                    <th className="py-3 px-4">ক্যাটাগরি</th>
                    <th className="py-3 px-4 text-right">খুচরা বাজারদর</th>
                    <th className="py-3 px-4 text-right">পাইকারি আড়ত দর</th>
                    <th className="py-3 px-4 text-center">টিসিবি ট্রাক সেল</th>
                    <th className="py-3 px-4">দর পরিবর্তন অবস্থা</th>
                    <th className="py-3 px-4 text-right">ফর্দ অ্যাকশন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {filteredItems.map((item) => {
                    const inCart = cart.find((c) => c.item.id === item.id);
                    const isDown = item.trend === "down";
                    const isUp = item.trend === "up";

                    return (
                      <tr key={item.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                        <td className="py-3 px-4 font-black text-zinc-900 dark:text-white">
                          <div className="flex items-center gap-2.5">
                            {item.imageUrl ? (
                              <img
                                src={item.imageUrl}
                                alt={item.nameBn}
                                className="h-8 w-8 rounded-lg object-cover bg-zinc-100 dark:bg-zinc-800 shrink-0"
                                loading="lazy"
                                onError={(e) => {
                                  (e.target as HTMLElement).classList.add("hidden");
                                }}
                              />
                            ) : null}
                            <div className="min-w-0">
                              <span className="block truncate">{item.nameBn}</span>
                              <span className="text-[10px] text-zinc-400 block font-normal truncate">{item.nameEn}</span>
                              <span className="text-[10px] text-emerald-700 dark:text-emerald-400 block font-normal truncate">{formatItemDateBn(item.lastUpdated)}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-zinc-500">{item.categoryBn}</td>
                        <td className="py-3 px-4 font-mono font-black text-right text-zinc-900 dark:text-white">
                          {item.retailPrice} / {item.unitBn}
                        </td>
                        <td className="py-3 px-4 font-mono font-bold text-right text-zinc-600 dark:text-zinc-300">
                          {item.wholesalePrice}
                        </td>
                        <td className="py-3 px-4 text-center">
                          {item.tcbPrice ? (
                            <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full text-[10px]">
                              {item.tcbPrice}
                            </span>
                          ) : (
                            <span className="text-zinc-400">—</span>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-full ${
                              isDown
                                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                                : isUp
                                ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                                : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                            }`}
                          >
                            {isDown ? <TrendingDown className="h-3 w-3" /> : isUp ? <TrendingUp className="h-3 w-3" /> : <Minus className="h-3 w-3" />}
                            <span>{item.trendAmountBn || "স্থিতিশীল"}</span>
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          {inCart ? (
                            <div className="inline-flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-800 rounded-lg px-2 py-1 text-[11px] font-bold">
                              <span>{toBnDigit(inCart.quantity)} ফর্দে</span>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => addToCart(item)}
                              className="px-3 py-1 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-500 cursor-pointer"
                            >
                              + যোগ করুন
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 6. TCB FAIR PRICE TRUCK SALES POINTS GUIDE                                */}
        {/* ========================================================================= */}
        <section className="mt-12 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 space-y-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
              <Truck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
                টিসিবি খোলা ট্রাক সেল স্পট ও সাশ্রয়ী পণ্য প্রাপ্তির তথ্য
              </h3>
              <p className="text-xs text-zinc-500">
                ট্রেডিং কর্পোরেশন অব বাংলাদেশ (TCB)-এর ট্রাক সেলের সাধারণ তথ্য — স্পট ও সময় টিসিবির ঘোষণা অনুযায়ী পরিবর্তন হতে পারে, যাওয়ার আগে যাচাই করুন
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs">
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 space-y-1.5 border border-zinc-200/70 dark:border-zinc-700/70">
              <span className="font-black text-zinc-900 dark:text-white block">
                ১. প্রধান ট্রাক স্পটসমূহ
              </span>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                জাতীয় প্রেসক্লাব, মতিঝিল বাংলাদেশ ব্যাংক চত্বর, কারওয়ান বাজার টিসিবি ভবন, মিরপুর ১০ গোলচত্বর, খামারবাড়ি ফার্মগেট ও রামপুরা বাজার মোড়।
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 space-y-1.5 border border-zinc-200/70 dark:border-zinc-700/70">
              <span className="font-black text-zinc-900 dark:text-white block">
                ২. বরাদ্দকৃত কোটা ও সময়
              </span>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                প্রতি ট্রাকে দৈনিক ৩০০-৪০০ জন সাধারণ ক্রেতার জন্য তেল (২ লিটার), চিনি (১ কেজি), মসুর ডাল (২ কেজি) ও পেঁয়াজ ভর্তুকি মূল্যে সকাল ১০টা থেকে বিকাল ৫টা পর্যন্ত বিক্রি হয়।
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 space-y-1.5 border border-zinc-200/70 dark:border-zinc-700/70">
              <span className="font-black text-zinc-900 dark:text-white block">
                ৩. প্রয়োজনীয় কাগজপত্র
              </span>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                খোলা ট্রাকের ক্ষেত্রে জাতীয় পরিচয়পত্র (NID) নম্বর প্রদর্শন করতে হতে পারে। পরিবার কার্ডধারীরা কার্ড দেখিয়ে অগ্রাধিকার ভিত্তিতে সম্পূর্ণ প্যাকেজ গ্রহণ করতে পারেন।
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* ========================================================================= */}
      {/* 7. SLIDE-OVER DIGITAL BAZAR BAG & BUDGET DRAWER                           */}
      {/* ========================================================================= */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-zinc-950/60 backdrop-blur-xs transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white dark:bg-zinc-900 shadow-2xl flex flex-col justify-between border-l border-zinc-200 dark:border-zinc-800">
              {/* Drawer Header */}
              <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-emerald-600 text-white">
                    <ShoppingCart className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-black text-base text-zinc-900 dark:text-white">
                      বাজারের ফর্দ ও বাজেট প্ল্যানার
                    </h3>
                    <span className="text-[11px] text-zinc-500">
                      {cart.length} টি পণ্য ফর্দে যুক্ত
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-xl text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-3">
                {cart.length === 0 ? (
                  <div className="py-16 text-center space-y-3">
                    <ShoppingCart className="h-10 w-10 text-zinc-300 dark:text-zinc-700 mx-auto" />
                    <p className="text-xs text-zinc-500">আপনার বাজারের ফর্দ এখনও খালি।</p>
                    <span className="text-[11px] text-zinc-400">
                      পণ্য তালিকার "ফর্দে যোগ করুন" বাটনে ক্লিক করে আইটেম যুক্ত করুন।
                    </span>
                  </div>
                ) : (
                  cart.map((c) => (
                    <div
                      key={c.item.id}
                      className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <span className="font-black text-zinc-900 dark:text-white block">
                          {c.item.nameBn}
                        </span>
                        <span className="text-[10px] text-zinc-400">
                          দর: ৳{toBnDigit(c.item.retailPriceNum)} / {c.item.unitBn}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-lg p-0.5">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(c.item.id, -1)}
                            className="h-6 w-6 rounded flex items-center justify-center font-bold text-zinc-600 hover:bg-zinc-100 cursor-pointer"
                          >
                            -
                          </button>
                          <span className="font-mono font-bold px-1.5 text-xs">
                            {toBnDigit(c.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(c.item.id, 1)}
                            className="h-6 w-6 rounded flex items-center justify-center font-bold text-zinc-600 hover:bg-zinc-100 cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        <span className="font-mono font-black text-zinc-900 dark:text-white w-14 text-right">
                          ৳{toBnDigit((c.item.retailPriceNum || 0) * c.quantity)}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeFromCart(c.item.id)}
                          className="text-zinc-400 hover:text-rose-600 p-1 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Footer: Totals & Share Actions */}
              {cart.length > 0 && (
                <div className="p-5 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900 space-y-3">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                      <span>খুচরা বাজার মোট আনুমানিক বাজেট:</span>
                      <span className="font-mono font-black text-zinc-900 dark:text-white text-base">
                        ৳ {toBnDigit(cartTotals.retailTotal)}
                      </span>
                    </div>

                    <div className="flex justify-between text-emerald-700 dark:text-emerald-400 font-bold">
                      <span>পাইকারি আড়তে কিনলে সম্ভাব্য সাশ্রয়:</span>
                      <span className="font-mono">
                        ~ ৳ {toBnDigit(cartTotals.savings)}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button
                      type="button"
                      onClick={handleCopyList}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-all cursor-pointer shadow-sm active:scale-95"
                    >
                      {copiedList ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      <span>{copiedList ? "কপি হয়েছে!" : "ফর্দ কপি করুন"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-zinc-100 text-zinc-800 dark:text-zinc-200 text-xs font-bold transition-all cursor-pointer"
                    >
                      <Printer className="h-4 w-4" />
                      <span>প্রিন্ট করুন</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={clearCart}
                    className="w-full text-center text-[11px] text-zinc-400 hover:text-rose-600 transition-colors pt-1 cursor-pointer"
                  >
                    ফর্দ খালি করুন
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
