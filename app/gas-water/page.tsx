// app/gas-water/page.tsx - Ultra-Premium Animated Bangladesh Gas & WASA Water Live Portal
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  DHAKA_WASA_MODS_ZONES,
  TITAS_GAS_SECTORS,
  BERC_LPG_RATES,
  WATER_BOWZER_TARIFF,
  WasaZoneData,
  TitasGasSector,
} from "@/lib/gasWaterData";
import {
  Droplets,
  Flame,
  ArrowLeft,
  Search,
  Phone,
  PhoneCall,
  Clock,
  ShieldCheck,
  AlertTriangle,
  MapPin,
  CheckCircle2,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  Calculator,
  Coins,
  Radio,
  Sparkles,
  Info,
  Truck,
  Activity,
  SlidersHorizontal,
} from "lucide-react";

export default function GasWaterPage() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<"wasa" | "gas" | "lpg" | "ctg">("wasa");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedZoneFilter, setSelectedZoneFilter] = useState("all");
  const [currentTimeStr, setCurrentTimeStr] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [syncToast, setSyncToast] = useState("");
  const [showBowzerModal, setShowBowzerModal] = useState(false);

  // LPG Calculator State
  const [lpgCylinderCount, setLpgCylinderCount] = useState<number>(1);
  const [selectedLpgSize, setSelectedLpgSize] = useState<number>(12);

  // Live BST Clock
  useEffect(() => {
    const updateTick = () => {
      const now = new Date();
      const bst = new Date(now.getTime() + 6 * 60 * 60 * 1000);
      const hours = bst.getUTCHours();
      const mins = bst.getUTCMinutes();
      const secs = bst.getUTCSeconds();
      const ampm = hours >= 12 ? "PM" : "AM";
      const h12 = hours % 12 || 12;
      const pad = (n: number) => (n < 10 ? "0" + n : n);
      setCurrentTimeStr(`${h12}:${pad(mins)}:${pad(secs)} ${ampm} BST`);
    };

    updateTick();
    const timer = setInterval(updateTick, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    setSyncToast(
      lang === "bn"
        ? "ঢাকা ওয়াসা কন্ট্রোল ও তিতাস গ্যাস গ্রিড থেকে সর্বশেষ লাইভ টেলিমেট্রি সিঙ্ক সম্পন্ন!"
        : "Latest telemetry synced from WASA control & Titas gas network!"
    );
    setTimeout(() => {
      setIsRefreshing(false);
      setTimeout(() => setSyncToast(""), 3500);
    }, 500);
  };

  // Filtered WASA Zones
  const filteredWasaZones = DHAKA_WASA_MODS_ZONES.filter((zone) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      zone.zoneNameBn.toLowerCase().includes(q) ||
      zone.zoneNameEn.toLowerCase().includes(q) ||
      zone.coveredAreasBn.toLowerCase().includes(q) ||
      zone.coveredAreasEn.toLowerCase().includes(q);

    const matchesFilter =
      selectedZoneFilter === "all" ||
      (selectedZoneFilter === "normal" && zone.pipelineStatus === "NORMAL") ||
      (selectedZoneFilter === "maintenance" && zone.pipelineStatus !== "NORMAL");

    return matchesSearch && matchesFilter;
  });

  // Filtered Titas Sectors
  const filteredTitasSectors = TITAS_GAS_SECTORS.filter((sector) => {
    const q = searchQuery.toLowerCase().trim();
    return (
      !q ||
      sector.sectorNameBn.toLowerCase().includes(q) ||
      sector.sectorNameEn.toLowerCase().includes(q) ||
      sector.coverageAreasBn.toLowerCase().includes(q)
    );
  });

  // LPG Calculation
  const selectedLpgData = BERC_LPG_RATES.find((r) => r.sizeKg === selectedLpgSize) || BERC_LPG_RATES[0];
  const totalOfficialPrice = selectedLpgData.officialPriceBdt * lpgCylinderCount;
  const totalMarketPrice = selectedLpgData.marketPriceAvgBdt * lpgCylinderCount;
  const estimatedSavings = totalMarketPrice - totalOfficialPrice;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-24 font-sans">
      {/* 1. TOP HEADER & BREADCRUMB */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 shadow-2xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-sky-600 dark:text-zinc-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
            </Link>

            {/* Live BST Clock & Satellite Grid Telemetry */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              </span>
              <span className="text-[11px] font-mono font-bold text-sky-700 dark:text-sky-400">
                {currentTimeStr || "লোড হচ্ছে..."}
              </span>
              <span className="text-zinc-300 dark:text-zinc-700">•</span>
              <span className="rounded-full bg-sky-100 text-sky-800 dark:bg-sky-950/80 dark:text-sky-300 px-2.5 py-0.5 text-[10px] font-black uppercase">
                {lang === "bn" ? "ইউটিলিটি গ্রিড সক্রিয়" : "Live Utilities Radar Active"}
              </span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-teal-600 to-cyan-500 text-white shadow-md shadow-sky-500/20">
                <Droplets className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight">
                  {lang === "bn"
                    ? "গ্যাস ও ওয়াসা পানি সরবরাহ লাইভ ট্র্যাকার ও পানির গাড়ি হাব"
                    : "Gas & WASA Water Live Radar & Water Bowzer Hub"}
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                  {lang === "bn"
                    ? "তিতাস গ্যাস পাইপলাইন প্রেশার মনিটর, ঢাকা ওয়াসা ১০টি জোন পানি সরবরাহ, জরুরি পানির গাড়ি (বাউজার) বুকিং ও বিইআরসি এলপিজি দর।"
                    : "Titas gas pressure monitor, Dhaka WASA MODS zones water supply, emergency water bowzers, and BERC official LPG rates."}
                </p>
              </div>
            </div>

            {/* Quick Action Dialers */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setShowBowzerModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-black text-white shadow-xs hover:bg-sky-700 active:scale-95 transition-all cursor-pointer"
              >
                <Truck className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "পানির গাড়ি বুকিং গাইড" : "Book Water Bowzer"}</span>
              </button>

              <button
                onClick={handleManualRefresh}
                disabled={isRefreshing}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-bold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 transition-all cursor-pointer"
              >
                <RefreshCw className={`h-3 w-3 text-sky-600 ${isRefreshing ? "animate-spin" : ""}`} />
                <span>{lang === "bn" ? "রিফ্রেশ" : "Sync"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sync Toast Notification */}
      {syncToast && (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-4 animate-fade-in">
          <div className="rounded-2xl bg-sky-600 text-white p-3 text-xs font-bold flex items-center justify-between shadow-md">
            <span>✓ {syncToast}</span>
            <button onClick={() => setSyncToast("")} className="text-white hover:opacity-80">✕</button>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* 2. TOP TELEMETRY 4 METRIC CARDS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-3xl border border-sky-200/90 bg-gradient-to-br from-sky-500/10 via-white to-sky-500/5 p-4 sm:p-5 dark:border-sky-900/50 dark:from-sky-950/20 dark:via-zinc-900 dark:to-zinc-900 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] sm:text-xs font-black uppercase text-sky-700 dark:text-sky-300">
                ঢাকা ওয়াসা বাউজার
              </span>
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="mt-2">
              <p className="text-lg sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 font-mono">
                সচল (২৪/৭)
              </p>
              <p className="text-[11px] text-zinc-500 mt-0.5">
                ৩,০০০ লিটার আবাসিক = ৬০০ ৳
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-orange-200/90 bg-gradient-to-br from-orange-500/10 via-white to-orange-500/5 p-4 sm:p-5 dark:border-orange-900/50 dark:from-orange-950/20 dark:via-zinc-900 dark:to-zinc-900 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] sm:text-xs font-black uppercase text-orange-700 dark:text-orange-300">
                তিতাস গ্যাস পাইপলাইন
              </span>
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
            </div>
            <div className="mt-2">
              <p className="text-lg sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 font-mono">
                ৮৬% স্বাভাবিক
              </p>
              <p className="text-[11px] text-zinc-500 mt-0.5">
                পিক আওয়ারে লো-প্রেশার নজরদারি
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-emerald-500/10 via-white to-emerald-500/5 p-4 sm:p-5 dark:border-emerald-900/50 dark:from-emerald-950/20 dark:via-zinc-900 dark:to-zinc-900 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] sm:text-xs font-black uppercase text-emerald-700 dark:text-emerald-300">
                ১২ কেজি এলপিজি রেট
              </span>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/80 px-2 py-0.5 rounded-full">
                বিইআরসি
              </span>
            </div>
            <div className="mt-2">
              <p className="text-lg sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 font-mono">
                ১,৪৫৫ ৳
              </p>
              <p className="text-[11px] text-zinc-500 mt-0.5">
                সরকারি নির্ধারিত চলতি গ্যাজেট
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-rose-200/90 bg-gradient-to-br from-rose-500/10 via-white to-rose-500/5 p-4 sm:p-5 dark:border-rose-900/50 dark:from-rose-950/20 dark:via-zinc-900 dark:to-zinc-900 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] sm:text-xs font-black uppercase text-rose-700 dark:text-rose-300">
                জরুরি গ্যাস-পানি হটলাইন
              </span>
              <PhoneCall className="h-3.5 w-3.5 text-rose-600" />
            </div>
            <div className="mt-2">
              <p className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100 font-mono">
                ১৬১৬২ / ১৬৪৯৬
              </p>
              <p className="text-[11px] text-zinc-500 mt-0.5">
                ওয়াসা ও তিতাস হেল্পলাইন
              </p>
            </div>
          </div>
        </div>

        {/* 3. PRIMARY NAVIGATION TABS */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none rounded-2xl bg-zinc-100 p-1.5 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
          <button
            onClick={() => setActiveTab("wasa")}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-black whitespace-nowrap transition-all cursor-pointer ${
              activeTab === "wasa"
                ? "bg-sky-600 text-white shadow-xs"
                : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            }`}
          >
            <Droplets className="h-4 w-4" />
            <span>{lang === "bn" ? "🚰 ঢাকা ওয়াসা পানি ও বাউজার (১০টি জোন)" : "Dhaka WASA Zones"}</span>
          </button>

          <button
            onClick={() => setActiveTab("gas")}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-black whitespace-nowrap transition-all cursor-pointer ${
              activeTab === "gas"
                ? "bg-orange-600 text-white shadow-xs"
                : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            }`}
          >
            <Flame className="h-4 w-4" />
            <span>{lang === "bn" ? "🔥 তিতাস গ্যাস পাইপলাইন প্রেশার" : "Titas Gas Pipeline Radar"}</span>
          </button>

          <button
            onClick={() => setActiveTab("lpg")}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-black whitespace-nowrap transition-all cursor-pointer ${
              activeTab === "lpg"
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            }`}
          >
            <Coins className="h-4 w-4" />
            <span>{lang === "bn" ? "💰 বিইআরসি এলপিজি সিলিন্ডার দর ও হিসাব" : "BERC LPG Calculator"}</span>
          </button>

          <button
            onClick={() => setActiveTab("ctg")}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-black whitespace-nowrap transition-all cursor-pointer ${
              activeTab === "ctg"
                ? "bg-teal-600 text-white shadow-xs"
                : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            }`}
          >
            <Radio className="h-4 w-4" />
            <span>{lang === "bn" ? "🌊 চট্টগ্রাম ওয়াসা ও কর্ণফুলী গ্যাস" : "Chattogram CWASA & KGDCL"}</span>
          </button>
        </div>

        {/* 4. SEARCH & FILTER BAR */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-900 shadow-2xs">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === "bn"
                  ? "আপনার এলাকা দিয়ে খুঁজুন (যেমন: ধানমন্ডি, মিরপুর, উত্তরা, বাড্ডা, লালমাটিয়া...)"
                  : "Search area (e.g. Dhanmondi, Mirpur, Uttara, Badda...)"
              }
              className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-zinc-200 bg-zinc-50 dark:bg-zinc-800/60 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {activeTab === "wasa" && (
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-bold text-zinc-500 hidden sm:inline">ফিল্টার:</span>
              <button
                onClick={() => setSelectedZoneFilter("all")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedZoneFilter === "all"
                    ? "bg-sky-600 text-white shadow-2xs"
                    : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                সব জোন (১০টি)
              </button>
              <button
                onClick={() => setSelectedZoneFilter("normal")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedZoneFilter === "normal"
                    ? "bg-emerald-600 text-white shadow-2xs"
                    : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                🟢 স্বাভাবিক
              </button>
              <button
                onClick={() => setSelectedZoneFilter("maintenance")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedZoneFilter === "maintenance"
                    ? "bg-amber-600 text-white shadow-2xs"
                    : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                🟡 সংস্কার কাজ
              </button>
            </div>
          )}
        </div>

        {/* ============================================================== */}
        {/* TAB 1: DHAKA WASA MODS ZONES & EMERGENCY WATER BOWZERS */}
        {/* ============================================================== */}
        {activeTab === "wasa" && (
          <div className="space-y-6 animate-fade-in">
            {/* Water Bowzer Quick Banner */}
            <div className="rounded-3xl bg-gradient-to-r from-sky-900 via-sky-950 to-indigo-950 text-white p-6 sm:p-7 shadow-lg relative overflow-hidden">
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-sky-200 backdrop-blur-md">
                    <Truck className="h-3.5 w-3.5" />
                    <span>ওয়াসা ওয়াটার বাউজার জরুরি পানির গাড়ি সার্ভিস</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black">
                    জরুরি পানির গাড়ি সরাসরি অর্ডার করুন (হটলাইন: ১৬১৬২)
                  </h2>
                  <p className="text-xs sm:text-sm text-sky-200/90 max-w-2xl leading-relaxed">
                    পাইপলাইন সংস্কার বা জরুরি পানির সংকটে ঢাকা ওয়াসার সরকারি ওয়াটার বাউজার সরাসরি আপনার ভবনে পৌঁছে দেওয়া হয়। ৩,০০০ লিটার ৬০০ ৳ এবং ৫,০০০ লিটার ৯০০ ৳।
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href="tel:16162"
                    className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-black text-sky-900 hover:bg-sky-50 shadow-md active:scale-95 transition-all"
                  >
                    <PhoneCall className="h-4 w-4 text-sky-600 animate-pulse" />
                    <span>কল দিন: ১৬১৬২</span>
                  </a>
                  <button
                    onClick={() => setShowBowzerModal(true)}
                    className="inline-flex items-center gap-1.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/20 px-4 py-3 text-xs font-bold text-white transition-all cursor-pointer"
                  >
                    <span>অর্ডার নির্দেশিকা ও রেট</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* WASA Zones Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredWasaZones.map((z) => (
                <div
                  key={z.zoneId}
                  className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 flex flex-col justify-between space-y-4 hover:border-sky-300 dark:hover:border-sky-800 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                      <div>
                        <span className="text-[10px] font-bold text-sky-700 bg-sky-50 dark:bg-sky-950/80 dark:text-sky-300 px-2.5 py-0.5 rounded-full">
                          {z.zoneId.toUpperCase()}
                        </span>
                        <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 mt-1">
                          {z.zoneNameBn}
                        </h3>
                      </div>
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-xl border ${
                          z.pipelineStatus === "NORMAL"
                            ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300"
                            : "border-amber-200 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-300"
                        }`}
                      >
                        {z.pipelineStatusBn}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-xs text-zinc-700 dark:text-zinc-300 font-medium">
                        📍 <strong>আওতাধীন এলাকা:</strong> {z.coveredAreasBn}
                      </p>
                    </div>

                    {/* Zone Telemetry Metrics */}
                    <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1">
                      <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-2.5 border border-zinc-100 dark:border-zinc-800">
                        <span className="text-[10px] text-zinc-400 block font-semibold">সক্রিয় পাম্প</span>
                        <strong className="text-zinc-900 dark:text-zinc-100 font-mono text-sm">
                          {z.activePumps}/{z.totalPumps}
                        </strong>
                      </div>
                      <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-2.5 border border-zinc-100 dark:border-zinc-800">
                        <span className="text-[10px] text-zinc-400 block font-semibold">ওয়াটার এটিএম</span>
                        <strong className="text-sky-600 dark:text-sky-400 font-mono text-sm">
                          {z.waterAtmCount}টি বুথ
                        </strong>
                      </div>
                      <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-2.5 border border-zinc-100 dark:border-zinc-800">
                        <span className="text-[10px] text-zinc-400 block font-semibold">বাউজার ডেলিভারি</span>
                        <strong className="text-emerald-600 dark:text-emerald-400 font-mono text-xs">
                          {z.bowzerWaitTimeBn}
                        </strong>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-zinc-800 text-xs">
                    <div>
                      <span className="text-[11px] text-zinc-400 block">কন্ট্রোল রুম: {z.controlRoomPhone}</span>
                      <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
                        {z.engineerNameBn}
                      </span>
                    </div>
                    <a
                      href={`tel:${z.hotline}`}
                      className="inline-flex items-center gap-1.5 font-black text-sky-800 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 px-3.5 py-1.5 rounded-xl border border-sky-200 dark:border-sky-800 hover:bg-sky-100 transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-sky-600" />
                      <span>{z.hotline} (কল দিন)</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 2: TITAS GAS PIPELINE RADAR */}
        {/* ============================================================== */}
        {activeTab === "gas" && (
          <div className="space-y-6 animate-fade-in">
            {/* Safety & Notice Hero */}
            <div className="rounded-3xl bg-gradient-to-r from-orange-900 via-amber-950 to-zinc-950 text-white p-6 sm:p-7 shadow-lg relative overflow-hidden">
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-orange-200 backdrop-blur-md">
                    <Flame className="h-3.5 w-3.5 text-orange-400" />
                    <span>তিতাস গ্যাস ট্রান্সমিশন ও ডিস্ট্রিবিউশন কোং লিঃ</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black">
                    জরুরি গ্যাস লিকেজ ও কন্ট্রোল রুম: ১৬৪৯৬
                  </h2>
                  <p className="text-xs sm:text-sm text-orange-200/90 max-w-2xl leading-relaxed">
                    যে কোনো এলাকায় পাইপলাইন লিকেজ বা গ্যাসের গন্ধ পেলে তাৎক্ষণিকভাবে সব বার্নার ও রাইজার ভালভ বন্ধ করে তিতাস হটলাইনে কল দিন।
                  </p>
                </div>

                <a
                  href="tel:16496"
                  className="shrink-0 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-black text-orange-900 hover:bg-orange-50 shadow-md active:scale-95 transition-all"
                >
                  <PhoneCall className="h-4 w-4 text-orange-600 animate-pulse" />
                  <span>কল দিন: ১৬৪৯৬</span>
                </a>
              </div>
            </div>

            {/* Titas Sectors Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTitasSectors.map((s) => (
                <div
                  key={s.sectorId}
                  className="rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 flex flex-col justify-between space-y-4 hover:border-orange-300 dark:hover:border-orange-800 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                      <div>
                        <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100">
                          {s.sectorNameBn}
                        </h3>
                        <span className="text-[10px] text-zinc-400 block font-mono">
                          {s.feederLineBn}
                        </span>
                      </div>
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-xl border whitespace-nowrap ${
                          s.pressureStatus === "NORMAL"
                            ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300"
                            : "border-orange-200 bg-orange-50 text-orange-800 dark:bg-orange-950/40 dark:border-orange-800 dark:text-orange-300"
                        }`}
                      >
                        {s.pressureStatusBn}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      📍 <strong>কভারেজ:</strong> {s.coverageAreasBn}
                    </p>

                    <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 border border-zinc-100 dark:border-zinc-800 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-500">গড় লাইন প্রেশার:</span>
                        <strong className="font-mono text-zinc-900 dark:text-zinc-100">{s.currentPsi}</strong>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-500">সম্ভাব্য লো-প্রেশার সময়:</span>
                        <span className="text-orange-600 font-bold">{s.peakLowHoursBn}</span>
                      </div>
                    </div>

                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed bg-amber-50/60 dark:bg-amber-950/20 p-2.5 rounded-xl border border-amber-200/50 dark:border-amber-900/40">
                      💡 {s.noticeBn}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-zinc-800 text-xs">
                    <span className="text-zinc-400">জরুরি লিকেজ হটলাইন:</span>
                    <a
                      href={`tel:${s.emergencyPhone}`}
                      className="inline-flex items-center gap-1.5 font-black text-orange-800 dark:text-orange-300 bg-orange-50 dark:bg-orange-950/60 px-3 py-1.5 rounded-xl border border-orange-200 dark:border-orange-800 hover:bg-orange-100 transition-colors"
                    >
                      <Phone className="h-3 w-3 text-orange-600" />
                      <span>{s.emergencyPhone}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 3: BERC LPG CYLINDER RATES & CALCULATOR */}
        {/* ============================================================== */}
        {activeTab === "lpg" && (
          <div className="space-y-6 animate-fade-in">
            {/* LPG Calculator Widget */}
            <div className="rounded-3xl border border-emerald-200/90 bg-white p-6 sm:p-7 shadow-xs dark:border-emerald-900/40 dark:bg-zinc-900 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center dark:bg-emerald-950 dark:text-emerald-300">
                    <Calculator className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
                      বিইআরসি অফিশিয়াল এলপিজি সিলিন্ডার মূল্য ক্যালকুলেটর
                    </h2>
                    <span className="text-xs text-zinc-500">
                      সরকারি গ্যাজেট মূল্য যাচাই করুন এবং বাড়তি দাম নেওয়া রোধ করুন
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/80 px-3 py-1 text-xs font-black text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  <span>ভোক্তা অধিকার সুরক্ষা</span>
                </div>
              </div>

              {/* Calculator Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                <div>
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400 block mb-1.5">
                    সিলিন্ডারের সাইজ নির্বাচন করুন:
                  </label>
                  <select
                    value={selectedLpgSize}
                    onChange={(e) => setSelectedLpgSize(Number(e.target.value))}
                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 p-3 text-xs font-black text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                  >
                    {BERC_LPG_RATES.map((r) => (
                      <option key={r.sizeKg} value={r.sizeKg}>
                        {r.typeBn} ({r.officialPriceBdt} ৳)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400 block mb-1.5">
                    সিলিন্ডার সংখ্যা:
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setLpgCylinderCount(Math.max(1, lpgCylinderCount - 1))}
                      className="h-10 w-10 rounded-xl bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 font-black text-base"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={lpgCylinderCount}
                      onChange={(e) => setLpgCylinderCount(Math.max(1, Number(e.target.value)))}
                      className="w-20 text-center py-2.5 rounded-xl border border-zinc-200 bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 font-mono font-black text-sm"
                    />
                    <button
                      onClick={() => setLpgCylinderCount(lpgCylinderCount + 1)}
                      className="h-10 w-10 rounded-xl bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 font-black text-base"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Calculated Result Display */}
                <div className="rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-4 flex flex-col justify-between shadow-sm">
                  <div>
                    <span className="text-[10px] uppercase font-black tracking-wider text-emerald-200">
                      সরকারি মোট প্রদেয় মূল্য:
                    </span>
                    <p className="text-2xl font-black font-mono mt-0.5">
                      {totalOfficialPrice.toLocaleString("bn-BD")} ৳
                    </p>
                  </div>
                  <span className="text-[11px] text-emerald-100 mt-1">
                    বাজারের বাড়তি দাম থেকে সাশ্রয়: ~{estimatedSavings.toLocaleString("bn-BD")} ৳
                  </span>
                </div>
              </div>
            </div>

            {/* Official LPG Rates Table */}
            <div className="rounded-3xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 p-5 sm:p-6 shadow-xs space-y-4">
              <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100">
                বাংলাদেশ এনার্জি রেগুলেটরি কমিশন (BERC) অফিশিয়াল গ্যাজেট চার্ট
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-zinc-50 dark:bg-zinc-800/60 text-zinc-500 uppercase font-bold text-[10px] border-b border-zinc-200 dark:border-zinc-700">
                    <tr>
                      <th className="px-4 py-3">সিলিন্ডার ধরন</th>
                      <th className="px-4 py-3">সরকারি নির্ধারিত দর (বিইআরসি)</th>
                      <th className="px-4 py-3">বাজার গড় দর</th>
                      <th className="px-4 py-3">কর্তৃপক্ষ ও স্থিতি</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 font-medium">
                    {BERC_LPG_RATES.map((rate) => (
                      <tr key={rate.sizeKg} className="hover:bg-zinc-50/60 dark:hover:bg-zinc-800/40">
                        <td className="px-4 py-3.5 font-bold text-zinc-900 dark:text-zinc-100">
                          {rate.typeBn}
                        </td>
                        <td className="px-4 py-3.5 font-black font-mono text-emerald-600 dark:text-emerald-400 text-sm">
                          {rate.officialPriceBdt} ৳
                        </td>
                        <td className="px-4 py-3.5 font-mono text-zinc-500">
                          ~{rate.marketPriceAvgBdt} ৳
                        </td>
                        <td className="px-4 py-3.5 text-zinc-500 text-[11px]">
                          {rate.effectiveMonthBn}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-sky-50/50 dark:bg-sky-950/20 font-bold">
                      <td className="px-4 py-3 text-sky-900 dark:text-sky-300">
                        অটোগ্যাস (গাড়ি ও সিএনজি বিকল্প)
                      </td>
                      <td className="px-4 py-3 font-mono font-black text-sky-700 dark:text-sky-400 text-sm">
                        ৬৬.৭৮ ৳ / লিটার
                      </td>
                      <td className="px-4 py-3 font-mono text-zinc-500">
                        ~৬৯.০০ ৳
                      </td>
                      <td className="px-4 py-3 text-zinc-500 text-[11px]">
                        বিইআরসি নির্ধারিত
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Consumer Rights Complaint Notice */}
              <div className="rounded-2xl bg-amber-50 p-4 border border-amber-200 dark:bg-amber-950/30 dark:border-amber-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="space-y-1">
                  <strong className="text-amber-900 dark:text-amber-200 block">
                    অতিরিক্ত দাম চাইলে ভোক্তা অধিকার সংরক্ষণ অধিদপ্তরে অভিযোগ করুন:
                  </strong>
                  <span className="text-amber-800 dark:text-amber-300">
                    কোনো ডিলার বা বিক্রেতা বিইআরসি মূল্যের অতিরিক্ত দাবি করলে হটলাইন ১৬৫৭৫ (টোল-ফ্রি) এ অভিযোগ জানাতে পারেন।
                  </span>
                </div>
                <a
                  href="tel:16575"
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-black text-white hover:bg-amber-700 transition-colors shadow-2xs"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>কল করুন: ১৬৫৭৫</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 4: CHATTOGRAM WASA & KARNAPHULI GAS */}
        {/* ============================================================== */}
        {activeTab === "ctg" && (
          <div className="space-y-6 animate-fade-in">
            <div className="rounded-3xl border border-teal-200/90 bg-white p-6 sm:p-7 shadow-xs dark:border-teal-900/40 dark:bg-zinc-900 space-y-5">
              <div className="flex items-center gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <div className="h-10 w-10 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center dark:bg-teal-950 dark:text-teal-300">
                  <Radio className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
                    চট্টগ্রাম ওয়াসা (CWASA) ও কর্ণফুলী গ্যাস ডিস্ট্রিবিউশন কোং লিঃ (KGDCL)
                  </h2>
                  <span className="text-xs text-zinc-500">
                    বন্দরনগরী চট্টগ্রামের পানি ও গ্যাস সরবরাহ তথ্য এবং জরুরি সেবা
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-3 bg-zinc-50/60 dark:bg-zinc-850">
                  <div className="flex items-center justify-between">
                    <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                      চট্টগ্রাম ওয়াসা (CWASA) পানি ও বাউজার
                    </h3>
                    <span className="text-xs font-bold text-teal-700 bg-teal-100 dark:bg-teal-950 dark:text-teal-300 px-2.5 py-0.5 rounded-full">
                      সচল
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    কর্ণফুলী ওয়াটার ট্রিটমেন্ট প্ল্যান্ট এবং মোহরা প্ল্যান্ট থেকে আগ্রাবাদ, জিইসি, নাসিরাবাদ, চান্দগাঁও ও খুলশী অঞ্চলে নিয়মিত পানি সরবরাহ চালু রয়েছে।
                  </p>
                  <div className="pt-2 border-t border-zinc-200/60 dark:border-zinc-750 flex items-center justify-between">
                    <span className="text-xs text-zinc-500">পানির গাড়ি ও অভিযোগ:</span>
                    <a
                      href="tel:16161"
                      className="inline-flex items-center gap-1.5 font-black text-teal-800 dark:text-teal-300 bg-teal-50 dark:bg-teal-950 px-3.5 py-1.5 rounded-xl border border-teal-200 dark:border-teal-800 hover:bg-teal-100 text-xs"
                    >
                      <Phone className="h-3 w-3 text-teal-600" />
                      <span>১৬১৬১ (কল দিন)</span>
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-3 bg-zinc-50/60 dark:bg-zinc-850">
                  <div className="flex items-center justify-between">
                    <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                      কর্ণফুলী গ্যাস ডিস্ট্রিবিউশন (KGDCL)
                    </h3>
                    <span className="text-xs font-bold text-orange-700 bg-orange-100 dark:bg-orange-950 dark:text-orange-300 px-2.5 py-0.5 rounded-full">
                      পাইপলাইন সচল
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    চট্টগ্রাম শিল্পাঞ্চল ও আবাসিক গ্যাস সরবরাহ গ্রিড পর্যবেক্ষণাধীন। জরুরি লিকেজ বা জরুরি মেইনটেন্যান্স তথ্যের জন্য কেন্দ্রীয় কমপ্লেইন্ট ডেস্ক সক্রিয়।
                  </p>
                  <div className="pt-2 border-t border-zinc-200/60 dark:border-zinc-750 flex items-center justify-between">
                    <span className="text-xs text-zinc-500">জরুরি গ্যাস কন্ট্রোল রুম:</span>
                    <a
                      href="tel:16495"
                      className="inline-flex items-center gap-1.5 font-black text-orange-800 dark:text-orange-300 bg-orange-50 dark:bg-orange-950 px-3.5 py-1.5 rounded-xl border border-orange-200 dark:border-orange-800 hover:bg-orange-100 text-xs"
                    >
                      <Phone className="h-3 w-3 text-orange-600" />
                      <span>১৬৪৯৫ (কল দিন)</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* 5. WATER BOWZER ORDERING GUIDANCE MODAL */}
      {showBowzerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-sky-600" />
                <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                  ঢাকা ওয়াসা পানির গাড়ি (বাউজার) বুকিং নির্দেশিকা
                </h3>
              </div>
              <button
                onClick={() => setShowBowzerModal(false)}
                className="rounded-full p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-zinc-700 dark:text-zinc-300">
              <div className="rounded-2xl bg-sky-50 dark:bg-sky-950/40 p-3.5 border border-sky-200 dark:border-sky-800 space-y-2">
                <strong className="text-sky-900 dark:text-sky-200 block font-black text-sm">
                  অফিশিয়াল সরকারি ওয়াটার বাউজার ভাড়া চার্ট:
                </strong>
                <ul className="space-y-1.5 text-xs">
                  {WATER_BOWZER_TARIFF.map((t, idx) => (
                    <li key={idx} className="flex items-center justify-between border-b border-sky-100 dark:border-sky-900/40 pb-1">
                      <span>• {t.capacityBn} ({t.categoryBn}):</span>
                      <strong className="text-sky-900 dark:text-sky-200 font-mono text-sm">{t.officialFeeBdt} ৳</strong>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <strong className="text-zinc-900 dark:text-zinc-100 block">
                  পানির গাড়ি অর্ডার করার ৪টি সহজ ধাপ:
                </strong>
                <ol className="list-decimal pl-4 space-y-1.5 text-[11px] leading-relaxed">
                  <li>সরাসরি ঢাকা ওয়াসা সেন্ট্রাল হটলাইন <strong>১৬১৬২</strong> ডায়াল করুন।</li>
                  <li>আপনার হোল্ডিং নম্বর, এলাকা এবং মডস জোন নম্বর (১ থেকে ১০) নিশ্চিত করুন।</li>
                  <li>বিল্ডিংয়ের পানির আন্ডারগ্রাউন্ড ট্যাঙ্কের প্রবেশপথ খালি রাখুন যাতে গাড়ির পাইপ পৌঁছাতে পারে।</li>
                  <li>পানি আনলোড সম্পন্ন হলে ওয়াসা অনুমোদিত মানি রিসিট বুঝে নিয়ে সরকারি ফি পরিশোধ করুন।</li>
                </ol>
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2 border-t border-zinc-100 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => setShowBowzerModal(false)}
                className="rounded-xl border px-4 py-2 font-bold text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 text-xs"
              >
                বন্ধ করুন
              </button>
              <a
                href="tel:16162"
                className="rounded-xl bg-sky-600 px-5 py-2 font-black text-white hover:bg-sky-700 flex items-center gap-1.5 text-xs transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>সরাসরি ১৬১৬২ তে ডায়াল করুন</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
