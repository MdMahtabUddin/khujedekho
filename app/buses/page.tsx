// app/buses/page.tsx - Bangladesh Intercity Express Bus Timetable, Highway Live Radar & Tolls Hub
"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  BANGLADESH_LIVE_BUS_TRIPS,
  calculateLiveBusState,
  BusLiveTrip,
  CalculatedBusLiveState,
  BusTripDirection,
} from "@/lib/busLiveScheduleData";
import { BusOperatorLogo } from "@/components/BusOperatorLogo";
import { bangladeshTollFacilities } from "@/lib/bridgeTollsData";
import { TOLL_PLAZAS_LIVE } from "@/lib/expresswayTollLive";
import {
  ArrowLeft,
  Bus,
  Search,
  MapPin,
  ArrowRight,
  Clock,
  ExternalLink,
  Phone,
  Ticket,
  Building,
  Radio,
  Gauge,
  FileText,
  X,
  ChevronRight,
  Coins,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Navigation,
  SlidersHorizontal,
  LayoutList,
  LayoutGrid,
  RefreshCw,
  AlertCircle,
  Calendar,
  Compass,
} from "lucide-react";

export default function BusRoutesPage() {
  const { lang } = useLanguage();

  // Primary active tab (defaults to live_tracking; "long_route" intercity directory is removed as requested)
  const [activeTab, setActiveTab] = useState<"live_tracking" | "tolls" | "terminals_fares">("live_tracking");

  // Direction Filter: "all" | "UP" (Dhaka to Districts) | "DOWN" (Districts to Dhaka)
  const [directionFilter, setDirectionFilter] = useState<"all" | "UP" | "DOWN">("all");

  // Schedule Mode: "window" (Rolling Live window around current time) | "24h" (Full 24-Hour Master Timetable)
  const [scheduleMode, setScheduleMode] = useState<"window" | "24h">("window");

  // View Mode: Table vs Grid Cards
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");

  // Operator / Company Filter (Like Airline filter in flights page)
  const [selectedOperatorFilter, setSelectedOperatorFilter] = useState<string>("all");

  // Destination / District Filter
  const [selectedCityFilter, setSelectedCityFilter] = useState<string>("all");

  // Time Slot Filter (for 24h mode)
  const [timeSlot, setTimeSlot] = useState<"all" | "morning" | "afternoon" | "evening" | "night">("all");

  // Search Input
  const [search, setSearch] = useState("");

  // Selected Bus for interactive Live Radar Details Modal
  const [selectedBusForModal, setSelectedBusForModal] = useState<{
    trip: BusLiveTrip;
    liveState: CalculatedBusLiveState;
  } | null>(null);

  // Auto-refresh countdown (15s) and BST Clock
  const [currentTimeStr, setCurrentTimeStr] = useState<string>("");
  const [lastRefreshedTime, setLastRefreshedTime] = useState<string>("");
  const [autoRefreshSecs, setAutoRefreshSecs] = useState<number>(15);

  // Tolls & Expressway State
  const [tollSubTab, setTollSubTab] = useState<"toll-live" | "rate-chart">("toll-live");
  const [selectedFacilityId, setSelectedFacilityId] = useState<string>("padma-bridge");
  const activeFacility =
    bangladeshTollFacilities.find((f) => f.id === selectedFacilityId) ||
    bangladeshTollFacilities[0];

  // URL Tab Sync
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab");
      if (tab === "tolls" || tab === "toll") {
        setActiveTab("tolls");
      } else if (tab === "terminals" || tab === "fares" || tab === "student_fares") {
        setActiveTab("terminals_fares");
      } else {
        setActiveTab("live_tracking");
      }
    }
  }, []);

  // Live BST Clock & 15-second Auto Refresh
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const bstStr = now.toLocaleTimeString("en-US", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setCurrentTimeStr(bstStr);
    };

    updateTime();
    setLastRefreshedTime(
      new Date().toLocaleTimeString("en-US", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
    );

    const interval = setInterval(() => {
      updateTime();
      setAutoRefreshSecs((prev) => {
        if (prev <= 1) {
          setLastRefreshedTime(
            new Date().toLocaleTimeString("en-US", {
              timeZone: "Asia/Dhaka",
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })
          );
          return 15;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Manual Refresh Handler
  const handleManualRefresh = useCallback(() => {
    setLastRefreshedTime(
      new Date().toLocaleTimeString("en-US", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
    );
    setAutoRefreshSecs(15);
  }, []);

  // Compute live state for each bus trip
  const busTripsWithLiveState = useMemo(() => {
    const now = new Date();
    return BANGLADESH_LIVE_BUS_TRIPS.map((trip) => {
      const liveState = calculateLiveBusState(trip, now);
      return {
        trip,
        liveState,
      };
    });
  }, [currentTimeStr]);

  // Distinct Operators / Companies for quick filter chips (Like Airlines in flights page)
  const operatorList = useMemo(() => {
    const map = new Map<
      string,
      { operatorCode: string; operatorBn: string; operatorEn: string; count: number }
    >();

    busTripsWithLiveState.forEach(({ trip }) => {
      const key = trip.operatorCode;
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(key, {
          operatorCode: trip.operatorCode,
          operatorBn: trip.operatorBn,
          operatorEn: trip.operatorEn,
          count: 1,
        });
      }
    });

    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [busTripsWithLiveState]);

  // Distinct Destinations for quick pills
  const destinationList = useMemo(() => {
    const set = new Set<string>();
    BANGLADESH_LIVE_BUS_TRIPS.forEach((b) => {
      set.add(b.destinationCityBn);
      set.add(b.originCityBn);
    });
    set.delete("ঢাকা");
    return Array.from(set);
  }, []);

  // KPI Metrics Calculation
  const stats = useMemo(() => {
    const total = busTripsWithLiveState.length;
    const activeCruising = busTripsWithLiveState.filter(
      (b) => b.liveState.status === "DEPARTED" || b.liveState.status === "REST_STOP"
    ).length;
    const boardingOrTerminal = busTripsWithLiveState.filter(
      (b) => b.liveState.status === "BOARDING" || b.liveState.status === "SCHEDULED"
    ).length;
    const onTimeCount = busTripsWithLiveState.filter(
      (b) => b.liveState.status !== "ARRIVED" || b.liveState.progressPercent > 0
    ).length;
    const onTimeRate = total > 0 ? Math.round((onTimeCount / total) * 100) : 98;
    return { total, activeCruising, boardingOrTerminal, onTimeRate };
  }, [busTripsWithLiveState]);

  // Filtered bus trips based on direction, operator, destination, schedule mode, time slot, search
  const filteredTrips = useMemo(() => {
    return busTripsWithLiveState.filter(({ trip, liveState }) => {
      // 1. Direction Filter (UP = Dhaka to District, DOWN = District to Dhaka)
      if (directionFilter !== "all" && trip.direction !== directionFilter) return false;

      // 2. Operator / Company Filter
      if (selectedOperatorFilter !== "all" && trip.operatorCode !== selectedOperatorFilter)
        return false;

      // 3. Destination / City Filter
      if (
        selectedCityFilter !== "all" &&
        trip.destinationCityBn !== selectedCityFilter &&
        trip.originCityBn !== selectedCityFilter
      ) {
        return false;
      }

      // 4. Time Slot Filter (when 24h mode)
      if (scheduleMode === "24h" && timeSlot !== "all") {
        const h = trip.departureHour24;
        if (timeSlot === "morning" && (h < 6 || h >= 12)) return false;
        if (timeSlot === "afternoon" && (h < 12 || h >= 18)) return false;
        if (timeSlot === "evening" && (h < 18 || h >= 24)) return false;
        if (timeSlot === "night" && (h < 0 || h >= 6)) return false;
      }

      // 5. Search Filter
      if (search.trim()) {
        const q = search.toLowerCase();
        const match =
          trip.coachNumber.toLowerCase().includes(q) ||
          trip.operatorBn.toLowerCase().includes(q) ||
          trip.operatorEn.toLowerCase().includes(q) ||
          trip.originCityBn.toLowerCase().includes(q) ||
          trip.originCityEn.toLowerCase().includes(q) ||
          trip.destinationCityBn.toLowerCase().includes(q) ||
          trip.destinationCityEn.toLowerCase().includes(q) ||
          trip.originTerminalBn.toLowerCase().includes(q) ||
          trip.destinationTerminalBn.toLowerCase().includes(q) ||
          trip.vehicleModel.toLowerCase().includes(q) ||
          trip.regPlateNumber.toLowerCase().includes(q) ||
          trip.scheduledDepartureTime.toLowerCase().includes(q) ||
          trip.fareBn.includes(q) ||
          trip.corridorNameBn.toLowerCase().includes(q) ||
          liveState.currentLocationBn.toLowerCase().includes(q);
        if (!match) return false;
      }

      return true;
    });
  }, [
    busTripsWithLiveState,
    directionFilter,
    selectedOperatorFilter,
    selectedCityFilter,
    scheduleMode,
    timeSlot,
    search,
  ]);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans">
      {/* 1. TOP BREADCRUMB & LIVE BST TIME BAR */}
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-indigo-700 dark:text-indigo-400 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === "bn" ? "খুঁজে দেখো হোমে ফিরুন" : "Back to Home"}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          {/* Live BST Clock Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 dark:bg-indigo-950/80 px-3.5 py-1 text-xs font-bold text-indigo-800 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <span>
              {lang === "bn"
                ? `বাংলাদেশ সময়: ${currentTimeStr || "লাইভ"} (BST)`
                : `Bangladesh Time: ${currentTimeStr || "LIVE"} (BST)`}
            </span>
          </div>

          {/* Auto Refresh Countdown */}
          <div className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 dark:bg-zinc-850 px-3 py-1 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
            <Clock className="h-3 w-3 text-indigo-600" />
            <span>
              {lang === "bn"
                ? `স্বয়ংক্রিয় রিফ্রেশ: ${autoRefreshSecs}s`
                : `Auto Refresh: ${autoRefreshSecs}s`}
            </span>
          </div>

          {/* Manual Refresh Button */}
          <button
            onClick={handleManualRefresh}
            className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-1 text-xs font-bold text-zinc-700 dark:text-zinc-200 hover:border-indigo-400 hover:text-indigo-600 transition-colors shadow-2xs cursor-pointer"
            title="লাইভ বাস শিডিউল এখনই রিফ্রেশ করুন"
          >
            <RefreshCw className="h-3.5 w-3.5 text-indigo-600" />
            <span>
              {lang === "bn"
                ? `রিফ্রেশ (${lastRefreshedTime || "এখন"})`
                : `Refresh (${lastRefreshedTime || "Now"})`}
            </span>
          </button>
        </div>
      </div>

      {/* 2. HERO BANNER WITH ANIMATED HIGHWAY TRANSIT RADAR (FLIGHTS-STYLE DESIGN) */}
      <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-blue-950 text-white p-6 sm:p-10 shadow-2xl relative overflow-hidden border border-indigo-500/20">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/15 border border-indigo-400/30 px-3.5 py-1 text-xs font-black text-indigo-300 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping" />
              <span>
                {lang === "bn"
                  ? "বাংলাদেশ দূরপাল্লার বাস লাইভ ট্র্যাকার (LIVE)"
                  : "Bangladesh Express Highway Bus Radar (LIVE)"}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              {lang === "bn" ? (
                <>
                  জাতীয় এক্সপ্রেস বাস শিডিউল <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-sky-300 to-amber-300">
                    আপ ও ডাউন রুট লাইভ ট্র্যাকিং
                  </span>
                </>
              ) : (
                <>
                  National Express Bus Timetable <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-sky-300 to-amber-300">
                    Up & Down Routes Live Radar
                  </span>
                </>
              )}
            </h1>

            <p className="text-xs sm:text-sm text-indigo-100/90 leading-relaxed max-w-2xl">
              {lang === "bn"
                ? "গ্রিন লাইন, হানিফ, সোহাগ, শ্যামলী, এনা, সেন্টমার্টিন ও দেশ ট্রাভেলস সহ সকল অপারেটরের আপ (ঢাকা ➔ জেলা) ও ডাউন (জেলা ➔ ঢাকা) ট্রিপের ছাড়ার সময়সূচি, মহাসড়কে বর্তমান গতি, বিরতি পয়েন্ট এবং লাইভ লোকেশন আপডেট।"
                : "Real-time rolling departures, highway live tracking, speed telemetry, rest breaks, and counter directory for Green Line, Hanif, Shohagh, Shyamoli, Ena and major long-route operators across Bangladesh."}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-bold text-indigo-200">
              <span className="bg-white/10 px-3 py-1 rounded-full border border-white/10 backdrop-blur-xs">
                {lang === "bn" ? "✓ রিয়েল-টাইম রোলিং LIVE শিডিউল" : "✓ Real-Time Rolling LIVE Timetable"}
              </span>
              <span className="bg-white/10 px-3 py-1 rounded-full border border-white/10 backdrop-blur-xs">
                {lang === "bn" ? "✓ আপ ও ডাউন উভয় ট্রিপ ট্র্যাকিং" : "✓ Up & Down Bidirectional Routes"}
              </span>
              <span className="bg-white/10 px-3 py-1 rounded-full border border-white/10 backdrop-blur-xs">
                {lang === "bn" ? "✓ অপারেটরে ক্লিকে লাইভ চেকপয়েন্ট ও গতি" : "✓ Click Operator for Live Checkpoints & Speed"}
              </span>
            </div>
          </div>

          {/* ANIMATED HIGHWAY TRANSIT RADAR WIDGET */}
          <div className="hidden lg:flex items-center justify-center relative w-56 h-56 shrink-0">
            <div className="absolute inset-0 rounded-full bg-indigo-500/10 blur-xl" />
            <div className="absolute inset-0 rounded-full border border-indigo-400/30 bg-slate-900/70 backdrop-blur-md flex items-center justify-center shadow-inner">
              <div className="w-44 h-44 rounded-full border border-indigo-400/25 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full border border-indigo-400/30 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full border border-indigo-400/40 flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute inset-x-0 top-1/2 h-px bg-indigo-400/20" />
            <div className="absolute inset-y-0 left-1/2 w-px bg-indigo-400/20" />

            {/* Rotating Radar Sweep */}
            <div className="absolute inset-0 rounded-full animate-radar-sweep pointer-events-none">
              <div className="w-1/2 h-1/2 bg-gradient-to-br from-indigo-400/35 via-indigo-400/10 to-transparent origin-bottom-right rounded-tl-full" />
            </div>

            {/* Pulsing Bus Blips */}
            <div className="absolute top-10 left-14 flex items-center gap-1 z-20">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
              <span className="text-[9px] font-mono font-bold text-emerald-300 bg-slate-900/90 px-1 rounded">GL-101</span>
            </div>
            <div className="absolute bottom-12 right-12 flex items-center gap-1 z-20">
              <span className="h-2 w-2 rounded-full bg-rose-400 animate-pulse shadow-[0_0_8px_#fb7185]" />
              <span className="text-[9px] font-mono font-bold text-rose-300 bg-slate-900/90 px-1 rounded">HN-201</span>
            </div>
            <div className="absolute top-20 right-10 flex items-center gap-1 z-20">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_#fbbf24]" />
              <span className="text-[9px] font-mono font-bold text-amber-300 bg-slate-900/90 px-1 rounded">SH-301</span>
            </div>

            {/* Center Label */}
            <div className="absolute bottom-2 text-center w-full z-20">
              <span className="text-[9px] font-mono font-black text-indigo-200 uppercase tracking-widest bg-indigo-950/90 px-2.5 py-0.5 rounded-full border border-indigo-400/40">
                HIGHWAY RADAR • LIVE
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. REAL-TIME TRANSIT KPI METRICS BAR */}
      <div className="mx-auto max-w-7xl grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-2xs">
          <div className="flex items-center justify-between text-zinc-500 mb-1">
            <span className="text-xs font-bold">
              {lang === "bn" ? "আজকের মোট বাস শিডিউল" : "Today's Bus Schedules"}
            </span>
            <Bus className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-black text-zinc-900 dark:text-zinc-100 font-mono">
            {stats.total}{" "}
            <span className="text-xs font-normal text-zinc-400">
              {lang === "bn" ? "টি ট্রিপ" : "Trips"}
            </span>
          </div>
          <span className="text-[11px] text-zinc-500">
            {lang === "bn" ? "আপ ও ডাউন উভয় রুট অন্তর্ভুক্ত" : "Up & down routes included"}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-2xs">
          <div className="flex items-center justify-between text-zinc-500 mb-1">
            <span className="text-xs font-bold">
              {lang === "bn" ? "মহাসড়কে LIVE ট্র্যাকিং" : "Currently Active on Highway"}
            </span>
            <Radio className="h-4 w-4 text-rose-500 animate-pulse" />
          </div>
          <div className="text-2xl font-black text-rose-600 dark:text-rose-400 font-mono">
            {stats.activeCruising}{" "}
            <span className="text-xs font-normal text-zinc-400">
              {lang === "bn" ? "টি চলমান" : "En Route"}
            </span>
          </div>
          <span className="text-[11px] text-zinc-500">
            {lang === "bn" ? "হাইওয়েতে গতিশীল বা রেস্ট স্টপে" : "Cruising or at food break"}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-2xs">
          <div className="flex items-center justify-between text-zinc-500 mb-1">
            <span className="text-xs font-bold">
              {lang === "bn" ? "সময়ানুবর্তিতা পারফরম্যান্স" : "On-Time Reliability"}
            </span>
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
            {stats.onTimeRate}%
          </div>
          <span className="text-[11px] text-zinc-500">
            {lang === "bn" ? "নির্ধারিত হাইওয়ে সময়সূচি বজায়" : "Schedule adherence rate"}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-2xs">
          <div className="flex items-center justify-between text-zinc-500 mb-1">
            <span className="text-xs font-bold">
              {lang === "bn" ? "সর্বনিম্ন টিকিট ভাড়া শুরু" : "Fares Starting From"}
            </span>
            <Ticket className="h-4 w-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400 font-mono">
            {lang === "bn" ? "৳ ৬৮০" : "BDT 680"}{" "}
            <span className="text-xs font-normal text-zinc-400">
              {lang === "bn" ? "থেকে শুরু" : "Upwards"}
            </span>
          </div>
          <span className="text-[11px] text-zinc-500">
            {lang === "bn" ? "সরাসরি কাউন্টার ও অনলাইন টিকিট" : "Direct counter & online rate"}
          </span>
        </div>
      </div>

      {/* 4. PRIMARY NAVIGATION TABS (LIVE TRACKING, TOLLS, TERMINALS) */}
      <div className="mx-auto max-w-7xl flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3 gap-3 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveTab("live_tracking")}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "live_tracking"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <Radio className="h-3.5 w-3.5 animate-pulse text-rose-300" />
            <span>
              {lang === "bn"
                ? "🔴 হাইওয়ে বাস লাইভ ট্র্যাকিং ও শিডিউল"
                : "🔴 Highway Live Radar & Schedule"}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("tolls")}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "tolls"
                ? "bg-amber-600 text-white shadow-md shadow-amber-600/20"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <Coins className="h-3.5 w-3.5 text-amber-300" />
            <span>
              {lang === "bn"
                ? "🌉 সেতু ও এক্সপ্রেসওয়ে টোল"
                : "Bridge & Expressway Tolls"}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("terminals_fares")}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "terminals_fares"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <Building className="h-3.5 w-3.5" />
            <span>
              {lang === "bn"
                ? "🏢 বাস টার্মিনাল ও বিআরটিএ চার্ট"
                : "Terminals & BRTA Fares"}
            </span>
          </button>
        </div>
      </div>

      {/* 5. TAB 1: LIVE BUS TRACKING & BIDIRECTIONAL DEPARTURES */}
      {activeTab === "live_tracking" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-fade-in">
          {/* DIRECTION SWITCHER, SCHEDULE MODE & VIEW CONTROLS */}
          <div className="rounded-3xl border border-zinc-200/90 bg-white p-4 sm:p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Direction Switcher (UP & DOWN) */}
              <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-800 p-1.5 rounded-2xl border border-zinc-200 dark:border-zinc-700">
                <button
                  onClick={() => setDirectionFilter("all")}
                  className={`rounded-xl px-3.5 py-2 text-xs font-black transition-all cursor-pointer ${
                    directionFilter === "all"
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-2xs"
                      : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                  }`}
                >
                  {lang === "bn" ? "🔄 সকল ট্রিপ" : "All Trips"}
                </button>
                <button
                  onClick={() => setDirectionFilter("UP")}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all cursor-pointer ${
                    directionFilter === "UP"
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                  }`}
                >
                  <span>⬆️</span>
                  <span>{lang === "bn" ? "আপ ট্রিপ (ঢাকা ➔ জেলাসমূহ)" : "Up (Dhaka ➔ Districts)"}</span>
                </button>
                <button
                  onClick={() => setDirectionFilter("DOWN")}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all cursor-pointer ${
                    directionFilter === "DOWN"
                      ? "bg-rose-600 text-white shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                  }`}
                >
                  <span>⬇️</span>
                  <span>{lang === "bn" ? "ডাউন ট্রিপ (জেলাসমূহ ➔ ঢাকা)" : "Down (Districts ➔ Dhaka)"}</span>
                </button>
              </div>

              {/* Mode Switch & View Mode */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex items-center gap-1 bg-indigo-50 dark:bg-indigo-950/60 p-1 rounded-2xl border border-indigo-200 dark:border-indigo-800">
                  <button
                    onClick={() => setScheduleMode("window")}
                    className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-black transition-all cursor-pointer ${
                      scheduleMode === "window"
                        ? "bg-indigo-600 text-white shadow-xs"
                        : "text-indigo-900 dark:text-indigo-300 hover:bg-indigo-100"
                    }`}
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
                    </span>
                    <span className="font-mono tracking-wider font-black">LIVE</span>
                  </button>

                  <button
                    onClick={() => setScheduleMode("24h")}
                    className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-black transition-all cursor-pointer ${
                      scheduleMode === "24h"
                        ? "bg-indigo-600 text-white shadow-xs"
                        : "text-indigo-900 dark:text-indigo-300 hover:bg-indigo-100"
                    }`}
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{lang === "bn" ? "📅 সম্পূর্ণ ২৪ ঘণ্টার শিডিউল" : "📅 24H Timetable"}</span>
                  </button>
                </div>

                {/* View Mode Toggle: Table vs Grid */}
                <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
                  <button
                    onClick={() => setViewMode("table")}
                    title="টেবিল ভিউ"
                    className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                      viewMode === "table"
                        ? "bg-white text-indigo-600 shadow-2xs dark:bg-zinc-900 dark:text-indigo-400 font-bold"
                        : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                    }`}
                  >
                    <LayoutList className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("grid")}
                    title="গ্রিড কার্ড ভিউ"
                    className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                      viewMode === "grid"
                        ? "bg-white text-indigo-600 shadow-2xs dark:bg-zinc-900 dark:text-indigo-400 font-bold"
                        : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* OPERATOR / COMPANY FILTER CHIPS (EXACTLY LIKE AIRLINES IN FLIGHTS PAGE) */}
            <div className="space-y-1.5 pt-1 border-t border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
                <span className="text-[11px] font-bold text-zinc-400 shrink-0 uppercase tracking-wider flex items-center gap-1">
                  <SlidersHorizontal className="h-3 w-3" />
                  <span>{lang === "bn" ? "বাস কোম্পানি:" : "Operators:"}</span>
                </span>

                <button
                  onClick={() => setSelectedOperatorFilter("all")}
                  className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all border cursor-pointer ${
                    selectedOperatorFilter === "all"
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border-zinc-200 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  {lang === "bn"
                    ? `সব অপারেটর (${busTripsWithLiveState.length})`
                    : `All Operators (${busTripsWithLiveState.length})`}
                </button>

                {operatorList.map((op) => {
                  const isSelected = selectedOperatorFilter === op.operatorCode;
                  return (
                    <button
                      key={op.operatorCode}
                      onClick={() => setSelectedOperatorFilter(op.operatorCode)}
                      className={`px-3 py-1 rounded-xl font-bold whitespace-nowrap transition-all border flex items-center gap-2 cursor-pointer ${
                        isSelected
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-2xs"
                          : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border-zinc-200 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
                      }`}
                    >
                      <BusOperatorLogo
                        size="sm"
                        operatorCode={op.operatorCode}
                        operatorName={op.operatorBn}
                      />
                      <span>{lang === "bn" ? op.operatorBn : op.operatorEn}</span>
                      <span className="text-[10px] opacity-70">({op.count})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* DESTINATION / CITY QUICK FILTER PILLS */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
              <span className="text-zinc-400 shrink-0 text-[11px]">
                {lang === "bn" ? "গন্তব্য জেলা:" : "Destinations:"}
              </span>
              <button
                onClick={() => setSelectedCityFilter("all")}
                className={`rounded-xl px-3 py-1 transition-all whitespace-nowrap cursor-pointer ${
                  selectedCityFilter === "all"
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-2xs"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                {lang === "bn" ? "সকল জেলা" : "All Districts"}
              </button>
              {destinationList.map((city) => (
                <button
                  key={city}
                  onClick={() => setSelectedCityFilter(city)}
                  className={`rounded-xl px-3 py-1 transition-all whitespace-nowrap cursor-pointer ${
                    selectedCityFilter === city
                      ? "bg-indigo-600 text-white shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  📍 {city}
                </button>
              ))}
            </div>

            {/* TIME SLOT FILTER (SHOWN IN 24H MODE) */}
            {scheduleMode === "24h" && (
              <div className="flex items-center gap-1.5 overflow-x-auto pt-1 border-t border-zinc-100 dark:border-zinc-800 scrollbar-none text-xs font-bold">
                <span className="text-zinc-400 shrink-0 text-[11px]">
                  {lang === "bn" ? "সময় অনুযায়ী:" : "Time Slot:"}
                </span>
                {[
                  { id: "all", labelBn: "সারাদিন (২৪ ঘণ্টা)" },
                  { id: "morning", labelBn: "সকাল (০৬:০০ - ১২:০০)" },
                  { id: "afternoon", labelBn: "দুপুর ও বিকাল (১২:০০ - ১৮:০০)" },
                  { id: "evening", labelBn: "সন্ধ্যা ও রাত (১৮:০০ - ২৪:০০)" },
                  { id: "night", labelBn: "গভীর রাত (০০:০০ - ০৬:০০)" },
                ].map((slot) => (
                  <button
                    key={slot.id}
                    onClick={() => setTimeSlot(slot.id as any)}
                    className={`rounded-lg px-2.5 py-1 transition-all whitespace-nowrap cursor-pointer text-[11px] ${
                      timeSlot === slot.id
                        ? "bg-indigo-600 text-white shadow-2xs"
                        : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
                    }`}
                  >
                    {slot.labelBn}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* SEARCH BAR */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                lang === "bn"
                  ? "কোচ নম্বর, বাস কোম্পানি, গন্তব্য বা বর্তমান অবস্থান খুঁজুন... (উদা: GL-101, কক্সবাজার, হানিফ, ১,৫০০ ৳, কুমিল্লা)"
                  : "Search coach no, operator, destination city, fare or current location..."
              }
              className="w-full rounded-2xl border border-zinc-200 pl-10 pr-10 py-3 text-xs sm:text-sm bg-zinc-50 dark:bg-zinc-800/80 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* DYNAMIC CONTEXT BANNER */}
          <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/70 p-3.5 text-xs text-indigo-900 dark:border-indigo-900/40 dark:bg-indigo-950/30 dark:text-indigo-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span>
                {scheduleMode === "window" ? (
                  lang === "bn" ? (
                    <>
                      <strong>LIVE হাইওয়ে ট্র্যাকিং সক্রিয়:</strong> বর্তমান সময় ({currentTimeStr || "লাইভ"}) অনুযায়ী চলমান ও আসন্ন বাসগুলো সাজানো। যেকোনো বাসের উপর ক্লিক করে লাইভ অবস্থান, হাইওয়ে গতি ও চেকপয়েন্ট বিবরণ দেখুন।
                    </>
                  ) : (
                    <>
                      <strong>LIVE Highway Radar Active:</strong> Synced with Bangladesh Standard Time ({currentTimeStr || "LIVE"}). Click any coach to view live checkpoints, highway speed & route progression.
                    </>
                  )
                ) : (
                  <>
                    <strong>পূর্ণাঙ্গ ২৪ ঘণ্টার মাস্টার শিডিউল:</strong> সারাদিনের প্রতিটি ট্রিপ সময়ানুযায়ী সাজানো। নির্দিষ্ট সময়ের বাস দেখতে উপরের স্লটগুলো ব্যবহার করুন।
                  </>
                )}
              </span>
            </div>
            <span className="shrink-0 font-bold bg-white dark:bg-zinc-900 px-2.5 py-1 rounded-lg border border-indigo-200 dark:border-indigo-800">
              {filteredTrips.length} {lang === "bn" ? "টি বাস তালিকাভুক্ত" : "Buses Listed"}
            </span>
          </div>

          {/* 1. TABLE VIEW */}
          {viewMode === "table" && (
            <div className="rounded-3xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-zinc-200 bg-zinc-50/80 text-zinc-500 uppercase tracking-wider dark:border-zinc-800 dark:bg-zinc-800/50">
                      <th className="py-3 px-3.5 font-black">{lang === "bn" ? "কোচ / ট্রিপ" : "Coach"}</th>
                      <th className="py-3 px-3.5 font-black">
                        {lang === "bn" ? "বাস কোম্পানি (অপারেটর)" : "Bus Operator"}
                      </th>
                      <th className="py-3 px-3.5 font-black">{lang === "bn" ? "রুট ও অভিমুখ" : "Route"}</th>
                      <th className="py-3 px-3.5 font-black">{lang === "bn" ? "কোচের ধরন ও মডেল" : "Coach Type"}</th>
                      <th className="py-3 px-3.5 font-black">{lang === "bn" ? "ছাড়ার সময়" : "Departure"}</th>
                      <th className="py-3 px-3.5 font-black">{lang === "bn" ? "বর্তমান অবস্থান ও গতি" : "Live Location & Speed"}</th>
                      <th className="py-3 px-3.5 font-black text-amber-700 dark:text-amber-400 bg-amber-50/40 dark:bg-amber-950/20">
                        {lang === "bn" ? "🎫 টিকিট ভাড়া" : "Fare"}
                      </th>
                      <th className="py-3 px-3.5 font-black text-right">{lang === "bn" ? "লাইভ ট্র্যাকিং" : "Track"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
                    {filteredTrips.length > 0 ? (
                      filteredTrips.map(({ trip, liveState }) => (
                        <tr
                          key={trip.id}
                          onClick={() => setSelectedBusForModal({ trip, liveState })}
                          className="hover:bg-indigo-50/50 dark:hover:bg-zinc-800/50 transition-colors group cursor-pointer"
                        >
                          {/* 1. Coach ID */}
                          <td className="py-3.5 px-3.5 font-mono font-black text-indigo-700 dark:text-indigo-400 whitespace-nowrap">
                            <span className="hover:underline">{trip.coachNumber}</span>
                            <span className="block text-[10px] text-zinc-400 font-normal">
                              {trip.regPlateNumber}
                            </span>
                          </td>

                          {/* 2. Operator Brand */}
                          <td className="py-3.5 px-3.5">
                            <div className="flex items-center gap-2.5">
                              <BusOperatorLogo
                                size="md"
                                operatorCode={trip.operatorCode}
                                operatorName={trip.operatorBn}
                              />
                              <div>
                                <span className="font-black text-zinc-900 dark:text-zinc-100 block">
                                  {lang === "bn" ? trip.operatorBn : trip.operatorEn}
                                </span>
                                <span className="text-[10px] text-zinc-500 font-mono">
                                  হটলাইন: {trip.hotline}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* 3. Route & Direction */}
                          <td className="py-3.5 px-3.5">
                            <div className="flex items-center gap-1.5 font-bold text-zinc-900 dark:text-zinc-100">
                              <span className="text-indigo-700 dark:text-indigo-300">
                                {trip.originCityBn}
                              </span>
                              <ArrowRight className="h-3 w-3 text-zinc-400" />
                              <span className="text-rose-700 dark:text-rose-300">
                                {trip.destinationCityBn}
                              </span>
                            </div>
                            <span
                              className={`inline-block mt-0.5 text-[9px] font-black px-1.5 py-0.5 rounded-sm ${
                                trip.direction === "UP"
                                  ? "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300"
                                  : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                              }`}
                            >
                              {trip.direction === "UP" ? "⬆️ আপ ট্রিপ" : "⬇️ ডাউন ট্রিপ"}
                            </span>
                          </td>

                          {/* 4. Coach Model */}
                          <td className="py-3.5 px-3.5">
                            <span className="font-bold text-zinc-800 dark:text-zinc-200 block text-[11px]">
                              {trip.coachTypeBn}
                            </span>
                            <span className="text-[10px] text-zinc-400 block truncate max-w-[150px]">
                              {trip.vehicleModel}
                            </span>
                          </td>

                          {/* 5. Scheduled Departure & Live Badge */}
                          <td className="py-3.5 px-3.5 whitespace-nowrap">
                            <span className="font-mono font-black text-sm text-zinc-900 dark:text-zinc-100 block">
                              {trip.scheduledDepartureTime}
                            </span>
                            <span
                              className={`inline-block mt-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full border ${liveState.statusColor}`}
                            >
                              {liveState.statusBadgeBn}
                            </span>
                          </td>

                          {/* 6. Live Location & Speed */}
                          <td className="py-3.5 px-3.5">
                            <div className="flex items-center gap-1 text-[11px] font-bold text-zinc-900 dark:text-zinc-100">
                              <MapPin className="h-3.5 w-3.5 text-rose-500 shrink-0" />
                              <span className="truncate max-w-[180px]">{liveState.currentLocationBn}</span>
                            </div>
                            {liveState.currentSpeedKmH > 0 && (
                              <div className="flex items-center gap-1.5 mt-0.5 text-[10px] text-zinc-500">
                                <Gauge className="h-3 w-3 text-emerald-600" />
                                <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                                  {liveState.currentSpeedKmH} কিমি/ঘণ্টা
                                </span>
                                <span>• {liveState.progressPercent}% সম্পন্ন</span>
                              </div>
                            )}
                          </td>

                          {/* 7. Ticket Fare */}
                          <td className="py-3.5 px-3.5 whitespace-nowrap bg-amber-50/20 dark:bg-amber-950/10">
                            <span className="font-mono font-black text-sm text-amber-700 dark:text-amber-400 block">
                              {trip.fareBn}
                            </span>
                            <span className="text-[9px] text-zinc-400">সিট প্রতি</span>
                          </td>

                          {/* 8. Live Track Action */}
                          <td className="py-3.5 px-3.5 text-right whitespace-nowrap">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedBusForModal({ trip, liveState });
                              }}
                              className="inline-flex items-center gap-1 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:hover:bg-indigo-900 dark:text-indigo-300 px-3 py-1 text-xs font-bold transition-all shadow-2xs border border-indigo-200 dark:border-indigo-800 cursor-pointer"
                            >
                              <Radio className="h-3 w-3 text-rose-500 animate-pulse" />
                              <span>{lang === "bn" ? "লাইভ রাডার" : "Track"}</span>
                              <ChevronRight className="h-3 w-3" />
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={8} className="py-12 text-center text-zinc-500">
                          {lang === "bn"
                            ? "কোনো বাস শিডিউল পাওয়া যায়নি। অনুগ্রহ করে ফিল্টার পরিবর্তন করুন।"
                            : "No bus schedules found matching your filters."}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 2. GRID CARDS VIEW */}
          {viewMode === "grid" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredTrips.map(({ trip, liveState }) => (
                <div
                  key={trip.id}
                  onClick={() => setSelectedBusForModal({ trip, liveState })}
                  className="rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-xs hover:border-indigo-400 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between space-y-4 cursor-pointer relative overflow-hidden group"
                >
                  <div className="space-y-3.5">
                    {/* Top Operator Header */}
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                      <div className="flex items-center gap-2.5">
                        <BusOperatorLogo
                          size="md"
                          operatorCode={trip.operatorCode}
                          operatorName={trip.operatorBn}
                        />
                        <div>
                          <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                            {lang === "bn" ? trip.operatorBn : trip.operatorEn}
                          </h3>
                          <span className="text-[10px] text-zinc-400 font-mono">
                            {trip.coachNumber} • {trip.regPlateNumber}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border whitespace-nowrap ${liveState.statusColor}`}
                      >
                        {liveState.statusBadgeBn}
                      </span>
                    </div>

                    {/* Route Header with UP/DOWN Badge */}
                    <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 space-y-2">
                      <div className="flex items-center justify-between text-xs font-black">
                        <span className="text-indigo-700 dark:text-indigo-300 flex items-center gap-1">
                          <span>🟢</span>
                          <span>{trip.originCityBn}</span>
                        </span>
                        <ArrowRight className="h-4 w-4 text-zinc-400" />
                        <span className="text-rose-700 dark:text-rose-300 flex items-center gap-1">
                          <span>🔴</span>
                          <span>{trip.destinationCityBn}</span>
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-1 border-t border-zinc-150 dark:border-zinc-700">
                        <span>ছাড়ার সময়: <strong className="text-zinc-800 dark:text-zinc-200 font-mono">{trip.scheduledDepartureTime}</strong></span>
                        <span
                          className={`text-[9px] font-black px-1.5 py-0.5 rounded-sm ${
                            trip.direction === "UP"
                              ? "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300"
                              : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                          }`}
                        >
                          {trip.direction === "UP" ? "⬆️ আপ ট্রিপ" : "⬇️ ডাউন ট্রিপ"}
                        </span>
                      </div>
                    </div>

                    {/* Highway Speedometer & Progress Line */}
                    <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 space-y-2 border border-zinc-150 dark:border-zinc-800">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                          <Gauge className="h-3.5 w-3.5 text-indigo-600" />
                          <span>হাইওয়ে গতি:</span>
                          <strong className="font-mono text-zinc-900 dark:text-white">
                            {liveState.currentSpeedKmH} কিমি/ঘণ্টা
                          </strong>
                        </span>
                        <span className="font-mono text-[10px] font-black text-indigo-700 dark:text-indigo-300">
                          {liveState.progressPercent}% সম্পন্ন
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 transition-all duration-300"
                          style={{ width: `${liveState.progressPercent}%` }}
                        />
                      </div>
                    </div>

                    {/* Current Location & Next Station */}
                    <div className="text-xs space-y-1 text-zinc-600 dark:text-zinc-300">
                      <p className="flex items-start gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-rose-500 shrink-0 mt-0.5" />
                        <span className="truncate">
                          <strong>বর্তমান অবস্থান:</strong> {liveState.currentLocationBn}
                        </span>
                      </p>
                      <p className="text-[11px] text-zinc-500 pl-5">
                        <strong>পরবর্তী স্টেশন:</strong> {liveState.nextStopBn} ({liveState.etaNextStopBn})
                      </p>
                    </div>
                  </div>

                  {/* Card Bottom: Fare & Book */}
                  <div
                    className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div>
                      <span className="text-[10px] text-zinc-400 block font-bold">টিকিট ভাড়া</span>
                      <strong className="font-mono font-black text-base text-amber-700 dark:text-amber-400">
                        {trip.fareBn}
                      </strong>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedBusForModal({ trip, liveState })}
                        className="rounded-xl border border-indigo-200 hover:border-indigo-400 bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 px-3 py-1.5 text-xs font-bold transition-all cursor-pointer"
                      >
                        লাইভ রাডার
                      </button>

                      <a
                        href={trip.onlineBookingUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700 transition-all shadow-2xs inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>টিকিট</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 6. TAB 2: BRIDGE & EXPRESSWAY TOLL PLAZAS LIVE QUEUES & RATES */}
      {activeTab === "tolls" && (
        <div className="mx-auto max-w-7xl space-y-8 animate-fade-in">
          {/* Toll Hero Banner */}
          <div className="rounded-3xl bg-linear-to-r from-amber-950 via-zinc-900 to-indigo-950 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
            <div className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-amber-500/15 blur-3xl" />
            <div className="relative z-10 max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-amber-200 backdrop-blur-md">
                <Radio className="h-4 w-4 text-amber-300 animate-pulse" />
                <span>{lang === "bn" ? "টোল প্লাজা ও এক্সপ্রেসওয়ে রিয়েল-টাইম সার্ভিস" : "Toll Plaza & Expressway Real-Time Service"}</span>
              </div>

              <h2 className="text-xl sm:text-3xl font-black tracking-tight">
                {lang === "bn" ? "সেতু ও এক্সপ্রেসওয়ে টোল প্লাজা লাইভ কিউ" : "Bridge & Expressway Toll Plaza Live Queue"}
              </h2>

              <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
                {lang === "bn"
                  ? "পদ্মা সেতু ও যমুনা সেতু টোল প্লাজায় ইটিসি (ETC FastPass) ও নগদ লেনের লাইভ অপেক্ষার সময় এবং অফিশিয়াল দূরপাল্লার টোল রেট।"
                  : "Live wait times for Padma & Jamuna Bridge toll plazas with ETC FastPass vs Cash lane comparison."}
              </p>

              <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold text-amber-200">
                <span className="bg-white/10 px-3 py-1 rounded-full">{lang === "bn" ? "✓ পদ্মা ও যমুনা টোল প্লাজা কিউ" : "✓ Padma & Jamuna Toll Queue"}</span>
                <span className="bg-white/10 px-3 py-1 rounded-full">{lang === "bn" ? "✓ ইটিসি ফাস্টপাস আরএফআইডি লেন" : "✓ ETC FastPass RFID Lanes"}</span>
                <span className="bg-white/10 px-3 py-1 rounded-full">{lang === "bn" ? "✓ দূরপাল্লার বাস ও যানবাহনের টোল চার্ট" : "✓ Bus & Vehicle Toll Rates"}</span>
              </div>
            </div>
          </div>

          {/* Toll Sub-Tab Switcher */}
          <div className="flex items-center gap-2 border-b border-zinc-200 pb-3 dark:border-zinc-800">
            <button
              onClick={() => setTollSubTab("toll-live")}
              className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-black transition-all cursor-pointer ${
                tollSubTab === "toll-live"
                  ? "bg-amber-600 text-white shadow-xs"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
            >
              <Radio className="h-3.5 w-3.5 animate-pulse text-amber-300" />
              <span>{lang === "bn" ? "টোল প্লাজা লাইভ কিউ ও ট্রাফিক" : "Live Toll Queue & Delays"}</span>
            </button>

            <button
              onClick={() => setTollSubTab("rate-chart")}
              className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-black transition-all cursor-pointer ${
                tollSubTab === "rate-chart"
                  ? "bg-amber-600 text-white shadow-xs"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
            >
              <Coins className="h-3.5 w-3.5 text-amber-300" />
              <span>{lang === "bn" ? "অফিসিয়াল টোল রেট চার্ট" : "Official Toll Rates"}</span>
            </button>
          </div>

          {/* Sub-tab: Toll Live Queues */}
          {tollSubTab === "toll-live" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {TOLL_PLAZAS_LIVE.map((plaza) => (
                <div
                  key={plaza.facilityId}
                  className="rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-2.5 dark:border-zinc-800">
                      <div>
                        <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                          {plaza.facilityNameBn}
                        </h4>
                        <span className="text-[10px] text-zinc-400 font-bold block mt-0.5">
                          {plaza.tollPlazaSideBn}
                        </span>
                      </div>
                      <span className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2.5 py-0.5 text-[10px] font-black">
                        {plaza.cashWaitMinutes <= 5 ? "স্বাভাবিক" : "মাঝারি কিউ"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 bg-zinc-50 dark:bg-zinc-800/60 p-2.5 rounded-2xl text-center">
                      <div className="border-r border-zinc-200 dark:border-zinc-700 pr-2">
                        <span className="text-[10px] text-zinc-500 font-bold block">নগদ লেন কিউ</span>
                        <p className="text-base font-black text-amber-700 dark:text-amber-400 font-mono mt-0.5">
                          {plaza.cashWaitMinutes} মিনিট
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 font-bold block">ইটিসি লেন</span>
                        <p className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono mt-0.5">
                          {plaza.etcRfidWaitMinutes} মিনিট
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      💡 <strong>আপডেট:</strong> {plaza.trafficConditionBn}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 text-[11px] text-zinc-500 flex items-center justify-between">
                    <span>সক্রিয় লেন: {plaza.openLanesCount}/{plaza.totalLanesCount}টি</span>
                    <span>হেল্পলাইন: {plaza.controlRoomHelpline}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Sub-tab: Toll Rate Chart */}
          {tollSubTab === "rate-chart" && (
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                {bangladeshTollFacilities.map((fac) => (
                  <button
                    key={fac.id}
                    onClick={() => setSelectedFacilityId(fac.id)}
                    className={`rounded-xl px-4 py-2 text-xs font-black transition-all whitespace-nowrap cursor-pointer ${
                      selectedFacilityId === fac.id
                        ? "bg-amber-600 text-white shadow-xs"
                        : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                    }`}
                  >
                    {fac.nameBn}
                  </button>
                ))}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-zinc-200 bg-zinc-50 text-zinc-500 uppercase tracking-wider dark:border-zinc-800 dark:bg-zinc-800/60">
                      <th className="py-2.5 px-3 font-bold">যানবাহনের শ্রেণি</th>
                      <th className="py-2.5 px-3 font-bold">টোল হার (৳)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {activeFacility.rates.map((rate, idx) => (
                      <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                        <td className="py-2.5 px-3 font-bold text-zinc-800 dark:text-zinc-200">
                          {rate.vehicleTypeBn}
                        </td>
                        <td className="py-2.5 px-3 font-mono font-black text-amber-700 dark:text-amber-400">
                          ৳ {typeof rate.rateTk === "number" ? rate.rateTk.toLocaleString("bn-BD") : rate.rateTk}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 7. TAB 3: TERMINALS & BRTA FARES */}
      {activeTab === "terminals_fares" && (
        <div className="mx-auto max-w-5xl space-y-6 animate-fade-in">
          {/* Central Terminal Directory */}
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
            <div className="flex items-center gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-md">
                <Building className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "ঢাকার কেন্দ্রীয় দূরপাল্লার বাস টার্মিনাল ডিরেক্টরি" : "Central Intercity Bus Terminals in Dhaka"}
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {lang === "bn"
                    ? "যেখান থেকে দেশের বিভিন্ন জেলা ও বিভাগে দূরপাল্লার বাস ছেড়ে যায়।"
                    : "Major gateways connecting Dhaka with all 64 districts."}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-zinc-150 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-2">
                <span className="font-black text-zinc-900 dark:text-white block text-sm">
                  {lang === "bn" ? "১. গাবতলী কেন্দ্রীয় বাস টার্মিনাল" : "1. Gabtoli Central Terminal"}
                </span>
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  {lang === "bn"
                    ? "উত্তরবঙ্গ ও দক্ষিণবঙ্গমুখী বাস (রাজশাহী, বগুড়া, রংপুর, দিনাজপুর, যশোর, কুষ্টিয়া, ফরিদপুর)।"
                    : "North Bengal and South-West routes."}
                </p>
                <a
                  href="tel:02-9002220"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 pt-1"
                >
                  <Phone className="h-3 w-3" />
                  <span>02-9002220</span>
                </a>
              </div>

              <div className="rounded-2xl border border-zinc-150 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-2">
                <span className="font-black text-zinc-900 dark:text-white block text-sm">
                  {lang === "bn" ? "২. সায়েদাবাদ কেন্দ্রীয় বাস টার্মিনাল" : "2. Sayedabad Central Terminal"}
                </span>
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  {lang === "bn"
                    ? "চট্টগ্রাম, কক্সবাজার, সিলেট ও পদ্মা সেতু হয়ে দক্ষিণাঞ্চলের (বরিশাল, খুলনা, পটুয়াখালী) বাস।"
                    : "Chattogram, Sylhet and Southern routes via Padma Bridge."}
                </p>
                <a
                  href="tel:02-7541221"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 pt-1"
                >
                  <Phone className="h-3 w-3" />
                  <span>02-7541221</span>
                </a>
              </div>

              <div className="rounded-2xl border border-zinc-150 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-2">
                <span className="font-black text-zinc-900 dark:text-white block text-sm">
                  {lang === "bn" ? "৩. মহাখালী কেন্দ্রীয় বাস টার্মিনাল" : "3. Mohakhali Central Terminal"}
                </span>
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  {lang === "bn"
                    ? "ময়মনসিংহ, টাঙ্গাইল, নেত্রকোণা, জামালপুর, শেরপুর ও সিলেট রুটের বাস।"
                    : "Mymensingh, Tangail, Netrokona, Jamalpur and Sylhet routes."}
                </p>
                <a
                  href="tel:02-9883526"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 pt-1"
                >
                  <Phone className="h-3 w-3" />
                  <span>02-9883526</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 8. INTERACTIVE BUS LIVE RADAR DETAILS MODAL */}
      {selectedBusForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
              <div className="flex items-center gap-3">
                <BusOperatorLogo
                  size="lg"
                  operatorCode={selectedBusForModal.trip.operatorCode}
                  operatorName={selectedBusForModal.trip.operatorBn}
                />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-black text-lg text-zinc-900 dark:text-white">
                      {selectedBusForModal.trip.operatorBn}
                    </span>
                    <span className="font-mono font-bold text-xs bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 px-2.5 py-0.5 rounded-full">
                      {selectedBusForModal.trip.coachNumber}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 mt-0.5 font-mono">
                    {selectedBusForModal.trip.vehicleModel} • {selectedBusForModal.trip.regPlateNumber}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedBusForModal(null)}
                className="rounded-full p-2 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Route & Direction Spotlight */}
            <div className="rounded-2xl bg-gradient-to-r from-indigo-50 to-sky-50 dark:from-indigo-950/40 dark:to-zinc-800/40 p-4 border border-indigo-100 dark:border-indigo-900/40 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-zinc-500 font-bold block">প্রারম্ভিক টার্মিনাল</span>
                  <p className="font-black text-sm text-indigo-900 dark:text-indigo-200">
                    🟢 {selectedBusForModal.trip.originCityBn}
                  </p>
                  <span className="text-[11px] text-zinc-500">
                    {selectedBusForModal.trip.originTerminalBn}
                  </span>
                </div>

                <div className="text-center px-2">
                  <span
                    className={`inline-block text-[10px] font-black px-2 py-0.5 rounded-full ${
                      selectedBusForModal.trip.direction === "UP"
                        ? "bg-indigo-600 text-white"
                        : "bg-rose-600 text-white"
                    }`}
                  >
                    {selectedBusForModal.trip.direction === "UP" ? "⬆️ আপ ট্রিপ" : "⬇️ ডাউন ট্রিপ"}
                  </span>
                  <ArrowRight className="h-4 w-4 text-zinc-400 mx-auto mt-1" />
                  <span className="text-[10px] text-zinc-400 block font-mono mt-0.5">
                    {selectedBusForModal.trip.durationTextBn}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-zinc-500 font-bold block">গন্তব্য টার্মিনাল</span>
                  <p className="font-black text-sm text-rose-900 dark:text-rose-200">
                    🔴 {selectedBusForModal.trip.destinationCityBn}
                  </p>
                  <span className="text-[11px] text-zinc-500">
                    {selectedBusForModal.trip.destinationTerminalBn}
                  </span>
                </div>
              </div>

              {/* Live Status Bar */}
              <div className="pt-2 border-t border-indigo-200/60 dark:border-indigo-800/60 flex items-center justify-between text-xs">
                <span className="font-bold flex items-center gap-1.5 text-zinc-800 dark:text-zinc-200">
                  <Radio className="h-3.5 w-3.5 text-rose-500 animate-pulse" />
                  <span>বর্তমান অবস্থান:</span>
                  <strong className="text-indigo-700 dark:text-indigo-300">
                    {selectedBusForModal.liveState.currentLocationBn}
                  </strong>
                </span>

                <span className="font-mono font-black text-emerald-700 dark:text-emerald-400">
                  {selectedBusForModal.liveState.currentSpeedKmH} কিমি/ঘণ্টা
                </span>
              </div>
            </div>

            {/* Checkpoint Progression Trail */}
            <div className="space-y-2">
              <h4 className="text-xs font-black uppercase text-zinc-500 tracking-wider">
                মহাসড়ক চেকপয়েন্ট ও রুট প্রগ্রেস:
              </h4>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3 bg-zinc-50/50 dark:bg-zinc-800/30 max-h-56 overflow-y-auto">
                {selectedBusForModal.trip.checkpoints.map((chk, i) => {
                  const isCurrent =
                    i === selectedBusForModal.liveState.passedCheckpointsCount - 1 &&
                    selectedBusForModal.liveState.status !== "ARRIVED" &&
                    selectedBusForModal.liveState.status !== "SCHEDULED";
                  const isPassed =
                    i < selectedBusForModal.liveState.passedCheckpointsCount ||
                    selectedBusForModal.liveState.status === "ARRIVED";

                  return (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-3 w-3 rounded-full flex items-center justify-center shrink-0 ${
                            isCurrent
                              ? "bg-rose-500 ring-4 ring-rose-200 dark:ring-rose-900 animate-pulse"
                              : isPassed
                              ? "bg-emerald-500 text-white"
                              : "bg-zinc-300 dark:bg-zinc-700"
                          }`}
                        />
                        <span
                          className={`${
                            isCurrent
                              ? "font-black text-rose-600 dark:text-rose-400"
                              : isPassed
                              ? "font-bold text-zinc-800 dark:text-zinc-200"
                              : "text-zinc-400"
                          }`}
                        >
                          {chk.nameBn}
                        </span>
                      </div>

                      <span className="font-mono text-[10px] text-zinc-400 shrink-0">
                        {isCurrent ? "বর্তমান লোকেশন" : `${chk.kmMark} km`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Amenities & Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-800 space-y-1.5">
                <span className="font-bold text-zinc-700 dark:text-zinc-300 block">
                  বাসের সুবিধাসমূহ:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedBusForModal.trip.amenities.map((am, i) => (
                    <span
                      key={i}
                      className="bg-white dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-[10px] font-bold px-2 py-0.5 rounded-md border border-zinc-200 dark:border-zinc-600"
                    >
                      ✓ {am}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-800 space-y-1.5">
                <span className="font-bold text-zinc-700 dark:text-zinc-300 block">
                  সুপারভাইজার / হেল্পলাইন:
                </span>
                <a
                  href={`tel:${selectedBusForModal.trip.driverPhone}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-xl"
                >
                  <Phone className="h-3.5 w-3.5 text-emerald-600" />
                  <span>{selectedBusForModal.trip.driverPhone}</span>
                </a>
              </div>
            </div>

            {/* Modal Bottom CTA */}
            <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-zinc-400 block font-bold">টিকিট মূল্য</span>
                <strong className="font-mono font-black text-lg text-amber-700 dark:text-amber-400">
                  {selectedBusForModal.trip.fareBn}
                </strong>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedBusForModal(null)}
                  className="rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 px-4 py-2 text-xs font-bold text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer"
                >
                  বন্ধ করুন
                </button>

                <a
                  href={selectedBusForModal.trip.onlineBookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-black text-white hover:bg-indigo-700 transition-colors shadow-md inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Ticket className="h-4 w-4" />
                  <span>টিকিট কাটুন</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
