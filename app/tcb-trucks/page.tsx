// app/tcb-trucks/page.tsx - TCB Subsidized Trucks Live GPS Fleet Radar & Brand Price Comparison
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  TCB_SUBSIDIZED_COMMODITIES,
  TCB_BRAND_COMPARE_COMMODITIES,
  getLiveTcbTrucks,
  TcbTruckSpot,
  TcbBrandCompareCommodity,
} from "@/lib/tcbTruckData";
import {
  Truck,
  ArrowLeft,
  Search,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Coins,
  Store,
  Users,
  AlertCircle,
  Sparkles,
  RefreshCw,
  Navigation,
  Gauge,
  Package,
  Activity,
  Phone,
  Calculator,
  Scale,
  TrendingDown,
  ShoppingBag,
  Sliders,
  Percent,
} from "lucide-react";

export default function TcbTrucksPage() {
  const { lang } = useLanguage();

  // Navigation Tab: "trucks" | "compare" | "calculator"
  const [activeMainTab, setActiveMainTab] = useState<"trucks" | "compare" | "calculator">("trucks");

  // Operational Simulation: Real-Time BST Mode by default (false)
  const [forceActiveShift, setForceActiveShift] = useState<boolean>(false);

  // Filter States for Trucks
  const [selectedCorp, setSelectedCorp] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "SELLING" | "TRANSIT" | "LIMITED" | "OUT" | "OFF">("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [targetAreaFilter, setTargetAreaFilter] = useState<string>("");
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [syncToastNotice, setSyncToastNotice] = useState<string>("");

  // Live BST Clock and Trucks
  const [currentTimeStr, setCurrentTimeStr] = useState<string>("");
  const [trucksList, setTrucksList] = useState<TcbTruckSpot[]>(() =>
    getLiveTcbTrucks(undefined, 0, false)
  );

  useEffect(() => {
    const updateTick = () => {
      const now = new Date();
      const bst = new Date(now.getTime() + 6 * 60 * 60 * 1000);
      const hours = bst.getUTCHours();
      const mins = bst.getUTCMinutes();
      const secs = bst.getUTCSeconds();
      const ampm = hours >= 12 ? "PM" : "AM";
      const h12 = hours % 12 || 12;
      const pad = (n: number) => (n < 10 ? "0" + n : String(n));
      setCurrentTimeStr(`${h12}:${pad(mins)}:${pad(secs)} ${ampm} BST`);
      setTrucksList(getLiveTcbTrucks(undefined, refreshKey, forceActiveShift));
    };

    updateTick();
    const timer = setInterval(updateTick, 2000);
    return () => clearInterval(timer);
  }, [refreshKey, forceActiveShift]);

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    const nextKey = refreshKey + 1;
    setRefreshKey(nextKey);
    const fresh = getLiveTcbTrucks(undefined, nextKey, forceActiveShift);
    setTrucksList(fresh);
    setSyncToastNotice(
      lang === "bn"
        ? "টিসিবি কেন্দ্রীয় গোডাউন ও ডিলার জিপিএস থেকে সর্বশেষ ট্রাক অবস্থান ও স্টক সিঙ্ক সম্পন্ন!"
        : "Latest TCB truck fleet GPS positions & live stock levels successfully synced!"
    );
    setTimeout(() => {
      setIsRefreshing(false);
      setTimeout(() => setSyncToastNotice(""), 3500);
    }, 450);
  };

  // Determine if today is Friday in BST
  const nowUtc = new Date();
  const bstNow = new Date(nowUtc.getTime() + 6 * 60 * 60 * 1000);
  const isFridayToday = bstNow.getUTCDay() === 5 && !forceActiveShift;

  // Filter Trucks List
  const filteredSpots = trucksList.filter((spot) => {
    const matchesCorp =
      selectedCorp === "ALL" || spot.cityCorporationBn === selectedCorp;

    let matchesStatus = true;
    if (statusFilter === "SELLING") matchesStatus = spot.saleStatusBn === "বিক্রয় চলছে";
    if (statusFilter === "TRANSIT") matchesStatus = spot.saleStatusBn === "ট্রানজিটে রয়েছে";
    if (statusFilter === "LIMITED") matchesStatus = spot.saleStatusBn === "স্টক সীমিত";
    if (statusFilter === "OUT") matchesStatus = spot.saleStatusBn === "আজকের স্টক শেষ";
    if (statusFilter === "OFF") matchesStatus = spot.saleStatusBn === "সাপ্তাহিক ছুটি (শুক্রবার)";

    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      spot.locationNameBn.toLowerCase().includes(q) ||
      spot.locationNameEn.toLowerCase().includes(q) ||
      spot.areaBn.toLowerCase().includes(q) ||
      spot.areaEn.toLowerCase().includes(q) ||
      spot.landmarkBn.toLowerCase().includes(q) ||
      spot.truckPlateNumber.toLowerCase().includes(q) ||
      spot.dealerNameBn.toLowerCase().includes(q);

    return matchesCorp && matchesStatus && matchesQuery;
  });

  const totalTrucks = trucksList.length;
  const sellingNowCount = trucksList.filter((s) => s.saleStatusBn === "বিক্রয় চলছে").length;
  const inTransitCount = trucksList.filter((s) => s.saleStatusBn === "ট্রানজিটে রয়েছে").length;
  const limitedStockCount = trucksList.filter((s) => s.saleStatusBn === "স্টক সীমিত").length;
  const stockOutCount = trucksList.filter((s) => s.saleStatusBn === "আজকের স্টক শেষ").length;
  const fridayOffCount = trucksList.filter((s) => s.saleStatusBn === "সাপ্তাহিক ছুটি (শুক্রবার)").length;

  // Nearest Truck Spotlight
  const nearestTruckSpotlight = targetAreaFilter
    ? trucksList.find(
        (s) =>
          s.areaBn.includes(targetAreaFilter) ||
          s.locationNameBn.includes(targetAreaFilter)
      ) || trucksList[0]
    : null;

  // ---------------------------------------------------------------------------
  // INTERACTIVE FAMILY SAVINGS CALCULATOR STATE
  // ---------------------------------------------------------------------------
  const [calcOil, setCalcOil] = useState<number>(2); // 2 Liters
  const [calcLentil, setCalcLentil] = useState<number>(2); // 2 Kg
  const [calcSugar, setCalcSugar] = useState<number>(1); // 1 Kg
  const [calcRice, setCalcRice] = useState<number>(5); // 5 Kg
  const [calcOnion, setCalcOnion] = useState<number>(2); // 2 Kg
  const [calcPotato, setCalcPotato] = useState<number>(3); // 3 Kg
  const [calcAtta, setCalcAtta] = useState<number>(2); // 2 Kg

  // Rates
  const tcbCost =
    calcOil * 100 +
    calcLentil * 60 +
    calcSugar * 70 +
    calcRice * 30 +
    calcOnion * 40 +
    calcPotato * 30 +
    calcAtta * 24;

  const marketCost =
    calcOil * 170 +
    calcLentil * 135 +
    calcSugar * 135 +
    calcRice * 65 +
    calcOnion * 85 +
    calcPotato * 58 +
    calcAtta * 56;

  const totalSavings = marketCost - tcbCost;
  const savingsPct = marketCost > 0 ? Math.round((totalSavings / marketCost) * 100) : 0;

  // Brand Selector Filter for comparison view
  const [selectedBrandFilter, setSelectedBrandFilter] = useState<string>("all");

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-24 font-sans">
      {/* 1. TOP HEADER & BREADCRUMB */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 shadow-2xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
            </Link>

            {/* Live BST Clock & Fleet Pulse */}
            <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400">
                {currentTimeStr || "লোড হচ্ছে..."}
              </span>
              <span className="text-zinc-300 dark:text-zinc-700">•</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase ${
                  isFridayToday
                    ? "bg-blue-100 text-blue-900 dark:bg-blue-950/80 dark:text-blue-300 border border-blue-300 dark:border-blue-800"
                    : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300"
                }`}
              >
                {isFridayToday
                  ? (lang === "bn" ? "🗓️ আজ শুক্রবার সাপ্তাহিক ছুটি (আগামীকাল সকাল ০৯:৩০ এ শুরু)" : "🗓️ Friday Weekly Off • Resumes Sat 09:30 AM")
                  : (lang === "bn" ? "টিসিবি ট্রাকসেল লাইভ জিপিএস সক্রিয়" : "TCB Truck Fleet Live GPS Active")}
              </span>

              {/* Mode Toggle Pill */}
              <button
                onClick={() => setForceActiveShift(!forceActiveShift)}
                className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border transition-all cursor-pointer ${
                  forceActiveShift
                    ? "bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/80 dark:text-amber-300 dark:border-amber-700"
                    : "bg-zinc-100 text-zinc-700 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                }`}
                title="সরাসরি লাইভ সময় এবং পিক-আওয়ার ডেমো সিমুলেশন পরিবর্তন করুন"
              >
                {forceActiveShift
                  ? (lang === "bn" ? "🧪 ডেমো সিমুলেশন সক্রিয় (১১:৩০ AM)" : "🧪 Demo Simulation Active (11:30 AM)")
                  : (lang === "bn" ? "🟢 লাইভ রিয়েল-টাইম (BST)" : "🟢 Live Real-Time (BST)")}
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-600/20">
                <Truck className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <span>{lang === "bn" ? "টিসিবি ট্রাকসেল স্পট, লাইভ স্টক ও ব্র্যান্ড দরদাম তুলনা" : "TCB Subsidized Trucks Live GPS & Brand Comparison"}</span>
                  <span className="text-xs bg-emerald-600 text-white px-2 py-0.5 rounded-full font-bold">
                    LIVE
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                  {lang === "bn"
                    ? "বাণিজ্য মন্ত্রণালয়ের খোলা ট্রাকের রিয়েল-টাইম অবস্থান, লাইভ স্টক এবং তীর, রূপচাঁদা, ফ্রেশ ব্র্যান্ডের সাথে দরদাম তুলনা।"
                    : "Real-time tracking of subsidized TCB trucks with live inventory and comprehensive market brand price comparison."}
                </p>
              </div>
            </div>

            {/* 3 PRIMARY NAVIGATION TABS */}
            <div className="flex items-center gap-1 rounded-2xl bg-zinc-100 dark:bg-zinc-800 p-1 overflow-x-auto scrollbar-none border border-zinc-200 dark:border-zinc-700">
              <button
                onClick={() => setActiveMainTab("trucks")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap cursor-pointer ${
                  activeMainTab === "trucks"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <Truck className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? `🚚 লাইভ ট্রাক স্পট (${totalTrucks})` : `🚚 Live Trucks (${totalTrucks})`}</span>
              </button>

              <button
                onClick={() => setActiveMainTab("compare")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap cursor-pointer ${
                  activeMainTab === "compare"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <Scale className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "🏷️ ব্র্যান্ড দরদাম ও তুলনা" : "🏷️ Brand Price Comparison"}</span>
              </button>

              <button
                onClick={() => setActiveMainTab("calculator")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap cursor-pointer ${
                  activeMainTab === "calculator"
                    ? "bg-amber-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <Calculator className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "💰 পারিবারিক সাশ্রয় ক্যালকুলেটর" : "💰 Family Savings Calculator"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Sync Toast Notification */}
        {syncToastNotice && (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300 flex items-center gap-2 animate-in fade-in slide-in-from-top-1">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>{syncToastNotice}</span>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 1: LIVE TRUCK POINTS & INVENTORY RADAR */}
        {/* ========================================================= */}
        {activeMainTab === "trucks" && (
          <div className="space-y-6">
            {/* Friday Weekly Off Bulletin */}
            {isFridayToday && (
              <div className="rounded-3xl border border-blue-200 bg-gradient-to-r from-blue-50 via-sky-50 to-indigo-50 p-5 dark:border-blue-900/60 dark:from-blue-950/40 dark:via-sky-950/30 dark:to-indigo-950/40 shadow-xs space-y-2">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-xl bg-blue-600 text-white shadow-xs">
                    <AlertCircle className="h-4 w-4" />
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-blue-950 dark:text-blue-100">
                    {lang === "bn"
                      ? "📢 সাপ্তাহিক সরকারি ছুটি বুলেটিন (আজ শুক্রবার - নিয়মিত ট্রাকসেল বন্ধ)"
                      : "📢 Weekly Govt Holiday Notice (Friday - Regular Sales Closed)"}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-blue-900/90 dark:text-blue-200 leading-relaxed font-medium">
                  {lang === "bn"
                    ? "আজ শুক্রবার সাপ্তাহিক সরকারি ছুটি থাকায় বাণিজ্য মন্ত্রণালয়ের টিসিবি ও ওএমএস খোলা ট্রাকের নিয়মিত বিক্রয় কার্যক্রম বন্ধ রয়েছে। আগামীকাল শনিবার সকাল ০৯:৩০ টা থেকে ঢাকা উত্তর, ঢাকা দক্ষিণসহ দেশের সকল ৫০+ টি নির্ধারিত পয়েন্টে ট্রাকসেল ও ফ্যামিলি কার্ডে পণ্য বিতরণ কার্যক্রম যথারীতি শুরু হবে। নিচে আগামীকাল শনিবারের নির্ধারিত স্পট, রুট ও দায়িত্বপ্রাপ্ত ডিলারদের তালিকা প্রদর্শিত হচ্ছে।"
                    : "Today is Friday (weekly government holiday), so regular TCB subsidized truck sales are closed. Fleet distribution will resume tomorrow Saturday at 09:30 AM across all 50+ designated points in Dhaka and Divisional cities. Designated spots, quotas, and dealer contacts for tomorrow are listed below."}
                </p>
              </div>
            )}

            {/* Demo Simulation Alert Banner */}
            {forceActiveShift && (
              <div className="rounded-2xl border border-amber-300 bg-amber-50/90 p-3.5 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-amber-600 shrink-0" />
                  <span>
                    {lang === "bn"
                      ? "⚠️ আপনি বর্তমানে পিক-আওয়ার ডেমো সিমুলেশন মোড (সকাল ১১:৩০ টার বিক্রয় দৃশ্য) দেখছেন।"
                      : "⚠️ You are viewing peak-hour simulated demo mode (11:30 AM active sale scenario)."}
                  </span>
                </div>
                <button
                  onClick={() => setForceActiveShift(false)}
                  className="px-2.5 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-bold hover:bg-amber-700 transition-colors shrink-0 cursor-pointer self-start sm:self-auto"
                >
                  {lang === "bn" ? "আসল লাইভ সময়ে ফিরুন" : "Switch to Live Real-Time"}
                </button>
              </div>
            )}

            {/* KPI Fleet Summary Banner */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-emerald-600 animate-pulse" />
                  <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
                    {lang === "bn" ? "আজকের টিসিবি ট্রাকসেল লাইভ বহর সামারি" : "Today's TCB Truck Fleet Live Summary"}
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleManualRefresh}
                    disabled={isRefreshing}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 px-3 py-1.5 text-xs font-bold hover:bg-emerald-100 transition-all cursor-pointer shadow-2xs"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-emerald-600" : ""}`} />
                    <span>{lang === "bn" ? "জিপিএস রিফ্রেশ" : "Refresh GPS"}</span>
                  </button>
                  <span className="text-xs text-zinc-500 font-bold hidden sm:inline">
                    {lang === "bn" ? "স্বয়ংক্রিয় লাইভ সিঙ্ক সক্রিয়" : "Live telemetry sync active"}
                  </span>
                </div>
              </div>

              {isFridayToday ? (
                /* Friday Specific KPI Grid */
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
                  <div className="rounded-2xl border border-blue-200/80 bg-blue-50/60 p-3.5 dark:border-blue-900/40 dark:bg-blue-950/20">
                    <span className="text-[11px] font-bold text-blue-700 dark:text-blue-400 block mb-1">
                      🚚 {lang === "bn" ? "মোট ট্রাক পয়েন্ট" : "Total Spots"}
                    </span>
                    <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                      {totalTrucks} {lang === "bn" ? "টি" : "spots"}
                    </strong>
                  </div>

                  <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/60 p-3.5 dark:border-zinc-800 dark:bg-zinc-850/40">
                    <span className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400 block mb-1">
                      🗓️ {lang === "bn" ? "সাপ্তাহিক ছুটি" : "Weekly Off"}
                    </span>
                    <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                      {fridayOffCount} {lang === "bn" ? "টি পয়েন্ট" : "points"}
                    </strong>
                  </div>

                  <div className="rounded-2xl border border-sky-200/80 bg-sky-50/60 p-3.5 dark:border-sky-900/40 dark:bg-sky-950/20">
                    <span className="text-[11px] font-bold text-sky-700 dark:text-sky-400 block mb-1">
                      🛑 {lang === "bn" ? "আজকের বিক্রয়" : "Today's Sale"}
                    </span>
                    <strong className="text-base sm:text-lg font-black font-mono text-sky-800 dark:text-sky-300">
                      {lang === "bn" ? "বন্ধ (ছুটি)" : "Off (Friday)"}
                    </strong>
                  </div>

                  <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-3.5 dark:border-emerald-900/40 dark:bg-emerald-950/20">
                    <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 block mb-1">
                      ⏰ {lang === "bn" ? "পরবর্তী বিক্রয়" : "Next Sale"}
                    </span>
                    <strong className="text-base sm:text-lg font-black font-mono text-emerald-800 dark:text-emerald-300">
                      {lang === "bn" ? "শনিবার ০৯:৩০ AM" : "Saturday 9:30 AM"}
                    </strong>
                  </div>

                  <div className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-3.5 dark:border-amber-900/40 dark:bg-amber-950/20 col-span-2 sm:col-span-1">
                    <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 block mb-1">
                      📦 {lang === "bn" ? "কোটা প্রস্তুতি" : "Quota Status"}
                    </span>
                    <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                      {lang === "bn" ? "১০০% প্রস্তুত" : "100% Ready"}
                    </strong>
                  </div>
                </div>
              ) : (
                /* Regular Working Days KPI Grid */
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
                  <div className="rounded-2xl border border-blue-200/80 bg-blue-50/60 p-3.5 dark:border-blue-900/40 dark:bg-blue-950/20">
                    <span className="text-[11px] font-bold text-blue-700 dark:text-blue-400 block mb-1">
                      🚚 {lang === "bn" ? "মোট ট্রাক পয়েন্ট" : "Total Spots"}
                    </span>
                    <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                      {totalTrucks} {lang === "bn" ? "টি" : "spots"}
                    </strong>
                  </div>

                  <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-3.5 dark:border-emerald-900/40 dark:bg-emerald-950/20">
                    <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 block mb-1">
                      🟢 {lang === "bn" ? "বিক্রয় চলছে" : "Selling Now"}
                    </span>
                    <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                      {sellingNowCount} {lang === "bn" ? "টি" : "active"}
                    </strong>
                  </div>

                  <div className="rounded-2xl border border-cyan-200/80 bg-cyan-50/60 p-3.5 dark:border-cyan-900/40 dark:bg-cyan-950/20">
                    <span className="text-[11px] font-bold text-cyan-700 dark:text-cyan-400 block mb-1">
                      🚚 {lang === "bn" ? "ট্রানজিটে আসছে" : "En Route"}
                    </span>
                    <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                      {inTransitCount} {lang === "bn" ? "টি" : "trucks"}
                    </strong>
                  </div>

                  <div className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-3.5 dark:border-amber-900/40 dark:bg-amber-950/20">
                    <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 block mb-1">
                      🟡 {lang === "bn" ? "স্টক সীমিত" : "Limited Stock"}
                    </span>
                    <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                      {limitedStockCount} {lang === "bn" ? "টি" : "low stock"}
                    </strong>
                  </div>

                  <div className="rounded-2xl border border-rose-200/80 bg-rose-50/60 p-3.5 dark:border-rose-900/40 dark:bg-rose-950/20 col-span-2 sm:col-span-1">
                    <span className="text-[11px] font-bold text-rose-700 dark:text-rose-400 block mb-1">
                      🔴 {lang === "bn" ? "স্টক শেষ / বন্ধ" : "Stock Depleted"}
                    </span>
                    <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                      {stockOutCount} {lang === "bn" ? "টি" : "sold out"}
                    </strong>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Price Banner with Direct Compare Button */}
            <div className="rounded-3xl border border-emerald-300/80 bg-white p-5 sm:p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full">
                    {lang === "bn" ? "সরকারি ভর্তুকি প্যাকেজ দর" : "Government Subsidized Rates"}
                  </span>
                  <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100 mt-1">
                    {lang === "bn" ? "আজকের টিসিবি নির্ধারিত দরদাম ও কোটা" : "Today's TCB Official Price & Quota"}
                  </h2>
                </div>

                <button
                  onClick={() => setActiveMainTab("compare")}
                  className="inline-flex items-center gap-1.5 text-xs font-black text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 cursor-pointer"
                >
                  <span>{lang === "bn" ? "ব্র্যান্ড পণ্যের সাথে বিস্তারিত তুলনা দেখুন" : "View Brand Comparison"}</span>
                  <Scale className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {TCB_SUBSIDIZED_COMMODITIES.map((c, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-850 space-y-1.5 text-center"
                  >
                    <span className="text-xl block">{c.badgeEmoji}</span>
                    <h3 className="font-black text-xs text-zinc-800 dark:text-zinc-200 truncate">
                      {lang === "bn" ? c.nameBn : c.nameEn}
                    </h3>
                    <div className="flex items-baseline justify-center gap-1 font-mono">
                      <span className="text-lg font-black text-emerald-700 dark:text-emerald-400">
                        {c.tcbPriceTk} ৳
                      </span>
                      <span className="text-[10px] text-zinc-400 line-through">
                        {c.marketPriceTk} ৳
                      </span>
                    </div>
                    <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/60 py-0.5 px-1.5 rounded-full">
                      {lang === "bn" ? `সাশ্রয় ${c.savingsTk} ৳` : `Save ৳${c.savingsTk}`}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Nearest TCB Truck Spotlight Finder */}
            <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900/60 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Navigation className="h-5 w-5 text-emerald-600" />
                  <div>
                    <h3 className="text-sm font-black text-zinc-900 dark:text-zinc-100">
                      {lang === "bn" ? "আমার এলাকার নিকটস্থ টিসিবি ট্রাক খুঁজুন" : "Find Nearest TCB Truck in My Area"}
                    </h3>
                    <p className="text-[11px] text-zinc-500">
                      {lang === "bn" ? "আপনার এলাকা নির্বাচন করুন এবং লাইভ ট্রাক অবস্থান, স্টক ও ডিলার নম্বর দেখুন।" : "Select your area to see nearest truck live GPS spot, remaining inventory and dealer contact."}
                    </p>
                  </div>
                </div>

                <select
                  value={targetAreaFilter}
                  onChange={(e) => setTargetAreaFilter(e.target.value)}
                  className="rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="">{lang === "bn" ? "-- এলাকা নির্বাচন করুন --" : "-- Select Area --"}</option>
                  {[
                    { bn: "মিরপুর", en: "Mirpur" },
                    { bn: "ফার্মগেট", en: "Farmgate" },
                    { bn: "পল্টন", en: "Paltan / Press Club" },
                    { bn: "মতিঝিল", en: "Motijheel" },
                    { bn: "মোহাম্মদপুর", en: "Mohammadpur" },
                    { bn: "উত্তরা", en: "Uttara" },
                    { bn: "কারওয়ান বাজার", en: "Karwan Bazar" },
                    { bn: "যাত্রাবাড়ী", en: "Jatrabari" },
                    { bn: "আজিমপুর", en: "Azimpur" },
                    { bn: "রামপুরা", en: "Rampura" },
                    { bn: "ধানমন্ডি", en: "Dhanmondi" },
                    { bn: "চট্টগ্রাম", en: "Chattogram" },
                    { bn: "রাজশাহী", en: "Rajshahi" },
                    { bn: "খুলনা", en: "Khulna" },
                    { bn: "সিলেট", en: "Sylhet" },
                    { bn: "বরিশাল", en: "Barishal" },
                    { bn: "রংপুর", en: "Rangpur" },
                    { bn: "ময়মনসিংহ", en: "Mymensingh" },
                  ].map((a, i) => (
                    <option key={i} value={a.bn}>
                      📍 {lang === "bn" ? a.bn : a.en}
                    </option>
                  ))}
                </select>
              </div>

              {nearestTruckSpotlight && (
                <div className="rounded-2xl border-2 border-emerald-400 bg-white p-5 dark:border-emerald-600 dark:bg-zinc-900 shadow-sm animate-in fade-in zoom-in-95 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-3 w-3 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                      </span>
                      <div>
                        <span className="text-[10px] font-mono text-zinc-400 uppercase block font-bold">
                          {lang === "bn" ? "নিকটস্থ সক্রিয় ট্রাক" : "Nearest Active Subsidized Truck"}
                        </span>
                        <h4 className="text-base font-black text-zinc-900 dark:text-white font-mono flex items-center gap-2">
                          <span>🚚 {nearestTruckSpotlight.truckPlateNumber}</span>
                          <span className="text-xs font-normal text-zinc-400">({nearestTruckSpotlight.truckModel})</span>
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`rounded-full px-3 py-1 text-xs font-black border ${nearestTruckSpotlight.statusBadgeColor}`}>
                        {nearestTruckSpotlight.saleStatus}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                    <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-3 space-y-0.5">
                      <span className="text-zinc-400 text-[10px] block font-bold">{lang === "bn" ? "স্থান ও ল্যান্ডমার্ক" : "Spot & Landmark"}</span>
                      <strong className="text-zinc-900 dark:text-white block">
                        📍 {nearestTruckSpotlight.locationNameBn}
                      </strong>
                      <span className="text-[11px] text-zinc-500 block">
                        {nearestTruckSpotlight.landmarkBn}
                      </span>
                    </div>

                    <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-3 space-y-0.5">
                      <span className="text-zinc-400 text-[10px] block font-bold">{lang === "bn" ? "লাইভ অবস্থান ও লাইন" : "Live Spot Status"}</span>
                      <strong className="text-zinc-900 dark:text-white block">
                        {nearestTruckSpotlight.saleStatusBn === "ট্রানজিটে রয়েছে"
                          ? `🚚 গতি: ${nearestTruckSpotlight.currentTransitSpeedKmH} km/h • ${nearestTruckSpotlight.etaToSpotBn}`
                          : nearestTruckSpotlight.saleStatusBn === "সাপ্তাহিক ছুটি (শুক্রবার)"
                          ? (lang === "bn" ? "🗓️ আজ শুক্রবার সাপ্তাহিক ছুটি • আগামীকাল সকাল ০৯:৩০ এ শুরু" : "🗓️ Friday Weekly Off • Resumes Saturday 09:30 AM")
                          : `👥 লাইনে প্রায় ${nearestTruckSpotlight.queueLengthPeople} জন (অপেক্ষা: ${nearestTruckSpotlight.estimatedWaitMinutes} মি.)`}
                      </strong>
                      <span className="text-[11px] text-zinc-500 block">
                        {nearestTruckSpotlight.depotOriginBn} থেকে পরিচালিত
                      </span>
                    </div>

                    <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-3 flex flex-col justify-between">
                      <div>
                        <span className="text-zinc-400 text-[10px] block font-bold">{lang === "bn" ? "দায়িত্বরত ডিলার" : "Dealer in Charge"}</span>
                        <strong className="text-zinc-900 dark:text-white text-xs block truncate">
                          {nearestTruckSpotlight.dealerNameBn}
                        </strong>
                      </div>
                      {nearestTruckSpotlight.dealerPhone && (
                      <a
                        href={`tel:${nearestTruckSpotlight.dealerPhone}`}
                        className="mt-1 inline-flex items-center justify-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 transition-colors shadow-2xs"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>{nearestTruckSpotlight.dealerPhone}</span>
                      </a>
                      )}
                    </div>
                  </div>

                  {/* Remaining stock bar */}
                  <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 text-xs">
                    <span className="text-[11px] font-bold text-zinc-500 mb-1.5 block">
                      📦 {nearestTruckSpotlight.saleStatusBn === "সাপ্তাহিক ছুটি (শুক্রবার)"
                        ? (lang === "bn" ? "আগামীকাল শনিবারের বরাদ্দকৃত কোটা প্রস্তুত:" : "Tomorrow's Allocated Quota Prepared:")
                        : (lang === "bn" ? "ট্রাকে অবশিষ্ট লাইভ স্টক:" : "Remaining Inventory in Truck:")}
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[11px]">
                      <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 p-2 border border-emerald-200 dark:border-emerald-900">
                        <span className="text-zinc-500 text-[10px] block font-bold">🛢️ তেল</span>
                        <strong className="text-emerald-800 dark:text-emerald-300 font-mono">
                          {nearestTruckSpotlight.stock.oilLiters} / {nearestTruckSpotlight.stock.oilTotal} লিটার
                        </strong>
                      </div>
                      <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 p-2 border border-emerald-200 dark:border-emerald-900">
                        <span className="text-zinc-500 text-[10px] block font-bold">🧂 চিনি</span>
                        <strong className="text-emerald-800 dark:text-emerald-300 font-mono">
                          {nearestTruckSpotlight.stock.sugarKg} / {nearestTruckSpotlight.stock.sugarTotal} কেজি
                        </strong>
                      </div>
                      <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 p-2 border border-emerald-200 dark:border-emerald-900">
                        <span className="text-zinc-500 text-[10px] block font-bold">🥣 ডাল</span>
                        <strong className="text-emerald-800 dark:text-emerald-300 font-mono">
                          {nearestTruckSpotlight.stock.lentilKg} / {nearestTruckSpotlight.stock.lentilTotal} কেজি
                        </strong>
                      </div>
                      <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 p-2 border border-emerald-200 dark:border-emerald-900">
                        <span className="text-zinc-500 text-[10px] block font-bold">🌾 চাল</span>
                        <strong className="text-emerald-800 dark:text-emerald-300 font-mono">
                          {nearestTruckSpotlight.stock.riceKg} / {nearestTruckSpotlight.stock.riceTotal} কেজি
                        </strong>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Search & Filters */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
              <div className="flex flex-col md:flex-row items-center gap-3">
                <div className="relative w-full md:w-96">
                  <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-zinc-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      lang === "bn"
                        ? "স্থান, এলাকা, ল্যান্ডমার্ক বা ডিলারের নাম দিয়ে খুঁজুন..."
                        : "Search location, area, landmark or dealer name..."
                    }
                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2.5 pl-9 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 shadow-xs"
                  />
                </div>

                {/* Status Filter Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 scrollbar-none">
                  <button
                    onClick={() => setStatusFilter("ALL")}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                      statusFilter === "ALL"
                        ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-xs"
                        : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                    }`}
                  >
                    {lang === "bn" ? `সকল পয়েন্ট (${trucksList.length})` : `All Points (${trucksList.length})`}
                  </button>
                  {isFridayToday && (
                    <button
                      onClick={() => setStatusFilter("OFF")}
                      className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                        statusFilter === "OFF"
                          ? "bg-blue-600 text-white shadow-xs"
                          : "bg-blue-50 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300 border border-blue-300 dark:border-blue-800"
                      }`}
                    >
                      <span>{lang === "bn" ? `🗓️ সাপ্তাহিক ছুটি (${fridayOffCount})` : `🗓️ Weekly Off (${fridayOffCount})`}</span>
                    </button>
                  )}
                  <button
                    onClick={() => setStatusFilter("SELLING")}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                      statusFilter === "SELLING"
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current animate-ping" />
                    <span>{lang === "bn" ? `🟢 বিক্রয় চলছে (${sellingNowCount})` : `🟢 Selling (${sellingNowCount})`}</span>
                  </button>
                  <button
                    onClick={() => setStatusFilter("TRANSIT")}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                      statusFilter === "TRANSIT"
                        ? "bg-cyan-600 text-white shadow-xs"
                        : "bg-cyan-50 text-cyan-800 dark:bg-cyan-950/40 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-800"
                    }`}
                  >
                    <span>{lang === "bn" ? `🚚 ট্রানজিটে (${inTransitCount})` : `🚚 En Route (${inTransitCount})`}</span>
                  </button>
                  <button
                    onClick={() => setStatusFilter("LIMITED")}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                      statusFilter === "LIMITED"
                        ? "bg-amber-600 text-white shadow-xs"
                        : "bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
                    }`}
                  >
                    <span>{lang === "bn" ? `🟡 স্টক সীমিত (${limitedStockCount})` : `🟡 Low Stock (${limitedStockCount})`}</span>
                  </button>
                  <button
                    onClick={() => setStatusFilter("OUT")}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                      statusFilter === "OUT"
                        ? "bg-rose-600 text-white shadow-xs"
                        : "bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-300 dark:border-rose-800"
                    }`}
                  >
                    <span>{lang === "bn" ? `🔴 স্টক শেষ (${stockOutCount})` : `🔴 Sold Out (${stockOutCount})`}</span>
                  </button>
                </div>
              </div>

              {/* City Corporation Filters */}
              <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 scrollbar-none pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <span className="text-[11px] font-bold text-zinc-400 shrink-0 mr-1">
                  {lang === "bn" ? "শহর:" : "City:"}
                </span>
                {["ALL", "ঢাকা উত্তর", "ঢাকা দক্ষিণ", "চট্টগ্রাম", "রাজশাহী", "খুলনা", "সিলেট", "বরিশাল", "রংপুর", "ময়মনসিংহ", "গাজীপুর", "নারায়ণগঞ্জ"].map((corp) => (
                  <button
                    key={corp}
                    onClick={() => setSelectedCorp(corp)}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                      selectedCorp === corp
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                    }`}
                  >
                    {corp === "ALL" ? (lang === "bn" ? "সকল ট্রাক পয়েন্ট" : "All Points") : corp}
                  </button>
                ))}
              </div>
            </div>

            {/* Trucks Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Truck className="h-5 w-5 text-emerald-600" />
                  <span>{lang === "bn" ? "আজকের সক্রিয় ট্রাকের বিক্রয় স্থান ও লাইভ স্টক" : "Active Truck Points & Live Stock Meters"}</span>
                </h2>
                <span className="text-xs text-zinc-500 font-bold">
                  {lang === "bn" ? `মোট ${filteredSpots.length}টি বিক্রয় স্পট প্রদর্শিত` : `Showing ${filteredSpots.length} spots`}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredSpots.map((spot) => (
                  <div
                    key={spot.spotId}
                    className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6 shadow-xs hover:border-emerald-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      {/* Top Bar: Plate, Location, Status */}
                      <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono text-xs font-black text-zinc-900 dark:text-white bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-lg border border-zinc-200 dark:border-zinc-700">
                              🚚 {spot.truckPlateNumber}
                            </span>
                            <span className="text-[10px] font-bold text-zinc-400">
                              {spot.cityCorporationBn}
                            </span>
                          </div>
                          <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100">
                            {lang === "bn" ? spot.locationNameBn : spot.locationNameEn}
                          </h3>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-black shrink-0 ${spot.statusBadgeColor}`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                          <span>{lang === "bn" ? spot.saleStatusBn : spot.saleStatusEn}</span>
                        </span>
                      </div>

                      {/* Landmark & Queue / Speed */}
                      <div className="space-y-2 text-xs text-zinc-600 dark:text-zinc-300">
                        <div className="flex items-start gap-1.5 text-zinc-500">
                          <MapPin className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{spot.landmarkBn}</span>
                        </div>

                        {/* Transit or Queue Banner */}
                        <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 border border-zinc-150 dark:border-zinc-800 space-y-1.5">
                          <div className="flex items-center justify-between text-[11px]">
                            <span>
                              {spot.saleStatusBn === "ট্রানজিটে রয়েছে"
                                ? (lang === "bn" ? "🚚 রুট ট্রানজিট:" : "🚚 Route Transit:")
                                : spot.saleStatusBn === "সাপ্তাহিক ছুটি (শুক্রবার)"
                                ? (lang === "bn" ? "🗓️ কার্যক্রম:" : "🗓️ Operations:")
                                : (lang === "bn" ? "👥 সারিবদ্ধ লাইন:" : "👥 Queue Length:")}
                            </span>
                            <strong className="font-mono text-zinc-900 dark:text-white">
                              {spot.saleStatusBn === "ট্রানজিটে রয়েছে"
                                ? `${spot.currentTransitSpeedKmH} km/h (${spot.etaToSpotBn})`
                                : spot.saleStatusBn === "সাপ্তাহিক ছুটি (শুক্রবার)"
                                ? (lang === "bn" ? "আজ সাপ্তাহিক ছুটি (ডিপো বন্ধ)" : "Weekly Off (Depot Closed)")
                                : `${spot.queueLengthPeople} জন (অপেক্ষা: ${spot.estimatedWaitMinutes} মি.)`}
                            </strong>
                          </div>

                          <div className="flex items-center justify-between text-[10px] text-zinc-400">
                            <span>{lang === "bn" ? "উৎস ডিপো:" : "Depot:"} {spot.depotOriginBn}</span>
                            <span>{lang === "bn" ? "সময়সূচি:" : "Time:"} {spot.arrivedTimeBn}</span>
                          </div>
                        </div>

                        {/* Remaining Stock Meters */}
                        <div className="space-y-1.5 pt-1">
                          <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider block">
                            📦 {spot.saleStatusBn === "সাপ্তাহিক ছুটি (শুক্রবার)"
                              ? (lang === "bn" ? "আগামীকাল শনিবারের বরাদ্দকৃত কোটা প্রস্তুত:" : "Tomorrow's Allocated Quota Prepared:")
                              : (lang === "bn" ? "অবশিষ্ট লাইভ স্টক:" : "Remaining Stock:")}
                          </span>
                          <div className="grid grid-cols-2 gap-2 text-[11px]">
                            <div className="rounded-xl border border-zinc-150 bg-zinc-50/50 p-2 dark:border-zinc-800 dark:bg-zinc-850">
                              <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold mb-1">
                                <span>🛢️ তেল</span>
                                <span>{spot.stock.oilLiters}L</span>
                              </div>
                              <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-emerald-500"
                                  style={{ width: `${Math.min(100, (spot.stock.oilLiters / spot.stock.oilTotal) * 100)}%` }}
                                />
                              </div>
                            </div>

                            <div className="rounded-xl border border-zinc-150 bg-zinc-50/50 p-2 dark:border-zinc-800 dark:bg-zinc-850">
                              <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold mb-1">
                                <span>🧂 চিনি</span>
                                <span>{spot.stock.sugarKg}kg</span>
                              </div>
                              <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-amber-500"
                                  style={{ width: `${Math.min(100, (spot.stock.sugarKg / spot.stock.sugarTotal) * 100)}%` }}
                                />
                              </div>
                            </div>

                            <div className="rounded-xl border border-zinc-150 bg-zinc-50/50 p-2 dark:border-zinc-800 dark:bg-zinc-850">
                              <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold mb-1">
                                <span>🥣 ডাল</span>
                                <span>{spot.stock.lentilKg}kg</span>
                              </div>
                              <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-emerald-500"
                                  style={{ width: `${Math.min(100, (spot.stock.lentilKg / spot.stock.lentilTotal) * 100)}%` }}
                                />
                              </div>
                            </div>

                            <div className="rounded-xl border border-zinc-150 bg-zinc-50/50 p-2 dark:border-zinc-800 dark:bg-zinc-850">
                              <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold mb-1">
                                <span>🌾 চাল</span>
                                <span>{spot.stock.riceKg}kg</span>
                              </div>
                              <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-emerald-500"
                                  style={{ width: `${Math.min(100, (spot.stock.riceKg / spot.stock.riceTotal) * 100)}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Card Bottom: Dealer Name & Direct Call */}
                    <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="text-[10px] text-zinc-400 block font-bold">
                          {lang === "bn" ? "দায়িত্বরত ডিলার:" : "Dealer:"}
                        </span>
                        <span className="font-bold text-zinc-800 dark:text-zinc-200 text-xs truncate block max-w-[180px]">
                          {spot.dealerNameBn}
                        </span>
                      </div>

                      {spot.dealerPhone && (
                      <a
                        href={`tel:${spot.dealerPhone}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 text-white px-3.5 py-1.5 text-xs font-bold hover:bg-emerald-700 transition-colors shadow-2xs self-start sm:self-auto"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>{spot.dealerPhone}</span>
                      </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: BRAND PRODUCTS PRICE DETAILS & SIDE-BY-SIDE MATRIX */}
        {/* ========================================================= */}
        {activeMainTab === "compare" && (
          <div className="space-y-6">
            {/* Header Banner */}
            <div className="rounded-3xl bg-linear-to-r from-indigo-950 via-slate-900 to-emerald-950 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden border border-indigo-500/20 hover:border-indigo-500/40 transition-all duration-500">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-400 via-emerald-300 to-transparent animate-beam-shimmer pointer-events-none" />
              <div className="pointer-events-none absolute -top-16 -right-16 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl animate-aurora-glow" />
              <div className="pointer-events-none absolute bottom-0 left-1/4 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl animate-pulse-subtle" />
              <div className="relative z-10 max-w-3xl space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-indigo-200 backdrop-blur-md">
                  <Scale className="h-4 w-4 text-indigo-300" />
                  <span>{lang === "bn" ? "টিসিবি বনাম শীর্ষ ব্র্যান্ডের বাজার দর তুলনা" : "TCB vs Leading Brand Price Comparison"}</span>
                </div>

                <h2 className="text-xl sm:text-3xl font-black tracking-tight">
                  {lang === "bn" ? "তীর, রূপচাঁদা, ফ্রেশ, আড়ং বনাম টিসিবি খোলা ট্রাক" : "Compare Top FMCG Brands with TCB Subsidized Rates"}
                </h2>

                <p className="text-xs sm:text-sm text-indigo-100/90 leading-relaxed">
                  {lang === "bn"
                    ? "সয়াবিন তেল, চিনি, মসুর ডাল, ওএমএস চাল, পেঁয়াজ ও আটার ক্ষেত্রে বাংলাদেশের শীর্ষ ব্র্যান্ডের এমআরপি, সুপারশপ দর এবং টিসিবি মূল্যের সরাসরি পার্থক্য দেখুন।"
                    : "Comprehensive matrix of Soybean oil, Sugar, Lentils, Rice & Atta comparing TCB subsidized rates against Rupchanda, Teer, Fresh, ACI, and Shwapno Super shop."}
                </p>

                <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold text-indigo-200">
                  <span className="bg-white/10 px-3 py-1 rounded-full">{lang === "bn" ? "✓ ৪০% থেকে ৫৫% পর্যন্ত সরাসরি সাশ্রয়" : "✓ 40% to 55% Direct Savings"}</span>
                  <span className="bg-white/10 px-3 py-1 rounded-full">{lang === "bn" ? "✓ স্বপ্ন ও চালডাল সুপারশপ রেট" : "✓ Super Shop Retail Rates"}</span>
                  <span className="bg-white/10 px-3 py-1 rounded-full">{lang === "bn" ? "✓ কারওয়ান বাজার পাইকারি আড়ত দর" : "✓ Wholesale Market Rates"}</span>
                </div>
              </div>
            </div>

            {/* Side-by-Side Comparison Matrix for all Commodities */}
            <div className="space-y-6">
              {TCB_BRAND_COMPARE_COMMODITIES.map((item) => (
                <div
                  key={item.id}
                  className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-7 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-5"
                >
                  {/* Item Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl sm:text-4xl">{item.badgeEmoji}</span>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white">
                            {lang === "bn" ? item.nameBn : item.nameEn}
                          </h3>
                          <span className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2.5 py-0.5 text-xs font-black">
                            {lang === "bn" ? `${item.savingsPercentage}% সাশ্রয়` : `${item.savingsPercentage}% Saved`}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-500 mt-0.5">
                          {item.tcbPackageDetailsBn} • কোটা: {item.tcbQuotaBn}
                        </p>
                      </div>
                    </div>

                    {/* Dual Highlight Pill */}
                    <div className="flex items-center gap-3 self-start sm:self-auto">
                      <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 p-3 border border-emerald-200 dark:border-emerald-800 text-center">
                        <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 block">
                          টিসিবি ভর্তুকি দর
                        </span>
                        <strong className="text-xl sm:text-2xl font-black text-emerald-800 dark:text-emerald-300 font-mono">
                          {item.tcbRateTk} ৳
                        </strong>
                        <span className="text-[10px] text-zinc-400 block">/{item.tcbUnitBn}</span>
                      </div>

                      <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-850 p-3 border border-zinc-200 dark:border-zinc-750 text-center">
                        <span className="text-[10px] font-bold text-zinc-500 block">
                          বাজারের গড় দর
                        </span>
                        <strong className="text-xl sm:text-2xl font-black text-rose-700 dark:text-rose-400 font-mono">
                          {item.marketAverageRateTk} ৳
                        </strong>
                        <span className="text-[10px] text-zinc-400 block">/{item.tcbUnitBn}</span>
                      </div>
                    </div>
                  </div>

                  {/* Super Shop Mini Comparison Bar */}
                  <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-850 p-3.5 border border-zinc-150 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                      <Store className="h-4 w-4 text-indigo-600" />
                      <span>{lang === "bn" ? "সুপারশপ ও অনলাইন রেট:" : "Super Shop Rates:"}</span>
                    </span>
                    <div className="flex items-center gap-3 font-mono font-bold text-zinc-800 dark:text-zinc-200">
                      <span>স্বপ্ন (Shwapno): ৳{item.superShopComparison.shwapnoPriceTk}</span>
                      <span>•</span>
                      <span>চালডাল (Chaldal): ৳{item.superShopComparison.chaldalPriceTk}</span>
                      <span>•</span>
                      <span>মীনাবাজার: ৳{item.superShopComparison.meenaBazarPriceTk}</span>
                    </div>
                  </div>

                  {/* Brand Variants Table */}
                  <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-zinc-50 dark:bg-zinc-800/60 font-black text-zinc-700 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800">
                        <tr>
                          <th className="py-3 px-4">{lang === "bn" ? "ব্র্যান্ড / পণ্যের নাম" : "Brand / Variant"}</th>
                          <th className="py-3 px-4">{lang === "bn" ? "উৎপাদক কোম্পানি" : "Company"}</th>
                          <th className="py-3 px-4">{lang === "bn" ? "প্যাকের সাইজ" : "Pack Size"}</th>
                          <th className="py-3 px-4">{lang === "bn" ? "খুচরা এমআরপি (MRP)" : "Retail MRP"}</th>
                          <th className="py-3 px-4">{lang === "bn" ? "সুপারশপ অফার" : "Super Shop"}</th>
                          <th className="py-3 px-4">{lang === "bn" ? "পাইকারি দর" : "Wholesale"}</th>
                          <th className="py-3 px-4 text-right">{lang === "bn" ? "টিসিবিতে সাশ্রয়" : "Savings with TCB"}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                        {item.brandVariants.map((b, bIdx) => {
                          const diff = b.mrpTk - item.tcbRateTk;
                          return (
                            <tr
                              key={bIdx}
                              className={`hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 ${
                                b.isPopular ? "bg-indigo-50/20 dark:bg-indigo-950/10 font-bold" : ""
                              }`}
                            >
                              <td className="py-3 px-4 font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                                <span>{b.brandNameBn}</span>
                                {b.isPopular && (
                                  <span className="rounded-md bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 px-1.5 py-0.2 text-[9px] font-black uppercase">
                                    শীর্ষ বিক্রিত
                                  </span>
                                )}
                              </td>
                              <td className="py-3 px-4 text-zinc-500">
                                {b.companyNameBn}
                              </td>
                              <td className="py-3 px-4 text-zinc-700 dark:text-zinc-300 font-mono">
                                {b.packSizeBn}
                              </td>
                              <td className="py-3 px-4 font-mono font-black text-zinc-900 dark:text-white">
                                {b.mrpTk} ৳
                              </td>
                              <td className="py-3 px-4 font-mono text-zinc-600 dark:text-zinc-400">
                                {b.superShopPriceTk} ৳
                              </td>
                              <td className="py-3 px-4 font-mono text-zinc-500">
                                {b.wholesalePriceTk} ৳
                              </td>
                              <td className="py-3 px-4 text-right font-mono font-black text-emerald-700 dark:text-emerald-400">
                                +{diff} ৳ সাশ্রয়
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Buying Tip */}
                  <p className="text-xs text-zinc-500 bg-amber-50/60 dark:bg-amber-950/20 p-3 rounded-2xl border border-amber-200/60 dark:border-amber-900/40">
                    💡 <strong>{lang === "bn" ? "ক্রেতা গাইড: " : "Buyer Guide: "}</strong>
                    {item.buyingTipsBn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: INTERACTIVE FAMILY SAVINGS CALCULATOR */}
        {/* ========================================================= */}
        {activeMainTab === "calculator" && (
          <div className="space-y-6 max-w-4xl mx-auto">
            {/* Calculator Hero */}
            <div className="rounded-3xl bg-linear-to-r from-amber-950 via-zinc-900 to-emerald-950 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden border border-amber-500/20 hover:border-amber-500/40 transition-all duration-500">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 via-emerald-300 to-transparent animate-beam-shimmer pointer-events-none" />
              <div className="pointer-events-none absolute -top-16 -right-16 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl animate-aurora-glow" />
              <div className="pointer-events-none absolute bottom-0 left-1/4 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl animate-pulse-subtle" />
              <div className="relative z-10 space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-amber-200 backdrop-blur-md">
                  <Calculator className="h-4 w-4 text-amber-300" />
                  <span>{lang === "bn" ? "স্মার্ট বাজেট ও পারিবারিক সাশ্রয় গণক" : "Smart Family Budget & Savings Calculator"}</span>
                </div>

                <h2 className="text-xl sm:text-3xl font-black tracking-tight">
                  {lang === "bn" ? "টিসিবি পণ্য কিনে আপনার পরিবারে কত টাকা বাঁচবে?" : "How Much Will Your Family Save with TCB?"}
                </h2>

                <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
                  {lang === "bn"
                    ? "আপনার পরিবারের প্রয়োজনীয় তেলের লিটার, ডাল, চিনি, চাল ও পেঁয়াজের পরিমাণ নির্বাচন করুন — সিস্টেম তাৎক্ষণিকভাবে ব্র্যান্ড বাজার মূল্যের সাথে তুলনা করে মোট সাশ্রয় হিসাব করবে।"
                    : "Adjust quantities of cooking oil, rice, lentils, and sugar to see immediate real-time comparison and net money saved."}
                </p>
              </div>
            </div>

            {/* Main Interactive Controls & Live Outcome Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Left Column: Item Controls */}
              <div className="md:col-span-2 rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-5">
                <h3 className="text-sm font-black text-zinc-900 dark:text-white flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                  <ShoppingBag className="h-4 w-4 text-emerald-600" />
                  <span>{lang === "bn" ? "পরিবারের মাসিক / পাক্ষিক বরাদ্দ নির্ধারণ করুন:" : "Select Required Family Package:"}</span>
                </h3>

                {/* Oil Slider */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-zinc-800 dark:text-zinc-200">🛢️ সয়াবিন তেল (লিটার):</span>
                    <span className="font-mono text-emerald-700 dark:text-emerald-400 font-black">
                      {calcOil} লিটার (টিসিবি ৳{calcOil * 100} বনাম বাজার ৳{calcOil * 170})
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="6"
                    step="1"
                    value={calcOil}
                    onChange={(e) => setCalcOil(Number(e.target.value))}
                    className="w-full accent-emerald-600 h-2 bg-zinc-100 rounded-lg appearance-none cursor-pointer dark:bg-zinc-800"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                    <span>০ লিটার</span>
                    <span>সর্বোচ্চ ২ লিটার (টিসিবি কোটা)</span>
                    <span>৬ লিটার</span>
                  </div>
                </div>

                {/* Lentil Slider */}
                <div className="space-y-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-zinc-800 dark:text-zinc-200">🥣 মসুর ডাল (কেজি):</span>
                    <span className="font-mono text-emerald-700 dark:text-emerald-400 font-black">
                      {calcLentil} কেজি (টিসিবি ৳{calcLentil * 60} বনাম বাজার ৳{calcLentil * 135})
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="5"
                    step="1"
                    value={calcLentil}
                    onChange={(e) => setCalcLentil(Number(e.target.value))}
                    className="w-full accent-emerald-600 h-2 bg-zinc-100 rounded-lg appearance-none cursor-pointer dark:bg-zinc-800"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                    <span>০ কেজি</span>
                    <span>২ কেজি কোটা</span>
                    <span>৫ কেজি</span>
                  </div>
                </div>

                {/* Sugar Slider */}
                <div className="space-y-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-zinc-800 dark:text-zinc-200">🧂 চিনি (কেজি):</span>
                    <span className="font-mono text-emerald-700 dark:text-emerald-400 font-black">
                      {calcSugar} কেজি (টিসিবি ৳{calcSugar * 70} বনাম বাজার ৳{calcSugar * 135})
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="4"
                    step="1"
                    value={calcSugar}
                    onChange={(e) => setCalcSugar(Number(e.target.value))}
                    className="w-full accent-emerald-600 h-2 bg-zinc-100 rounded-lg appearance-none cursor-pointer dark:bg-zinc-800"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                    <span>০ কেজি</span>
                    <span>১ কেজি কোটা</span>
                    <span>৪ কেজি</span>
                  </div>
                </div>

                {/* Rice Slider */}
                <div className="space-y-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-zinc-800 dark:text-zinc-200">🌾 ওএমএস চাল (কেজি):</span>
                    <span className="font-mono text-emerald-700 dark:text-emerald-400 font-black">
                      {calcRice} কেজি (টিসিবি ৳{calcRice * 30} বনাম বাজার ৳{calcRice * 65})
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="15"
                    step="1"
                    value={calcRice}
                    onChange={(e) => setCalcRice(Number(e.target.value))}
                    className="w-full accent-emerald-600 h-2 bg-zinc-100 rounded-lg appearance-none cursor-pointer dark:bg-zinc-800"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                    <span>০ কেজি</span>
                    <span>৫ কেজি কোটা</span>
                    <span>১৫ কেজি</span>
                  </div>
                </div>

                {/* Onion Slider */}
                <div className="space-y-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-zinc-800 dark:text-zinc-200">🧅 পেঁয়াজ (কেজি):</span>
                    <span className="font-mono text-emerald-700 dark:text-emerald-400 font-black">
                      {calcOnion} কেজি (টিসিবি ৳{calcOnion * 40} বনাম বাজার ৳{calcOnion * 85})
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="5"
                    step="1"
                    value={calcOnion}
                    onChange={(e) => setCalcOnion(Number(e.target.value))}
                    className="w-full accent-emerald-600 h-2 bg-zinc-100 rounded-lg appearance-none cursor-pointer dark:bg-zinc-800"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                    <span>০ কেজি</span>
                    <span>২ কেজি কোটা</span>
                    <span>৫ কেজি</span>
                  </div>
                </div>

                {/* Quick Presets */}
                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-zinc-500 font-bold">{lang === "bn" ? "প্রিসেট প্যাকেজ:" : "Quick Presets:"}</span>
                  <button
                    onClick={() => {
                      setCalcOil(2);
                      setCalcLentil(2);
                      setCalcSugar(1);
                      setCalcRice(5);
                      setCalcOnion(2);
                      setCalcPotato(3);
                      setCalcAtta(2);
                    }}
                    className="rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 px-2.5 py-1 text-xs font-bold text-zinc-800 dark:text-zinc-200 cursor-pointer"
                  >
                    টিসিবি পূর্ণাঙ্গ ফ্যামিলি কোটা
                  </button>

                  <button
                    onClick={() => {
                      setCalcOil(4);
                      setCalcLentil(4);
                      setCalcSugar(2);
                      setCalcRice(10);
                      setCalcOnion(4);
                      setCalcPotato(5);
                      setCalcAtta(4);
                    }}
                    className="rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 px-2.5 py-1 text-xs font-bold text-zinc-800 dark:text-zinc-200 cursor-pointer"
                  >
                    বড় পরিবারের মাসিক হিসাব
                  </button>
                </div>
              </div>

              {/* Right Column: Live Savings Calculation Outcome Card */}
              <div className="rounded-3xl border border-emerald-300/80 bg-gradient-to-b from-emerald-50/50 via-white to-emerald-50/30 p-6 dark:border-emerald-800 dark:bg-zinc-900 shadow-lg space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="text-center pb-4 border-b border-zinc-100 dark:border-zinc-800">
                    <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider block">
                      {lang === "bn" ? "আপনার মোট সরাসরি সাশ্রয়" : "Your Total Direct Savings"}
                    </span>
                    <strong className="text-4xl sm:text-5xl font-black text-emerald-700 dark:text-emerald-400 font-mono block mt-1">
                      {totalSavings} ৳
                    </strong>
                    <span className="inline-block mt-2 rounded-full bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 px-3 py-1 text-xs font-black">
                      🎉 {savingsPct}% খরচ সাশ্রয় হচ্ছে!
                    </span>
                  </div>

                  {/* Comparison Breakdown */}
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700">
                      <span className="font-bold text-zinc-600 dark:text-zinc-300">
                        {lang === "bn" ? "টিসিবি ট্রাকের মোট মূল্য:" : "TCB Subsidized Total:"}
                      </span>
                      <strong className="font-mono text-emerald-700 dark:text-emerald-400 font-black text-base">
                        {tcbCost} ৳
                      </strong>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700">
                      <span className="font-bold text-zinc-600 dark:text-zinc-300">
                        {lang === "bn" ? "ব্র্যান্ড / খোলা বাজারের মোট মূল্য:" : "Brand / Market Total:"}
                      </span>
                      <strong className="font-mono text-rose-600 font-black text-base line-through">
                        {marketCost} ৳
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 text-center space-y-3">
                  <button
                    onClick={() => setActiveMainTab("trucks")}
                    className="w-full rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white py-3 text-xs font-black shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Truck className="h-4 w-4" />
                    <span>{lang === "bn" ? "নিকটস্থ ট্রাকের লোকেশন দেখুন" : "Locate Nearest Truck Now"}</span>
                  </button>
                  <p className="text-[11px] text-zinc-400">
                    * টিসিবি অনুমোদিত ডিলারের ট্রাকে প্রতি কার্যদিবসে সকাল ৯:৩০ থেকে পণ্য দেওয়া হয়।
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
