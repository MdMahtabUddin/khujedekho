// components/ShohozLiveHub.tsx - Real-time Shohoz Scraped Intercity Bus & Schedule Directory
"use client";

import React, { useState, useMemo } from "react";
import {
  SHOHOZ_ROUTES,
  SHOHOZ_OPERATORS,
  SHOHOZ_STATS,
  ShohozRoute,
  ShohozScheduleItem,
  ShohozOperator,
} from "@/lib/shohozData";
import {
  Bus,
  Search,
  MapPin,
  Clock,
  Sparkles,
  RefreshCw,
  X,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Compass,
  ArrowRight,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

interface ShohozLiveHubProps {
  initialOrigin?: string;
  initialDestination?: string;
}

export function ShohozLiveHub({ initialOrigin = "", initialDestination = "" }: ShohozLiveHubProps) {
  const [fromQuery, setFromQuery] = useState(initialOrigin);
  const [toQuery, setToQuery] = useState(initialDestination);
  const [selectedOperator, setSelectedOperator] = useState<string>("ALL");
  const [coachFilter, setCoachFilter] = useState<"ALL" | "AC" | "Non AC">("ALL");
  const [timeFilter, setTimeFilter] = useState<"ALL" | "morning" | "afternoon" | "night">("ALL");
  const [expandedRouteId, setExpandedRouteId] = useState<string | null>(null);
  const [selectedModalOperator, setSelectedModalOperator] = useState<ShohozOperator | null>(null);

  // Popular City Hubs for 1-click filter
  const POPULAR_HUBS = [
    { label: "ঢাকা ➔ চট্টগ্রাম", from: "ঢাকা", to: "চট্টগ্রাম" },
    { label: "ঢাকা ➔ কক্সবাজার", from: "ঢাকা", to: "কক্সবাজার" },
    { label: "ঢাকা ➔ সিলেট", from: "ঢাকা", to: "সিলেট" },
    { label: "ঢাকা ➔ রাজশাহী", from: "ঢাকা", to: "রাজশাহী" },
    { label: "ঢাকা ➔ খুলনা", from: "ঢাকা", to: "খুলনা" },
    { label: "ঢাকা ➔ বরিশাল", from: "ঢাকা", to: "বরিশাল" },
    { label: "ঢাকা ➔ রংপুর", from: "ঢাকা", to: "রংপুর" },
    { label: "ঢাকা ➔ বগুড়া", from: "ঢাকা", to: "বগুড়া" },
    { label: "ঢাকা ➔ দিনাজপুর", from: "ঢাকা", to: "দিনাজপুর" },
    { label: "ঢাকা ➔ বেনাপোল", from: "ঢাকা", to: "বেনাপোল" },
    { label: "চট্টগ্রাম ➔ কক্সবাজার", from: "চট্টগ্রাম", to: "কক্সবাজার" },
  ];

  // Filter routes
  const filteredRoutes = useMemo(() => {
    return SHOHOZ_ROUTES.filter((route) => {
      // Origin Match
      if (fromQuery.trim()) {
        const q = fromQuery.toLowerCase().trim();
        const matchOrigin =
          route.fromBn.toLowerCase().includes(q) ||
          route.fromEn.toLowerCase().includes(q);
        if (!matchOrigin) return false;
      }

      // Destination Match
      if (toQuery.trim()) {
        const q = toQuery.toLowerCase().trim();
        const matchDest =
          route.toBn.toLowerCase().includes(q) ||
          route.toEn.toLowerCase().includes(q);
        if (!matchDest) return false;
      }

      // Operator Match
      if (selectedOperator !== "ALL") {
        const hasOp = route.operators.some((op) =>
          op.toLowerCase().includes(selectedOperator.toLowerCase())
        );
        if (!hasOp) return false;
      }

      // Coach type match
      if (coachFilter !== "ALL") {
        const hasCoach = route.schedules.some((s) => s.busType === coachFilter);
        if (!hasCoach) return false;
      }

      return true;
    });
  }, [fromQuery, toQuery, selectedOperator, coachFilter]);

  // Total filtered trips count
  const filteredTripsCount = useMemo(() => {
    return filteredRoutes.reduce((sum, r) => sum + (r.totalTrips || r.schedules.length), 0);
  }, [filteredRoutes]);

  // Format 24h time to 12h Bengali with period
  const formatTimeBn = (timeStr: string) => {
    if (!timeStr) return "সময়সূচি দেখুন";
    const parts = timeStr.split(":");
    let h = parseInt(parts[0], 10);
    const m = parts[1] || "০০";
    let period = "সকাল";
    if (h >= 12 && h < 16) period = "দুপুর";
    else if (h >= 16 && h < 19) period = "বিকাল";
    else if (h >= 19 || h < 4) period = "রাত";
    else period = "সকাল";

    if (h === 0) h = 12;
    else if (h > 12) h -= 12;

    return `${period} ${toBnDigit(h)}:${toBnDigit(m)}`;
  };

  // Helper to determine time slot
  const getTimePeriod = (timeStr: string): "morning" | "afternoon" | "night" => {
    const h = parseInt(timeStr.split(":")[0], 10) || 0;
    if (h >= 4 && h < 12) return "morning";
    if (h >= 12 && h < 18) return "afternoon";
    return "night";
  };

  // Schedules filter per route
  const getFilteredSchedules = (schedules: ShohozScheduleItem[]) => {
    return schedules.filter((s) => {
      if (selectedOperator !== "ALL") {
        if (!s.operator.toLowerCase().includes(selectedOperator.toLowerCase())) return false;
      }
      if (coachFilter !== "ALL") {
        if (s.busType !== coachFilter) return false;
      }
      if (timeFilter !== "ALL") {
        if (getTimePeriod(s.departureTime) !== timeFilter) return false;
      }
      return true;
    });
  };

  return (
    <div className="space-y-6">
      {/* 1. TOP HERO BADGE & LIVE STATS BAR */}
      <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xl shadow-emerald-950/5 dark:shadow-black/50 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-150 dark:border-zinc-800 pb-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 dark:bg-emerald-950/80 px-3 py-1 text-xs font-black text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <span>সহজ (Shohoz) রিয়েল-টাইম বাস নেটওয়ার্ক ও লাইভ শিডিউল</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight">
              আন্তঃজেলা এক্সপ্রেস বাসের সরাসরি সময়সূচি ও ভাড়ার তালিকা
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              Shohoz অনলাইন ডাটাবেস থেকে স্ক্র্যাপ করা বাংলাদেশের শীর্ষ ৮৩টি বাস কোম্পানির ৩,৭৮০+ লাইভ বাস ট্রিপ, ছাড়ার কাউন্টার ও সময়সূচি
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/70 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-3 py-1 text-xs font-bold border border-emerald-200 dark:border-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              <span>প্রতিদিন স্বয়ংক্রিয় লাইভ আপডেট</span>
            </span>
          </div>
        </div>

        {/* 4 Real-time Metric Indicators */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/60 shadow-2xs">
            <div className="flex items-center justify-between text-zinc-500 mb-1">
              <span className="text-xs font-bold">মোট লাইভ বাস ট্রিপ</span>
              <Bus className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-zinc-900 dark:text-zinc-100 font-mono">
              {toBnDigit(SHOHOZ_STATS.totalTrips)}{" "}
              <span className="text-xs font-normal text-zinc-400">টি ট্রিপ</span>
            </div>
            <span className="text-[11px] text-zinc-500">আপ ও ডাউন উভয় রুট</span>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/60 shadow-2xs">
            <div className="flex items-center justify-between text-zinc-500 mb-1">
              <span className="text-xs font-bold">অনুমোদিত বাস অপারেটর</span>
              <ShieldCheck className="h-4 w-4 text-sky-600" />
            </div>
            <div className="text-2xl font-black text-sky-600 dark:text-sky-400 font-mono">
              {toBnDigit(SHOHOZ_STATS.totalOperators)}{" "}
              <span className="text-xs font-normal text-zinc-400">টি কোম্পানি</span>
            </div>
            <span className="text-[11px] text-zinc-500">হানিফ, শ্যামলী, সৌদিয়া, গ্রীন লাইনসহ</span>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/60 shadow-2xs">
            <div className="flex items-center justify-between text-zinc-500 mb-1">
              <span className="text-xs font-bold">আন্তঃজেলা প্রধান রুট</span>
              <Compass className="h-4 w-4 text-amber-500" />
            </div>
            <div className="text-2xl font-black text-amber-600 dark:text-amber-400 font-mono">
              {toBnDigit(SHOHOZ_STATS.totalRoutes)}{" "}
              <span className="text-xs font-normal text-zinc-400">টি রুট</span>
            </div>
            <span className="text-[11px] text-zinc-500">৬৪ জেলার প্রধান হাইওয়ে কানেক্টিভিটি</span>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/60 shadow-2xs">
            <div className="flex items-center justify-between text-zinc-500 mb-1">
              <span className="text-xs font-bold">ভাড়া পরিসীমা শুরু</span>
              <Sparkles className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
              ৳ {toBnDigit(SHOHOZ_STATS.lowestFare || 650)} - {toBnDigit(SHOHOZ_STATS.highestFare || 2500)}
            </div>
            <span className="text-[11px] text-zinc-500">নন-এসি ও প্রিমিয়াম এসি স্লিপার</span>
          </div>
        </div>

        {/* 2. DUAL SEARCH INPUT (ORIGIN & DESTINATION) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
          {/* Origin Input */}
          <div className="relative">
            <div className="rounded-2xl border-2 border-zinc-200/90 dark:border-zinc-700 bg-zinc-50/70 focus-within:bg-white dark:bg-zinc-950/60 dark:focus-within:bg-zinc-900 focus-within:border-emerald-500 transition-all p-3">
              <label className="block text-[11px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center justify-between mb-1">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                  <span>যাত্রার শুরু (কোথা থেকে):</span>
                </span>
                {fromQuery && (
                  <button
                    type="button"
                    onClick={() => setFromQuery("")}
                    className="text-zinc-400 hover:text-rose-500 text-[10px] font-bold"
                  >
                    মুছুন
                  </button>
                )}
              </label>
              <input
                type="text"
                value={fromQuery}
                onChange={(e) => setFromQuery(e.target.value)}
                placeholder="যেমন: ঢাকা, চট্টগ্রাম, রাজশাহী..."
                className="w-full bg-transparent text-sm font-bold text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-hidden"
              />
            </div>
          </div>

          {/* Destination Input */}
          <div className="relative">
            <div className="rounded-2xl border-2 border-zinc-200/90 dark:border-zinc-700 bg-zinc-50/70 focus-within:bg-white dark:bg-zinc-950/60 dark:focus-within:bg-zinc-900 focus-within:border-emerald-500 transition-all p-3">
              <label className="block text-[11px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center justify-between mb-1">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                  <span>গন্তব্য (কোথায় যাবেন):</span>
                </span>
                {toQuery && (
                  <button
                    type="button"
                    onClick={() => setToQuery("")}
                    className="text-zinc-400 hover:text-rose-500 text-[10px] font-bold"
                  >
                    মুছুন
                  </button>
                )}
              </label>
              <input
                type="text"
                value={toQuery}
                onChange={(e) => setToQuery(e.target.value)}
                placeholder="যেমন: কক্সবাজার, সিলেট, খুলনা..."
                className="w-full bg-transparent text-sm font-bold text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* 1-Click Popular Route Pills */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span className="font-bold flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>জনপ্রিয় বাস রুট (১-ক্লিকে নির্বাচন করুন):</span>
            </span>
            {(fromQuery || toQuery || selectedOperator !== "ALL" || coachFilter !== "ALL") && (
              <button
                type="button"
                onClick={() => {
                  setFromQuery("");
                  setToQuery("");
                  setSelectedOperator("ALL");
                  setCoachFilter("ALL");
                  setTimeFilter("ALL");
                }}
                className="text-xs text-rose-600 dark:text-rose-400 hover:underline font-bold"
              >
                রিসেট ফিল্টার
              </button>
            )}
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {POPULAR_HUBS.map((hub) => {
              const isActive = fromQuery === hub.from && toQuery === hub.to;
              return (
                <button
                  key={hub.label}
                  type="button"
                  onClick={() => {
                    setFromQuery(hub.from);
                    setToQuery(hub.to);
                  }}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all whitespace-nowrap cursor-pointer border ${
                    isActive
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                      : "bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700"
                  }`}
                >
                  {hub.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. MULTI-LEVEL FILTERS (OPERATOR, COACH TYPE, TIME) */}
        <div className="flex items-center gap-3 flex-wrap pt-2 border-t border-zinc-150 dark:border-zinc-800">
          {/* Operator Dropdown */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="font-bold text-zinc-600 dark:text-zinc-400">অপারেটর:</span>
            <select
              value={selectedOperator}
              onChange={(e) => setSelectedOperator(e.target.value)}
              className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 px-3 py-1.5 font-bold focus:outline-hidden text-xs"
            >
              <option value="ALL">সকল অপারেটর (৮৩ টি)</option>
              {SHOHOZ_OPERATORS.map((op) => (
                <option key={op.name} value={op.name}>
                  {op.name} ({toBnDigit(op.routesCount)} রুট)
                </option>
              ))}
            </select>
          </div>

          {/* Coach Type Filter */}
          <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800/80 p-1 rounded-xl text-xs">
            <button
              type="button"
              onClick={() => setCoachFilter("ALL")}
              className={`px-3 py-1 rounded-lg font-bold transition-all ${
                coachFilter === "ALL"
                  ? "bg-white dark:bg-zinc-900 text-emerald-700 dark:text-emerald-400 shadow-xs"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              সব কোচ
            </button>
            <button
              type="button"
              onClick={() => setCoachFilter("AC")}
              className={`px-3 py-1 rounded-lg font-bold transition-all flex items-center gap-1 ${
                coachFilter === "AC"
                  ? "bg-white dark:bg-zinc-900 text-sky-700 dark:text-sky-400 shadow-xs"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              <span>❄️ এসি</span>
            </button>
            <button
              type="button"
              onClick={() => setCoachFilter("Non AC")}
              className={`px-3 py-1 rounded-lg font-bold transition-all flex items-center gap-1 ${
                coachFilter === "Non AC"
                  ? "bg-white dark:bg-zinc-900 text-amber-700 dark:text-amber-400 shadow-xs"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              <span>🚌 নন-এসি</span>
            </button>
          </div>

          {/* Time Slot Filter */}
          <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800/80 p-1 rounded-xl text-xs">
            <button
              type="button"
              onClick={() => setTimeFilter("ALL")}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                timeFilter === "ALL"
                  ? "bg-white dark:bg-zinc-900 text-emerald-700 dark:text-emerald-400 shadow-xs"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              সব সময়
            </button>
            <button
              type="button"
              onClick={() => setTimeFilter("morning")}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                timeFilter === "morning"
                  ? "bg-white dark:bg-zinc-900 text-amber-600 dark:text-amber-400 shadow-xs"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              🌅 সকাল
            </button>
            <button
              type="button"
              onClick={() => setTimeFilter("afternoon")}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                timeFilter === "afternoon"
                  ? "bg-white dark:bg-zinc-900 text-orange-600 dark:text-orange-400 shadow-xs"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              ☀️ দুপুর/বিকাল
            </button>
            <button
              type="button"
              onClick={() => setTimeFilter("night")}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                timeFilter === "night"
                  ? "bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-xs"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              🌙 রাত
            </button>
          </div>
        </div>
      </div>

      {/* 4. ALL OPERATORS LOGO/CARD MATRIX (CLICKABLE FOR SCHEDULE MODAL) */}
      <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-150 dark:border-zinc-800 pb-3">
          <div>
            <h3 className="text-sm font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>সহজ (Shohoz) অনুমোদিত অপারেটরসমূহ ({toBnDigit(SHOHOZ_OPERATORS.length)} টি)</span>
            </h3>
            <p className="text-[11px] text-zinc-500">
              যেকোনো অপারেটরে ক্লিক করে তাদের সকল বাস রুট ও দৈনিক ছাড়ার সময়সূচি দেখুন
            </p>
          </div>

          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
            {toBnDigit(SHOHOZ_OPERATORS.length)} টি অপারেটর সংযুক্ত
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {SHOHOZ_OPERATORS.slice(0, 20).map((op) => {
            const isSelected = selectedOperator === op.name;
            return (
              <button
                key={op.name}
                type="button"
                onClick={() => setSelectedModalOperator(op)}
                className={`rounded-2xl px-3.5 py-2.5 text-left border transition-all shrink-0 hover:border-emerald-500 flex flex-col gap-1 cursor-pointer ${
                  isSelected
                    ? "bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
                    : "bg-zinc-50 dark:bg-zinc-800/60 border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-white dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Bus className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span className="text-xs font-black truncate max-w-[150px]">{op.name}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-zinc-500">
                  <span className="font-mono bg-zinc-200/80 dark:bg-zinc-700 px-1.5 py-0.2 rounded-full font-bold">
                    {toBnDigit(op.routesCount)} রুট
                  </span>
                  <span>• শিডিউল দেখুন ➔</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. SEARCH RESULTS & DETAILED ROUTE CARDS */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-zinc-500 px-1">
          <span className="font-bold">
            খুঁজে পাওয়া রুট:{" "}
            <span className="text-emerald-600 font-mono font-black text-sm">
              {toBnDigit(filteredRoutes.length)}
            </span>{" "}
            টি ({toBnDigit(filteredTripsCount)} টি লাইভ বাস শিডিউল)
          </span>
          {fromQuery || toQuery ? (
            <span className="text-[11px] text-zinc-400">
              {fromQuery && `শুরু: ${fromQuery}`} {toQuery && `➔ গন্তব্য: ${toQuery}`}
            </span>
          ) : null}
        </div>

        {filteredRoutes.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-800 p-12 text-center space-y-3 bg-white dark:bg-zinc-900">
            <Bus className="h-10 w-10 text-zinc-400 mx-auto" />
            <h4 className="text-base font-bold text-zinc-700 dark:text-zinc-300">
              এই রুটের জন্য কোনো বাস শিডিউল পাওয়া যায়নি
            </h4>
            <p className="text-xs text-zinc-500 max-w-md mx-auto">
              অনুসন্ধানের বানান চেক করুন অথবা বিকল্প নিকটবর্তী জেলা নির্বাচন করুন। উপরে জনপ্রিয় রুটসমূহ থেকে ১-ক্লিকে দেখতে পারেন।
            </p>
            <button
              type="button"
              onClick={() => {
                setFromQuery("");
                setToQuery("");
                setSelectedOperator("ALL");
                setCoachFilter("ALL");
              }}
              className="rounded-xl bg-emerald-600 text-white px-4 py-2 text-xs font-bold hover:bg-emerald-700 transition-all cursor-pointer"
            >
              সব রুট দেখুন
            </button>
          </div>
        ) : (
          filteredRoutes.map((route) => {
            const isExpanded = expandedRouteId === route.id;
            const routeSchedules = getFilteredSchedules(route.schedules);

            return (
              <div
                key={route.id}
                className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-md shadow-zinc-950/5 dark:shadow-black/40 overflow-hidden transition-all hover:border-emerald-300 dark:hover:border-emerald-700"
              >
                {/* Route Header Banner */}
                <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-[11px] font-black px-2.5 py-0.5 border border-emerald-200 dark:border-emerald-800">
                        {toBnDigit(route.totalTrips)} টি দৈনিক ট্রিপ
                      </span>
                      <span className="rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 text-[11px] font-bold px-2 py-0.5">
                        {toBnDigit(route.operators.length)} টি অপারেটর
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                      <span>{route.routeTitle}</span>
                      <ArrowRight className="h-4 w-4 text-emerald-600" />
                    </h3>

                    {/* Operators badge strip */}
                    <div className="flex items-center gap-1.5 flex-wrap pt-1">
                      <span className="text-[11px] text-zinc-400">অপারেটর:</span>
                      {route.operators.map((op) => (
                        <span
                          key={op}
                          className="rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-2 py-0.5 text-[11px] font-semibold"
                        >
                          {op}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 self-end md:self-center">
                    <div className="text-right">
                      <div className="text-xs text-zinc-500">ভাড়ার হার</div>
                      <div className="text-lg sm:text-xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
                        ৳ {toBnDigit(route.minFare)} - {toBnDigit(route.maxFare)}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedRouteId(isExpanded ? null : route.id)}
                      className="rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 text-xs font-black transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
                    >
                      <span>{isExpanded ? "শিডিউল বন্ধ করুন" : "সময়সূচি দেখুন"}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Expanded Schedule Cards */}
                {isExpanded && (
                  <div className="p-5 sm:p-6 bg-zinc-50/70 dark:bg-zinc-950/50 space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-zinc-600 dark:text-zinc-400 pb-2">
                      <span>এই রুটের বিস্তারিত ছাড়ার সময় ও কাউন্টার ({toBnDigit(routeSchedules.length)} টি):</span>
                      <span className="text-[11px] text-zinc-400">লাইভ Shohoz ডাটা</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {routeSchedules.map((trip) => (
                        <div
                          key={trip.tripId}
                          className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3 shadow-2xs hover:border-emerald-400 transition-all"
                        >
                          {/* Card top: Operator and Coach type */}
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="text-xs font-black text-zinc-900 dark:text-zinc-100 line-clamp-1">
                                {trip.operator}
                              </h4>
                              <p className="text-[11px] text-zinc-500 line-clamp-1">
                                {trip.busDesc}
                              </p>
                            </div>
                            <span
                              className={`text-[10px] font-black px-2 py-0.5 rounded-full shrink-0 ${
                                trip.busType === "AC"
                                  ? "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 border border-sky-300 dark:border-sky-800"
                                  : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
                              }`}
                            >
                              {trip.busType === "AC" ? "❄️ এসি" : "🚌 নন-এসি"}
                            </span>
                          </div>

                          {/* Departure time & Fare */}
                          <div className="flex items-center justify-between pt-1 border-t border-zinc-100 dark:border-zinc-800">
                            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-800 dark:text-zinc-200">
                              <Clock className="h-3.5 w-3.5 text-emerald-600" />
                              <span>{formatTimeBn(trip.departureTime)}</span>
                            </div>

                            <div className="text-right">
                              <span className="text-sm font-black text-emerald-600 dark:text-emerald-400 font-mono">
                                ৳ {toBnDigit(trip.fare)}
                              </span>
                            </div>
                          </div>

                          {/* Boarding Points */}
                          {trip.boardingPoints.length > 0 && (
                            <div className="pt-1 text-[11px] text-zinc-500">
                              <span className="font-semibold text-zinc-700 dark:text-zinc-300">বোর্ডিং পয়েন্ট:</span>{" "}
                              <span>{trip.boardingPoints.join(" • ")}</span>
                            </div>
                          )}

                          {/* Seat status */}
                          <div className="flex items-center justify-between text-[11px] pt-1 border-t border-zinc-100 dark:border-zinc-800 text-zinc-500">
                            <span className="flex items-center gap-1">
                              <Users className="h-3 w-3 text-emerald-600" />
                              <span>{toBnDigit(trip.seatsAvailable)} টি সিট উপলব্ধ</span>
                            </span>
                            <span className="text-emerald-600 font-bold">কাউন্টারে বুকিং যোগ্য</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* 6. OPERATOR DETAIL MODAL */}
      {selectedModalOperator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto space-y-5">
            {/* Modal Close Button */}
            <button
              type="button"
              onClick={() => setSelectedModalOperator(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-700 transition-all cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 flex items-center justify-center text-emerald-700 dark:text-emerald-300">
                <Bus className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-100">
                  {selectedModalOperator.name}
                </h3>
                <p className="text-xs text-zinc-500">
                  সহজ (Shohoz) ভেরিফাইড আন্তঃজেলা এক্সপ্রেস বাস কোম্পানি
                </p>
              </div>
            </div>

            {/* Modal Stats */}
            <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 text-xs">
              <div>
                <span className="text-zinc-400 block">মোট পরিচালিত রুট</span>
                <span className="text-base font-black text-zinc-900 dark:text-zinc-100 font-mono">
                  {toBnDigit(selectedModalOperator.routesCount)} টি প্রধান রুট
                </span>
              </div>
              <div>
                <span className="text-zinc-400 block">কোচ ক্যাটাগরি</span>
                <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  {selectedModalOperator.busTypes.length > 0
                    ? selectedModalOperator.busTypes.slice(0, 2).join(", ")
                    : "এসি ও নন-এসি চেয়ার কোচ"}
                </span>
              </div>
            </div>

            {/* Popular Routes List */}
            <div className="space-y-2">
              <h4 className="text-xs font-black text-zinc-700 dark:text-zinc-300">
                এই অপারেটরের শীর্ষ রুটসমূহ:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedModalOperator.popularRoutes.map((r) => (
                  <div
                    key={r}
                    className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-800 dark:text-zinc-200 flex items-center justify-between"
                  >
                    <span>{r}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const parts = r.split("-").map((p) => p.trim());
                        if (parts[0]) setFromQuery(parts[0]);
                        if (parts[1]) setToQuery(parts[1]);
                        setSelectedOperator(selectedModalOperator.name);
                        setSelectedModalOperator(null);
                      }}
                      className="text-emerald-600 hover:underline text-[11px]"
                    >
                      শিডিউল ফিল্টার ➔
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-zinc-150 dark:border-zinc-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setSelectedOperator(selectedModalOperator.name);
                  setSelectedModalOperator(null);
                }}
                className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-black cursor-pointer shadow-xs"
              >
                এই অপারেটরের সকল বাস ফিল্টার করুন
              </button>

              <button
                type="button"
                onClick={() => setSelectedModalOperator(null)}
                className="rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-xs font-bold text-zinc-600 dark:text-zinc-300 cursor-pointer"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
