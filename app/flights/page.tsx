// app/flights/page.tsx - Multi-Airport Live Flight Schedule for Dhaka (DAC), Chittagong (CGP) & Sylhet (ZYL)
"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  AirportCode,
  airportMetaMap,
  getLiveFlights,
  getFlightStatusBadge,
  FlightInfo,
  getAirlineMeta,
  getFlightLiveLocation,
  AirlineMeta,
  FlightLiveLocation,
} from "@/lib/flightData";
import {
  Plane,
  PlaneTakeoff,
  PlaneLanding,
  Search,
  Clock,
  ArrowLeft,
  Phone,
  RefreshCw,
  ExternalLink,
  MapPin,
  Ticket,
  Sparkles,
  Info,
  Calendar,
  Radio,
  X,
  Compass,
  Gauge,
  ShieldCheck,
  ChevronRight,
  LayoutGrid,
  LayoutList,
  Building2,
  Luggage,
  Navigation,
  CheckCircle2,
  AlertCircle,
  Eye,
  SlidersHorizontal,
} from "lucide-react";

export default function FlightSchedulePage() {
  const { lang } = useLanguage();
  const [selectedAirport, setSelectedAirport] = useState<AirportCode>("DAC");
  const [direction, setDirection] = useState<"departure" | "arrival">("departure");
  const [sector, setSector] = useState<"all" | "international" | "domestic">("all");
  const [scheduleMode, setScheduleMode] = useState<"window" | "24h">("window");
  const [timeSlot, setTimeSlot] = useState<"all" | "morning" | "afternoon" | "evening" | "night">("all");
  const [search, setSearch] = useState("");
  const [currentTime, setCurrentTime] = useState<string>("");
  const [lastRefreshed, setLastRefreshed] = useState<string>("");
  const [autoRefreshSecs, setAutoRefreshSecs] = useState<number>(15);
  const [flights, setFlights] = useState<FlightInfo[]>(() => getLiveFlights("DAC", new Date(), "window"));
  const [selectedAirlineFilter, setSelectedAirlineFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [selectedFlightForDetails, setSelectedFlightForDetails] = useState<FlightInfo | null>(null);

  // Function to load live flights
  const refreshLiveFlights = useCallback(
    (airport: AirportCode, mode: "window" | "24h") => {
      const now = new Date();
      const live = getLiveFlights(airport, now, mode);
      setFlights(live);
      setLastRefreshed(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
      setAutoRefreshSecs(15);
    },
    []
  );

  // Sync when airport or schedule mode changes
  useEffect(() => {
    refreshLiveFlights(selectedAirport, scheduleMode);
  }, [selectedAirport, scheduleMode, refreshLiveFlights]);

  // Live BST Clock & 15-second Auto Refresh
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };

    updateClock();

    const clockInterval = setInterval(() => {
      updateClock();
      setAutoRefreshSecs((prev) => {
        if (prev <= 1) {
          refreshLiveFlights(selectedAirport, scheduleMode);
          return 15;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(clockInterval);
  }, [selectedAirport, scheduleMode, refreshLiveFlights]);

  const activeMeta = airportMetaMap[selectedAirport];

  // Distinct Airlines for quick filter chips
  const airlineList = useMemo(() => {
    const map = new Map<string, { airline: string; airlineBn: string; count: number }>();
    flights.forEach((f) => {
      const existing = map.get(f.airline);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(f.airline, { airline: f.airline, airlineBn: f.airlineBn, count: 1 });
      }
    });
    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [flights]);

  // KPI Metrics calculation
  const stats = useMemo(() => {
    const total = flights.length;
    const airborne = flights.filter(
      (f) => f.status === "DEPARTED" || f.status === "BOARDING"
    ).length;
    const onTime = flights.filter(
      (f) => f.status === "ON_TIME" || f.status === "LANDED" || f.status === "DEPARTED"
    ).length;
    const onTimeRate = total > 0 ? Math.round((onTime / total) * 100) : 98;
    return { total, airborne, onTimeRate };
  }, [flights]);

  // Filter flights by direction, sector, airline, search, and optional time slot
  const filteredFlights = flights.filter((flight) => {
    if (flight.direction !== direction) return false;
    if (sector !== "all" && flight.type !== sector) return false;
    if (selectedAirlineFilter !== "all" && flight.airline !== selectedAirlineFilter) return false;

    // Time slot filter for 24h schedule
    if (scheduleMode === "24h" && timeSlot !== "all") {
      const h = parseInt(flight.scheduledTime.split(":")[0], 10);
      if (timeSlot === "morning" && (h < 6 || h >= 12)) return false;
      if (timeSlot === "afternoon" && (h < 12 || h >= 18)) return false;
      if (timeSlot === "evening" && (h < 18 || h >= 24)) return false;
      if (timeSlot === "night" && (h < 0 || h >= 6)) return false;
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      const match =
        flight.flightNumber.toLowerCase().includes(q) ||
        flight.originCity.toLowerCase().includes(q) ||
        flight.originCityBn.toLowerCase().includes(q) ||
        flight.destinationCity.toLowerCase().includes(q) ||
        flight.destinationCityBn.toLowerCase().includes(q) ||
        flight.airline.toLowerCase().includes(q) ||
        flight.airlineBn.toLowerCase().includes(q) ||
        flight.scheduledTime.includes(q) ||
        flight.ticketPriceFormatted.includes(q);
      if (!match) return false;
    }
    return true;
  });

  // Calculate live position for selected flight
  const selectedFlightLiveLoc = selectedFlightForDetails
    ? getFlightLiveLocation(selectedFlightForDetails)
    : null;

  // Calculate airline metadata for selected flight
  const selectedFlightAirlineMeta = selectedFlightForDetails
    ? getAirlineMeta(selectedFlightForDetails.airline, selectedFlightForDetails.flightNumber)
    : null;

  // Other flights operated by the selected airline at this airport today
  const airlineOtherFlights = useMemo(() => {
    if (!selectedFlightForDetails) return [];
    return flights.filter(
      (f) =>
        f.airline === selectedFlightForDetails.airline &&
        f.id !== selectedFlightForDetails.id
    );
  }, [flights, selectedFlightForDetails]);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans">
      {/* Top Breadcrumb & Live Time Bar */}
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-sky-700 dark:text-sky-400 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === "bn" ? "খুঁজে দেখো হোমে ফিরুন" : "Back to Home"}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          {/* Live BST Clock Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-sky-100 dark:bg-sky-950/80 px-3.5 py-1 text-xs font-bold text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800 shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <span>বাংলাদেশ সময়: {currentTime || "লাইভ"} (BST)</span>
          </div>

          {/* Auto Refresh Countdown */}
          <div className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 dark:bg-zinc-850 px-3 py-1 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
            <Clock className="h-3 w-3 text-sky-600" />
            <span>স্বয়ংক্রিয় রিফ্রেশ: {autoRefreshSecs}s</span>
          </div>

          {/* Manual Refresh Button */}
          <button
            onClick={() => refreshLiveFlights(selectedAirport, scheduleMode)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-1 text-xs font-bold text-zinc-700 dark:text-zinc-200 hover:border-sky-400 hover:text-sky-600 transition-colors shadow-2xs"
            title="লাইভ ফ্লাইট শিডিউল এখনই রিফ্রেশ করুন"
          >
            <RefreshCw className="h-3.5 w-3.5 text-sky-600" />
            <span>রিফ্রেশ ({lastRefreshed})</span>
          </button>
        </div>
      </div>

      {/* Hero Banner with Animated ATC Airspace Radar */}
      <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-br from-slate-950 via-sky-950 to-indigo-950 text-white p-6 sm:p-10 shadow-2xl relative overflow-hidden border border-sky-500/20">
        {/* Ambient background glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/15 border border-sky-400/30 px-3.5 py-1 text-xs font-black text-sky-300 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping" />
              <span>বাংলাদেশ আন্তর্জাতিক বিমানবন্দর লাইভ ট্র্যাকার (LIVE)</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              ঢাকা, চট্টগ্রাম ও সিলেট বিমানবন্দর <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-amber-300">
                লাইভ ফ্লাইট শিডিউল ও টিকিট ভাড়া
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-sky-100/90 leading-relaxed max-w-2xl">
              হযরত শাহজালাল (DAC), শাহ আমানত (CGP) এবং ওসমানী (ZYL) আন্তর্জাতিক বিমানবন্দরের সকল ফ্লাইটের রিয়েল-টাইম
              উড্ডয়ন, অবতরণ, আকাশে বর্তমান অবস্থান, বোর্ডিং গেট এবং এয়ারলাইন্সের অফিশিয়াল টিকিট ভাড়ার সরাসরি আপডেট।
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-bold text-sky-200">
              <span className="bg-white/10 px-3 py-1 rounded-full border border-white/10 backdrop-blur-xs">
                ✓ রিয়েল-টাইম রোলিং LIVE শিডিউল
              </span>
              <span className="bg-white/10 px-3 py-1 rounded-full border border-white/10 backdrop-blur-xs">
                ✓ এয়ারলাইন্সে ক্লিকে লাইভ অবস্থান ও বিস্তারিত
              </span>
              <span className="bg-white/10 px-3 py-1 rounded-full border border-white/10 backdrop-blur-xs">
                ✓ বহির্গমন ও আগমন উভয় তথ্য
              </span>
              <Link
                href="/airports"
                className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-zinc-950 px-4 py-1.5 rounded-full font-black text-xs transition-all shadow-md ml-auto sm:ml-0"
              >
                <span>দেশের সকল ১৪টি বিমানবন্দরের পূর্ণ বিবরণ →</span>
              </Link>
            </div>
          </div>

          {/* ANIMATED ATC AIRSPACE RADAR DISPLAY */}
          <div className="hidden lg:flex items-center justify-center relative w-56 h-56 shrink-0">
            {/* Outer Glow */}
            <div className="absolute inset-0 rounded-full bg-sky-500/10 blur-xl" />

            {/* Concentric Radar Rings */}
            <div className="absolute inset-0 rounded-full border border-sky-400/30 bg-slate-900/70 backdrop-blur-md flex items-center justify-center shadow-inner">
              <div className="w-44 h-44 rounded-full border border-sky-400/25 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full border border-sky-400/30 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full border border-sky-400/40 flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-ping" />
                  </div>
                </div>
              </div>
            </div>

            {/* Crosshairs */}
            <div className="absolute inset-x-0 top-1/2 h-px bg-sky-400/20" />
            <div className="absolute inset-y-0 left-1/2 w-px bg-sky-400/20" />

            {/* Rotating Radar Sweep Beam */}
            <div className="absolute inset-0 rounded-full animate-radar-sweep pointer-events-none">
              <div className="w-1/2 h-1/2 bg-gradient-to-br from-sky-400/35 via-sky-400/10 to-transparent origin-bottom-right rounded-tl-full" />
            </div>

            {/* Pulsing Aircraft Radar Blips */}
            <div className="absolute top-10 left-14 flex items-center gap-1 z-20">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
              <span className="text-[9px] font-mono font-bold text-emerald-300 bg-slate-900/90 px-1 rounded">BG 084</span>
            </div>
            <div className="absolute bottom-12 right-12 flex items-center gap-1 z-20">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#22d3ee]" />
              <span className="text-[9px] font-mono font-bold text-cyan-300 bg-slate-900/90 px-1 rounded">EK 585</span>
            </div>
            <div className="absolute top-20 right-10 flex items-center gap-1 z-20">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_#fbbf24]" />
              <span className="text-[9px] font-mono font-bold text-amber-300 bg-slate-900/90 px-1 rounded">BS 101</span>
            </div>

            {/* Center Airport Label */}
            <div className="absolute bottom-2 text-center w-full z-20">
              <span className="text-[9px] font-mono font-black text-sky-200 uppercase tracking-widest bg-sky-950/90 px-2.5 py-0.5 rounded-full border border-sky-400/40">
                {selectedAirport} ATC RADAR • LIVE
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Real-Time Air Traffic KPI Metrics Bar */}
      <div className="mx-auto max-w-7xl grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-2xs">
          <div className="flex items-center justify-between text-zinc-500 mb-1">
            <span className="text-xs font-bold">আজকের মোট ফ্লাইট</span>
            <Plane className="h-4 w-4 text-sky-600" />
          </div>
          <div className="text-2xl font-black text-zinc-900 dark:text-zinc-100 font-mono">
            {stats.total} <span className="text-xs font-normal text-zinc-400">টি শিডিউল</span>
          </div>
          <span className="text-[11px] text-zinc-500">নির্বাচিত বিমানবন্দরে পরিচালিত</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-2xs">
          <div className="flex items-center justify-between text-zinc-500 mb-1">
            <span className="text-xs font-bold">বর্তমানে LIVE ট্র্যাকিং</span>
            <Radio className="h-4 w-4 text-rose-500 animate-pulse" />
          </div>
          <div className="text-2xl font-black text-rose-600 dark:text-rose-400 font-mono">
            {stats.airborne} <span className="text-xs font-normal text-zinc-400">টি সক্রিয়</span>
          </div>
          <span className="text-[11px] text-zinc-500">আকাশে উড্ডয়নরত বা বোর্ডিংয়ে</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-2xs">
          <div className="flex items-center justify-between text-zinc-500 mb-1">
            <span className="text-xs font-bold">অন-টাইম পারফরম্যান্স</span>
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
            {stats.onTimeRate}%
          </div>
          <span className="text-[11px] text-zinc-500">নির্ধারিত সময়সূচি বজায় রাখার হার</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-2xs">
          <div className="flex items-center justify-between text-zinc-500 mb-1">
            <span className="text-xs font-bold">টিকিট বুকিং সুবিধা</span>
            <Ticket className="h-4 w-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400 font-mono">
            ৳ ৩,২০০ <span className="text-xs font-normal text-zinc-400">থেকে শুরু</span>
          </div>
          <span className="text-[11px] text-zinc-500">সরাসরি এয়ারলাইন্স মূল্যে বুকিং</span>
        </div>
      </div>

      {/* 3 AIRPORTS SELECTION TABS */}
      <div className="mx-auto max-w-7xl">
        <div className="text-xs font-black uppercase text-zinc-500 tracking-wider mb-2.5 flex items-center gap-2">
          <MapPin className="h-4 w-4 text-sky-600" />
          <span>বিমানবন্দর নির্বাচন করুন (Select Airport):</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* DAC */}
          <button
            onClick={() => setSelectedAirport("DAC")}
            className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden ${
              selectedAirport === "DAC"
                ? "bg-white border-sky-500 shadow-md ring-2 ring-sky-500/20 dark:bg-zinc-900 dark:border-sky-400"
                : "bg-white/80 border-zinc-200 hover:bg-white hover:border-zinc-300 dark:bg-zinc-900/60 dark:border-zinc-800"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-sky-700 dark:text-sky-400">DAC / VGHS</span>
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  selectedAirport === "DAC" ? "bg-emerald-500 animate-pulse" : "bg-zinc-300"
                }`}
              />
            </div>
            <div className="text-sm font-black text-zinc-900 dark:text-zinc-100 mt-1">
              হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর
            </div>
            <div className="text-xs text-zinc-500 mt-0.5">কুর্মিটোলা, ঢাকা • টার্মিনাল ১, ২ ও ৩</div>
          </button>

          {/* CGP */}
          <button
            onClick={() => setSelectedAirport("CGP")}
            className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden ${
              selectedAirport === "CGP"
                ? "bg-white border-sky-500 shadow-md ring-2 ring-sky-500/20 dark:bg-zinc-900 dark:border-sky-400"
                : "bg-white/80 border-zinc-200 hover:bg-white hover:border-zinc-300 dark:bg-zinc-900/60 dark:border-zinc-800"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-sky-700 dark:text-sky-400">CGP / VGEG</span>
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  selectedAirport === "CGP" ? "bg-emerald-500 animate-pulse" : "bg-zinc-300"
                }`}
              />
            </div>
            <div className="text-sm font-black text-zinc-900 dark:text-zinc-100 mt-1">
              শাহ আমানত আন্তর্জাতিক বিমানবন্দর
            </div>
            <div className="text-xs text-zinc-500 mt-0.5">পতেঙ্গা, চট্টগ্রাম • আন্তর্জাতিক ও অভ্যন্তরীণ</div>
          </button>

          {/* ZYL */}
          <button
            onClick={() => setSelectedAirport("ZYL")}
            className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden ${
              selectedAirport === "ZYL"
                ? "bg-white border-sky-500 shadow-md ring-2 ring-sky-500/20 dark:bg-zinc-900 dark:border-sky-400"
                : "bg-white/80 border-zinc-200 hover:bg-white hover:border-zinc-300 dark:bg-zinc-900/60 dark:border-zinc-800"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-sky-700 dark:text-sky-400">ZYL / VGSY</span>
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  selectedAirport === "ZYL" ? "bg-emerald-500 animate-pulse" : "bg-zinc-300"
                }`}
              />
            </div>
            <div className="text-sm font-black text-zinc-900 dark:text-zinc-100 mt-1">
              ওসমানী আন্তর্জাতিক বিমানবন্দর
            </div>
            <div className="text-xs text-zinc-500 mt-0.5">আম্বরখানা রোড, সিলেট • ইউকে ডিরেক্ট ফ্লাইট</div>
          </button>
        </div>
      </div>

      {/* Control & Search Bar */}
      <div className="mx-auto max-w-7xl rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
        {/* Top Controls: Mode Switch & Direction */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-100 pb-4 dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-3">
            {/* Direction Toggle */}
            <div className="flex items-center gap-1.5 bg-zinc-100 p-1 rounded-2xl dark:bg-zinc-800">
              <button
                onClick={() => setDirection("departure")}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-black transition-all ${
                  direction === "departure"
                    ? "bg-sky-600 text-white shadow-xs"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                <PlaneTakeoff className="h-4 w-4" />
                <span>{lang === "bn" ? "🛫 বহির্গমন (Departures)" : "Departures"}</span>
              </button>
              <button
                onClick={() => setDirection("arrival")}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-black transition-all ${
                  direction === "arrival"
                    ? "bg-sky-600 text-white shadow-xs"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                <PlaneLanding className="h-4 w-4" />
                <span>{lang === "bn" ? "🛬 আগমনী (Arrivals)" : "Arrivals"}</span>
              </button>
            </div>

            {/* Mode Switch: LIVE vs 24h Timetable */}
            <div className="flex items-center gap-1.5 bg-sky-50 dark:bg-sky-950/60 p-1 rounded-2xl border border-sky-200 dark:border-sky-800">
              <button
                onClick={() => setScheduleMode("window")}
                className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-black transition-all ${
                  scheduleMode === "window"
                    ? "bg-sky-600 text-white shadow-xs"
                    : "text-sky-800 dark:text-sky-300 hover:bg-sky-100"
                }`}
              >
                <Radio className="h-3.5 w-3.5 animate-pulse" />
                <span>🔴 LIVE (বর্তমান সময়)</span>
              </button>
              <button
                onClick={() => setScheduleMode("24h")}
                className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-black transition-all ${
                  scheduleMode === "24h"
                    ? "bg-sky-600 text-white shadow-xs"
                    : "text-sky-800 dark:text-sky-300 hover:bg-sky-100"
                }`}
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>📅 সম্পূর্ণ ২৪ ঘণ্টার শিডিউল</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Sector Buttons */}
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <button
                onClick={() => setSector("all")}
                className={`rounded-xl px-3.5 py-1.5 transition-colors ${
                  sector === "all"
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
                }`}
              >
                {lang === "bn" ? "সব ফ্লাইট" : "All"}
              </button>
              <button
                onClick={() => setSector("international")}
                className={`rounded-xl px-3.5 py-1.5 transition-colors ${
                  sector === "international"
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
                }`}
              >
                {lang === "bn" ? "🌐 আন্তর্জাতিক" : "International"}
              </button>
              <button
                onClick={() => setSector("domestic")}
                className={`rounded-xl px-3.5 py-1.5 transition-colors ${
                  sector === "domestic"
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
                }`}
              >
                {lang === "bn" ? "🇧🇩 অভ্যন্তরীণ" : "Domestic"}
              </button>
            </div>

            {/* View Mode Toggle: Table vs Grid Cards */}
            <div className="flex items-center gap-1 bg-zinc-100 p-1 rounded-xl dark:bg-zinc-800">
              <button
                onClick={() => setViewMode("table")}
                title="টেবিল ভিউ"
                className={`p-1.5 rounded-lg transition-all ${
                  viewMode === "table"
                    ? "bg-white text-sky-600 shadow-2xs dark:bg-zinc-900 dark:text-sky-400"
                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                <LayoutList className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                title="বোর্ডিং পাস কার্ড গ্রিড"
                className={`p-1.5 rounded-lg transition-all ${
                  viewMode === "grid"
                    ? "bg-white text-sky-600 shadow-2xs dark:bg-zinc-900 dark:text-sky-400"
                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Airline Filter Chips */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
            <span className="text-[11px] font-bold text-zinc-400 shrink-0 uppercase tracking-wider flex items-center gap-1">
              <SlidersHorizontal className="h-3 w-3" />
              <span>এয়ারলাইন্স:</span>
            </span>

            <button
              onClick={() => setSelectedAirlineFilter("all")}
              className={`px-3 py-1 rounded-xl font-bold whitespace-nowrap transition-all border ${
                selectedAirlineFilter === "all"
                  ? "bg-sky-600 text-white border-sky-600 shadow-2xs"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border-zinc-200 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
              }`}
            >
              সব এয়ারলাইন্স ({flights.length})
            </button>

            {airlineList.map((item) => {
              const meta = getAirlineMeta(item.airline);
              return (
                <button
                  key={item.airline}
                  onClick={() => setSelectedAirlineFilter(item.airline)}
                  className={`px-3 py-1 rounded-xl font-bold whitespace-nowrap transition-all border flex items-center gap-1.5 ${
                    selectedAirlineFilter === item.airline
                      ? "bg-sky-600 text-white border-sky-600 shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border-zinc-200 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  <span>{meta.flag}</span>
                  <span>{lang === "bn" ? item.airlineBn : item.airline}</span>
                  <span className="text-[10px] opacity-70">({item.count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Slot Filter (shown when 24h mode is active) */}
        {scheduleMode === "24h" && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none text-xs font-bold">
            <span className="text-zinc-400 shrink-0 text-[11px]">সময় অনুযায়ী:</span>
            {[
              { id: "all", label: "সারাদিন (২৪ ঘণ্টা)" },
              { id: "morning", label: "সকাল (০৬:০০ - ১২:০০)" },
              { id: "afternoon", label: "দুপুর ও বিকাল (১২:০০ - ১৮:০০)" },
              { id: "evening", label: "সন্ধ্যা ও রাত (১৮:০০ - ২৪:০০)" },
              { id: "night", label: "গভীর রাত (০০:০০ - ০৬:০০)" },
            ].map((slot) => (
              <button
                key={slot.id}
                onClick={() => setTimeSlot(slot.id as any)}
                className={`rounded-xl px-3 py-1 transition-all whitespace-nowrap ${
                  timeSlot === slot.id
                    ? "bg-sky-600 text-white shadow-xs"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                {slot.label}
              </button>
            ))}
          </div>
        )}

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              lang === "bn"
                ? `ফ্লাইট নম্বর, এয়ারলাইন্স, গন্তব্য বা টিকিট ভাড়া খুঁজুন... (যেমন: Dubai, BG 084, কক্সবাজার, ৳ ৪,২০০, 14:15)`
                : "Search by flight no, airline, destination city, time or ticket price..."
            }
            className="w-full rounded-2xl border border-zinc-200 pl-10 pr-4 py-3 text-xs sm:text-sm bg-zinc-50 dark:bg-zinc-800/80 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
          />
        </div>

        {/* Dynamic Context Banner */}
        <div className="rounded-2xl border border-sky-200/80 bg-sky-50/70 p-3.5 text-xs text-sky-900 dark:border-sky-900/40 dark:bg-sky-950/30 dark:text-sky-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
            <span>
              {scheduleMode === "window" ? (
                <>
                  <strong>LIVE শিডিউল সক্রিয়:</strong> বর্তমান ঢাকা সময় ({currentTime || "লাইভ"}) অনুযায়ী নিকটবর্তী
                  ফ্লাইটগুলো স্বয়ংক্রিয়ভাবে সাজানো। এয়ারলাইন্সের নামের উপর ক্লিক করে বর্তমান অবস্থান, বহির্গমন ও আগমন
                  উভয় বিবরণ দেখুন।
                </>
              ) : (
                <>
                  <strong>পূর্ণাঙ্গ ২৪ ঘণ্টার মাস্টার শিডিউল:</strong> সারাদিনের প্রতিটি ফ্লাইট সময়ানুযায়ী সাজানো। নির্দিষ্ট
                  সময়ের ফ্লাইট দেখতে উপরের স্লটগুলো ব্যবহার করুন।
                </>
              )}
            </span>
          </div>
          <span className="shrink-0 font-bold bg-white dark:bg-zinc-900 px-2.5 py-1 rounded-lg border border-sky-200 dark:border-sky-800">
            {filteredFlights.length} টি ফ্লাইট তালিকাভুক্ত
          </span>
        </div>

        {/* FLIGHT VIEW: 1. TABLE VIEW */}
        {viewMode === "table" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50/70 text-zinc-500 uppercase tracking-wider dark:border-zinc-800 dark:bg-zinc-800/50">
                  <th className="py-3 px-3 font-black">{lang === "bn" ? "ফ্লাইট" : "Flight"}</th>
                  <th className="py-3 px-3 font-black">
                    {lang === "bn" ? "এয়ারলাইন্স (ক্লিক করুন)" : "Airline (Clickable)"}
                  </th>
                  <th className="py-3 px-3 font-black">{lang === "bn" ? "রুট / শহর" : "Route"}</th>
                  <th className="py-3 px-3 font-black text-amber-700 dark:text-amber-400 bg-amber-50/40 dark:bg-amber-950/20">
                    {lang === "bn" ? "🎫 টিকিট ভাড়া" : "Ticket Price"}
                  </th>
                  <th className="py-3 px-3 font-black">{lang === "bn" ? "নির্ধারিত সময়" : "Scheduled Time"}</th>
                  <th className="py-3 px-3 font-black">
                    {direction === "departure"
                      ? lang === "bn"
                        ? "টার্মিনাল / গেট"
                        : "Terminal / Gate"
                      : lang === "bn"
                      ? "টার্মিনাল / বেল্ট"
                      : "Terminal / Belt"}
                  </th>
                  <th className="py-3 px-3 font-black">{lang === "bn" ? "লাইভ স্ট্যাটাস" : "Live Status"}</th>
                  <th className="py-3 px-3 font-black text-right">{lang === "bn" ? "বিস্তারিত" : "Details"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
                {filteredFlights.length > 0 ? (
                  filteredFlights.map((flight) => {
                    const badge = getFlightStatusBadge(flight.status);
                    const airlineMeta = getAirlineMeta(flight.airline, flight.flightNumber);
                    return (
                      <tr
                        key={flight.id}
                        className="hover:bg-sky-50/60 dark:hover:bg-zinc-800/50 transition-colors group"
                      >
                        {/* 1. Flight Number */}
                        <td className="py-3.5 px-3 font-mono font-black text-sky-700 dark:text-sky-300">
                          <button
                            onClick={() => setSelectedFlightForDetails(flight)}
                            className="text-left hover:underline flex items-center gap-1"
                          >
                            <span>{flight.flightNumber}</span>
                          </button>
                          <div className="text-[10px] text-zinc-400 font-sans font-normal">
                            {flight.aircraft}
                          </div>
                        </td>

                        {/* 2. Airline Name (CLICKABLE FOR FULL DETAILS) */}
                        <td className="py-3.5 px-3">
                          <button
                            onClick={() => setSelectedFlightForDetails(flight)}
                            className="flex items-center gap-2 text-left hover:text-sky-600 dark:hover:text-sky-400 transition-colors group/btn"
                            title="এয়ারলাইন্সের বিস্তারিত তথ্য, বর্তমান অবস্থান ও শিডিউল দেখতে ক্লিক করুন"
                          >
                            <span className="text-base select-none shrink-0 group-hover/btn:scale-125 transition-transform">
                              {airlineMeta.flag}
                            </span>
                            <div>
                              <div className="font-bold text-zinc-900 dark:text-zinc-100 group-hover/btn:underline flex items-center gap-1">
                                <span>{lang === "bn" ? flight.airlineBn : flight.airline}</span>
                                <span className="text-[10px] text-sky-600 dark:text-sky-400 font-normal">ⓘ</span>
                              </div>
                              <div className="text-[10px] text-zinc-400 font-mono">
                                {airlineMeta.code} • ক্লিক করে অবস্থান দেখুন
                              </div>
                            </div>
                          </button>
                        </td>

                        {/* 3. Route */}
                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-1.5 font-black text-zinc-900 dark:text-zinc-100">
                            <span>{lang === "bn" ? flight.originCityBn : flight.originCity}</span>
                            <span className="text-zinc-400">➔</span>
                            <span className="text-sky-700 dark:text-sky-400">
                              {lang === "bn" ? flight.destinationCityBn : flight.destinationCity}
                            </span>
                          </div>
                          <div className="text-[10px] text-zinc-400">
                            {flight.originCode} ➔ {flight.destinationCode} (
                            {flight.type === "domestic" ? "অভ্যন্তরীণ" : "আন্তর্জাতিক"})
                          </div>
                        </td>

                        {/* 4. Ticket Price */}
                        <td className="py-3.5 px-3 bg-amber-50/30 dark:bg-amber-950/10">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-black text-amber-800 dark:text-amber-300">
                              {flight.ticketPriceFormatted}
                            </span>
                            <a
                              href={flight.bookingUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white px-2 py-1 text-[10px] font-black shadow-2xs transition-colors"
                              title="অফিশিয়াল এয়ারলাইন্স পোর্টালে টিকিট বুকিং করুন"
                            >
                              <span>বুকিং</span>
                              <ExternalLink className="h-2.5 w-2.5" />
                            </a>
                          </div>
                          <div className="text-[10px] text-zinc-400">প্রারম্ভিক একমুখী ভাড়া</div>
                        </td>

                        {/* 5. Scheduled & Estimated Time */}
                        <td className="py-3.5 px-3">
                          <div className="font-mono font-black text-zinc-900 dark:text-zinc-100 text-sm">
                            {flight.scheduledTime}
                          </div>
                          {flight.countdownNoticeBn && (
                            <div className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                              {flight.countdownNoticeBn}
                            </div>
                          )}
                          {flight.estimatedTime !== flight.scheduledTime && (
                            <div className="text-[10px] text-rose-500 font-semibold">
                              অনুমান: {flight.estimatedTime}
                            </div>
                          )}
                        </td>

                        {/* 6. Terminal & Gate/Belt */}
                        <td className="py-3.5 px-3">
                          <div className="font-bold text-zinc-800 dark:text-zinc-200">
                            {flight.terminalBn}
                          </div>
                          <div className="text-[10px] text-zinc-500 font-semibold">
                            {direction === "departure"
                              ? `গেট: ${flight.gate || "ঘোষিত হবে"}`
                              : `লাগেজ বেল্ট: ${flight.belt || "অপেক্ষমান"}`}
                          </div>
                        </td>

                        {/* 7. Live Status */}
                        <td className="py-3.5 px-3">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold shadow-2xs ${badge.color}`}
                          >
                            {flight.status === "BOARDING" && (
                              <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping" />
                            )}
                            <span>{badge.labelBn}</span>
                          </span>
                        </td>

                        {/* 8. Action: View Details */}
                        <td className="py-3.5 px-3 text-right">
                          <button
                            onClick={() => setSelectedFlightForDetails(flight)}
                            className="inline-flex items-center gap-1 rounded-xl bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 px-2.5 py-1 text-xs font-bold transition-all shadow-2xs"
                          >
                            <Eye className="h-3 w-3" />
                            <span>অবস্থান</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-zinc-500 dark:text-zinc-400">
                      <Plane className="h-8 w-8 text-zinc-300 mx-auto mb-2 animate-bounce" />
                      <p className="font-bold text-sm">কোনো ফ্লাইট তথ্য পাওয়া যায়নি।</p>
                      <p className="text-xs mt-1">অন্য কোনো এয়ারলাইন্স, ফিল্টার বা অনুসন্ধান শব্দ ব্যবহার করে দেখুন।</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* FLIGHT VIEW: 2. BOARDING PASS CARDS GRID VIEW */}
        {viewMode === "grid" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {filteredFlights.length > 0 ? (
              filteredFlights.map((flight) => {
                const badge = getFlightStatusBadge(flight.status);
                const airlineMeta = getAirlineMeta(flight.airline, flight.flightNumber);
                return (
                  <div
                    key={flight.id}
                    className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-850 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 relative overflow-hidden group"
                  >
                    {/* Top Row: Airline & Flight No */}
                    <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
                      <button
                        onClick={() => setSelectedFlightForDetails(flight)}
                        className="flex items-center gap-2 text-left hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                      >
                        <span className="text-2xl">{airlineMeta.flag}</span>
                        <div>
                          <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100 group-hover:underline">
                            {lang === "bn" ? flight.airlineBn : flight.airline}
                          </h4>
                          <span className="text-[10px] text-zinc-400 font-mono">
                            {airlineMeta.code} • {flight.aircraft}
                          </span>
                        </div>
                      </button>

                      <div className="text-right">
                        <span className="font-mono font-black text-sky-700 dark:text-sky-300 text-sm">
                          {flight.flightNumber}
                        </span>
                        <div className="text-[10px] text-zinc-400">
                          {flight.type === "domestic" ? "অভ্যন্তরীণ" : "আন্তর্জাতিক"}
                        </div>
                      </div>
                    </div>

                    {/* Animated Route Flow Visualizer */}
                    <div className="py-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-2xl font-black font-mono text-zinc-900 dark:text-zinc-100">
                            {flight.originCode}
                          </span>
                          <p className="text-xs font-bold text-zinc-600 dark:text-zinc-400">
                            {lang === "bn" ? flight.originCityBn : flight.originCity}
                          </p>
                          <span className="text-[11px] font-mono text-zinc-400">
                            {flight.scheduledTime}
                          </span>
                        </div>

                        {/* Animated Plane Trail */}
                        <div className="flex-1 mx-4 flex flex-col items-center">
                          <span className="text-[10px] font-bold text-sky-600 dark:text-sky-400 mb-1">
                            {flight.status === "DEPARTED" ? "আকাশে চলমান" : "ফ্লাইট রুট"}
                          </span>
                          <div className="relative w-full flex items-center justify-center">
                            <div className="h-0.5 w-full bg-gradient-to-r from-sky-400 via-indigo-400 to-sky-400 rounded-full" />
                            <div className="absolute animate-plane-pulse">
                              <Plane className="h-4 w-4 text-sky-600 dark:text-sky-400 rotate-90" />
                            </div>
                          </div>
                          <span className="text-[9px] text-zinc-400 mt-1">{flight.terminalBn}</span>
                        </div>

                        <div className="text-right">
                          <span className="text-2xl font-black font-mono text-zinc-900 dark:text-zinc-100">
                            {flight.destinationCode}
                          </span>
                          <p className="text-xs font-bold text-zinc-600 dark:text-zinc-400">
                            {lang === "bn" ? flight.destinationCityBn : flight.destinationCity}
                          </p>
                          <span className="text-[11px] font-mono text-zinc-400">
                            {direction === "departure"
                              ? `গেট: ${flight.gate || "ঘোষিত হবে"}`
                              : `বেল্ট: ${flight.belt || "৩"}`}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Perforated separator */}
                    <div className="relative flex items-center justify-between my-1">
                      <div className="absolute -left-7 h-4 w-4 rounded-full bg-zinc-50 dark:bg-zinc-950" />
                      <div className="w-full border-t border-dashed border-zinc-200 dark:border-zinc-700" />
                      <div className="absolute -right-7 h-4 w-4 rounded-full bg-zinc-50 dark:bg-zinc-950" />
                    </div>

                    {/* Ticket Price & Status Badges */}
                    <div className="flex items-center justify-between pt-1">
                      <div>
                        <span className="text-[10px] text-zinc-400 block">একমুখী ভাড়া:</span>
                        <span className="text-sm font-black text-amber-700 dark:text-amber-300">
                          {flight.ticketPriceFormatted}
                        </span>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-black ${badge.color}`}
                      >
                        {flight.status === "BOARDING" && (
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping" />
                        )}
                        <span>{badge.labelBn}</span>
                      </span>
                    </div>

                    {/* Action buttons */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        onClick={() => setSelectedFlightForDetails(flight)}
                        className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-sky-50 dark:bg-sky-950/50 hover:bg-sky-100 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 py-2 text-xs font-black transition-colors"
                      >
                        <Compass className="h-3.5 w-3.5" />
                        <span>কোথায় আছে</span>
                      </button>

                      <a
                        href={flight.bookingUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white py-2 text-xs font-black shadow-2xs transition-colors"
                      >
                        <span>বুকিং</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full py-12 text-center text-zinc-500 dark:text-zinc-400">
                <Plane className="h-8 w-8 text-zinc-300 mx-auto mb-2 animate-bounce" />
                <p className="font-bold text-sm">কোনো ফ্লাইট তথ্য পাওয়া যায়নি।</p>
                <p className="text-xs mt-1">অন্য কোনো ফিল্টার বা অনুসন্ধান শব্দ ব্যবহার করে দেখুন।</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* INTERACTIVE FLIGHT & AIRLINE DETAILS MODAL (WHERE IT IS & DEPARTURE/ARRIVAL) */}
      {/* ========================================================================= */}
      {selectedFlightForDetails && selectedFlightLiveLoc && selectedFlightAirlineMeta && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fade-in">
          <div className="relative w-full max-w-3xl rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden my-6">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-slate-950 via-sky-950 to-indigo-950 text-white p-5 sm:p-6 relative">
              <button
                onClick={() => setSelectedFlightForDetails(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
                title="বন্ধ করুন"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pr-10">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{selectedFlightAirlineMeta.flag}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl sm:text-2xl font-black">
                        {lang === "bn"
                          ? selectedFlightForDetails.airlineBn
                          : selectedFlightForDetails.airline}
                      </h3>
                      <span className="text-xs font-mono font-bold bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded-full border border-sky-400/30">
                        {selectedFlightAirlineMeta.code}
                      </span>
                    </div>
                    <p className="text-xs text-sky-200/80">
                      {selectedFlightAirlineMeta.countryBn} • হাব: {selectedFlightAirlineMeta.hubBn}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono font-black text-lg text-amber-300 bg-black/30 px-3 py-1 rounded-xl border border-amber-300/30">
                    {selectedFlightForDetails.flightNumber}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-black ${
                      getFlightStatusBadge(selectedFlightForDetails.status).color
                    }`}
                  >
                    <span>{getFlightStatusBadge(selectedFlightForDetails.status).labelBn}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Content Body */}
            <div className="p-5 sm:p-6 space-y-6 max-h-[75vh] overflow-y-auto">
              {/* SECTION 1: "কোথায় আছে" (WHERE IT IS & LIVE IN-FLIGHT POSITION) */}
              <div className="rounded-2xl border border-sky-200 dark:border-sky-800 bg-sky-50/60 dark:bg-sky-950/30 p-4 sm:p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-sky-200/60 dark:border-sky-800/60 pb-3">
                  <div className="flex items-center gap-2">
                    <Compass className="h-4 w-4 text-sky-600 animate-spin [animation-duration:12s]" />
                    <span className="text-xs font-black uppercase text-sky-900 dark:text-sky-200 tracking-wider">
                      📍 বর্তমান অবস্থান ট্র্যাকার (Where It Is):
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                    <span>{selectedFlightLiveLoc.stageBn}</span>
                  </span>
                </div>

                {/* Animated Route Progress Line */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between text-xs font-black text-zinc-900 dark:text-zinc-100">
                    <div className="flex items-center gap-1.5">
                      <PlaneTakeoff className="h-4 w-4 text-sky-600" />
                      <span>{selectedFlightForDetails.originCityBn} ({selectedFlightForDetails.originCode})</span>
                    </div>

                    <span className="text-[11px] font-mono font-bold text-sky-600 dark:text-sky-400">
                      অগ্রগতি: {selectedFlightLiveLoc.progressPercent}%
                    </span>

                    <div className="flex items-center gap-1.5">
                      <span>{selectedFlightForDetails.destinationCityBn} ({selectedFlightForDetails.destinationCode})</span>
                      <PlaneLanding className="h-4 w-4 text-emerald-600" />
                    </div>
                  </div>

                  {/* Route Bar with Animated Airplane */}
                  <div className="relative h-3 w-full bg-zinc-200 dark:bg-zinc-750 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${selectedFlightLiveLoc.progressPercent}%` }}
                      className="h-full bg-gradient-to-r from-sky-500 via-indigo-500 to-sky-400 transition-all duration-700"
                    />
                  </div>
                </div>

                {/* In-Flight Live Telemetry Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 text-xs">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700">
                    <span className="text-[10px] font-bold text-zinc-400 block">বর্তমান অবস্থান:</span>
                    <span className="font-black text-zinc-900 dark:text-zinc-100 text-[11px] leading-tight block mt-0.5">
                      {selectedFlightLiveLoc.locationBn}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700">
                    <span className="text-[10px] font-bold text-zinc-400 block">উচ্চতা (Altitude):</span>
                    <span className="font-black text-sky-700 dark:text-sky-300 font-mono text-sm block mt-0.5">
                      {selectedFlightLiveLoc.altitude}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700">
                    <span className="text-[10px] font-bold text-zinc-400 block">গতিবেগ (Airspeed):</span>
                    <span className="font-black text-indigo-700 dark:text-indigo-300 font-mono text-sm block mt-0.5">
                      {selectedFlightLiveLoc.speed}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700">
                    <span className="text-[10px] font-bold text-zinc-400 block">অবশিষ্ট সময়:</span>
                    <span className="font-black text-emerald-700 dark:text-emerald-300 text-[11px] block mt-0.5">
                      {selectedFlightLiveLoc.remainingTimeBn}
                    </span>
                  </div>
                </div>
              </div>

              {/* SECTION 2: "departure and arrivals 2 tai" (BOTH DEPARTURE & ARRIVAL DETAILS) */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-sky-600" />
                  <h4 className="text-xs font-black uppercase text-zinc-500 tracking-wider">
                    বহির্গমন ও আগমন পূর্ণাঙ্গ বিবরণ (Departure & Arrival Both):
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* CARD 1: DEPARTURE */}
                  <div className="rounded-2xl border border-sky-200/90 dark:border-sky-900/60 bg-sky-50/40 dark:bg-sky-950/20 p-4 space-y-2.5">
                    <div className="flex items-center justify-between border-b border-sky-100 dark:border-sky-900/40 pb-2">
                      <div className="flex items-center gap-1.5 text-sky-800 dark:text-sky-300 font-black text-sm">
                        <PlaneTakeoff className="h-4 w-4" />
                        <span>🛫 বহির্গমন তথ্য (Departure)</span>
                      </div>
                      <span className="font-mono text-xs font-bold text-sky-700 dark:text-sky-300">
                        {selectedFlightForDetails.originCode}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-zinc-500">প্রস্থান বিমানবন্দর:</span>
                        <span className="font-bold text-zinc-900 dark:text-zinc-100">
                          {selectedFlightForDetails.originCityBn} ({selectedFlightForDetails.originCode})
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">টার্মিনাল:</span>
                        <span className="font-bold text-zinc-900 dark:text-zinc-100">
                          {selectedFlightForDetails.terminalBn}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">বোর্ডিং গেট:</span>
                        <span className="font-bold text-amber-700 dark:text-amber-400">
                          {selectedFlightForDetails.gate || "ঘোষিত হবে"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">নির্ধারিত প্রস্থান:</span>
                        <span className="font-mono font-bold text-zinc-900 dark:text-zinc-100">
                          {selectedFlightForDetails.scheduledTime} (BST)
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">আনুমানিক প্রস্থান:</span>
                        <span className="font-mono font-bold text-emerald-600">
                          {selectedFlightForDetails.estimatedTime} (BST)
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">চেক-ইন কাউন্টার:</span>
                        <span className="font-bold text-zinc-700 dark:text-zinc-300 text-right">
                          {selectedFlightAirlineMeta.counterBn}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* CARD 2: ARRIVAL */}
                  <div className="rounded-2xl border border-emerald-200/90 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 p-4 space-y-2.5">
                    <div className="flex items-center justify-between border-b border-emerald-100 dark:border-emerald-900/40 pb-2">
                      <div className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 font-black text-sm">
                        <PlaneLanding className="h-4 w-4" />
                        <span>🛬 আগমনী তথ্য (Arrival)</span>
                      </div>
                      <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
                        {selectedFlightForDetails.destinationCode}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-zinc-500">গন্তব্য বিমানবন্দর:</span>
                        <span className="font-bold text-zinc-900 dark:text-zinc-100">
                          {selectedFlightForDetails.destinationCityBn} ({selectedFlightForDetails.destinationCode})
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">টার্মিনাল:</span>
                        <span className="font-bold text-zinc-900 dark:text-zinc-100">
                          {selectedFlightForDetails.type === "domestic"
                            ? "অভ্যন্তরীণ টার্মিনাল"
                            : "আন্তর্জাতিক প্যাসেঞ্জার টার্মিনাল"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">লাগেজ বেল্ট:</span>
                        <span className="font-bold text-sky-700 dark:text-sky-400">
                          {selectedFlightForDetails.belt || "লাগেজ বেল্ট ৩ (ঘোষণা অনুযায়ী)"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">রানওয়ে স্ট্যাটাস:</span>
                        <span className="font-bold text-emerald-600">
                          {selectedFlightForDetails.status === "LANDED"
                            ? "অবতরণ সম্পন্ন (Runway Cleared)"
                            : "ক্লিয়ারেন্স প্রাপ্ত (On Approach)"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">ইমিগ্রেশন জোন:</span>
                        <span className="font-bold text-zinc-700 dark:text-zinc-300">
                          {selectedFlightForDetails.type === "domestic"
                            ? "প্রযোজ্য নয় (অভ্যন্তরীণ)"
                            : "টার্মিনাল অ্যারাইভাল ইমিগ্রেশন ডেস্কে"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">গ্রাউন্ড ট্রান্সফার:</span>
                        <span className="font-bold text-zinc-700 dark:text-zinc-300">
                          প্রিপেইড ট্যাক্সি ও শাটল উপলব্ধ
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 3: AIRLINE PROFILE & BOOKING */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-800/50 p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200/60 dark:border-zinc-700/60 pb-2.5">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-sky-600" />
                    <span className="text-xs font-black uppercase text-zinc-700 dark:text-zinc-200">
                      এয়ারলাইন্স প্রোফাইল ও বুকিং পলিসি
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${selectedFlightAirlineMeta.helpline.split("/")[0].trim()}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:underline"
                    >
                      <Phone className="h-3 w-3" />
                      <span>{selectedFlightAirlineMeta.helpline}</span>
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-zinc-400 font-bold block">বিমান বহর (Fleet):</span>
                    <span className="text-zinc-800 dark:text-zinc-200 font-semibold block mt-0.5">
                      {selectedFlightAirlineMeta.fleetBn}
                    </span>
                  </div>

                  <div>
                    <span className="text-zinc-400 font-bold block">ব্যাগেজ পলিসি:</span>
                    <span className="text-zinc-800 dark:text-zinc-200 font-semibold block mt-0.5">
                      {selectedFlightAirlineMeta.baggagePolicyBn}
                    </span>
                  </div>
                </div>

                {/* Ticket Booking CTA Banner */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-zinc-200/60 dark:border-zinc-700/60">
                  <div>
                    <span className="text-[11px] text-zinc-500 font-bold">প্রারম্ভিক ওয়ান-ওয়ে টিকিট মূল্য:</span>
                    <p className="text-xl font-black text-amber-700 dark:text-amber-400 font-mono">
                      {selectedFlightForDetails.ticketPriceFormatted}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={selectedFlightAirlineMeta.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 px-3 py-2 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 transition-colors"
                    >
                      <span>অফিশিয়াল ওয়েবসাইট</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>

                    <a
                      href={selectedFlightForDetails.bookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 text-xs font-black shadow-md transition-all"
                    >
                      <Ticket className="h-3.5 w-3.5" />
                      <span>অনলাইন টিকিট বুকিং</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* SECTION 4: THIS AIRLINE'S OTHER FLIGHTS TODAY AT THIS AIRPORT */}
              {airlineOtherFlights.length > 0 && (
                <div className="space-y-2.5 pt-1">
                  <span className="text-xs font-black uppercase text-zinc-500 tracking-wider block">
                    {lang === "bn" ? selectedFlightForDetails.airlineBn : selectedFlightForDetails.airline}-এর
                    আজকের অন্যান্য ফ্লাইট ({airlineOtherFlights.length} টি):
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {airlineOtherFlights.slice(0, 6).map((other) => (
                      <button
                        key={other.id}
                        onClick={() => setSelectedFlightForDetails(other)}
                        className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-800 text-left hover:border-sky-500 transition-colors flex items-center justify-between text-xs"
                      >
                        <div>
                          <div className="font-mono font-bold text-sky-700 dark:text-sky-300">
                            {other.flightNumber} • {other.direction === "departure" ? "🛫 বহির্গমন" : "🛬 আগমন"}
                          </div>
                          <div className="font-semibold text-zinc-800 dark:text-zinc-200 mt-0.5">
                            {other.originCityBn} ➔ {other.destinationCityBn}
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="font-mono font-black block">{other.scheduledTime}</span>
                          <span className="text-[10px] text-zinc-400">{other.ticketPriceFormatted}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="border-t border-zinc-100 dark:border-zinc-800 p-4 bg-zinc-50 dark:bg-zinc-850 flex items-center justify-between">
              <span className="text-[11px] text-zinc-400">
                উৎস: বাংলাদেশ বেসামরিক বিমান চলাচল কর্তৃপক্ষ (CAAB) ও এয়ারলাইন্স ফিড
              </span>
              <button
                onClick={() => setSelectedFlightForDetails(null)}
                className="px-4 py-1.5 rounded-xl bg-zinc-200 dark:bg-zinc-700 hover:bg-zinc-300 text-xs font-bold text-zinc-800 dark:text-zinc-200 transition-colors"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Airport Ground Guide & Transit Assistance */}
      <div className="mx-auto max-w-7xl rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 text-sky-600" />
            <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
              {activeMeta.nameBn} — যাতায়াত নির্দেশিকা ও গুরুত্বপূর্ণ তথ্য
            </h3>
          </div>
          <span className="text-xs text-sky-600 font-bold">হটলাইন: {activeMeta.helpline}</span>
        </div>

        <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
          {activeMeta.transitGuideBn}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
          <div className="rounded-2xl bg-zinc-50 p-3.5 dark:bg-zinc-800/60 border border-zinc-100 dark:border-zinc-800">
            <span className="font-black text-zinc-800 dark:text-zinc-200 block mb-1">
              🛂 চেক-ইন সময়সীমা:
            </span>
            <p className="text-zinc-500">
              আন্তর্জাতিক ফ্লাইটের ক্ষেত্রে উড্ডয়নের অন্তত ৩ ঘণ্টা এবং অভ্যন্তরীণ ফ্লাইটের ক্ষেত্রে ১.৫ ঘণ্টা পূর্বে
              টার্মিনালে উপস্থিত হওয়া বাধ্যতামূলক।
            </p>
          </div>

          <div className="rounded-2xl bg-zinc-50 p-3.5 dark:bg-zinc-800/60 border border-zinc-100 dark:border-zinc-800">
            <span className="font-black text-zinc-800 dark:text-zinc-200 block mb-1">
              🧳 ব্যাগেজ ও লাগেজ সুবিধা:
            </span>
            <p className="text-zinc-500">
              কেবিন ব্যাগেজ সাধারণত ৭ কেজি এবং চেক-ইন ব্যাগেজ ২০-৩০ কেজি (এয়ারলাইন্স অনুযায়ী পরিবর্তনশীল)।
            </p>
          </div>

          <div className="rounded-2xl bg-zinc-50 p-3.5 dark:bg-zinc-800/60 border border-zinc-100 dark:border-zinc-800">
            <span className="font-black text-zinc-800 dark:text-zinc-200 block mb-1">
              🚕 পার্কিং ও রাইড শেয়ারিং:
            </span>
            <p className="text-zinc-500">
              টার্মিনালের সামনে ২৪ ঘণ্টা নির্ধারিত প্রিপেইড ট্যাক্সি, সিএনজি অটোরিকশা এবং উবার/পাঠাও পিক-আপ জোন রয়েছে।
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
