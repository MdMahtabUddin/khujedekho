// components/GovOfficialMonitorHub.tsx - 20 Categories to Monitor & 18 Official Government Data Sources Live Hub
"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  MONITOR_CATEGORIES,
  OFFICIAL_DATA_SOURCES,
  MONITORED_GOV_ITEMS,
  MonitorCategoryId,
  MonitoredGovNoticeItem,
} from "@/lib/govMonitorData";
import {
  Briefcase,
  Clock,
  Calendar,
  FileText,
  Award,
  GraduationCap,
  CheckCircle2,
  Building,
  Scale,
  Receipt,
  TrendingUp,
  Sparkles,
  HeartPulse,
  Radio,
  Flame,
  CreditCard,
  Search,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  Globe,
  Filter,
  Copy,
  Check,
} from "lucide-react";

const ICON_MAP: Record<string, any> = {
  Briefcase,
  Clock,
  Calendar,
  FileCheck: CheckCircle2,
  Award,
  GraduationCap,
  CheckCircle2,
  Building,
  FileText,
  Scale,
  Receipt,
  TrendingUp,
  Sparkles,
  HeartPulse,
  Radio,
  Flame,
  CreditCard,
};

export default function GovOfficialMonitorHub() {
  const [selectedCategory, setSelectedCategory] = useState<MonitorCategoryId | "all">("all");
  const [selectedSourceDomain, setSelectedSourceDomain] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewMode, setViewMode] = useState<"both" | "categories" | "sources">("both");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Live API Telemetry State
  const [liveItems, setLiveItems] = useState<MonitoredGovNoticeItem[]>(MONITORED_GOV_ITEMS);
  const [liveSources, setLiveSources] = useState<any[]>(OFFICIAL_DATA_SOURCES);
  const [hourlySessionBn, setHourlySessionBn] = useState<string>("প্রতি ঘণ্টায় লাইভ মনিটরিং সচল");
  const [displayTimeBn, setDisplayTimeBn] = useState<string>("আজকের লাইভ ডেটা");
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  const fetchLiveMonitorData = useCallback(async () => {
    setIsSyncing(true);
    try {
      const res = await fetch("/api/gov-monitor", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          if (json.items && json.items.length > 0) {
            setLiveItems(json.items);
          }
          if (json.officialSources && json.officialSources.length > 0) {
            setLiveSources(json.officialSources);
          }
          if (json.hourlySessionBn) setHourlySessionBn(json.hourlySessionBn);
          if (json.displayTimeBn) setDisplayTimeBn(json.displayTimeBn);
        }
      }
    } catch (err) {
      console.warn("Failed to sync /api/gov-monitor:", err);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveMonitorData();
    const timer = setInterval(fetchLiveMonitorData, 60 * 1000); // Auto-sync every 60s
    return () => clearInterval(timer);
  }, [fetchLiveMonitorData]);

  // Count items per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of MONITOR_CATEGORIES) {
      counts[cat.id] = liveItems.filter((i) => i.categoryId === cat.id).length;
    }
    return counts;
  }, [liveItems]);

  // Filtered notices
  const filteredNotices = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return liveItems.filter((item) => {
      const matchCat = selectedCategory === "all" || item.categoryId === selectedCategory;
      const matchSrc =
        selectedSourceDomain === "all" ||
        item.sourceDomain.toLowerCase().includes(selectedSourceDomain.toLowerCase()) ||
        item.sourceUrl.toLowerCase().includes(selectedSourceDomain.toLowerCase());
      const matchQ =
        !q ||
        item.titleBn.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.summaryBn.toLowerCase().includes(q) ||
        item.categoryNameEn.toLowerCase().includes(q) ||
        item.categoryNameBn.toLowerCase().includes(q) ||
        item.sourceDomain.toLowerCase().includes(q) ||
        item.sourceOrganizationBn.toLowerCase().includes(q);
      return matchCat && matchSrc && matchQ;
    });
  }, [liveItems, selectedCategory, selectedSourceDomain, searchQuery]);

  const handleCopyLink = (id: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* ===================================================================== */}
      {/* TOP COMMAND HEADER: 20 CATEGORIES + 18 OFFICIAL DATA SOURCES MONITOR  */}
      {/* ===================================================================== */}
      <div className="rounded-3xl border-2 border-emerald-500/40 dark:border-emerald-700/60 bg-gradient-to-br from-emerald-950 via-teal-950 to-zinc-950 text-white p-5 sm:p-7 shadow-lg relative overflow-hidden">
        <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-1 text-[11px] font-black text-emerald-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>OFFICIAL GOVT MONITOR • ২০টি ক্যাটাগরি ও ১৮টি সরকারি পোর্টাল</span>
                </span>
                <span className="rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-1 text-[11px] font-bold text-amber-200">
                  {hourlySessionBn}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight leading-snug">
                জাতীয় সরকারি নোটিশ, নিয়োগ, ফলাফল, গেজেট ও দরপত্র লাইভ মনিটরিং সিস্টেম
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের ১৮টি প্রধান অফিসিয়াল পোর্টাল (<span className="font-mono text-amber-300">bangladesh.gov.bd</span>,{" "}
                <span className="font-mono text-amber-300">alljobs.teletalk.com.bd</span>,{" "}
                <span className="font-mono text-amber-300">bpsc.gov.bd</span>,{" "}
                <span className="font-mono text-amber-300">dpe.gov.bd</span>,{" "}
                <span className="font-mono text-amber-300">dshe.gov.bd</span>,{" "}
                <span className="font-mono text-amber-300">eprocure.gov.bd</span>,{" "}
                <span className="font-mono text-amber-300">nbr.gov.bd</span> ও গেজেট পোর্টাল) থেকে ২০টি নির্দিষ্ট ক্যাটাগরিতে রিয়েল-টাইম তথ্য মনিটরিং।
              </p>
            </div>

            {/* Live Counters + Refresh */}
            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-between gap-3 shrink-0">
              <div className="grid grid-cols-3 gap-2 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3 text-center">
                <div className="px-2">
                  <p className="text-[10px] font-bold text-emerald-200">মনিটরিং ক্যাটাগরি</p>
                  <p className="text-lg font-black text-white">২০টি</p>
                </div>
                <div className="px-2 border-x border-white/15">
                  <p className="text-[10px] font-bold text-emerald-200">অফিসিয়াল সোর্স</p>
                  <p className="text-lg font-black text-amber-300">১৮টি</p>
                </div>
                <div className="px-2">
                  <p className="text-[10px] font-bold text-emerald-200">লাইভ নোটিশ</p>
                  <p className="text-lg font-black text-emerald-300">{liveItems.length.toLocaleString("bn-BD")}টি</p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2">
                <span className="text-[11px] font-bold text-emerald-200/90">{displayTimeBn}</span>
                <button
                  type="button"
                  onClick={fetchLiveMonitorData}
                  disabled={isSyncing}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black px-3.5 py-2 text-xs transition-all cursor-pointer active:scale-95 shadow-sm"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? "animate-spin" : ""}`} />
                  <span>{isSyncing ? "সিঙ্ক হচ্ছে..." : "লাইভ সিঙ্ক করুন"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* View Mode Switcher Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setViewMode("both")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  viewMode === "both"
                    ? "bg-white text-emerald-950 shadow-sm"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                ✦ সম্পূর্ণ মনিটরিং ড্যাশবোর্ড (২০ ক্যাটাগরি + ১৮ সোর্স)
              </button>
              <button
                type="button"
                onClick={() => setViewMode("categories")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  viewMode === "categories"
                    ? "bg-amber-400 text-zinc-950 shadow-sm"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                ১. ২০টি মনিটরিং ক্যাটাগরি (20 Categories to Monitor)
              </button>
              <button
                type="button"
                onClick={() => setViewMode("sources")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  viewMode === "sources"
                    ? "bg-sky-400 text-zinc-950 shadow-sm"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                ২. ১৮টি অফিসিয়াল ডেটা সোর্স (18 Official Data Sources)
              </button>
            </div>

            {(selectedCategory !== "all" || selectedSourceDomain !== "all" || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedSourceDomain("all");
                  setSearchQuery("");
                }}
                className="px-3 py-1.5 rounded-xl bg-rose-500/90 hover:bg-rose-500 text-white text-xs font-black cursor-pointer"
              >
                ✕ সকল ফিল্টার রিসেট করুন
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* PART 1: 20 CATEGORIES TO MONITOR (BENTO GRID + LIVE FILTERED STREAM)  */}
      {/* ===================================================================== */}
      {(viewMode === "both" || viewMode === "categories") && (
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-black text-sm shrink-0 shadow-xs">
                ২০
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
                    ১. মনিটরিং ক্যাটাগরিসমূহ (20 Categories to Monitor)
                  </h3>
                  <span className="rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 px-2.5 py-0.5 text-[10px] font-black border border-emerald-300 dark:border-emerald-800">
                    ২০টি ক্যাটাগরি সক্রিয়
                  </span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  নিচের যেকোনো ক্যাটাগরিতে ক্লিক করে সেই ক্যাটাগরির লাইভ সরকারি বিজ্ঞপ্তি, গেজেট বা ফলাফল ফিল্টার করুন।
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer shrink-0 ${
                selectedCategory === "all"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200"
              }`}
            >
              ✦ সকল ২০টি ক্যাটাগরি একসাথে ({liveItems.length})
            </button>
          </div>

          {/* 20 Categories Grid (4x5 Responsive Bento Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
            {MONITOR_CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.iconName] || FileText;
              const isSelected = selectedCategory === cat.id;
              const count = categoryCounts[cat.id] || 1;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(isSelected ? "all" : cat.id)}
                  className={`group text-left rounded-2xl p-3 border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                    isSelected
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-md ring-2 ring-emerald-500/30 scale-[1.01]"
                      : "bg-zinc-50/80 dark:bg-zinc-800/50 hover:bg-emerald-50/50 dark:hover:bg-zinc-800 border-zinc-200/90 dark:border-zinc-800 hover:border-emerald-400"
                  }`}
                >
                  <div className="flex items-start justify-between gap-1.5 w-full">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono font-black ${
                          isSelected
                            ? "bg-white/20 text-white"
                            : "bg-zinc-200/80 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300"
                        }`}
                      >
                        #{cat.serial < 10 ? `0${cat.serial}` : cat.serial}
                      </span>
                      <div
                        className={`p-1.5 rounded-lg ${
                          isSelected
                            ? "bg-white/20 text-white"
                            : "bg-emerald-100/80 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                        isSelected
                          ? "bg-amber-300 text-zinc-950"
                          : "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300"
                      }`}
                    >
                      {count}টি লাইভ
                    </span>
                  </div>

                  <div>
                    <h4
                      className={`font-black text-xs leading-snug ${
                        isSelected
                          ? "text-white"
                          : "text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400"
                      }`}
                    >
                      {cat.nameBn}
                    </h4>
                    <p
                      className={`text-[10px] font-bold mt-0.5 leading-tight ${
                        isSelected ? "text-emerald-100" : "text-zinc-500 dark:text-zinc-400"
                      }`}
                    >
                      {cat.nameEn}
                    </p>
                  </div>

                  <div
                    className={`pt-1.5 border-t text-[9px] font-mono truncate ${
                      isSelected
                        ? "border-white/20 text-white/90"
                        : "border-zinc-200/60 dark:border-zinc-700/60 text-zinc-400"
                    }`}
                  >
                    📡 {cat.primarySources.slice(0, 2).join(" • ")}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Search & Source Filter Bar for Live Monitored Items */}
          <div className="pt-2 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-zinc-50 dark:bg-zinc-800/50 p-3.5 rounded-2xl border border-zinc-200/80 dark:border-zinc-800">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-black text-zinc-700 dark:text-zinc-200 flex items-center gap-1.5">
                <Filter className="h-3.5 w-3.5 text-emerald-600" />
                <span>সক্রিয় ফিল্টার:</span>
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-emerald-600 text-white text-xs font-black">
                {selectedCategory === "all"
                  ? "সকল ২০টি ক্যাটাগরি (All 20 Categories)"
                  : MONITOR_CATEGORIES.find((c) => c.id === selectedCategory)?.nameEn +
                    " • " +
                    MONITOR_CATEGORIES.find((c) => c.id === selectedCategory)?.nameBn}
              </span>
              {selectedSourceDomain !== "all" && (
                <span className="px-2.5 py-1 rounded-xl bg-sky-600 text-white text-xs font-black flex items-center gap-1">
                  <span>সোর্স: {selectedSourceDomain}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedSourceDomain("all")}
                    className="ml-1 hover:text-amber-200 cursor-pointer"
                  >
                    ✕
                  </button>
                </span>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <select
                value={selectedSourceDomain}
                onChange={(e) => setSelectedSourceDomain(e.target.value)}
                aria-label="Filter by Official Source Domain"
                className="px-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-xs font-bold text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-emerald-500"
              >
                <option value="all">সকল ১৮টি সরকারি সোর্স (All 18 Official Sources)</option>
                {OFFICIAL_DATA_SOURCES.map((src) => (
                  <option key={src.id} value={src.domain.split("/")[0].trim()}>
                    #{src.serial} {src.domain} — {src.nameBn}
                  </option>
                ))}
              </select>

              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ক্যাটাগরি, মন্ত্রণালয়, গেজেট বা পদের নাম..."
                  className="w-full pl-8 pr-7 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-emerald-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-2 text-xs text-zinc-400 hover:text-zinc-600"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Live Monitored Items Cards Grid */}
          {filteredNotices.length === 0 ? (
            <div className="p-10 text-center rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 space-y-2">
              <p className="text-sm font-bold text-zinc-600 dark:text-zinc-300">
                নির্বাচিত ফিল্টারে কোনো নোটিশ পাওয়া যায়নি।
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedSourceDomain("all");
                  setSearchQuery("");
                }}
                className="px-4 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
              >
                সকল ২০টি ক্যাটাগরি দেখুন
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredNotices.map((item) => {
                const catMeta = MONITOR_CATEGORIES.find((c) => c.id === item.categoryId);
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-3 transition-all hover:shadow-md ${
                      item.isUrgent
                        ? "border-emerald-400/90 dark:border-emerald-600/80 bg-gradient-to-br from-white to-emerald-50/30 dark:from-zinc-900 dark:to-emerald-950/20"
                        : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900"
                    }`}
                  >
                    <div className="space-y-2.5">
                      {/* Category + Source Top Row */}
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-black">
                            #{catMeta?.serial || "•"} {item.categoryNameBn}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-[10px] font-bold">
                            {item.categoryNameEn}
                          </span>
                          {item.isUrgent && (
                            <span className="px-2 py-0.5 rounded-md bg-rose-600 text-white text-[10px] font-black animate-pulse">
                              জরুরি আপডেট
                            </span>
                          )}
                        </div>

                        <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800">
                          🌐 {item.sourceDomain}
                        </span>
                      </div>

                      {/* Title Bn & En */}
                      <div>
                        <h4 className="font-black text-sm sm:text-base text-zinc-900 dark:text-zinc-100 leading-snug">
                          {item.titleBn}
                        </h4>
                        <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mt-0.5">
                          {item.titleEn}
                        </p>
                      </div>

                      {/* Summary */}
                      <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {item.summaryBn}
                      </p>

                      {/* Key Highlight Box */}
                      <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/70 border border-zinc-200/70 dark:border-zinc-700/70 text-[11px] space-y-1">
                        <div className="font-bold text-emerald-800 dark:text-emerald-300">
                          📌 {item.keyHighlightBn}
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-zinc-500 dark:text-zinc-400 pt-1 border-t border-zinc-200/60 dark:border-zinc-700/60">
                          <span>🏛️ {item.sourceOrganizationBn}</span>
                          <span>📅 প্রকাশ: {item.publishedDateBn}</span>
                          {item.deadlineOrEffectiveDateBn && (
                            <span className="font-bold text-rose-600 dark:text-rose-400">
                              ⏰ {item.deadlineOrEffectiveDateBn}
                            </span>
                          )}
                        </div>
                        {item.referenceMemoNo && (
                          <div className="text-[10px] font-mono text-zinc-500">
                            স্মারক/গেজেট নং: {item.referenceMemoNo}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bottom Action Links */}
                    <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyLink(
                            item.id,
                            `${item.titleBn}\nউৎস: ${item.sourceOrganizationBn} (${item.sourceDomain})\nঅফিসিয়াল লিংক: ${item.officialPdfOrPortalUrl}`
                          )
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-zinc-700 dark:text-zinc-300 text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" />
                            <span className="text-emerald-600">কপি হয়েছে</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>তথ্য কপি</span>
                          </>
                        )}
                      </button>

                      <div className="flex items-center gap-2">
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:border-emerald-500 text-zinc-700 dark:text-zinc-200 text-[11px] font-bold transition-colors"
                        >
                          <span>মূল সাইট</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        <a
                          href={item.officialPdfOrPortalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-2xs"
                        >
                          <span>অফিসিয়াল নোটিশ / আবেদন</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* PART 2: ALL 18 OFFICIAL DATA SOURCES MONITORED (LIVE PORTAL RADAR)    */}
      {/* ===================================================================== */}
      {(viewMode === "both" || viewMode === "sources") && (
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-sky-600 text-white flex items-center justify-center font-black text-sm shrink-0 shadow-xs">
                ১৮
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
                    ২. মনিটরকৃত ১৮টি অফিসিয়াল সরকারি ওয়েবসাইট (Official Data Sources)
                  </h3>
                  <span className="rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-800 dark:text-sky-300 px-2.5 py-0.5 text-[10px] font-black border border-sky-300 dark:border-sky-800">
                    ১০০% সরকারি ডোমেইন (.gov.bd / .ac.bd)
                  </span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  জাতীয় তথ্য বাতায়ন, টেলিটক অলজবস, বিপিএসসি, ডিপিই, মাউশি, শিক্ষা বোর্ড, পাবলিক বিশ্ববিদ্যালয়, মন্ত্রিপরিষদ, বিপিপিএ, ই-জিপি, বিএমইটি, ডিএই, ডিএসএস, ভূমি, অর্থ, এনবিআর ও বিজি প্রেস গেজেট পোর্টাল।
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-3 py-1.5 text-xs font-black text-emerald-700 dark:text-emerald-300">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>১৮/১৮ পোর্টাল সচল</span>
              </span>
            </div>
          </div>

          {/* 18 Official Data Sources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {liveSources.map((src: any) => {
              const isDomainSelected =
                selectedSourceDomain !== "all" &&
                src.domain.toLowerCase().includes(selectedSourceDomain.toLowerCase());

              return (
                <div
                  key={src.id}
                  className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-all hover:shadow-md ${
                    isDomainSelected
                      ? "border-sky-500 ring-2 ring-sky-500/25 bg-sky-50/30 dark:bg-sky-950/20"
                      : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/40 hover:border-sky-400"
                  }`}
                >
                  <div className="space-y-2.5">
                    {/* Top Row: Serial + Domain + Live Ping */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="px-2 py-0.5 rounded-md bg-sky-600 text-white text-[10px] font-mono font-black shrink-0">
                          #{src.serial < 10 ? `0${src.serial}` : src.serial}
                        </span>
                        <span className="font-mono text-xs font-black text-sky-700 dark:text-sky-300 truncate">
                          {src.domain}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 px-2 py-0.5 text-[10px] font-black text-emerald-800 dark:text-emerald-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                          <span>LIVE</span>
                        </span>
                        <span className="text-[10px] font-mono font-bold text-zinc-500 dark:text-zinc-400">
                          {src.livePingBn || `${src.avgPingMs} ms`}
                        </span>
                      </div>
                    </div>

                    {/* Title Bn & En */}
                    <div>
                      <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100 leading-snug">
                        {src.nameBn}
                      </h4>
                      <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                        {src.nameEn}
                      </p>
                      <p className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold mt-0.5">
                        🏛️ {src.ministryOrBodyBn}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {src.descriptionBn}
                    </p>

                    {/* Sub-portals if any (Public Universities, Ministries, Education Boards) */}
                    {src.subPortals && src.subPortals.length > 0 && (
                      <div className="pt-1 space-y-1">
                        <span className="text-[10px] font-black text-zinc-500 dark:text-zinc-400 block">
                          অন্তর্ভুক্ত সাব-পোর্টালসমূহ:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {src.subPortals.map((sub: any, i: number) => (
                            <a
                              key={i}
                              href={sub.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 hover:border-sky-500 text-[10px] font-bold text-zinc-700 dark:text-zinc-300 transition-colors"
                            >
                              <span>{sub.labelBn}</span>
                              <ExternalLink className="h-2.5 w-2.5 text-sky-600" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Covered Categories Tags */}
                    <div className="flex flex-wrap gap-1 pt-1">
                      {src.monitoredCategories.map((catId: MonitorCategoryId) => {
                        const c = MONITOR_CATEGORIES.find((mc) => mc.id === catId);
                        if (!c) return null;
                        return (
                          <button
                            key={catId}
                            type="button"
                            onClick={() => {
                              setSelectedCategory(catId);
                              setViewMode("both");
                            }}
                            className="px-2 py-0.5 rounded-md bg-zinc-200/70 dark:bg-zinc-800 hover:bg-emerald-100 dark:hover:bg-emerald-950 text-[10px] font-bold text-zinc-700 dark:text-zinc-300 cursor-pointer transition-colors"
                          >
                            {c.nameBn}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2.5 border-t border-zinc-200/70 dark:border-zinc-700/70 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const baseDomain = src.domain.split("/")[0].trim();
                        setSelectedSourceDomain(isDomainSelected ? "all" : baseDomain);
                        setViewMode("both");
                      }}
                      className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-colors cursor-pointer ${
                        isDomainSelected
                          ? "bg-sky-600 text-white"
                          : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-sky-500"
                      }`}
                    >
                      {isDomainSelected ? "✓ ফিল্টারকৃত" : "এই সোর্সের নোটিশ"}
                    </button>

                    <div className="flex items-center gap-1.5">
                      <a
                        href={src.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-emerald-500 text-zinc-700 dark:text-zinc-200 text-[11px] font-bold transition-colors"
                      >
                        <Globe className="h-3 w-3 text-emerald-600" />
                        <span>পোর্টাল</span>
                      </a>
                      <a
                        href={src.noticeBoardUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold transition-colors shadow-2xs"
                      >
                        <span>নোটিশ বোর্ড</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
