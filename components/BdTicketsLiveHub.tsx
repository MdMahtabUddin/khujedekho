// components/BdTicketsLiveHub.tsx - Real-time bdtickets.com Bus Ticket & Intercity Route Showcase
"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import {
  BDTICKETS_ROUTES,
  BDTICKETS_OPERATORS,
  BDTICKETS_TELEMETRY_STATS,
  BdTicketsRoute,
  BdTicketsOperator,
} from "@/lib/bdticketsData";
import {
  Bus,
  Search,
  MapPin,
  Clock,
  ExternalLink,
  Phone,
  Ticket,
  Sparkles,
  ShieldCheck,
  RefreshCw,
  SlidersHorizontal,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  DollarSign,
  Compass,
  Building,
  Zap,
} from "lucide-react";

interface BdTicketsLiveHubProps {
  onSelectRoute?: (route: BdTicketsRoute) => void;
}

export function BdTicketsLiveHub({ onSelectRoute }: BdTicketsLiveHubProps) {
  const [routes, setRoutes] = useState<BdTicketsRoute[]>(BDTICKETS_ROUTES);
  const [selectedFrom, setSelectedFrom] = useState<string>("all");
  const [selectedTo, setSelectedTo] = useState<string>("all");
  const [selectedOperator, setSelectedOperator] = useState<string>("all");
  const [selectedClass, setSelectedClass] = useState<"all" | "non_ac" | "ac" | "sleeper">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>("রিয়েল-টাইম bdtickets সার্ভার");
  const [activeView, setActiveView] = useState<"routes" | "operators">("routes");

  // Fetch live route updates from /api/bdtickets-buses
  const fetchLiveTelemetry = useCallback(async () => {
    setIsSyncing(true);
    try {
      const res = await fetch("/api/bdtickets-buses", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.routes && data.routes.length > 0) {
          setRoutes(data.routes);
          setLastSyncTime(new Date().toLocaleTimeString("bn-BD"));
        }
      }
    } catch (err) {
      console.warn("bdtickets sync warning:", err);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveTelemetry();
  }, [fetchLiveTelemetry]);

  // Unique origins and destinations
  const uniqueOrigins = useMemo(() => {
    const map = new Map<string, { en: string; bn: string }>();
    routes.forEach((r) => {
      if (!map.has(r.fromEn)) {
        map.set(r.fromEn, { en: r.fromEn, bn: r.fromBn });
      }
    });
    return Array.from(map.values()).sort((a, b) => a.bn.localeCompare(b.bn, "bn"));
  }, [routes]);

  const uniqueDestinations = useMemo(() => {
    const map = new Map<string, { en: string; bn: string }>();
    routes.forEach((r) => {
      if (selectedFrom === "all" || r.fromEn.toLowerCase() === selectedFrom.toLowerCase()) {
        if (!map.has(r.toEn)) {
          map.set(r.toEn, { en: r.toEn, bn: r.toBn });
        }
      }
    });
    return Array.from(map.values()).sort((a, b) => a.bn.localeCompare(b.bn, "bn"));
  }, [routes, selectedFrom]);

  // Filtered routes
  const filteredRoutes = useMemo(() => {
    return routes.filter((r) => {
      // From match
      if (selectedFrom !== "all" && r.fromEn.toLowerCase() !== selectedFrom.toLowerCase()) {
        return false;
      }
      // To match
      if (selectedTo !== "all" && r.toEn.toLowerCase() !== selectedTo.toLowerCase()) {
        return false;
      }
      // Operator match
      if (selectedOperator !== "all" && !r.operatorIds.includes(selectedOperator)) {
        return false;
      }
      // Class match
      if (selectedClass === "non_ac" && r.startingPrice > 800) {
        return false;
      }
      if (selectedClass === "sleeper" && r.distanceKm < 240) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesBn = r.routeTitleBn.toLowerCase().includes(q) || r.fromBn.toLowerCase().includes(q) || r.toBn.toLowerCase().includes(q);
        const matchesEn = r.routeTitleEn.toLowerCase().includes(q) || r.fromEn.toLowerCase().includes(q) || r.toEn.toLowerCase().includes(q);
        const matchesSlug = r.slug.toLowerCase().includes(q);
        if (!matchesBn && !matchesEn && !matchesSlug) return false;
      }
      return true;
    });
  }, [routes, selectedFrom, selectedTo, selectedOperator, selectedClass, searchQuery]);

  // Popular shortcuts
  const popularShortcuts = [
    { label: "ঢাকা ➔ কক্সবাজার", from: "Dhaka", to: "Cox's Bazar" },
    { label: "ঢাকা ➔ চট্টগ্রাম", from: "Dhaka", to: "Chittagong" },
    { label: "ঢাকা ➔ সিলেট", from: "Dhaka", to: "Sylhet" },
    { label: "ঢাকা ➔ রাজশাহী", from: "Dhaka", to: "Rajshahi" },
    { label: "ঢাকা ➔ বরিশাল", from: "Dhaka", to: "Barisal" },
    { label: "ঢাকা ➔ কুয়াকাটা", from: "Dhaka", to: "Kuakata" },
    { label: "ঢাকা ➔ রংপুর", from: "Dhaka", to: "Rangpur" },
    { label: "ঢাকা ➔ বগুড়া", from: "Dhaka", to: "Bogura" },
  ];

  return (
    <div className="space-y-6">
      {/* ========================================================================= */}
      {/* 1. EXECUTIVE HEADER & TELEMETRY SUMMARY                                   */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/40 via-zinc-900 to-zinc-950 p-5 sm:p-7 shadow-xl relative overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-500/40 px-3 py-1 text-xs font-black text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>bdtickets.com অফিসিয়াল লাইভ ইন্টিগ্রেশন</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-2.5 flex items-center gap-2">
              <Ticket className="h-6 w-6 text-emerald-400" />
              <span>bdtickets রিয়েল-টাইম বাস টিকেট ও আন্তঃজেলা রুট ডিরেক্টরি</span>
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 mt-1 max-w-2xl leading-relaxed">
              bdtickets.com থেকে সরাসরি সংগৃহীত বাংলাদেশের ১২৮+ গুরুত্বপূর্ণ আন্তঃজেলা বাস রুট, দূরত্বের হিসাব, সর্বনিম্ন টিকিট ফেয়ার, এসি/স্লিপার রেট এবং সরাসরি অনলাইন সিট বুকিং গাইড।
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
            <button
              type="button"
              onClick={fetchLiveTelemetry}
              disabled={isSyncing}
              className="inline-flex items-center gap-2 rounded-2xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 px-4 py-2.5 text-xs font-bold text-zinc-100 transition-all cursor-pointer active:scale-95 disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-emerald-400 ${isSyncing ? "animate-spin" : ""}`} />
              <span>{isSyncing ? "সিঙ্ক হচ্ছে..." : "রিয়েল-টাইম সিঙ্ক"}</span>
            </button>

            <a
              href="https://bdtickets.com/bus"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 text-xs font-black transition-all shadow-md active:scale-95"
            >
              <span>bdtickets.com ওপেন করুন</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* 4 Telemetry Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6 pt-6 border-t border-zinc-800/80">
          <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800 p-3.5">
            <span className="text-[11px] font-bold text-zinc-400">সংগৃহীত আন্তঃজেলা রুট</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-black text-white font-mono">{routes.length}</span>
              <span className="text-xs text-emerald-400 font-bold">টি রুট</span>
            </div>
            <p className="text-[10px] text-zinc-500 mt-0.5">ঢাকা ও দেশের ৩৮টি গুরুত্বপূর্ণ জেলা</p>
          </div>

          <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800 p-3.5">
            <span className="text-[11px] font-bold text-zinc-400">শীর্ষ বাস অপারেটর</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-black text-white font-mono">{BDTICKETS_OPERATORS.length}</span>
              <span className="text-xs text-sky-400 font-bold">টি কোম্পানি</span>
            </div>
            <p className="text-[10px] text-zinc-500 mt-0.5">গ্রীন লাইন, হানিফ, শ্যামলী, সোহাগ ইত্যাদি</p>
          </div>

          <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800 p-3.5">
            <span className="text-[11px] font-bold text-zinc-400">টিকিট ফেয়ার রেঞ্জ</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-xl sm:text-2xl font-black text-amber-400 font-mono">৳২২০</span>
              <span className="text-xs text-zinc-400">থেকে</span>
              <span className="text-xl sm:text-2xl font-black text-amber-400 font-mono">৳২,৭০০</span>
            </div>
            <p className="text-[10px] text-zinc-500 mt-0.5">নন-এসি ইকোনমি থেকে ভিআইপি স্লিপার</p>
          </div>

          <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800 p-3.5">
            <span className="text-[11px] font-bold text-zinc-400">সরাসরি বুকিং ও হেল্পলাইন</span>
            <div className="flex items-center gap-1.5 mt-1 text-emerald-300 font-mono text-xl font-black">
              <Phone className="h-4 w-4" />
              <span>১৬৪৬০</span>
            </div>
            <p className="text-[10px] text-zinc-500 mt-0.5">bdtickets ২৪/৭ সাপোর্ট সেন্টার</p>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. POPULAR ROUTE QUICK-CLICK CAPSULES                                     */}
      {/* ========================================================================= */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
        <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 shrink-0 flex items-center gap-1">
          <Zap className="h-3 w-3 text-amber-500" />
          <span>দ্রুত রুট:</span>
        </span>
        {popularShortcuts.map((sc) => {
          const isActive = selectedFrom === sc.from && selectedTo === sc.to;
          return (
            <button
              key={sc.label}
              type="button"
              onClick={() => {
                if (isActive) {
                  setSelectedFrom("all");
                  setSelectedTo("all");
                } else {
                  setSelectedFrom(sc.from);
                  setSelectedTo(sc.to);
                }
              }}
              className={`rounded-full px-3 py-1 text-xs font-bold transition-all shrink-0 cursor-pointer ${
                isActive
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              }`}
            >
              {sc.label}
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* 3. INTERACTIVE SEARCH & ADVANCED FILTER TOOLBAR                            */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* 1. From Dropdown */}
          <div className="space-y-1">
            <label className="text-[11px] font-black text-zinc-500 dark:text-zinc-400 uppercase tracking-wider flex items-center gap-1">
              <MapPin className="h-3 w-3 text-emerald-500" />
              <span>কোথা থেকে (From)</span>
            </label>
            <select
              value={selectedFrom}
              onChange={(e) => {
                setSelectedFrom(e.target.value);
                setSelectedTo("all");
              }}
              className="w-full rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/80 px-3 py-2 text-xs font-bold text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">সকল যাত্রা শুরুর স্থান ({uniqueOrigins.length})</option>
              {uniqueOrigins.map((o) => (
                <option key={o.en} value={o.en}>
                  {o.bn} ({o.en})
                </option>
              ))}
            </select>
          </div>

          {/* 2. To Dropdown */}
          <div className="space-y-1">
            <label className="text-[11px] font-black text-zinc-500 dark:text-zinc-400 uppercase tracking-wider flex items-center gap-1">
              <MapPin className="h-3 w-3 text-sky-500" />
              <span>কোথায় যাবেন (To)</span>
            </label>
            <select
              value={selectedTo}
              onChange={(e) => setSelectedTo(e.target.value)}
              className="w-full rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/80 px-3 py-2 text-xs font-bold text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">সকল গন্তব্য ({uniqueDestinations.length})</option>
              {uniqueDestinations.map((d) => (
                <option key={d.en} value={d.en}>
                  {d.bn} ({d.en})
                </option>
              ))}
            </select>
          </div>

          {/* 3. Operator Dropdown */}
          <div className="space-y-1">
            <label className="text-[11px] font-black text-zinc-500 dark:text-zinc-400 uppercase tracking-wider flex items-center gap-1">
              <Bus className="h-3 w-3 text-amber-500" />
              <span>বাস অপারেটর</span>
            </label>
            <select
              value={selectedOperator}
              onChange={(e) => setSelectedOperator(e.target.value)}
              className="w-full rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/80 px-3 py-2 text-xs font-bold text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">সকল অপারেটর ({BDTICKETS_OPERATORS.length})</option>
              {BDTICKETS_OPERATORS.map((op) => (
                <option key={op.id} value={op.id}>
                  {op.nameBn} ({op.nameEn})
                </option>
              ))}
            </select>
          </div>

          {/* 4. Bus Class Dropdown */}
          <div className="space-y-1">
            <label className="text-[11px] font-black text-zinc-500 dark:text-zinc-400 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-purple-500" />
              <span>বাসের ধরন ও ক্লাস</span>
            </label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value as any)}
              className="w-full rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/80 px-3 py-2 text-xs font-bold text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">সকল ক্লাস (সব ধরন)</option>
              <option value="non_ac">নন-এসি ইকোনমি (সাশ্রয়ী)</option>
              <option value="ac">এসি বিজনেস ক্লাস (বিজনেস)</option>
              <option value="sleeper">এসি স্লিপার কোচ (লাক্সারি)</option>
            </select>
          </div>
        </div>

        {/* Live Search Input & Tab Toggles */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-zinc-100 dark:border-zinc-800">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="রুট বা জেলার নাম দিয়ে সার্চ করুন (যেমন: সিলেট, Cox's Bazar)..."
              className="w-full rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/90 pl-9 pr-4 py-2 text-xs text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 text-xs"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <span className="text-xs font-bold text-zinc-500">
              ফলাফল: <strong className="text-emerald-600 dark:text-emerald-400 font-mono">{filteredRoutes.length}</strong> টি রুট
            </span>

            {/* Clear Filters */}
            {(selectedFrom !== "all" || selectedTo !== "all" || selectedOperator !== "all" || selectedClass !== "all" || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedFrom("all");
                  setSelectedTo("all");
                  setSelectedOperator("all");
                  setSelectedClass("all");
                  setSearchQuery("");
                }}
                className="text-xs font-bold text-rose-500 hover:underline ml-2"
              >
                রিসেট
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. RESULTS GRID: 128+ BDTICKETS ROUTES WITH REAL FARES & DIRECT BOOKING   */}
      {/* ========================================================================= */}
      {filteredRoutes.length === 0 ? (
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 text-center space-y-3">
          <Bus className="h-10 w-10 text-zinc-400 mx-auto" />
          <h3 className="text-sm font-black text-zinc-800 dark:text-zinc-200">কোনো রুট পাওয়া যায়নি</h3>
          <p className="text-xs text-zinc-500 max-w-md mx-auto">
            আপনার ফিল্টার করা ঠিকানার সাথে মিল রেখে কোনো নির্দিষ্ট রুট মেলেনি। ফিল্টার রিসেট করে পুনরায় চেষ্টা করুন।
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedFrom("all");
              setSelectedTo("all");
              setSelectedOperator("all");
              setSelectedClass("all");
              setSearchQuery("");
            }}
            className="rounded-2xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500"
          >
            সকল রুট প্রদর্শন করুন
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRoutes.map((route) => {
            const operatorList = BDTICKETS_OPERATORS.filter((op) => route.operatorIds.includes(op.id));

            return (
              <div
                key={route.id}
                className="group rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 shadow-xs hover:shadow-md hover:border-emerald-500/40 transition-all flex flex-col justify-between gap-3.5 relative overflow-hidden"
              >
                {/* Route Header */}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
                      <Clock className="h-3 w-3 text-emerald-500" />
                      <span>{route.durationBn}</span>
                    </span>

                    <span className="font-mono text-xs font-bold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-2 py-0.5 rounded-full">
                      {route.distanceKm} কিমি
                    </span>
                  </div>

                  {/* Cities */}
                  <div className="mt-2.5 flex items-center gap-2">
                    <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {route.routeTitleBn}
                    </h3>
                  </div>
                  <p className="text-[11px] font-medium text-zinc-400 mt-0.5">
                    {route.routeTitleEn} • bdtickets এক্সপ্রেস
                  </p>
                </div>

                {/* Price Breakdown Matrix */}
                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-600 dark:text-zinc-400 flex items-center gap-1 font-medium">
                      <span>নন-এসি টিকিট:</span>
                    </span>
                    <span className="font-mono font-black text-zinc-900 dark:text-white">
                      ৳{route.startingPrice}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-600 dark:text-zinc-400 flex items-center gap-1 font-medium">
                      <span>এসি বিজনেস ক্লাস:</span>
                    </span>
                    <span className="font-mono font-black text-emerald-700 dark:text-emerald-400">
                      ৳{route.acPrice}
                    </span>
                  </div>

                  {route.distanceKm >= 220 && (
                    <div className="flex items-center justify-between text-xs pt-1.5 border-t border-zinc-200/60 dark:border-zinc-700/40">
                      <span className="text-zinc-600 dark:text-zinc-400 flex items-center gap-1 font-medium">
                        <Sparkles className="h-3 w-3 text-purple-500" />
                        <span>লাক্সারি স্লিপার কোচ:</span>
                      </span>
                      <span className="font-mono font-black text-purple-700 dark:text-purple-400">
                        ৳{route.sleeperPrice}
                      </span>
                    </div>
                  )}
                </div>

                {/* Operator Pills */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    উপলব্ধ অপারেটরসমূহ:
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {operatorList.slice(0, 3).map((op) => (
                      <span
                        key={op.id}
                        className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                      >
                        {op.nameBn}
                      </span>
                    ))}
                    {operatorList.length > 3 && (
                      <span className="text-[10px] font-bold text-zinc-400">
                        +{operatorList.length - 3} আরও
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center gap-2">
                  <a
                    href={route.bdticketsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black py-2.5 px-3 text-xs transition-all shadow-xs active:scale-95 text-center"
                    title={`${route.routeTitleBn} রুটে সরাসরি bdtickets.com-এ সিট দেখুন`}
                  >
                    <span>bdtickets-এ টিকিট কাটুন</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>

                  <a
                    href={route.bdticketsPopularUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-2xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition-colors"
                    title="রুট বিস্তারিত গাইড দেখুন"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. TOP OPERATOR MATRIX SHOWCASE                                           */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white flex items-center gap-2">
              <Bus className="h-5 w-5 text-emerald-600" />
              <span>bdtickets পার্টনারশীপভুক্ত শীর্ষ বাস কোম্পানি ও হেল্পলাইন</span>
            </h3>
            <p className="text-xs text-zinc-500 mt-0.5">
              অনলাইনে সিট কনফার্মেশন ও কাউন্টার টিকেট সার্ভিসের জন্য অনুমোদিত অপারেটর তালিকা
            </p>
          </div>
          <a
            href="tel:16460"
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 px-3 py-1 text-xs font-bold"
          >
            <Phone className="h-3 w-3" />
            <span>সেন্ট্রাল হটলাইন: ১৬৪৬০</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
          {BDTICKETS_OPERATORS.map((op) => (
            <div
              key={op.id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 p-3.5 flex flex-col justify-between gap-2.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-black text-zinc-900 dark:text-zinc-100">
                    {op.nameBn}
                  </h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {op.badge}
                  </span>
                </div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 font-medium">
                  {op.nameEn} • {op.category}
                </p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-zinc-200/60 dark:border-zinc-700/60">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-zinc-500">বাসের ধরন:</span>
                  <span className="font-bold text-zinc-700 dark:text-zinc-300 truncate max-w-[150px]">
                    {op.types.slice(0, 2).join(", ")}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-zinc-500">যোগাযোগ/হটলাইন:</span>
                  <a
                    href={`tel:${op.hotline}`}
                    className="font-mono font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                  >
                    <Phone className="h-2.5 w-2.5" />
                    <span>{op.hotline}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
