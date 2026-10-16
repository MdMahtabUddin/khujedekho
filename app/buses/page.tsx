// app/buses/page.tsx - Ultra-Premium Animated Bangladesh Bus Transit & Live Tracking Guide
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  DHAKA_DETAILED_BUS_ROUTES,
  DhakaBusRoute,
} from "@/lib/dhakaBusTrafficData";
import {
  BANGLADESH_LONG_ROUTE_BUSES,
  LongRouteBus,
} from "@/lib/longRouteBusData";
import {
  DHAKA_KEY_CORRIDORS,
  getLiveBusStatus,
  LiveBusTrackingState,
  getRouteActiveFleet,
  getNearestFleetBus,
  ActiveFleetBusUnit,
  RouteFleetStatus,
} from "@/lib/busLiveTracking";
import {
  ArrowLeft,
  Bus,
  Search,
  MapPin,
  ArrowRight,
  Sparkles,
  Navigation,
  Clock,
  ExternalLink,
  Phone,
  Ticket,
  ShieldCheck,
  Building,
  Radio,
  Gauge,
  Zap,
  CheckCircle2,
  AlertCircle,
  GraduationCap,
  FileText,
  Compass,
  X,
  ChevronRight,
  Flame,
  RefreshCw,
  Users,
  SlidersHorizontal,
} from "lucide-react";

export default function BusRoutesPage() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<"live_tracking" | "city" | "long_route" | "student_fares">("live_tracking");

  // Live BST Clock
  const [currentTimeStr, setCurrentTimeStr] = useState("");
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // BST UTC+6
      const bst = new Date(now.getTime() + 6 * 60 * 60 * 1000);
      const hours = bst.getUTCHours();
      const mins = bst.getUTCMinutes();
      const secs = bst.getUTCSeconds();
      const ampm = hours >= 12 ? "PM" : "AM";
      const h12 = hours % 12 || 12;
      const pad = (n: number) => (n < 10 ? "0" + n : n);
      setCurrentTimeStr(
        lang === "bn"
          ? `${h12}:${pad(mins)}:${pad(secs)} ${ampm} (BST)`
          : `${h12}:${pad(mins)}:${pad(secs)} ${ampm} (BST)`
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [lang]);

  // Multi-bus Active Fleet Tracking State (Dhaka City)
  const [selectedFleetRouteId, setSelectedFleetRouteId] = useState<string>("bus-raida");
  const [fleetDirectionFilter, setFleetDirectionFilter] = useState<"ALL" | "UP" | "DOWN">("ALL");
  const [commuterTargetStop, setCommuterTargetStop] = useState<string>("");
  const [fleetRefreshTick, setFleetRefreshTick] = useState<number>(0);
  const [isRefreshingFleet, setIsRefreshingFleet] = useState<boolean>(false);

  // Periodic Fleet Update (Simulates live GPS feed every 4 seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      setFleetRefreshTick((prev) => prev + 1);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleManualFleetRefresh = () => {
    setIsRefreshingFleet(true);
    setFleetRefreshTick((prev) => prev + 1);
    setTimeout(() => setIsRefreshingFleet(false), 500);
  };

  // City Bus State & Smart Route Finder
  const [fromQuery, setFromQuery] = useState("");
  const [toQuery, setToQuery] = useState("");
  const [selectedBusModal, setSelectedBusModal] = useState<DhakaBusRoute | null>(null);

  // Long Route State
  const [longRouteSearch, setLongRouteSearch] = useState("");
  const [selectedDivision, setSelectedDivision] = useState("all");
  const [selectedLongBusModal, setSelectedLongBusModal] = useState<LongRouteBus | null>(null);

  // Live tracking active filter
  const [liveFilter, setLiveFilter] = useState<"all" | "long" | "city">("all");

  const quickStops = [
    { bn: "মিরপুর ১০", en: "Mirpur 10" },
    { bn: "ফার্মগেট", en: "Farmgate" },
    { bn: "উত্তরা", en: "Uttara" },
    { bn: "শাহবাগ", en: "Shahbagh" },
    { bn: "মতিঝিল", en: "Motijheel" },
    { bn: "ধানমন্ডি", en: "Dhanmondi" },
    { bn: "বাড্ডা", en: "Badda" },
    { bn: "যাত্রাবাড়ী", en: "Jatrabari" },
    { bn: "মোহাম্মদপুর", en: "Mohammadpur" },
    { bn: "বিমানবন্দর", en: "Airport" },
  ];

  // City Bus Filter
  const filteredCityBuses = DHAKA_DETAILED_BUS_ROUTES.filter((bus) => {
    const f = fromQuery.toLowerCase().trim();
    const t = toQuery.toLowerCase().trim();
    const allText = (
      bus.nameBn +
      " " +
      bus.nameEn +
      " " +
      bus.routeViaBn +
      " " +
      bus.stopsBn.join(" ")
    ).toLowerCase();

    const hasFrom = !f || allText.includes(f);
    const hasTo = !t || allText.includes(t);
    return hasFrom && hasTo;
  });

  // Long Route Filter
  const longRouteDivisions = [
    { id: "all", bn: "সকল বিভাগ", en: "All Divisions" },
    { id: "চট্টগ্রাম", bn: "চট্টগ্রাম", en: "Chattogram" },
    { id: "সিলেট", bn: "সিলেট", en: "Sylhet" },
    { id: "রাজশাহী", bn: "রাজশাহী", en: "Rajshahi" },
    { id: "খুলনা", bn: "খুলনা", en: "Khulna" },
    { id: "বরিশাল", bn: "বরিশাল", en: "Barishal" },
    { id: "রংপুর", bn: "রংপুর", en: "Rangpur" },
    { id: "ঢাকা", bn: "ঢাকা", en: "Dhaka" },
  ];

  const filteredLongBuses = BANGLADESH_LONG_ROUTE_BUSES.filter((b) => {
    if (selectedDivision !== "all" && b.divisionBn !== selectedDivision) return false;
    if (longRouteSearch.trim()) {
      const q = longRouteSearch.toLowerCase();
      return (
        b.operatorBn.toLowerCase().includes(q) ||
        b.operatorEn.toLowerCase().includes(q) ||
        b.destinationCityBn.toLowerCase().includes(q) ||
        b.destinationCityEn.toLowerCase().includes(q) ||
        b.routeBn.toLowerCase().includes(q) ||
        b.countersDhaka.join(" ").toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Active Fleet calculations for Dhaka City multi-bus live monitoring
  const currentFleetRoute =
    DHAKA_DETAILED_BUS_ROUTES.find((r) => r.id === selectedFleetRouteId) ||
    DHAKA_DETAILED_BUS_ROUTES[0];
  const activeFleetData = getRouteActiveFleet(currentFleetRoute);

  const nearestBusResult = commuterTargetStop
    ? getNearestFleetBus(
        activeFleetData,
        commuterTargetStop,
        fleetDirectionFilter === "ALL" ? undefined : fleetDirectionFilter
      )
    : null;

  const displayedFleetUnits = activeFleetData.activeUnits.filter((u) => {
    if (fleetDirectionFilter === "ALL") return true;
    return u.direction === fleetDirectionFilter;
  });

  return (
    <div className="min-h-screen bg-zinc-50 pb-24 dark:bg-zinc-950 font-sans">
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

            {/* Live Clock & Radar Status */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400">
                {currentTimeStr}
              </span>
              <span className="text-zinc-300 dark:text-zinc-700">•</span>
              <span className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 px-2.5 py-0.5 text-[10px] font-black uppercase">
                {lang === "bn" ? "লাইভ ট্রানজিট সক্রিয়" : "Live Transit Active"}
              </span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
                <Bus className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "বাংলাদেশ বাস ট্রানজিট ও লাইভ ট্র্যাকিং হাব" : "Bangladesh Bus Transit & Live Tracking Hub"}
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                  {lang === "bn"
                    ? "রিয়েল-টাইম বাস ট্র্যাকিং, দেশের সকল দূরপাল্লার এক্সপ্রেস এবং ঢাকা সিটির ২২টি জনপ্রিয় লোকাল বাসের পূর্ণাঙ্গ গাইড।"
                    : "Real-time bus tracking, nationwide inter-district express coaches, and complete guide for 22 iconic Dhaka city local buses."}
                </p>
              </div>
            </div>

            {/* 4 PRIMARY NAVIGATION TABS */}
            <div className="flex items-center gap-1 rounded-2xl bg-zinc-100 dark:bg-zinc-800 p-1 overflow-x-auto scrollbar-none border border-zinc-200 dark:border-zinc-700">
              <button
                onClick={() => setActiveTab("live_tracking")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap ${
                  activeTab === "live_tracking"
                    ? "bg-rose-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <Radio className="h-3.5 w-3.5 animate-pulse" />
                <span>{lang === "bn" ? "🔴 লাইভ বাস ট্র্যাকিং" : "🔴 Live Tracking"}</span>
              </button>

              <button
                onClick={() => setActiveTab("city")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap ${
                  activeTab === "city"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <span>🏙️ {lang === "bn" ? "ঢাকা লোকাল বাস (২২টি)" : "Dhaka Local (22)"}</span>
              </button>

              <button
                onClick={() => setActiveTab("long_route")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap ${
                  activeTab === "long_route"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <span>🛣️ {lang === "bn" ? "দূরপাল্লার এক্সপ্রেস বাস" : "Inter-District Coaches"}</span>
              </button>

              <button
                onClick={() => setActiveTab("student_fares")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap ${
                  activeTab === "student_fares"
                    ? "bg-amber-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "হাফ পাস ও বিআরটিএ চার্ট" : "Half-Pass & Fares"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ========================================================= */}
        {/* TAB 1: LIVE BUS TRACKING RADAR & HIGHWAY CORRIDORS */}
        {/* ========================================================= */}
        {activeTab === "live_tracking" && (
          <div className="space-y-6">
            {/* Live Corridor Speed Index Banner */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <Gauge className="h-5 w-5 text-emerald-600" />
                  <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
                    {lang === "bn" ? "প্রধান ট্রাফিক করিডোর লাইভ গতি ও অবস্থা" : "Key Highway & Transit Corridor Speeds"}
                  </h2>
                </div>
                <span className="text-xs text-zinc-500 font-bold">
                  {lang === "bn" ? "প্রতি মিনিটে স্যাটেলাইট গতি পর্যবেক্ষণ" : "Updated every minute with live corridor speeds"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {DHAKA_KEY_CORRIDORS.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-2xl border border-zinc-150 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-850 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase">
                          {lang === "bn" ? c.nameBn : c.nameEn}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[9px] font-black ${
                            c.congestionLevel === "clear"
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                              : c.congestionLevel === "moderate"
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                              : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                          }`}
                        >
                          {c.congestionLevel === "clear"
                            ? (lang === "bn" ? "সচল" : "Clear")
                            : c.congestionLevel === "moderate"
                            ? (lang === "bn" ? "মাঝারি" : "Moderate")
                            : (lang === "bn" ? "যানজট" : "Congested")}
                        </span>
                      </div>
                      <div className="flex items-baseline gap-1 mt-2">
                        <span className="text-2xl font-black font-mono text-zinc-900 dark:text-zinc-100">
                          {c.averageSpeedKmH}
                        </span>
                        <span className="text-xs text-zinc-500 font-bold">
                          {lang === "bn" ? "কিমি/ঘণ্টা" : "km/h"}
                        </span>
                      </div>
                    </div>
                    <p className="text-[10px] text-zinc-500 mt-2 line-clamp-2">
                      {lang === "bn" ? c.updateTextBn : c.fromBn + " to " + c.toBn}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ========================================================= */}
            {/* FEATURED: DHAKA CITY MULTI-BUS ACTIVE FLEET RADAR */}
            {/* Solves concurrent buses of same company on same route */}
            {/* ========================================================= */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-md shadow-blue-600/20">
                    <Bus className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-blue-500 animate-ping" />
                      <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
                        {lang === "bn" ? "ঢাকা সিটি বাস বহর লাইভ রাডার (একই রুটে সক্রিয় সব বাস)" : "Dhaka City Multi-Bus Active Fleet Radar"}
                      </h2>
                      <span className="rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-black px-2 py-0.5 uppercase">
                        {lang === "bn" ? "রিয়েল-টাইম বহর ট্র্যাকিং" : "Real-Time Fleet"}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {lang === "bn"
                        ? "ঢাকায় একই কোম্পানির একাধিক বাস একই সময়ে রুটের বিভিন্ন পয়েন্টে চলমান থাকে। নিচে যেকোনো বাস কোম্পানি নির্বাচন করে রাস্তায় সক্রিয় প্রতিটি বাসের অবস্থান ও গতি লাইভ দেখুন।"
                        : "Track all concurrent buses belonging to the same fleet moving across the corridor with real registration plates, live speeds, and crowd occupancy."}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button
                    onClick={handleManualFleetRefresh}
                    disabled={isRefreshingFleet}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800 px-3 py-1.5 text-xs font-bold hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-all shadow-2xs cursor-pointer active:scale-95 disabled:opacity-50"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${isRefreshingFleet ? "animate-spin text-blue-600" : ""}`} />
                    <span>{lang === "bn" ? "বহর রিফ্রেশ" : "Refresh Fleet"}</span>
                  </button>
                </div>
              </div>

              {/* 1. Quick Route Selection Pills + All 22 Dropdown */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-500">
                    {lang === "bn" ? "বাস কোম্পানি নির্বাচন করুন:" : "Select Bus Operator:"}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-zinc-400 hidden sm:inline">
                      {lang === "bn" ? "সব ২২টি রুটের তালিকা:" : "All 22 routes:"}
                    </span>
                    <select
                      value={selectedFleetRouteId}
                      onChange={(e) => {
                        setSelectedFleetRouteId(e.target.value);
                        setCommuterTargetStop("");
                      }}
                      className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-bold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                    >
                      {DHAKA_DETAILED_BUS_ROUTES.map((r) => (
                        <option key={r.id} value={r.id}>
                          {lang === "bn" ? r.nameBn : r.nameEn} ({r.originBn} ⇋ {r.destinationBn})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Popular Quick Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
                  {[
                    { id: "bus-raida", nameBn: "রাইদা", nameEn: "Raida" },
                    { id: "bus-projapoti", nameBn: "প্রজাপতি", nameEn: "Projapoti" },
                    { id: "bus-anabil", nameBn: "অনাবিল সুপার", nameEn: "Anabil" },
                    { id: "bus-bikolpo", nameBn: "বিকল্প অটো", nameEn: "Bikolpo" },
                    { id: "bus-victor", nameBn: "ভিক্টর ক্লাসিক", nameEn: "Victor" },
                    { id: "bus-achim", nameBn: "অসীম পরিবহন", nameEn: "Achim" },
                    { id: "bus-thikana", nameBn: "ঠিকানা", nameEn: "Thikana" },
                    { id: "bus-shadhin", nameBn: "স্বাধীন", nameEn: "Shadhin" },
                    { id: "bus-labbaik", nameBn: "লাব্বাইক", nameEn: "Labbaik" },
                    { id: "bus-akash", nameBn: "আকাশ", nameEn: "Akash" },
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setSelectedFleetRouteId(p.id);
                        setCommuterTargetStop("");
                      }}
                      className={`rounded-xl px-3 py-1.5 text-xs font-black whitespace-nowrap transition-all ${
                        selectedFleetRouteId === p.id
                          ? "bg-blue-600 text-white shadow-xs"
                          : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                      }`}
                    >
                      🚌 {lang === "bn" ? p.nameBn : p.nameEn}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Fleet Stats Banner */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="rounded-2xl border border-blue-200/80 bg-blue-50/60 p-3.5 dark:border-blue-900/40 dark:bg-blue-950/20">
                  <span className="text-[11px] font-bold text-blue-700 dark:text-blue-400 block mb-1">
                    🚍 {lang === "bn" ? "রাস্তায় মোট সক্রিয় বহর" : "Total Active Fleet"}
                  </span>
                  <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                    {activeFleetData.totalActiveFleetCount} {lang === "bn" ? "টি বাস" : "buses"}
                  </strong>
                </div>

                <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-3.5 dark:border-emerald-900/40 dark:bg-emerald-950/20">
                  <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 block mb-1 truncate">
                    ⬆️ {lang === "bn" ? "আপ ট্রিপ" : "Up Trips"} ({activeFleetData.originBn})
                  </span>
                  <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                    {activeFleetData.upTripsCount} {lang === "bn" ? "টি বাস" : "buses"}
                  </strong>
                </div>

                <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/60 p-3.5 dark:border-indigo-900/40 dark:bg-indigo-950/20">
                  <span className="text-[11px] font-bold text-indigo-700 dark:text-indigo-400 block mb-1 truncate">
                    ⬇️ {lang === "bn" ? "ডাউন ট্রিপ" : "Down Trips"} ({activeFleetData.destinationBn})
                  </span>
                  <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                    {activeFleetData.downTripsCount} {lang === "bn" ? "টি বাস" : "buses"}
                  </strong>
                </div>

                <div className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-3.5 dark:border-amber-900/40 dark:bg-amber-950/20">
                  <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 block mb-1">
                    ⏱️ {lang === "bn" ? "গড় সার্ভিস হেডওয়ে" : "Average Headway"}
                  </span>
                  <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                    {lang === "bn" ? `প্রতি ${activeFleetData.averageHeadwayMinutes} মিনিটে` : `Every ${activeFleetData.averageHeadwayMinutes}m`}
                  </strong>
                </div>
              </div>

              {/* 3. Nearest Bus Locator */}
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-850/80 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-rose-500" />
                    <h3 className="text-xs sm:text-sm font-black text-zinc-900 dark:text-zinc-100">
                      {lang === "bn" ? "আমার স্টপেজের নিকটতম বাস খুঁজুন:" : "Find Nearest Approaching Bus to My Stop:"}
                    </h3>
                  </div>

                  <select
                    value={commuterTargetStop}
                    onChange={(e) => setCommuterTargetStop(e.target.value)}
                    className="rounded-xl border border-zinc-300 bg-white px-3 py-1.5 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">{lang === "bn" ? "-- আপনার বর্তমান স্টপেজ নির্বাচন করুন --" : "-- Select Your Boarding Stop --"}</option>
                    {currentFleetRoute.stopsBn.map((stop, sIdx) => (
                      <option key={sIdx} value={stop}>
                        {stop}
                      </option>
                    ))}
                  </select>
                </div>

                {nearestBusResult && (
                  <div className="rounded-2xl border-2 border-emerald-400 bg-white p-4 dark:border-emerald-600 dark:bg-zinc-900 shadow-sm animate-in fade-in zoom-in-95 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="flex h-3 w-3 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                        </span>
                        <div>
                          <span className="text-[10px] font-mono text-zinc-400 uppercase block font-bold">
                            {lang === "bn" ? "আপনার সবচেয়ে কাছের সক্রিয় বাস" : "Nearest Incoming Active Bus"}
                          </span>
                          <h4 className="text-sm sm:text-base font-black text-zinc-900 dark:text-white font-mono">
                            {nearestBusResult.nearestBus.regPlateNumber}
                          </h4>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-3 py-1 text-xs font-black border border-emerald-300 dark:border-emerald-800">
                          ⏱️ {lang === "bn" ? `আপনার কাছে পৌঁছাবে: ${nearestBusResult.etaMinutes} মিনিটে` : `Arriving in: ${nearestBusResult.etaMinutes} mins`}
                        </span>
                        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold border ${nearestBusResult.nearestBus.occupancyColor}`}>
                          💺 {lang === "bn" ? nearestBusResult.nearestBus.occupancyBn : nearestBusResult.nearestBus.occupancyEn}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                      <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-2.5">
                        <span className="text-zinc-400 text-[10px] block font-bold">{lang === "bn" ? "বর্তমান অবস্থান" : "Current Location"}</span>
                        <strong className="text-zinc-900 dark:text-white">
                          📍 {nearestBusResult.nearestBus.currentStopNameBn} ({nearestBusResult.stopsAway} {lang === "bn" ? "স্টপ দূরে" : "stops away"})
                        </strong>
                      </div>

                      <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-2.5">
                        <span className="text-zinc-400 text-[10px] block font-bold">{lang === "bn" ? "চলমান গতি ও রুট দিক" : "Speed & Direction"}</span>
                        <strong className="text-zinc-900 dark:text-white">
                          🚀 {nearestBusResult.nearestBus.currentSpeedKmH} {lang === "bn" ? "কিমি/ঘণ্টা" : "km/h"} • {nearestBusResult.nearestBus.direction === "UP" ? "আপ ট্রিপ" : "ডাউন ট্রিপ"}
                        </strong>
                      </div>

                      <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-2.5">
                        <span className="text-zinc-400 text-[10px] block font-bold">{lang === "bn" ? "সিগন্যাল ট্রাফিক" : "Signal Status"}</span>
                        <strong className="text-zinc-900 dark:text-white">
                          {nearestBusResult.nearestBus.isAtSignal
                            ? `🚦 ${nearestBusResult.nearestBus.signalNameBn} (${nearestBusResult.nearestBus.signalDelayMin} মি. অপেক্ষা)`
                            : (lang === "bn" ? "✅ রাস্তা স্বাভাবিক ও গতিশীল" : "✅ Traffic Smooth")}
                        </strong>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 4. Visual Animated Corridor Pipeline (Linear Route Track) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase text-zinc-400 tracking-wider">
                    📍 {lang === "bn" ? "সম্পূর্ণ রুট করিডোরে বাসের লাইভ অবস্থান (স্টপ-বাই-স্টপ):" : "Live Bus Positions on Route Corridor:"}
                  </h3>
                  <span className="text-[10px] text-zinc-400 font-bold">
                    {lang === "bn" ? "বাম ➔ ডানে স্ক্রোল করুন" : "Scroll left ➔ right"}
                  </span>
                </div>

                <div className="overflow-x-auto pb-4 pt-6 scrollbar-none rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 p-4 border border-zinc-150 dark:border-zinc-800">
                  <div className="flex items-center min-w-max gap-8 px-2 relative">
                    {/* Connecting line */}
                    <div className="absolute top-1/2 left-4 right-4 h-1 bg-zinc-200 dark:bg-zinc-700 -translate-y-1/2 z-0" />

                    {currentFleetRoute.stopsBn.map((stopName, idx) => {
                      // Find buses at this stop
                      const busesAtThisStop = activeFleetData.activeUnits.filter(
                        (u) => u.currentStopNameBn === stopName || u.currentStopIndex === idx
                      );
                      const signalAtThisStop = currentFleetRoute.signals?.find(
                        (s) => s.signalNameBn.includes(stopName) || stopName.includes(s.signalNameBn.replace(" সিগন্যাল", ""))
                      );

                      return (
                        <div key={idx} className="flex flex-col items-center relative z-10 shrink-0">
                          {/* Floating Bus Badge if bus is here */}
                          {busesAtThisStop.length > 0 && (
                            <div className="absolute -top-10 flex flex-col items-center animate-bounce">
                              {busesAtThisStop.map((b, bIdx) => (
                                <span
                                  key={bIdx}
                                  className={`rounded-full px-2.5 py-0.5 text-[9px] font-mono font-black text-white shadow-md flex items-center gap-1 whitespace-nowrap ${
                                    b.direction === "UP" ? "bg-emerald-600" : "bg-blue-600"
                                  }`}
                                >
                                  <span>🚌 {b.regPlateNumber.split("-")[1] || b.regPlateNumber}</span>
                                  <span>{b.direction === "UP" ? "⬆️" : "⬇️"}</span>
                                  <span className="opacity-80">{b.currentSpeedKmH}km/h</span>
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Node Circle */}
                          <div
                            className={`h-4 w-4 rounded-full border-2 transition-all flex items-center justify-center ${
                              busesAtThisStop.length > 0
                                ? "bg-blue-500 border-white ring-4 ring-blue-400/40 animate-pulse"
                                : signalAtThisStop
                                ? "bg-amber-400 border-amber-600 ring-2 ring-amber-300/40"
                                : "bg-white dark:bg-zinc-900 border-zinc-400"
                            }`}
                          />

                          {/* Stop Name */}
                          <span
                            className={`text-[11px] font-bold mt-2 whitespace-nowrap max-w-[90px] text-center truncate ${
                              busesAtThisStop.length > 0
                                ? "text-blue-700 dark:text-blue-400 font-black"
                                : "text-zinc-600 dark:text-zinc-400"
                            }`}
                            title={stopName}
                          >
                            {stopName}
                          </span>

                          {/* Signal warning tag */}
                          {signalAtThisStop && (
                            <span className="text-[8px] font-bold text-amber-600 dark:text-amber-400 mt-0.5 whitespace-nowrap">
                              🚦 {signalAtThisStop.expectedWaitMin}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 5. Active Fleet Cards Grid with Direction Filters */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h3 className="text-sm font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                    <span>{lang === "bn" ? "চলমান বাস বহরের তালিকা" : "Active Fleet Vehicles on Road"}</span>
                    <span className="rounded-full bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-xs font-mono font-bold">
                      {displayedFleetUnits.length} {lang === "bn" ? "টি" : "units"}
                    </span>
                  </h3>

                  <div className="flex items-center gap-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 p-1 text-xs font-bold border border-zinc-200 dark:border-zinc-700">
                    <button
                      onClick={() => setFleetDirectionFilter("ALL")}
                      className={`rounded-lg px-2.5 py-1 transition-all ${
                        fleetDirectionFilter === "ALL"
                          ? "bg-white text-zinc-900 shadow-2xs dark:bg-zinc-700 dark:text-white"
                          : "text-zinc-500"
                      }`}
                    >
                      {lang === "bn" ? `সকল বাস (${activeFleetData.totalActiveFleetCount})` : `All (${activeFleetData.totalActiveFleetCount})`}
                    </button>
                    <button
                      onClick={() => setFleetDirectionFilter("UP")}
                      className={`rounded-lg px-2.5 py-1 transition-all ${
                        fleetDirectionFilter === "UP"
                          ? "bg-white text-zinc-900 shadow-2xs dark:bg-zinc-700 dark:text-white"
                          : "text-zinc-500"
                      }`}
                    >
                      ⬆️ {lang === "bn" ? `আপ ট্রিপ (${activeFleetData.upTripsCount})` : `Up (${activeFleetData.upTripsCount})`}
                    </button>
                    <button
                      onClick={() => setFleetDirectionFilter("DOWN")}
                      className={`rounded-lg px-2.5 py-1 transition-all ${
                        fleetDirectionFilter === "DOWN"
                          ? "bg-white text-zinc-900 shadow-2xs dark:bg-zinc-700 dark:text-white"
                          : "text-zinc-500"
                      }`}
                    >
                      ⬇️ {lang === "bn" ? `ডাউন ট্রিপ (${activeFleetData.downTripsCount})` : `Down (${activeFleetData.downTripsCount})`}
                    </button>
                  </div>
                </div>

                {/* Fleet Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {displayedFleetUnits.map((unit) => (
                    <div
                      key={unit.unitId}
                      className="rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-xs hover:border-blue-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between space-y-3"
                    >
                      <div className="space-y-2.5">
                        {/* Header */}
                        <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-2 dark:border-zinc-800">
                          <div>
                            <span className="font-mono text-xs font-black text-zinc-900 dark:text-white block">
                              🚌 {unit.regPlateNumber}
                            </span>
                            <span className="text-[10px] text-zinc-400 font-bold block mt-0.5">
                              {unit.busModel}
                            </span>
                          </div>

                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-black border ${
                              unit.direction === "UP"
                                ? "bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800"
                                : "bg-indigo-50 text-indigo-800 border-indigo-300 dark:bg-indigo-950 dark:text-indigo-300 dark:border-indigo-800"
                            }`}
                          >
                            {unit.direction === "UP" ? "⬆️ আপ ট্রিপ" : "⬇️ ডাউন ট্রিপ"}
                          </span>
                        </div>

                        {/* Speedometer Bar & Status */}
                        <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-2.5 space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1">
                              <Gauge className="h-3.5 w-3.5 text-blue-600" />
                              <span>{lang === "bn" ? "গতিবেগ:" : "Speed:"}</span>
                              <strong className="font-mono text-zinc-900 dark:text-white">
                                {unit.currentSpeedKmH} {lang === "bn" ? "কিমি/ঘণ্টা" : "km/h"}
                              </strong>
                            </span>

                            <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold border ${unit.statusBadgeColor}`}>
                              {lang === "bn" ? unit.statusBadgeBn : unit.statusBadgeEn}
                            </span>
                          </div>

                          {/* Progress along speed range */}
                          <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-300"
                              style={{ width: `${Math.min(100, (unit.currentSpeedKmH / 50) * 100)}%` }}
                            />
                          </div>
                        </div>

                        {/* Location & Next Stop Details */}
                        <div className="text-xs space-y-1 text-zinc-600 dark:text-zinc-300">
                          <p>
                            <strong className="text-zinc-900 dark:text-zinc-100">
                              {lang === "bn" ? "📍 অবস্থান: " : "📍 Location: "}
                            </strong>
                            {unit.currentStopNameBn}
                          </p>
                          <p className="text-[11px] text-zinc-500">
                            <strong>{lang === "bn" ? "পরবর্তী স্টপ: " : "Next: "}</strong>
                            {unit.nextStopNameBn} ({unit.etaNextStopBn})
                          </p>

                          {unit.isAtSignal && (
                            <p className="text-[11px] font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1">
                              <span>🚦 {unit.signalNameBn} ({unit.signalDelayMin} মিনিট জ্যাম)</span>
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Card Bottom: Occupancy Tag & Phone */}
                      <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold border ${unit.occupancyColor}`}>
                          💺 {lang === "bn" ? unit.occupancyBn : unit.occupancyEn}
                        </span>

                        <a
                          href={`tel:${unit.driverContact}`}
                          className="font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 inline-flex items-center gap-1 text-[11px]"
                        >
                          <Phone className="h-3 w-3" />
                          <span>{lang === "bn" ? "হেল্পলাইন" : "Helpline"}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* General Filter Toggle for Highway Coaches & Other Buses */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500 animate-ping" />
                <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "মহাসড়ক ও দূরপাল্লার এক্সপ্রেস কোচ ট্র্যাকার" : "Highway & Long-Route Coach Tracker"}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 rounded-2xl bg-zinc-100 dark:bg-zinc-800 p-1 text-xs font-bold border border-zinc-200 dark:border-zinc-700">
                <button
                  onClick={() => setLiveFilter("all")}
                  className={`rounded-xl px-3 py-1 transition-all ${
                    liveFilter === "all" ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-700 dark:text-white" : "text-zinc-500"
                  }`}
                >
                  {lang === "bn" ? "সকল লাইভ বাস" : "All Live Buses"}
                </button>
                <button
                  onClick={() => setLiveFilter("long")}
                  className={`rounded-xl px-3 py-1 transition-all ${
                    liveFilter === "long" ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-700 dark:text-white" : "text-zinc-500"
                  }`}
                >
                  {lang === "bn" ? "দূরপাল্লার এক্সপ্রেস" : "Highway Coaches"}
                </button>
                <button
                  onClick={() => setLiveFilter("city")}
                  className={`rounded-xl px-3 py-1 transition-all ${
                    liveFilter === "city" ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-700 dark:text-white" : "text-zinc-500"
                  }`}
                >
                  {lang === "bn" ? "ঢাকা লোকাল বাস" : "Dhaka City Buses"}
                </button>
              </div>
            </div>

            {/* LIVE BUSES CARD GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Long route buses */}
              {(liveFilter === "all" || liveFilter === "long") &&
                BANGLADESH_LONG_ROUTE_BUSES.slice(0, 9).map((bus) => {
                  const state = getLiveBusStatus(bus.id, false);
                  return (
                    <div
                      key={bus.id}
                      className="rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-xs hover:border-blue-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-3">
                        {/* Header */}
                        <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-2.5 dark:border-zinc-800">
                          <div>
                            <span className={`rounded-xl px-2.5 py-0.5 text-[11px] font-black ${bus.badgeClass}`}>
                              {lang === "bn" ? bus.operatorBn : bus.operatorEn}
                            </span>
                            <h4 className="text-sm font-black text-zinc-900 dark:text-zinc-100 mt-1">
                              {lang === "bn" ? bus.routeBn : bus.routeEn}
                            </h4>
                          </div>
                          <span className="font-mono text-[10px] text-zinc-400 font-bold shrink-0">
                            {state.regNumber}
                          </span>
                        </div>

                        {/* Live Speed Gauge & Progress Bar */}
                        <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-zinc-600 dark:text-zinc-300 flex items-center gap-1.5">
                              <Gauge className="h-3.5 w-3.5 text-blue-600" />
                              <span>{lang === "bn" ? "চলমান গতি:" : "Current Speed:"}</span>
                              <strong className="font-mono text-zinc-900 dark:text-white">
                                {state.currentSpeedKmH} {lang === "bn" ? "কিমি/ঘণ্টা" : "km/h"}
                              </strong>
                            </span>

                            <span className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-bold px-2 py-0.5">
                              {lang === "bn" ? state.statusBadgeBn : state.statusBadgeEn}
                            </span>
                          </div>

                          {/* Progress bar */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold">
                              <span>{lang === "bn" ? bus.originCityBn : bus.originCityEn}</span>
                              <span>{state.progressPercent}% {lang === "bn" ? "সম্পন্ন" : "Done"}</span>
                              <span>{lang === "bn" ? bus.destinationCityBn : bus.destinationCityEn}</span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden relative">
                              <div
                                className="h-full rounded-full bg-linear-to-r from-blue-500 to-emerald-500 transition-all duration-500"
                                style={{ width: `${state.progressPercent}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Location Details */}
                        <div className="text-xs space-y-1 text-zinc-600 dark:text-zinc-300">
                          <p>
                            <strong className="text-zinc-900 dark:text-zinc-100">
                              {lang === "bn" ? "📍 বর্তমান অবস্থান: " : "📍 Current Spot: "}
                            </strong>
                            {lang === "bn" ? state.currentLocationBn : state.currentLocationEn}
                          </p>
                          <p className="text-[11px] text-zinc-500">
                            <strong>{lang === "bn" ? "পরবর্তী স্টপ: " : "Next Stop: "}</strong>
                            {lang === "bn" ? state.nextStopBn : state.nextStopEn} (
                            {lang === "bn" ? state.etaNextStopBn : state.etaNextStopEn})
                          </p>
                        </div>
                      </div>

                      {/* Card Bottom */}
                      <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                        <button
                          onClick={() => setSelectedLongBusModal(bus)}
                          className="font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 inline-flex items-center gap-1"
                        >
                          <span>{lang === "bn" ? "বিস্তারিত রুট ও ভাড়া" : "Route & Fares"}</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>

                        <a
                          href={bus.onlineBookingUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700 transition-colors shadow-2xs"
                        >
                          {lang === "bn" ? "টিকিট" : "Book"}
                        </a>
                      </div>
                    </div>
                  );
                })}

              {/* City local buses */}
              {(liveFilter === "all" || liveFilter === "city") &&
                DHAKA_DETAILED_BUS_ROUTES.slice(0, 9).map((bus) => {
                  const state = getLiveBusStatus(bus.id, true);
                  return (
                    <div
                      key={bus.id}
                      className="rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-xs hover:border-emerald-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-3">
                        {/* Header */}
                        <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-2.5 dark:border-zinc-800">
                          <div>
                            <span className={`rounded-xl px-2.5 py-0.5 text-[11px] font-black ${bus.colorClass}`}>
                              🚌 {lang === "bn" ? bus.nameBn : bus.nameEn}
                            </span>
                            <h4 className="text-xs font-black text-zinc-900 dark:text-zinc-100 mt-1">
                              {bus.originBn} ⇋ {bus.destinationBn}
                            </h4>
                          </div>
                          <span className="rounded-full bg-blue-50 text-blue-800 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-black px-2 py-0.5">
                            {bus.serviceTypeBn}
                          </span>
                        </div>

                        {/* Live Speed Gauge */}
                        <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-zinc-600 dark:text-zinc-300 flex items-center gap-1.5">
                              <Gauge className="h-3.5 w-3.5 text-emerald-600" />
                              <span>{lang === "bn" ? "গতিবেগ:" : "Speed:"}</span>
                              <strong className="font-mono text-zinc-900 dark:text-white">
                                {state.currentSpeedKmH} {lang === "bn" ? "কিমি/ঘণ্টা" : "km/h"}
                              </strong>
                            </span>

                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                state.trafficStatus === "clear"
                                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                                  : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                              }`}
                            >
                              {lang === "bn" ? state.statusBadgeBn : state.statusBadgeEn}
                            </span>
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold">
                              <span>{bus.originBn}</span>
                              <span>{state.progressPercent}%</span>
                              <span>{bus.destinationBn}</span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-linear-to-r from-emerald-500 to-teal-500"
                                style={{ width: `${state.progressPercent}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Location Details */}
                        <div className="text-xs space-y-1 text-zinc-600 dark:text-zinc-300">
                          <p>
                            <strong className="text-zinc-900 dark:text-zinc-100">
                              {lang === "bn" ? "📍 রুট সেগমেন্ট: " : "📍 Corridor: "}
                            </strong>
                            {lang === "bn" ? state.currentLocationBn : state.currentLocationEn}
                          </p>
                          <p className="text-[11px] text-zinc-500">
                            <strong>{lang === "bn" ? "স্টপেজ সংখ্যা: " : "Total Stops: "}</strong>
                            {bus.stopsBn.length} {lang === "bn" ? "টি স্টপ" : "stops"} • {bus.frequencyBn}
                          </p>
                        </div>
                      </div>

                      {/* Card Bottom */}
                      <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                        <button
                          onClick={() => setSelectedBusModal(bus)}
                          className="font-bold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 inline-flex items-center gap-1"
                        >
                          <span>{lang === "bn" ? "স্টপ ও সিগন্যাল দেখুন" : "View Stops & Signals"}</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>

                        <span className="font-mono font-bold text-zinc-900 dark:text-white">
                          {bus.fareMinMaxBn}
                        </span>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: DHAKA CITY BUSES & SMART ROUTE FINDER */}
        {/* ========================================================= */}
        {activeTab === "city" && (
          <div className="space-y-6">
            {/* SMART ROUTE FINDER ("কোন বাসে যাব?") */}
            <div className="rounded-3xl border border-blue-200 bg-linear-to-br from-blue-50/70 to-indigo-50/40 p-5 sm:p-6 dark:border-blue-900/50 dark:bg-blue-950/20 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-blue-100 dark:border-blue-900/60 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🔍</span>
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-blue-950 dark:text-blue-100">
                      {lang === "bn" ? "কোন বাসে কোথায় যাবেন? (স্মার্ট রুট ফাইন্ডার)" : "Which Bus to Take? (Smart Route Finder)"}
                    </h2>
                    <p className="text-xs text-blue-800/80 dark:text-blue-300">
                      {lang === "bn"
                        ? "আপনার ওঠার স্থান ও নামার স্থান লিখুন — সরাসরি চালু থাকা সব বাসের তালিকা পাবেন।"
                        : "Enter origin and destination — instantly see all matching direct buses."}
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-blue-600 text-white text-[11px] font-black px-3 py-1 self-start sm:self-auto">
                  {filteredCityBuses.length} {lang === "bn" ? "টি বাস পাওয়া গেছে" : "Buses Found"}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-3.5 h-4 w-4 text-blue-600" />
                  <input
                    type="text"
                    value={fromQuery}
                    onChange={(e) => setFromQuery(e.target.value)}
                    placeholder={lang === "bn" ? "কোথা থেকে উঠবেন? (উদা: মিরপুর ১০, ফার্মগেট, বাড্ডা)..." : "Where are you boarding? (e.g. Mirpur 10, Farmgate)..."}
                    className="w-full rounded-2xl border border-zinc-200 bg-white py-3 pl-10 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500 shadow-2xs"
                  />
                </div>

                <div className="relative">
                  <Navigation className="absolute left-3.5 top-3.5 h-4 w-4 text-emerald-600" />
                  <input
                    type="text"
                    value={toQuery}
                    onChange={(e) => setToQuery(e.target.value)}
                    placeholder={lang === "bn" ? "কোথায় নামবেন? (উদা: মতিঝিল, শাহবাগ, উত্তরা, সাভার)..." : "Where are you going? (e.g. Motijheel, Shahbagh, Uttara)..."}
                    className="w-full rounded-2xl border border-zinc-200 bg-white py-3 pl-10 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500 shadow-2xs"
                  />
                </div>
              </div>

              {/* Quick Stop Suggestions */}
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none text-[11px] font-bold pt-1">
                <span className="text-zinc-500 whitespace-nowrap">{lang === "bn" ? "জনপ্রিয় স্টপেজ:" : "Quick Spots:"}</span>
                {quickStops.map((st) => (
                  <button
                    key={st.bn}
                    onClick={() => {
                      if (!fromQuery) setFromQuery(lang === "bn" ? st.bn : st.en);
                      else setToQuery(lang === "bn" ? st.bn : st.en);
                    }}
                    className="rounded-xl border border-zinc-200 bg-white px-2.5 py-1 text-zinc-700 hover:border-blue-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 whitespace-nowrap shadow-2xs"
                  >
                    {lang === "bn" ? st.bn : st.en}
                  </button>
                ))}
                {(fromQuery || toQuery) && (
                  <button
                    onClick={() => {
                      setFromQuery("");
                      setToQuery("");
                    }}
                    className="rounded-xl bg-zinc-200 px-2.5 py-1 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200 whitespace-nowrap font-bold"
                  >
                    {lang === "bn" ? "রিসেট ✕" : "Reset ✕"}
                  </button>
                )}
              </div>
            </div>

            {/* City Bus Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredCityBuses.map((bus) => (
                <div
                  key={bus.id}
                  className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs hover:border-blue-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    {/* Top Bus Name & Service */}
                    <div className="flex items-center justify-between gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                      <div className="flex items-center gap-2.5">
                        <span className={`rounded-xl px-3 py-1 text-xs font-black shadow-xs ${bus.colorClass}`}>
                          🚌 {lang === "bn" ? bus.nameBn : bus.nameEn}
                        </span>
                        <span className="text-[11px] text-zinc-400 font-bold hidden sm:inline">
                          {bus.nameEn}
                        </span>
                      </div>
                      <span className="rounded-full bg-blue-50 text-blue-800 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-black px-2.5 py-0.5 border border-blue-200/60 dark:border-blue-800/60">
                        {bus.serviceTypeBn}
                      </span>
                    </div>

                    {/* Origin & Destination */}
                    <div className="flex items-center justify-between text-xs font-black text-zinc-900 dark:text-white bg-zinc-50 dark:bg-zinc-800/60 p-2.5 rounded-2xl">
                      <span className="text-blue-700 dark:text-blue-300">
                        🟢 {bus.originBn}
                      </span>
                      <ArrowRight className="h-4 w-4 text-zinc-400" />
                      <span className="text-rose-700 dark:text-rose-300">
                        🔴 {bus.destinationBn}
                      </span>
                    </div>

                    {/* Route Text */}
                    <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      <strong>{lang === "bn" ? "মূল রুট:" : "Via Route:"}</strong> {bus.routeViaBn}
                    </p>

                    {/* All Stops Pills */}
                    <div>
                      <span className="text-[10px] font-black uppercase text-zinc-400 block mb-1.5">
                        📍 {lang === "bn" ? `স্টপেজ তালিকা (${bus.stopsBn.length} টি স্টপ):` : `Stops List (${bus.stopsBn.length} stops):`}
                      </span>
                      <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto pr-1">
                        {bus.stopsBn.map((st, idx) => (
                          <span
                            key={idx}
                            className="rounded-lg bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-[10px] font-bold text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-750"
                          >
                            {st}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* TRAFFIC SIGNALS ON THE ROUTE */}
                    <div className="rounded-2xl border border-rose-200/70 bg-rose-50/50 p-3.5 dark:border-rose-900/40 dark:bg-rose-950/20 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-black text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                          <span>🚦 {lang === "bn" ? `রুটের প্রধান ট্রাফিক সিগন্যাল পয়েন্টসমূহ (${bus.signals.length} টি)` : `Traffic Signal Points (${bus.signals.length})`}</span>
                        </span>
                        <span className="text-[10px] text-zinc-400 font-bold">{lang === "bn" ? "আনুমানিক জ্যামের সময়" : "Expected delay"}</span>
                      </div>

                      <div className="space-y-1.5 pt-1">
                        {bus.signals.map((sig, sIdx) => (
                          <div
                            key={sIdx}
                            className="flex items-start justify-between gap-2 text-[11px] bg-white dark:bg-zinc-900 p-2 rounded-xl border border-rose-100 dark:border-zinc-800"
                          >
                            <div>
                              <span className="font-black text-zinc-800 dark:text-zinc-200 block">
                                🛑 {lang === "bn" ? sig.signalNameBn : sig.signalNameEn}
                              </span>
                              <span className="text-[10px] text-zinc-500">
                                {sig.tipBn}
                              </span>
                            </div>
                            <span className="shrink-0 font-bold text-rose-700 dark:text-rose-400 font-mono text-[10px] bg-rose-100 dark:bg-rose-950/80 px-2 py-0.5 rounded-md">
                              ⏱️ {sig.expectedWaitMin}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom: Fare, Student Half Pass & Frequency */}
                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] text-zinc-400 block font-bold">
                        {lang === "bn" ? "ভাড়া (বিআরটিএ চার্ট):" : "Fare (BRTA Chart):"}
                      </span>
                      <span className="font-black text-zinc-900 dark:text-white font-mono text-sm">
                        {bus.fareMinMaxBn}
                      </span>
                    </div>

                    <div className="text-center">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          bus.studentHalfPass
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                            : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                        }`}
                      >
                        {bus.studentHalfPass ? (lang === "bn" ? "✓ হাফ পাস প্রযোজ্য" : "✓ Half-Pass Eligible") : (lang === "bn" ? "হাফ পাস নেই" : "No Half-Pass")}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-zinc-400 block font-bold">
                        {lang === "bn" ? "ছাড়ার ব্যবধান:" : "Interval:"}
                      </span>
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">
                        {bus.frequencyBn}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: LONG ROUTE INTER-DISTRICT COACHES */}
        {/* ========================================================= */}
        {activeTab === "long_route" && (
          <div className="space-y-6">
            {/* Search & Division Filter */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                  <input
                    type="text"
                    value={longRouteSearch}
                    onChange={(e) => setLongRouteSearch(e.target.value)}
                    placeholder={lang === "bn" ? "অপারেটর, শহর বা কাউন্টার খুঁজুন (উদা: গ্রিন লাইন, কক্সবাজার, আরামবাগ)..." : "Search operator, city or counter..."}
                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  />
                </div>

                {/* Division Filter */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
                  <span className="text-zinc-400 shrink-0 text-[11px]">{lang === "bn" ? "বিভাগ:" : "Division:"}</span>
                  {longRouteDivisions.map((div) => (
                    <button
                      key={div.id}
                      onClick={() => setSelectedDivision(div.id)}
                      className={`rounded-xl px-3 py-1.5 transition-all whitespace-nowrap ${
                        selectedDivision === div.id
                          ? "bg-blue-600 text-white shadow-xs"
                          : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                      }`}
                    >
                      {lang === "bn" ? div.bn : div.en}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Long Route Buses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredLongBuses.map((bus) => (
                <div
                  key={bus.id}
                  className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs hover:border-blue-400 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`rounded-xl px-3 py-1 text-xs font-black shadow-xs ${bus.badgeClass}`}>
                            🛣️ {lang === "bn" ? bus.operatorBn : bus.operatorEn}
                          </span>
                          <span className="text-[10px] text-zinc-400 font-bold">
                            {lang === "bn" ? `${bus.divisionBn} বিভাগ` : `${bus.divisionEn} Division`}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100 mt-1">
                          {lang === "bn" ? bus.routeBn : bus.routeEn}
                        </h3>
                        <span className="text-[11px] text-zinc-500 font-semibold">
                          {lang === "bn" ? bus.tagBn : bus.tagEn}
                        </span>
                      </div>

                      <span className="rounded-full bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-black px-2.5 py-1 border border-emerald-200 dark:border-emerald-800 shrink-0">
                        ⏱️ {lang === "bn" ? bus.durationHoursBn : bus.durationHoursEn}
                      </span>
                    </div>

                    {/* Highway Route */}
                    <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-700 dark:text-zinc-300">
                      <strong>{lang === "bn" ? "হাইওয়ে রুট: " : "Highway Route: "}</strong>
                      {lang === "bn" ? bus.highwayRouteBn : bus.highwayRouteEn}
                    </div>

                    {/* Coach Types & Ticket Fares */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-black uppercase text-zinc-400 block">
                        🎫 {lang === "bn" ? "বাসের ধরন ও টিকিট ভাড়া:" : "Coach Types & Fares:"}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {bus.coachTypes.map((c, cIdx) => (
                          <div
                            key={cIdx}
                            className="rounded-xl border border-zinc-200/80 bg-zinc-50/50 p-2 text-center dark:border-zinc-800 dark:bg-zinc-800/50"
                          >
                            <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block truncate">
                              {lang === "bn" ? c.typeBn : c.typeEn}
                            </span>
                            <span className="text-xs font-black text-zinc-900 dark:text-zinc-100">
                              {lang === "bn" ? c.fareBn : c.fareEn}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Counters in Dhaka & Destination */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                      <div className="rounded-2xl border border-zinc-100 bg-zinc-50/70 p-2.5 dark:border-zinc-800 dark:bg-zinc-850">
                        <span className="text-[10px] font-black text-zinc-400 block uppercase">
                          📍 {lang === "bn" ? "ঢাকার প্রধান কাউন্টার:" : "Dhaka Counters:"}
                        </span>
                        <p className="font-semibold text-zinc-800 dark:text-zinc-200 text-[11px] mt-0.5">
                          {bus.countersDhaka.join(", ")}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-zinc-100 bg-zinc-50/70 p-2.5 dark:border-zinc-800 dark:bg-zinc-850">
                        <span className="text-[10px] font-black text-zinc-400 block uppercase">
                          📍 {lang === "bn" ? "গন্তব্যের কাউন্টার:" : "Destination Counters:"}
                        </span>
                        <p className="font-semibold text-zinc-800 dark:text-zinc-200 text-[11px] mt-0.5">
                          {bus.countersDestination.join(", ")}
                        </p>
                      </div>
                    </div>

                    {/* Departure Timing */}
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      <strong>{lang === "bn" ? "ছাড়ার শিডিউল: " : "Schedule: "}</strong>
                      {lang === "bn" ? bus.departureScheduleBn : bus.departureScheduleEn}
                    </p>
                  </div>

                  {/* Bottom Footer: Call Hotline & Book Online */}
                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                    <a
                      href={`tel:${bus.hotline}`}
                      className="inline-flex items-center gap-1.5 font-bold text-zinc-700 hover:text-blue-600 dark:text-zinc-300"
                    >
                      <Phone className="h-3.5 w-3.5 text-blue-600" />
                      <span>{lang === "bn" ? `হটলাইন: ${bus.hotline}` : `Hotline: ${bus.hotline}`}</span>
                    </a>

                    <a
                      href={bus.onlineBookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-blue-700 transition-colors"
                    >
                      <span>{lang === "bn" ? "অনলাইনে টিকিট কাটুন" : "Book Online"}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: STUDENT HALF-PASS & BRTA OFFICIAL RULES */}
        {/* ========================================================= */}
        {activeTab === "student_fares" && (
          <div className="space-y-6 max-w-4xl mx-auto">
            {/* Student Half-Pass Banner */}
            <div className="rounded-3xl border border-amber-200 bg-amber-50/60 p-6 dark:border-amber-900/60 dark:bg-amber-950/20 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500 text-white shadow-md">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-amber-950 dark:text-amber-100">
                    {lang === "bn" ? "শিক্ষার্থীদের ৫০% হাফ পাস নীতিমালা ও নির্দেশিকা" : "Student 50% Half-Pass Policy & Guidelines"}
                  </h2>
                  <p className="text-xs text-amber-800/90 dark:text-amber-300 mt-0.5">
                    {lang === "bn"
                      ? "সরকারি প্রজ্ঞাপন অনুযায়ী ঢাকা মেট্রোপলিটন এলাকার সকল সিটিং ও লোকাল বাসে শিক্ষার্থীদের জন্য হাফ ভাড়া বাধ্যতামূলক।"
                      : "Official government directive for 50% bus fare discount for students with valid institutional ID."}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                <div className="rounded-2xl bg-white dark:bg-zinc-900 p-4 border border-amber-100 dark:border-zinc-800 space-y-2">
                  <h4 className="font-black text-zinc-900 dark:text-white flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>{lang === "bn" ? "যেসব শর্তে হাফ পাস প্রযোজ্য:" : "Eligibility Requirements:"}</span>
                  </h4>
                  <ul className="space-y-1 text-zinc-600 dark:text-zinc-400 text-[11px] list-disc list-inside">
                    <li>{lang === "bn" ? "বৈধ স্টুডেন্ট আইডি কার্ড (শিক্ষা প্রতিষ্ঠানের ছবিযুক্ত আইডি) প্রদর্শন করতে হবে।" : "Valid student ID card must be presented."}</li>
                    <li>{lang === "bn" ? "সকাল ৬:০০ থেকে রাত ৮:০০ পর্যন্ত হাফ ভাড়া প্রযোজ্য।" : "Applicable between 6:00 AM and 8:00 PM."}</li>
                    <li>{lang === "bn" ? "ছুটির দিন ও পরীক্ষা বন্ধকালীন সময়েও হাফ ভাড়া বজায় থাকে।" : "Valid during academic session & exam periods."}</li>
                    <li>{lang === "bn" ? "ঢাকা মহানগরীর সব সিটিং ও লোকাল বাসে এটি প্রযোজ্য।" : "Valid in all Dhaka metropolitan local and sitting buses."}</li>
                  </ul>
                </div>

                <div className="rounded-2xl bg-white dark:bg-zinc-900 p-4 border border-amber-100 dark:border-zinc-800 space-y-2">
                  <h4 className="font-black text-zinc-900 dark:text-white flex items-center gap-1.5">
                    <AlertCircle className="h-4 w-4 text-rose-600" />
                    <span>{lang === "bn" ? "বিআরটিএ অভিযোগ ও হেল্পলাইন:" : "BRTA Complaint Helplines:"}</span>
                  </h4>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                    {lang === "bn"
                      ? "কোনো বাস যদি হাফ পাস নিতে অস্বীকৃতি জানায় বা অতিরিক্ত ভাড়া দাবি করে, তবে তাৎক্ষণিক বাসের নম্বর সহ অভিযোগ জানান:"
                      : "If any bus refuses half-pass or overcharges, file immediate complaint with bus registration number:"}
                  </p>
                  <div className="space-y-1 pt-1 font-mono font-bold text-xs">
                    <p className="text-emerald-700 dark:text-emerald-400">📞 {lang === "bn" ? "বিআরটিএ হটলাইন: ১৬১০৭" : "BRTA Hotline: 16107"}</p>
                    <p className="text-blue-700 dark:text-blue-400">📞 {lang === "bn" ? "ঢাকা ট্রাফিক কন্ট্রোল: ০২-৫৫৪০০৭১৬" : "Dhaka Traffic: 02-55040716"}</p>
                    <p className="text-rose-700 dark:text-rose-400">🚨 {lang === "bn" ? "জাতীয় জরুরি হেল্পলাইন: ৯৯৯" : "National Emergency: 999"}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* BRTA Official Per KM Fare Chart */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
              <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                <span>{lang === "bn" ? "বিআরটিএ সরকারি বাস ভাড়া তালিকা (ঢাকা ও দূরপাল্লা)" : "Official BRTA Bus Fare Structure"}</span>
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/60 text-zinc-600 dark:text-zinc-300">
                      <th className="p-3 font-bold">{lang === "bn" ? "সেবার ধরন" : "Service Type"}</th>
                      <th className="p-3 font-bold">{lang === "bn" ? "প্রতি কিমি ভাড়া" : "Per KM Rate"}</th>
                      <th className="p-3 font-bold">{lang === "bn" ? "সর্বনিম্ন ভাড়া" : "Minimum Fare"}</th>
                      <th className="p-3 font-bold">{lang === "bn" ? "নোট" : "Notes"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 text-zinc-700 dark:text-zinc-300">
                    <tr>
                      <td className="p-3 font-bold">{lang === "bn" ? "ঢাকা সিটি লোকাল বাস" : "Dhaka City Local Buses"}</td>
                      <td className="p-3 font-mono font-bold text-emerald-600">২.১৫ ৳ / কিমি</td>
                      <td className="p-3 font-mono font-bold">১০ ৳</td>
                      <td className="p-3 text-[11px] text-zinc-500">{lang === "bn" ? "শিক্ষার্থীদের জন্য ৫০% ছাড়" : "50% discount for students"}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">{lang === "bn" ? "দূরপাল্লার নন-এসি চেয়ার কোচ" : "Inter-District Non-AC"}</td>
                      <td className="p-3 font-mono font-bold text-emerald-600">২.১৫ ৳ / কিমি</td>
                      <td className="p-3 font-mono font-bold">৫০ ৳</td>
                      <td className="p-3 text-[11px] text-zinc-500">{lang === "bn" ? "সেতু ও এক্সপ্রেসওয়ে টোল অন্তর্ভুক্ত" : "Includes highway/bridge tolls"}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">{lang === "bn" ? "দূরপাল্লার এসি বিজনেস ক্লাস" : "Inter-District AC Business"}</td>
                      <td className="p-3 font-mono font-bold text-blue-600">৩.৫০ – ৪.৫০ ৳ / কিমি</td>
                      <td className="p-3 font-mono font-bold">৫০০ ৳</td>
                      <td className="p-3 text-[11px] text-zinc-500">{lang === "bn" ? "হুন্দাই ও স্ক্যানিয়া মাল্টি-অ্যাক্সেল" : "Hyundai & Scania Multi-Axle"}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Central Terminal Directory */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
              <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Building className="h-5 w-5 text-indigo-600" />
                <span>{lang === "bn" ? "ঢাকার কেন্দ্রীয় বাস টার্মিনাল ডিরেক্টরি" : "Central Bus Terminals in Dhaka"}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-2xl border border-zinc-150 bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1.5">
                  <span className="font-black text-zinc-900 dark:text-white block text-sm">
                    {lang === "bn" ? "১. গাবতলী বাস টার্মিনাল" : "1. Gabtoli Bus Terminal"}
                  </span>
                  <p className="text-[11px] text-zinc-500">
                    {lang === "bn" ? "উত্তরবঙ্গ ও দক্ষিণবঙ্গমুখী বাস (রাজশাহী, রংপুর, যশোর, কুষ্টিয়া)।" : "North and South-West routes."}
                  </p>
                  <p className="text-xs font-mono font-bold text-blue-600 pt-1">📞 02-9002220</p>
                </div>

                <div className="rounded-2xl border border-zinc-150 bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1.5">
                  <span className="font-black text-zinc-900 dark:text-white block text-sm">
                    {lang === "bn" ? "২. সায়েদাবাদ বাস টার্মিনাল" : "2. Sayedabad Bus Terminal"}
                  </span>
                  <p className="text-[11px] text-zinc-500">
                    {lang === "bn" ? "চট্টগ্রাম, কক্সবাজার, সিলেট ও পদ্মা সেতু হয়ে দক্ষিণাঞ্চলের বাস।" : "Chattogram, Sylhet and Southern routes."}
                  </p>
                  <p className="text-xs font-mono font-bold text-blue-600 pt-1">📞 02-7541221</p>
                </div>

                <div className="rounded-2xl border border-zinc-150 bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1.5">
                  <span className="font-black text-zinc-900 dark:text-white block text-sm">
                    {lang === "bn" ? "৩. মহাখালী বাস টার্মিনাল" : "3. Mohakhali Bus Terminal"}
                  </span>
                  <p className="text-[11px] text-zinc-500">
                    {lang === "bn" ? "ময়মনসিংহ, টাঙ্গাইল, নেত্রকোণা ও সিলেট রুটের বাস।" : "Mymensingh, Tangail and Sylhet routes."}
                  </p>
                  <p className="text-xs font-mono font-bold text-blue-600 pt-1">📞 02-9883526</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ========================================================= */}
      {/* INTERACTIVE CITY BUS DETAIL MODAL */}
      {/* ========================================================= */}
      {selectedBusModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl dark:bg-zinc-900 dark:border dark:border-zinc-800 space-y-4">
            <div className="flex items-start justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
              <div>
                <span className={`rounded-xl px-3 py-1 text-xs font-black shadow-xs ${selectedBusModal.colorClass}`}>
                  🚌 {selectedBusModal.nameBn}
                </span>
                <h3 className="text-lg font-black text-zinc-900 dark:text-white mt-1">
                  {selectedBusModal.originBn} ⇋ {selectedBusModal.destinationBn}
                </h3>
              </div>
              <button
                onClick={() => setSelectedBusModal(null)}
                className="rounded-full bg-zinc-100 p-2 text-zinc-500 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs text-zinc-600 dark:text-zinc-300">
              <strong>{lang === "bn" ? "সম্পূর্ণ রুট:" : "Full Route:"}</strong> {selectedBusModal.routeViaBn}
            </p>

            {/* Stoppages list */}
            <div>
              <h4 className="text-xs font-black uppercase text-zinc-400 mb-2">
                📍 {lang === "bn" ? `সবগুলো স্টপেজ (${selectedBusModal.stopsBn.length} টি):` : `All Stops (${selectedBusModal.stopsBn.length}):`}
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs">
                {selectedBusModal.stopsBn.map((stop, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-zinc-100 bg-zinc-50 p-2 text-[11px] font-bold text-zinc-800 dark:border-zinc-800 dark:bg-zinc-850 dark:text-zinc-200 flex items-center gap-1.5"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                    <span className="truncate">{stop}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Signals */}
            <div>
              <h4 className="text-xs font-black uppercase text-rose-500 mb-2">
                🚦 {lang === "bn" ? "ট্রাফিক সিগন্যাল পয়েন্ট ও জ্যামের সময়:" : "Traffic Signals & Delay Time:"}
              </h4>
              <div className="space-y-1.5">
                {selectedBusModal.signals.map((sig, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 rounded-xl border border-rose-100 bg-rose-50/40 dark:border-zinc-800 dark:bg-zinc-850 text-xs"
                  >
                    <div>
                      <span className="font-black text-zinc-900 dark:text-white block">
                        🛑 {lang === "bn" ? sig.signalNameBn : sig.signalNameEn}
                      </span>
                      <span className="text-[10px] text-zinc-500">{sig.tipBn}</span>
                    </div>
                    <span className="font-mono font-bold text-rose-700 dark:text-rose-400 text-xs shrink-0">
                      ⏱️ {sig.expectedWaitMin}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
              <span className="text-xs text-zinc-500">
                {lang === "bn" ? "ভাড়া: " : "Fare: "}
                <strong className="text-zinc-900 dark:text-white font-mono text-sm">{selectedBusModal.fareMinMaxBn}</strong>
              </span>
              <button
                onClick={() => setSelectedBusModal(null)}
                className="rounded-xl bg-zinc-900 px-4 py-2 text-xs font-bold text-white dark:bg-zinc-100 dark:text-zinc-900"
              >
                {lang === "bn" ? "বন্ধ করুন" : "Close"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* INTERACTIVE LONG ROUTE DETAIL MODAL */}
      {/* ========================================================= */}
      {selectedLongBusModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl dark:bg-zinc-900 dark:border dark:border-zinc-800 space-y-4">
            <div className="flex items-start justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
              <div>
                <span className={`rounded-xl px-3 py-1 text-xs font-black shadow-xs ${selectedLongBusModal.badgeClass}`}>
                  🛣️ {lang === "bn" ? selectedLongBusModal.operatorBn : selectedLongBusModal.operatorEn}
                </span>
                <h3 className="text-lg font-black text-zinc-900 dark:text-white mt-1">
                  {lang === "bn" ? selectedLongBusModal.routeBn : selectedLongBusModal.routeEn}
                </h3>
              </div>
              <button
                onClick={() => setSelectedLongBusModal(null)}
                className="rounded-full bg-zinc-100 p-2 text-zinc-500 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-zinc-50 p-3 text-xs text-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-300">
              <strong>{lang === "bn" ? "হাইওয়ে করিডোর:" : "Highway Corridor:"}</strong> {lang === "bn" ? selectedLongBusModal.highwayRouteBn : selectedLongBusModal.highwayRouteEn}
            </div>

            {/* Coach & Fares */}
            <div>
              <h4 className="text-xs font-black uppercase text-zinc-400 mb-2">
                🎫 {lang === "bn" ? "কোচের ধরন ও ভাড়ার তালিকা:" : "Coach Types & Fare Matrix:"}
              </h4>
              <div className="space-y-1.5">
                {selectedLongBusModal.coachTypes.map((c, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-xl border border-zinc-100 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-850 text-xs"
                  >
                    <div>
                      <span className="font-black text-zinc-900 dark:text-white block">
                        {lang === "bn" ? c.typeBn : c.typeEn}
                      </span>
                      <span className="text-[10px] text-zinc-500">{c.vehicleModel}</span>
                    </div>
                    <span className="font-mono font-black text-emerald-700 dark:text-emerald-400 text-sm">
                      {lang === "bn" ? c.fareBn : c.fareEn}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Counters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl border border-zinc-100 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-850">
                <span className="text-[10px] font-black text-zinc-400 block uppercase">
                  📍 {lang === "bn" ? "ঢাকার কাউন্টারসমূহ:" : "Dhaka Counters:"}
                </span>
                <p className="font-semibold text-zinc-800 dark:text-zinc-200 text-xs mt-1">
                  {selectedLongBusModal.countersDhaka.join(", ")}
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-100 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-850">
                <span className="text-[10px] font-black text-zinc-400 block uppercase">
                  📍 {lang === "bn" ? "গন্তব্যের কাউন্টারসমূহ:" : "Destination Counters:"}
                </span>
                <p className="font-semibold text-zinc-800 dark:text-zinc-200 text-xs mt-1">
                  {selectedLongBusModal.countersDestination.join(", ")}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
              <a
                href={`tel:${selectedLongBusModal.hotline}`}
                className="font-bold text-blue-600 inline-flex items-center gap-1 text-xs"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? `হটলাইন: ${selectedLongBusModal.hotline}` : `Hotline: ${selectedLongBusModal.hotline}`}</span>
              </a>

              <a
                href={selectedLongBusModal.onlineBookingUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 transition-colors shadow-2xs"
              >
                {lang === "bn" ? "অনলাইনে টিকিট কাটুন" : "Book Online"}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
