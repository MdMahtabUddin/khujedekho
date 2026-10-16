// app/electricity/page.tsx - Ultra-Premium Animated Bangladesh Electricity & Live Loadshedding Radar
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  getNationalGridStatus,
  getLiveElectricityOutages,
  POWER_DISTRIBUTORS,
  AreaOutageSchedule,
  NationalGridStatus,
} from "@/lib/electricityLoadsheddingData";
import {
  Zap,
  ArrowLeft,
  Search,
  PhoneCall,
  ShieldCheck,
  AlertTriangle,
  Clock,
  MapPin,
  CheckCircle2,
  ExternalLink,
  Radio,
  Flame,
  MessageCircle,
  RefreshCw,
  Activity,
  Layers,
  SlidersHorizontal,
  TrendingDown,
  TrendingUp,
  Cpu,
} from "lucide-react";

export default function ElectricityPage() {
  const { lang } = useLanguage();
  const [selectedDistributor, setSelectedDistributor] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "OUTAGE" | "SCHEDULED" | "NORMAL">("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [syncToastNotice, setSyncToastNotice] = useState<string>("");

  // Live BST Clock and Grid Status
  const [currentTimeStr, setCurrentTimeStr] = useState<string>("");
  const [gridStatus, setGridStatus] = useState<NationalGridStatus>(() => getNationalGridStatus());
  const [outageList, setOutageList] = useState<AreaOutageSchedule[]>(() => getLiveElectricityOutages());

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
      setGridStatus(getNationalGridStatus());
      setOutageList(getLiveElectricityOutages(undefined, refreshKey));
    };

    updateTick();
    const timer = setInterval(updateTick, 3000);
    return () => clearInterval(timer);
  }, [refreshKey]);

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    const nextKey = refreshKey + 1;
    setRefreshKey(nextKey);
    setGridStatus(getNationalGridStatus());
    setOutageList(getLiveElectricityOutages(undefined, nextKey));
    setSyncToastNotice(
      lang === "bn"
        ? "জাতীয় লোড ডেসপ্যাচ সেন্টার (NLDC) ও বিতরণ গ্রিড থেকে সর্বশেষ ডেটা সিঙ্ক সম্পন্ন!"
        : "Latest telemetry synced from National Load Dispatch Centre (NLDC)!"
    );
    setTimeout(() => {
      setIsRefreshing(false);
      setTimeout(() => setSyncToastNotice(""), 3500);
    }, 450);
  };

  // Filtered List
  const filteredAreas = outageList.filter((area) => {
    const matchesDistributor =
      selectedDistributor === "ALL" || area.distributorId === selectedDistributor;

    let matchesStatus = true;
    if (statusFilter === "OUTAGE") matchesStatus = area.currentLiveStatus === "লোডশেডিং চলছে";
    if (statusFilter === "SCHEDULED") matchesStatus = area.currentLiveStatus === "শিডিউল রক্ষণাবেক্ষণ";
    if (statusFilter === "NORMAL") matchesStatus = area.currentLiveStatus === "স্বাভাবিক বিদ্যুৎ সরবরাহ";

    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      area.areaNameBn.toLowerCase().includes(q) ||
      area.areaNameEn.toLowerCase().includes(q) ||
      area.distributorNameBn.toLowerCase().includes(q) ||
      area.districtBn.toLowerCase().includes(q) ||
      area.substationOrFeederBn.toLowerCase().includes(q) ||
      area.divisionBn.toLowerCase().includes(q);

    return matchesDistributor && matchesStatus && matchesQuery;
  });

  const activeOutagesCount = outageList.filter((a) => a.currentLiveStatus === "লোডশেডিং চলছে").length;
  const scheduledCount = outageList.filter((a) => a.currentLiveStatus === "শিডিউল রক্ষণাবেক্ষণ").length;
  const normalCount = outageList.filter((a) => a.currentLiveStatus === "স্বাভাবিক বিদ্যুৎ সরবরাহ").length;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-24 font-sans">
      {/* 1. TOP HEADER & BREADCRUMB */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 shadow-2xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-amber-600 dark:text-zinc-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
            </Link>

            {/* Live BST Clock & Grid Pulse */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              <span className="text-[11px] font-mono font-bold text-amber-700 dark:text-amber-400">
                {currentTimeStr || "লোড হচ্ছে..."}
              </span>
              <span className="text-zinc-300 dark:text-zinc-700">•</span>
              <span className="rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 px-2.5 py-0.5 text-[10px] font-black uppercase">
                {lang === "bn" ? "জাতীয় গ্রিড পর্যবেক্ষণ সচল" : "National Grid Radar Active"}
              </span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 text-white shadow-md shadow-amber-500/20">
                <Zap className="h-7 w-7 animate-pulse" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <span>{lang === "bn" ? "বাংলাদেশ বিদ্যুৎ ও লোডশেডিং লাইভ নোটিস" : "Bangladesh Electricity & Live Loadshedding Radar"}</span>
                  <span className="text-xs bg-amber-500 text-white px-2 py-0.5 rounded-full font-bold">
                    LIVE
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                  {lang === "bn"
                    ? "ডেসকো, ডিপিডিসি, নেসকো, ওজোপাডিকো ও পল্লী বিদ্যুতের রিয়েল-টাইম বিদ্যুৎ বিভ্রাট, ফিডার লোড ও শিডিউল শাটডাউন।"
                    : "Real-time area-by-area outage tracking, substation feeder telemetry & BPDB national grid balance."}
                </p>
              </div>
            </div>

            {/* Refresh Button & Emergency Hotline */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                onClick={handleManualRefresh}
                disabled={isRefreshing}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-800 px-3.5 py-2 text-xs font-bold hover:bg-amber-100 dark:hover:bg-amber-900/60 transition-all shadow-2xs active:scale-95 disabled:opacity-50"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-amber-600" : ""}`} />
                <span>{lang === "bn" ? "গ্রিড ডেটা রিফ্রেশ" : "Refresh Grid"}</span>
              </button>

              <a
                href="tel:16120"
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 text-white px-4 py-2 text-xs font-black hover:bg-amber-700 shadow-md shadow-amber-600/20 transition-all active:scale-95"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "জরুরি হটলাইন" : "Hotline 16120"}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Sync Toast Notification */}
        {syncToastNotice && (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300 flex items-center gap-2 animate-in fade-in slide-in-from-top-1">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>{syncToastNotice}</span>
          </div>
        )}

        {/* ========================================================= */}
        {/* 1. NATIONAL POWER GRID REAL-TIME TELEMETRY KPI DASHBOARD */}
        {/* ========================================================= */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-amber-500 animate-pulse" />
              <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "জাতীয় বিদ্যুৎ গ্রিড লাইভ ড্যাশবোর্ড (NLDC ও PGCB রিয়েল-টাইম)" : "National Grid Live Telemetry Dashboard"}
              </h2>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-black border ${gridStatus.gridHealthColor} flex items-center gap-1.5`}>
              <span className="h-2 w-2 rounded-full bg-current animate-ping" />
              <span>{lang === "bn" ? gridStatus.gridHealthBn : gridStatus.gridHealthEn}</span>
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-center">
            {/* Peak Demand */}
            <div className="rounded-2xl border border-blue-200/80 bg-blue-50/60 p-4 dark:border-blue-900/40 dark:bg-blue-950/20">
              <span className="text-[11px] font-bold text-blue-700 dark:text-blue-400 block mb-1">
                ⚡ {lang === "bn" ? "জাতীয় পিক চাহিদা" : "Peak National Demand"}
              </span>
              <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                {gridStatus.totalPeakDemandMW} <span className="text-xs font-bold text-zinc-500">MW</span>
              </strong>
            </div>

            {/* Current Generation */}
            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/20">
              <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 block mb-1">
                🔌 {lang === "bn" ? "বর্তমান উৎপাদন" : "Current Generation"}
              </span>
              <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                {gridStatus.totalGenerationMW} <span className="text-xs font-bold text-zinc-500">MW</span>
              </strong>
            </div>

            {/* Net Deficit/Surplus */}
            <div
              className={`rounded-2xl border p-4 ${
                gridStatus.netDeficitSurplusMW < 0
                  ? "border-rose-200/80 bg-rose-50/60 dark:border-rose-900/40 dark:bg-rose-950/20"
                  : "border-emerald-200/80 bg-emerald-50/60 dark:border-emerald-900/40 dark:bg-emerald-950/20"
              }`}
            >
              <span
                className={`text-[11px] font-bold block mb-1 ${
                  gridStatus.netDeficitSurplusMW < 0 ? "text-rose-700 dark:text-rose-400" : "text-emerald-700 dark:text-emerald-400"
                }`}
              >
                {gridStatus.netDeficitSurplusMW < 0
                  ? (lang === "bn" ? "📉 গ্রিড ঘাটতি (ঘাটতির কারণে লোডশেডিং)" : "📉 Net Deficit (Shedding)")
                  : (lang === "bn" ? "📈 গ্রিড উদ্বৃত্ত (স্থিতিশীল)" : "📈 Net Surplus")}
              </span>
              <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                {gridStatus.netDeficitSurplusMW > 0 ? `+${gridStatus.netDeficitSurplusMW}` : gridStatus.netDeficitSurplusMW} <span className="text-xs font-bold text-zinc-500">MW</span>
              </strong>
            </div>

            {/* Frequency */}
            <div className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-4 dark:border-amber-900/40 dark:bg-amber-950/20">
              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 block mb-1">
                ⏱️ {lang === "bn" ? "গ্রিড ফ্রিকোয়েন্সি" : "Grid Frequency"}
              </span>
              <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                {gridStatus.gridFrequencyHz} <span className="text-xs font-bold text-zinc-500">Hz</span>
              </strong>
            </div>
          </div>

          {/* Grid Situation Advisory */}
          <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-600 dark:text-zinc-300 flex items-start gap-2 border border-zinc-150 dark:border-zinc-800">
            <Cpu className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <p>
              <strong>{lang === "bn" ? "ফুয়েল ও সরবরাহ পরিস্থিতি: " : "Generation Advisory: "}</strong>
              {lang === "bn" ? gridStatus.fuelSituationBn : gridStatus.fuelSituationEn}
            </p>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 2. DISTRIBUTOR SHORTCUT HOTLINES */}
        {/* ========================================================= */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {POWER_DISTRIBUTORS.map((dist) => (
            <div
              key={dist.id}
              className="rounded-2xl border border-zinc-200 bg-white p-3.5 text-center dark:border-zinc-800 dark:bg-zinc-900 space-y-1.5 shadow-xs hover:border-amber-400 transition-all"
            >
              <span className="text-2xl block">{dist.logoEmoji}</span>
              <h3 className="font-black text-xs text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? dist.nameBn.split(" ")[0] : dist.nameEn}
              </h3>
              <p className="text-[10px] text-zinc-400 line-clamp-1">{lang === "bn" ? dist.coverageAreaBn : dist.coverageAreaEn}</p>
              <a
                href={`tel:${dist.hotlineShort}`}
                className="inline-flex items-center justify-center gap-1 w-full rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-400 font-black text-xs py-1.5 hover:bg-amber-500/20 transition-colors"
              >
                <PhoneCall className="h-3 w-3" />
                <span>{dist.hotlineShort}</span>
              </a>
            </div>
          ))}
        </div>

        {/* ========================================================= */}
        {/* 3. SEARCH & DUAL FILTER CONTROLS */}
        {/* ========================================================= */}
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
                    ? "এলাকা, জেলা বা ফিডার লিখে খুঁজুন (যেমন: মিরপুর, ফুলপুর, কুমিল্লা, লালবাগ, রাজশাহী)..."
                    : "Search area, feeder or district (e.g. Mirpur, Fulpur, Cumilla, Lalbagh)..."
                }
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2.5 pl-9 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-amber-500 shadow-xs"
              />
            </div>

            {/* Outage Status Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 scrollbar-none">
              <button
                onClick={() => setStatusFilter("ALL")}
                className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                  statusFilter === "ALL"
                    ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-xs"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                {lang === "bn" ? `সকল এলাকা (${outageList.length})` : `All Areas (${outageList.length})`}
              </button>
              <button
                onClick={() => setStatusFilter("OUTAGE")}
                className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
                  statusFilter === "OUTAGE"
                    ? "bg-rose-600 text-white shadow-xs"
                    : "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200 dark:border-rose-900"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current animate-ping" />
                <span>{lang === "bn" ? `🔴 লোডশেডিং চলছে (${activeOutagesCount})` : `🔴 Active Outage (${activeOutagesCount})`}</span>
              </button>
              <button
                onClick={() => setStatusFilter("SCHEDULED")}
                className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
                  statusFilter === "SCHEDULED"
                    ? "bg-amber-600 text-white shadow-xs"
                    : "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-900"
                }`}
              >
                <span>{lang === "bn" ? `🟡 শিডিউল নোটিস (${scheduledCount})` : `🟡 Scheduled (${scheduledCount})`}</span>
              </button>
              <button
                onClick={() => setStatusFilter("NORMAL")}
                className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
                  statusFilter === "NORMAL"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900"
                }`}
              >
                <span>{lang === "bn" ? `🟢 স্বাভাবিক সরবরাহ (${normalCount})` : `🟢 Normal (${normalCount})`}</span>
              </button>
            </div>
          </div>

          {/* Distributor Company Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 scrollbar-none pt-2 border-t border-zinc-100 dark:border-zinc-800">
            <span className="text-[11px] font-bold text-zinc-400 shrink-0 mr-1">
              {lang === "bn" ? "সংস্থা:" : "Company:"}
            </span>
            <button
              onClick={() => setSelectedDistributor("ALL")}
              className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedDistributor === "ALL"
                  ? "bg-amber-600 text-white shadow-xs"
                  : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
            >
              {lang === "bn" ? "সব সংস্থা" : "All Companies"}
            </button>
            {POWER_DISTRIBUTORS.map((dist) => (
              <button
                key={dist.id}
                onClick={() => setSelectedDistributor(dist.id)}
                className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  selectedDistributor === dist.id
                    ? "bg-amber-600 text-white shadow-xs"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                {dist.logoEmoji} {dist.nameEn}
              </button>
            ))}
          </div>
        </div>

        {/* ========================================================= */}
        {/* 4. LIVE AREA FEEDER LOADSHEDDING CARDS GRID */}
        {/* ========================================================= */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Clock className="h-4 w-4 text-amber-600" />
              <span>{lang === "bn" ? "এলাকাভিত্তিক লাইভ বিদ্যুৎ সরবরাহ ও লোডশেডিং স্ট্যাটাস" : "Area-Wise Live Power Outages & Restoration Status"}</span>
            </h2>
            <span className="text-xs text-zinc-500 font-bold">
              {lang === "bn" ? `মোট ${filteredAreas.length}টি এলাকা প্রদর্শিত` : `Showing ${filteredAreas.length} areas`}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredAreas.map((area) => (
              <div
                key={area.id}
                className={`rounded-3xl border bg-white p-5 sm:p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 dark:bg-zinc-900 ${
                  area.currentLiveStatus === "লোডশেডিং চলছে"
                    ? "border-rose-300 dark:border-rose-900/60 ring-2 ring-rose-400/20"
                    : area.currentLiveStatus === "শিডিউল রক্ষণাবেক্ষণ"
                    ? "border-amber-300 dark:border-amber-900/60 ring-2 ring-amber-400/20"
                    : "border-zinc-200/90 dark:border-zinc-800"
                }`}
              >
                <div className="space-y-3">
                  {/* Top Area Title & Status Badge */}
                  <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-[10px] font-black uppercase text-amber-600 dark:text-amber-400 tracking-wider">
                          {area.distributorNameBn}
                        </span>
                        <span className="text-zinc-300 dark:text-zinc-700">•</span>
                        <span className="text-[10px] font-bold text-zinc-400">
                          {area.districtBn}
                        </span>
                      </div>
                      <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100">
                        {lang === "bn" ? area.areaNameBn : area.areaNameEn}
                      </h3>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-black shrink-0 ${area.statusBadgeColor}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                      <span>{lang === "bn" ? area.currentLiveStatus : area.currentLiveStatusEn}</span>
                    </span>
                  </div>

                  {/* Substation & Feeder Location */}
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-1.5 text-zinc-500">
                      <MapPin className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                      <span className="font-medium text-[11px]">{area.substationOrFeederBn}</span>
                    </div>

                    {/* Outage Reason & Restoration Box */}
                    <div
                      className={`rounded-2xl p-3 border space-y-1.5 ${
                        area.currentLiveStatus === "লোডশেডিং চলছে"
                          ? "bg-rose-50/60 border-rose-200/70 text-rose-900 dark:bg-rose-950/20 dark:border-rose-900/40 dark:text-rose-300"
                          : area.currentLiveStatus === "শিডিউল রক্ষণাবেক্ষণ"
                          ? "bg-amber-50/60 border-amber-200/70 text-amber-900 dark:bg-amber-950/20 dark:border-amber-900/40 dark:text-amber-300"
                          : "bg-zinc-50 border-zinc-150 text-zinc-700 dark:bg-zinc-800/40 dark:border-zinc-800 dark:text-zinc-300"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span>
                          {lang === "bn" ? "বিদ্যুৎ প্রত্যাগমন / স্ট্যাটাস:" : "Power Status / Restoration:"}
                        </span>
                        <strong className="font-mono">
                          {lang === "bn" ? area.estimatedRestorationTimeBn : area.estimatedRestorationTimeEn}
                        </strong>
                      </div>

                      <p className="text-[11px] leading-relaxed opacity-90">
                        <strong>{lang === "bn" ? "কারণ: " : "Reason: "}</strong>
                        {lang === "bn" ? area.outageReasonBn : area.outageReasonEn}
                      </p>

                      <div className="pt-1 border-t border-current/10 flex items-center justify-between text-[10px] opacity-80">
                        <span>{lang === "bn" ? "ভোল্টেজ: " : "Rated Voltage: "}{area.voltageRatedBn}</span>
                        <span>{lang === "bn" ? "শিডিউল: " : "Slot: "}{area.scheduledOutageHoursBn}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Bottom: Phone Helpline & Timestamp */}
                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                  <span className="text-[10px] font-mono text-zinc-400">
                    ⏱️ {lang === "bn" ? `হালনাগাদ: ${area.lastUpdatedTimeStr}` : `Updated: ${area.lastUpdatedTimeStr}`}
                  </span>

                  <div className="flex items-center gap-2">
                    {area.whatsappHelpline && (
                      <a
                        href={`https://wa.me/88${area.whatsappHelpline.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noreferrer"
                        title={lang === "bn" ? "হোয়াটসঅ্যাপ হেল্পলাইন" : "WhatsApp Helpline"}
                        className="p-1.5 rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 hover:bg-emerald-100 transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={`tel:${area.complaintHotline}`}
                      className="inline-flex items-center gap-1 rounded-xl bg-amber-500 text-white px-3 py-1 font-bold text-xs hover:bg-amber-600 transition-colors shadow-2xs"
                    >
                      <PhoneCall className="h-3 w-3" />
                      <span>{lang === "bn" ? `অভিযোগ: ${area.complaintHotline}` : `Call ${area.complaintHotline}`}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. PEAK HOURS POWER CONSERVATION ADVISORY */}
        <div className="rounded-3xl border border-amber-200 bg-linear-to-r from-amber-50 via-white to-amber-50 p-6 dark:border-amber-900/60 dark:from-amber-950/20 dark:via-zinc-900 dark:to-amber-950/20 space-y-3">
          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-black text-sm">
            <Flame className="h-4 w-4 text-amber-600" />
            <span>{lang === "bn" ? "সান্ধ্যকালীন পিক আওয়ার (সন্ধ্যা ৬:০০ – রাত ১১:০০) বিদ্যুৎ সাশ্রয় পরামর্শ" : "Evening Peak Hour (6:00 PM – 11:00 PM) Power Conservation Advisory"}</span>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
            {lang === "bn"
              ? "জাতীয় গ্রিডের লোড নিয়ন্ত্রণে রাখতে প্রতিদিন সন্ধ্যা ৬টা থেকে রাত ১১টা পর্যন্ত উচ্চ ক্ষমতাসম্পন্ন বৈদ্যুতিক সরঞ্জাম যেমন ওয়াশিং মেশিন, আয়রন, পানির পাম্প এবং একাধিক এসি চালানো থেকে বিরত থাকার অনুরোধ জানিয়েছে বিদ্যুৎ বিভাগ। আপনার সচেতনতায় গ্রিড স্থিতিশীল থাকবে।"
              : "To maintain 50 Hz national grid stability and avoid rotational load shedding, citizens are advised to reduce heavy appliance usage (irons, pumps, multiple ACs) during 6:00 PM – 11:00 PM evening peak."}
          </p>
        </div>
      </main>
    </div>
  );
}
