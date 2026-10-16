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
import { bangladeshTollFacilities, TollFacility } from "@/lib/bridgeTollsData";
import {
  TOLL_PLAZAS_LIVE,
} from "@/lib/expresswayTollLive";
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
  Coins,
  Timer,
  ShieldAlert,
} from "lucide-react";

export default function BusRoutesPage() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<"live_tracking" | "city" | "long_route" | "tolls" | "student_fares">("live_tracking");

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
      } else if (tab === "city") {
        setActiveTab("city");
      } else if (tab === "long_route" || tab === "highway") {
        setActiveTab("long_route");
      } else if (tab === "student_fares") {
        setActiveTab("student_fares");
      }
    }
  }, []);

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
        b.originCityBn.toLowerCase().includes(q) ||
        b.routeBn.toLowerCase().includes(q) ||
        b.highwayRouteBn.toLowerCase().includes(q) ||
        b.countersDhaka.join(" ").toLowerCase().includes(q) ||
        b.countersDestination.join(" ").toLowerCase().includes(q)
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
                <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight">
                  {lang === "bn" ? "বাংলাদেশ বাস ট্রানজিট, দূরপাল্লার কোচ ও টোল হাব" : "Bangladesh Transit, Highway Buses & Tolls Hub"}
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                  {lang === "bn"
                    ? "রিয়েল-টাইম বাস ট্র্যাকিং, ঢাকা সিটি ও দূরপাল্লার রুট এবং পদ্মা ও যমুনা সেতু টোল প্লাজা।"
                    : "Real-time bus tracking, city & highway routes and bridge toll plazas in one unified place."}
                </p>
              </div>
            </div>

            {/* 5 PRIMARY NAVIGATION TABS */}
            <div className="flex items-center gap-1 rounded-2xl bg-zinc-100 dark:bg-zinc-800 p-1 overflow-x-auto scrollbar-none border border-zinc-200 dark:border-zinc-700">
              <button
                onClick={() => setActiveTab("live_tracking")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap cursor-pointer ${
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
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === "city"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <span>🏙️ {lang === "bn" ? `ঢাকা লোকাল বাস (${DHAKA_DETAILED_BUS_ROUTES.length}টি)` : `Dhaka Local (${DHAKA_DETAILED_BUS_ROUTES.length})`}</span>
              </button>

              <button
                onClick={() => setActiveTab("long_route")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === "long_route"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <span>🛣️ {lang === "bn" ? "দূরপাল্লার এক্সপ্রেস বাস" : "Inter-District Coaches"}</span>
              </button>

              <button
                onClick={() => setActiveTab("tolls")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === "tolls"
                    ? "bg-amber-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <Coins className="h-3.5 w-3.5 text-amber-300" />
                <span>🌉 {lang === "bn" ? "সেতু ও এক্সপ্রেসওয়ে টোল" : "Bridge & Toll Plazas"}</span>
              </button>

              <button
                onClick={() => setActiveTab("student_fares")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === "student_fares"
                    ? "bg-emerald-600 text-white shadow-sm"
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
            {/* SMART ROUTE FINDER IN LIVE TRACKING (FROM/TO INPUTS ONLY) */}
            <div className="rounded-3xl border border-blue-200/90 bg-gradient-to-br from-blue-50/80 via-white to-indigo-50/50 p-5 sm:p-6 dark:border-blue-900/50 dark:bg-zinc-900 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-blue-100 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-600/25">
                    <Search className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-blue-950 dark:text-zinc-100">
                      {lang === "bn" ? "কোন বাসে কোথায় যাবেন? (স্মার্ট রুট ফাইন্ডার)" : "Which Bus to Take? (Smart Route Finder)"}
                    </h2>
                    <p className="text-xs text-blue-800/80 dark:text-zinc-400">
                      {lang === "bn"
                        ? "আপনার ওঠার স্থান ও নামার স্থান লিখুন — সরাসরি চলমান বাসের তালিকা ও রুট দেখুন।"
                        : "Enter origin and destination — instantly find all matching direct buses."}
                    </p>
                  </div>
                </div>

                {(fromQuery.trim() || toQuery.trim()) && (
                  <span className="rounded-full bg-blue-600 text-white text-[11px] font-black px-3 py-1 self-start sm:self-auto shadow-xs">
                    {filteredCityBuses.length} {lang === "bn" ? "টি বাস পাওয়া গেছে" : "Buses Found"}
                  </span>
                )}
              </div>

              {/* Input Fields: Where from & Where to */}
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
                <span className="text-zinc-500 whitespace-nowrap">{lang === "bn" ? "জনপ্রিয় স্টপ:" : "Popular Stops:"}</span>
                {quickStops.map((st) => (
                  <button
                    key={st.bn}
                    onClick={() => {
                      if (!fromQuery) setFromQuery(lang === "bn" ? st.bn : st.en);
                      else setToQuery(lang === "bn" ? st.bn : st.en);
                    }}
                    className="rounded-xl border border-zinc-200 bg-white px-2.5 py-1 text-zinc-700 hover:border-blue-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 whitespace-nowrap shadow-2xs transition-colors"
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
                    className="rounded-xl bg-zinc-200 px-2.5 py-1 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200 whitespace-nowrap font-bold hover:bg-zinc-300 transition-colors"
                  >
                    {lang === "bn" ? "রিসেট ✕" : "Reset ✕"}
                  </button>
                )}
              </div>

              {/* ONLY DISPLAY SEARCH RESULTS IF COMMUTER ENTERED AN ORIGIN OR DESTINATION */}
              {(fromQuery.trim() || toQuery.trim()) && (
                <div className="pt-3 border-t border-blue-100 dark:border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-blue-900 dark:text-blue-300">
                      {lang === "bn" ? `খুঁজে পাওয়া সরাসরি বাস (${filteredCityBuses.length}টি):` : `Direct Matching Buses (${filteredCityBuses.length}):`}
                    </span>
                    <button
                      onClick={() => setActiveTab("city")}
                      className="text-[11px] font-bold text-blue-600 hover:underline dark:text-blue-400 inline-flex items-center gap-1"
                    >
                      <span>{lang === "bn" ? "ঢাকা লোকাল বাস ট্যাবে বিস্তারিত দেখুন" : "View in City Bus Tab"}</span>
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>

                  {filteredCityBuses.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {filteredCityBuses.map((bus) => (
                        <div
                          key={bus.id}
                          className="rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-2xs hover:border-blue-400 dark:border-zinc-800 dark:bg-zinc-850 flex flex-col justify-between space-y-2.5 transition-all"
                        >
                          <div>
                            <div className="flex items-center justify-between">
                              <span className={`rounded-xl px-2.5 py-0.5 text-xs font-black ${bus.colorClass}`}>
                                🚌 {lang === "bn" ? bus.nameBn : bus.nameEn}
                              </span>
                              <span className="text-[10px] font-bold text-zinc-400">
                                ৳ {bus.fareMinMaxBn}
                              </span>
                            </div>
                            <div className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 mt-2 flex items-center justify-between">
                              <span>🟢 {bus.originBn}</span>
                              <ArrowRight className="h-3 w-3 text-zinc-400" />
                              <span>🔴 {bus.destinationBn}</span>
                            </div>
                            <p className="text-[10px] text-zinc-500 mt-1 line-clamp-1">
                              {bus.routeViaBn}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-800 text-[11px]">
                            <button
                              onClick={() => {
                                setSelectedFleetRouteId(bus.id);
                                const radarElem = document.getElementById("fleet-radar-section");
                                if (radarElem) {
                                  radarElem.scrollIntoView({ behavior: "smooth" });
                                }
                              }}
                              className="font-black text-blue-600 hover:text-blue-700 dark:text-blue-400 flex items-center gap-1 cursor-pointer"
                            >
                              <Radio className="h-3 w-3 animate-pulse" />
                              <span>{lang === "bn" ? "রাডারে ট্র্যাক করুন" : "Track in Radar"}</span>
                            </button>

                            <button
                              onClick={() => setSelectedBusModal(bus)}
                              className="font-bold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                            >
                              {lang === "bn" ? "স্টপেজ তালিকা" : "Stops"}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-zinc-300 p-6 text-center text-xs text-zinc-500 dark:border-zinc-700 dark:bg-zinc-850">
                      {lang === "bn"
                        ? "এই রুটে কোনো সরাসরি বাস পাওয়া যায়নি। অনুগ্রহ করে নিকটবর্তী অন্য কোনো স্টপের নাম দিয়ে চেষ্টা করুন।"
                        : "No direct buses found for this combination. Try a nearby major stoppage."}
                    </div>
                  )}
                </div>
              )}
            </div>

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
            <div id="fleet-radar-section" className="relative overflow-hidden rounded-3xl border border-blue-500/25 bg-gradient-to-b from-white via-blue-50/20 to-white dark:from-zinc-900 dark:via-zinc-900/95 dark:to-zinc-950 p-5 sm:p-7 shadow-xl shadow-blue-500/5 space-y-6">
              {/* Background Ambient Glows */}
              <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/15" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/10" />

              {/* 1. Header with Live Telemetry Pulse & Quick Actions */}
              <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-zinc-800 pb-5">
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className="relative flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-lg shadow-blue-600/25">
                    <Bus className="h-6 w-6" />
                    <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white dark:border-zinc-900"></span>
                    </span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 text-blue-900 dark:bg-blue-950/80 dark:text-blue-300 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider border border-blue-200 dark:border-blue-800">
                        <Radio className="h-3 w-3 text-blue-600 animate-pulse" />
                        <span>{lang === "bn" ? "লাইভ রাডার ট্র্যাকিং" : "Live Radar Telemetry"}</span>
                      </span>
                      <span className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 px-2 py-0.5 text-[10px] font-black">
                        {lang === "bn" ? "জিপিএস সক্রিয়" : "GPS Synchronized"}
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white mt-1 tracking-tight">
                      {lang === "bn"
                        ? "ঢাকা সিটি বাস বহর লাইভ রাডার (একই রুটের সকল সক্রিয় বাস)"
                        : "Dhaka City Multi-Bus Active Fleet Radar"}
                    </h2>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-2xl leading-relaxed">
                      {lang === "bn"
                        ? "একই কোম্পানীর একাধিক বাস একই রুটের বিভিন্ন পয়েন্টে চলমান থাকে। পছন্দের বাস নির্বাচন করে গাড়ির নম্বর প্লেট, রিয়েল-টাইম গতি, সিগন্যাল ও নিকটবর্তী বাসের আগমনী সময় লাইভ দেখুন।"
                        : "Track all concurrent buses belonging to the same fleet moving across the corridor with verified BRTA plates, real-time speeds, and seat occupancy."}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
                  <button
                    onClick={handleManualFleetRefresh}
                    disabled={isRefreshingFleet}
                    className="inline-flex items-center gap-2 rounded-xl bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 border border-blue-200/80 dark:border-zinc-700 px-3.5 py-2 text-xs font-black shadow-xs hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-zinc-750 transition-all cursor-pointer active:scale-95 disabled:opacity-50"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${isRefreshingFleet ? "animate-spin text-blue-600" : ""}`} />
                    <span>{lang === "bn" ? (isRefreshingFleet ? "সিঙ্ক হচ্ছে..." : "জিপিএস রিফ্রেশ") : (isRefreshingFleet ? "Syncing..." : "GPS Refresh")}</span>
                  </button>
                </div>
              </div>

              {/* 2. Bus Route & Operator Selector with Visual Route Summary */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-black text-zinc-700 dark:text-zinc-200">
                    <Sparkles className="h-3.5 w-3.5 text-blue-500" />
                    <span>{lang === "bn" ? "জনপ্রিয় বাস কোম্পানি নির্বাচন করুন:" : "Select Bus Operator:"}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-zinc-400 font-bold hidden sm:inline">
                      {lang === "bn" ? "সব ২২টি রুট:" : "All 22 routes:"}
                    </span>
                    <select
                      value={selectedFleetRouteId}
                      onChange={(e) => {
                        setSelectedFleetRouteId(e.target.value);
                        setCommuterTargetStop("");
                      }}
                      className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-1.5 text-xs font-black text-zinc-800 dark:text-zinc-200 shadow-2xs focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                    >
                      {DHAKA_DETAILED_BUS_ROUTES.map((r) => (
                        <option key={r.id} value={r.id}>
                          {lang === "bn" ? r.nameBn : r.nameEn} ({r.originBn} ⇋ {r.destinationBn})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Popular Quick Filter Pills */}
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1 pt-0.5">
                  {[
                    { id: "bus-raida", nameBn: "রাইদা", nameEn: "Raida", color: "from-blue-600 to-cyan-600" },
                    { id: "bus-projapoti", nameBn: "প্রজাপতি", nameEn: "Projapoti", color: "from-emerald-600 to-teal-600" },
                    { id: "bus-anabil", nameBn: "অনাবিল সুপার", nameEn: "Anabil", color: "from-violet-600 to-purple-600" },
                    { id: "bus-bikolpo", nameBn: "বিকল্প অটো", nameEn: "Bikolpo", color: "from-amber-600 to-orange-600" },
                    { id: "bus-victor", nameBn: "ভিক্টর ক্লাসিক", nameEn: "Victor", color: "from-rose-600 to-red-600" },
                    { id: "bus-achim", nameBn: "অসীম পরিবহন", nameEn: "Achim", color: "from-indigo-600 to-blue-600" },
                    { id: "bus-thikana", nameBn: "ঠিকানা", nameEn: "Thikana", color: "from-cyan-600 to-blue-600" },
                    { id: "bus-shadhin", nameBn: "স্বাধীন", nameEn: "Shadhin", color: "from-green-600 to-emerald-600" },
                    { id: "bus-labbaik", nameBn: "লাব্বাইক", nameEn: "Labbaik", color: "from-fuchsia-600 to-pink-600" },
                    { id: "bus-akash", nameBn: "আকাশ", nameEn: "Akash", color: "from-sky-600 to-blue-600" },
                  ].map((p) => {
                    const isSelected = selectedFleetRouteId === p.id;
                    return (
                      <button
                        key={p.id}
                        onClick={() => {
                          setSelectedFleetRouteId(p.id);
                          setCommuterTargetStop("");
                        }}
                        className={`group relative rounded-xl px-3.5 py-2 text-xs font-black whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                          isSelected
                            ? "bg-gradient-to-r text-white shadow-md shadow-blue-500/20 scale-[1.02] " + p.color
                            : "bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:border-blue-300 dark:hover:border-zinc-600"
                        }`}
                      >
                        <span>🚌</span>
                        <span>{lang === "bn" ? p.nameBn : p.nameEn}</span>
                        {isSelected && (
                          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Route Highlights Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-zinc-100/80 dark:bg-zinc-800/60 p-3.5 border border-zinc-200/80 dark:border-zinc-800">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="rounded-lg bg-blue-600 text-white px-2.5 py-0.5 text-xs font-black">
                      {lang === "bn" ? currentFleetRoute.nameBn : currentFleetRoute.nameEn}
                    </span>
                    <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1">
                      <span>📍 {currentFleetRoute.originBn}</span>
                      <ArrowRight className="h-3 w-3 text-zinc-400" />
                      <span>📍 {currentFleetRoute.destinationBn}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap text-[11px] font-bold">
                    <span className="rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 px-2.5 py-0.5">
                      🎟️ {currentFleetRoute.fareMinMaxBn}
                    </span>
                    <span className="rounded-full bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 px-2.5 py-0.5">
                      🚌 {currentFleetRoute.serviceTypeBn}
                    </span>
                    {currentFleetRoute.studentHalfPass && (
                      <span className="rounded-full bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300 px-2.5 py-0.5">
                        🎓 {lang === "bn" ? "হাফ পাস কার্যকর" : "Student Half Pass"}
                      </span>
                    )}
                  </div>
                </div>
              </div>


              {/* 4. Smart Commuter Radar (Next Approaching Bus Spotlight) */}
              <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white/80 dark:bg-zinc-850/80 p-5 shadow-xs space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-black text-zinc-900 dark:text-white flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-rose-500" />
                      <span>{lang === "bn" ? "আমার স্টপেজের নিকটতম বাস লাইভ রাডার" : "Find Nearest Approaching Bus to My Stop"}</span>
                    </h3>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {lang === "bn"
                        ? "আপনার বোর্ডিং স্টপেজ নির্বাচন করুন — সিস্টেম তৎক্ষণাৎ আপনার দিকে আসতে থাকা বাসের লাইভ সময় গণনা করবে।"
                        : "Select your stop to get immediate real-time ETA and plate number of the incoming bus."}
                    </p>
                  </div>

                  {/* Stop Selector Dropdown */}
                  <div className="flex items-center gap-2">
                    <select
                      value={commuterTargetStop}
                      onChange={(e) => setCommuterTargetStop(e.target.value)}
                      className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-black text-zinc-900 dark:text-white shadow-2xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                    >
                      <option value="">{lang === "bn" ? "📍 স্টপেজ নির্বাচন করুন..." : "📍 Select Boarding Stop..."}</option>
                      {currentFleetRoute.stopsBn.map((stop, sIdx) => (
                        <option key={sIdx} value={stop}>
                          {stop}
                        </option>
                      ))}
                    </select>
                    {commuterTargetStop && (
                      <button
                        onClick={() => setCommuterTargetStop("")}
                        className="rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 p-2 text-zinc-500 cursor-pointer"
                        title={lang === "bn" ? "রিসেট করুন" : "Reset"}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Popular Stoppages Quick Tap Chips */}
                <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
                  <span className="text-[11px] font-bold text-zinc-400 shrink-0">
                    {lang === "bn" ? "দ্রুত বাছাই:" : "Quick pick:"}
                  </span>
                  {currentFleetRoute.stopsBn.slice(0, 8).map((stop, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCommuterTargetStop(stop)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                        commuterTargetStop === stop
                          ? "bg-rose-500 text-white shadow-xs font-black"
                          : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                      }`}
                    >
                      {stop}
                    </button>
                  ))}
                </div>

                {/* Nearest Bus Spotlight Card */}
                {nearestBusResult ? (
                  <div className="relative overflow-hidden rounded-2xl border-2 border-emerald-500/80 bg-gradient-to-br from-emerald-500/5 via-white to-blue-500/5 dark:from-emerald-950/30 dark:via-zinc-900 dark:to-zinc-900 p-5 shadow-lg shadow-emerald-500/5 space-y-4 animate-in fade-in zoom-in-95">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200/80 dark:border-zinc-800 pb-3">
                      <div className="flex items-center gap-3">
                        {/* BRTA License Plate Styled Badge */}
                        <div className="rounded-xl bg-gradient-to-r from-emerald-800 to-green-900 px-3.5 py-1.5 text-white border-2 border-emerald-300/40 shadow-md">
                          <span className="text-[9px] font-mono tracking-widest text-emerald-300 block uppercase font-bold text-center">
                            BRTA REGISTERED
                          </span>
                          <span className="font-mono text-sm sm:text-base font-black tracking-wider block text-center">
                            {nearestBusResult.nearestBus.regPlateNumber}
                          </span>
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                            <span className="text-xs font-black text-emerald-700 dark:text-emerald-400">
                              {lang === "bn" ? "আপনার সবচেয়ে কাছের সক্রিয় বাস" : "Nearest Incoming Active Bus"}
                            </span>
                          </div>
                          <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 block mt-0.5">
                            {nearestBusResult.nearestBus.busModel} • {nearestBusResult.nearestBus.directionTextBn}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-auto">
                        <div className="rounded-2xl bg-emerald-600 text-white px-3.5 py-2 text-center shadow-md shadow-emerald-600/20">
                          <span className="text-[10px] font-bold block opacity-85">
                            {lang === "bn" ? "পৌঁছানোর আনুমানিক সময়" : "Estimated Arrival"}
                          </span>
                          <span className="text-base sm:text-lg font-black font-mono">
                            {lang === "bn" ? `${nearestBusResult.etaMinutes} মিনিট` : `${nearestBusResult.etaMinutes} mins`}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Telemetry Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-3 border border-zinc-150 dark:border-zinc-800">
                        <span className="text-zinc-400 text-[10px] font-black uppercase block mb-1">
                          {lang === "bn" ? "📍 বর্তমান স্টপ ও দূরত্ব" : "📍 Current Stop & Distance"}
                        </span>
                        <p className="font-black text-zinc-900 dark:text-white text-sm">
                          {nearestBusResult.nearestBus.currentStopNameBn}
                        </p>
                        <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold mt-0.5">
                          {nearestBusResult.stopsAway === 0
                            ? (lang === "bn" ? "⚡ এই স্টপেই আছে!" : "⚡ At this stop now!")
                            : (lang === "bn" ? `${nearestBusResult.stopsAway}টি স্টপ দূরে` : `${nearestBusResult.stopsAway} stops away`)}
                        </p>
                      </div>

                      <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-3 border border-zinc-150 dark:border-zinc-800">
                        <span className="text-zinc-400 text-[10px] font-black uppercase block mb-1">
                          {lang === "bn" ? "🚀 চলমান গতি ও আসন অবস্থা" : "🚀 Speed & Seats"}
                        </span>
                        <p className="font-black text-zinc-900 dark:text-white text-sm">
                          {nearestBusResult.nearestBus.currentSpeedKmH} {lang === "bn" ? "কিমি/ঘণ্টা" : "km/h"}
                        </p>
                        <span className={`inline-block mt-0.5 rounded-full px-2 py-0.5 text-[10px] font-bold border ${nearestBusResult.nearestBus.occupancyColor}`}>
                          💺 {lang === "bn" ? nearestBusResult.nearestBus.occupancyBn : nearestBusResult.nearestBus.occupancyEn}
                        </span>
                      </div>

                      <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-3 border border-zinc-150 dark:border-zinc-800 flex flex-col justify-between">
                        <div>
                          <span className="text-zinc-400 text-[10px] font-black uppercase block mb-1">
                            {lang === "bn" ? "🚦 ট্রাফিক সিগন্যাল" : "🚦 Traffic Signal"}
                          </span>
                          <p className="text-xs font-bold text-zinc-900 dark:text-white">
                            {nearestBusResult.nearestBus.isAtSignal
                              ? `🔴 ${nearestBusResult.nearestBus.signalNameBn} (${nearestBusResult.nearestBus.signalDelayMin} মিনিট জ্যাম)`
                              : (lang === "bn" ? "🟢 ট্রাফিক মুক্ত ও গতিশীল" : "🟢 Clear corridor")}
                          </p>
                        </div>

                        <a
                          href={`tel:${nearestBusResult.nearestBus.driverContact}`}
                          className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 text-xs font-black shadow-xs transition-colors"
                        >
                          <Phone className="h-3 w-3" />
                          <span>{lang === "bn" ? "কন্ডাক্টরের সাথে কথা বলুন" : "Call Conductor"}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 p-6 text-center">
                    <p className="text-xs text-zinc-500 font-bold">
                      💡 {lang === "bn"
                        ? "উপরের তালিকা বা নিচের রুট লাইন থেকে যেকোনো স্টপেজ সিলেক্ট করুন — সবচেয়ে কাছের বাসটি আপনার কাছে কত মিনিটে আসবে তা দেখানো হবে।"
                        : "Select any stoppage above to compute live countdown and locate your nearest approaching bus."}
                    </p>
                  </div>
                )}
              </div>



              {/* 6. Active Fleet Vehicles Grid with Direction Filter Tabs */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200/80 dark:border-zinc-800 pb-3">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                      {lang === "bn" ? "চলমান বাস বহরের তালিকা" : "Active Fleet Vehicles on Road"}
                    </h3>
                    <span className="rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-2.5 py-0.5 text-xs font-mono font-black">
                      {displayedFleetUnits.length} {lang === "bn" ? "টি" : "units"}
                    </span>
                  </div>

                  {/* Segmented Filter Control */}
                  <div className="flex items-center gap-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 p-1 text-xs font-bold border border-zinc-200 dark:border-zinc-700">
                    <button
                      onClick={() => setFleetDirectionFilter("ALL")}
                      className={`rounded-lg px-3 py-1.5 transition-all cursor-pointer ${
                        fleetDirectionFilter === "ALL"
                          ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-700 dark:text-white font-black"
                          : "text-zinc-500 hover:text-zinc-700"
                      }`}
                    >
                      {lang === "bn" ? `সকল (${activeFleetData.totalActiveFleetCount})` : `All (${activeFleetData.totalActiveFleetCount})`}
                    </button>
                    <button
                      onClick={() => setFleetDirectionFilter("UP")}
                      className={`rounded-lg px-3 py-1.5 transition-all cursor-pointer ${
                        fleetDirectionFilter === "UP"
                          ? "bg-emerald-600 text-white shadow-xs font-black"
                          : "text-zinc-500 hover:text-zinc-700"
                      }`}
                    >
                      ⬆️ {lang === "bn" ? `আপ (${activeFleetData.upTripsCount})` : `Up (${activeFleetData.upTripsCount})`}
                    </button>
                    <button
                      onClick={() => setFleetDirectionFilter("DOWN")}
                      className={`rounded-lg px-3 py-1.5 transition-all cursor-pointer ${
                        fleetDirectionFilter === "DOWN"
                          ? "bg-indigo-600 text-white shadow-xs font-black"
                          : "text-zinc-500 hover:text-zinc-700"
                      }`}
                    >
                      ⬇️ {lang === "bn" ? `ডাউন (${activeFleetData.downTripsCount})` : `Down (${activeFleetData.downTripsCount})`}
                    </button>
                  </div>
                </div>

                {/* Fleet Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {displayedFleetUnits.map((unit) => (
                    <div
                      key={unit.unitId}
                      className="group rounded-2xl border border-zinc-200/90 bg-white p-4.5 shadow-xs hover:border-blue-400 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all duration-200 flex flex-col justify-between space-y-3.5"
                    >
                      <div className="space-y-3">
                        {/* Header: BRTA Plate & Trip Direction */}
                        <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-2.5 dark:border-zinc-800">
                          <div>
                            {/* Realistic BRTA Plate */}
                            <span className="inline-block rounded-md bg-emerald-800 px-2.5 py-0.5 font-mono text-xs font-black text-white shadow-2xs border border-emerald-600">
                              🚌 {unit.regPlateNumber}
                            </span>
                            <span className="text-[10px] text-zinc-400 font-bold block mt-1">
                              {unit.busModel}
                            </span>
                          </div>

                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-black border ${
                              unit.direction === "UP"
                                ? "bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800"
                                : "bg-indigo-50 text-indigo-800 border-indigo-300 dark:bg-indigo-950 dark:text-indigo-300 dark:border-indigo-800"
                            }`}
                          >
                            {unit.direction === "UP" ? "⬆️ আপ ট্রিপ" : "⬇️ ডাউন ট্রিপ"}
                          </span>
                        </div>

                        {/* Speedometer Bar & Status */}
                        <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-2.5 space-y-1.5 border border-zinc-150 dark:border-zinc-800">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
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

                          {/* Dynamic Speed Progress Bar */}
                          <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-300"
                              style={{ width: `${Math.min(100, Math.max(10, (unit.currentSpeedKmH / 50) * 100))}%` }}
                            />
                          </div>
                        </div>

                        {/* Location & Next Stop Details */}
                        <div className="text-xs space-y-1.5 text-zinc-600 dark:text-zinc-300">
                          <div className="flex items-start gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-blue-500 shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-zinc-900 dark:text-zinc-100">
                                {lang === "bn" ? "বর্তমান অবস্থান: " : "Current: "}
                              </strong>
                              <span>{unit.currentStopNameBn}</span>
                            </div>
                          </div>

                          <div className="text-[11px] text-zinc-500 dark:text-zinc-400 pl-5">
                            <strong>{lang === "bn" ? "পরবর্তী স্টপ: " : "Next: "}</strong>
                            <span>{unit.nextStopNameBn}</span>
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold ml-1">
                              ({unit.etaNextStopBn})
                            </span>
                          </div>

                          {unit.isAtSignal && (
                            <div className="text-[11px] font-bold text-rose-600 dark:text-rose-400 pl-5 flex items-center gap-1">
                              <span>🚦 {unit.signalNameBn} ({unit.signalDelayMin} মিনিট অপেক্ষা)</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Card Bottom: Occupancy Tag & Phone */}
                      <div className="pt-2.5 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                        <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold border ${unit.occupancyColor}`}>
                          💺 {lang === "bn" ? unit.occupancyBn : unit.occupancyEn}
                        </span>

                        <a
                          href={`tel:${unit.driverContact}`}
                          className="font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 inline-flex items-center gap-1.5 text-xs bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1 rounded-lg border border-blue-200 dark:border-blue-900 transition-colors"
                        >
                          <Phone className="h-3 w-3" />
                          <span>{lang === "bn" ? "হেল্পলাইন" : "Call"}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Highway Coaches & Inter-District Express Buses */}
            <div className="pt-6 border-t border-zinc-200/80 dark:border-zinc-800 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-3 w-3 rounded-full bg-rose-500 animate-ping" />
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                      <span>{lang === "bn" ? "মহাসড়ক ও দূরপাল্লার এক্সপ্রেস কোচ ট্র্যাকার" : "Highway & Long-Route Coach Tracker"}</span>
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 font-bold">
                        {BANGLADESH_LONG_ROUTE_BUSES.length}টি কোম্পানি
                      </span>
                    </h3>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {lang === "bn"
                        ? "চলমান যে কোনো কোচের কার্ডে ক্লিক করুন — বাস ছাড়ার সঠিক সময়সূচি, কোচের ভাড়ার তালিকা ও ঢাকা ও জেলার সব কাউন্টারের ফোন নম্বর দেখতে পাবেন।"
                        : "Click any running bus card to view full departure times, ticket fares by coach type, and counter contact directory."}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 px-3.5 py-1 text-xs font-black">
                    {lang === "bn" ? `প্রদর্শিত: ${filteredLongBuses.length}টি এক্সপ্রেস কোচ` : `Showing: ${filteredLongBuses.length} Coaches`}
                  </span>
                </div>
              </div>

              {/* Highway Coaches Search & Division Filter Bar */}
              <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 p-4 space-y-3 shadow-xs">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="relative w-full md:w-80">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                    <input
                      type="text"
                      value={longRouteSearch}
                      onChange={(e) => setLongRouteSearch(e.target.value)}
                      placeholder={lang === "bn" ? "কোম্পানি বা জেলা খুঁজুন (উদা: হানিফ, শ্যামলী, গ্রিন লাইন, কক্সবাজার, সিলেট)..." : "Search operator or city..."}
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-rose-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                    />
                  </div>

                  {/* Division Pills */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
                    <span className="text-zinc-400 shrink-0 text-[11px]">{lang === "bn" ? "বিভাগ:" : "Division:"}</span>
                    {longRouteDivisions.map((div) => (
                      <button
                        key={div.id}
                        onClick={() => setSelectedDivision(div.id)}
                        className={`rounded-lg px-2.5 py-1 transition-all whitespace-nowrap cursor-pointer text-xs font-bold ${
                          selectedDivision === div.id
                            ? "bg-rose-600 text-white shadow-xs"
                            : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                        }`}
                      >
                        {lang === "bn" ? div.bn : div.en}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* LIVE HIGHWAY BUSES CARD GRID - ALL OPERATORS */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredLongBuses.map((bus) => {
                  const state = getLiveBusStatus(bus.id, false);
                  return (
                    <div
                      key={bus.id}
                      onClick={() => setSelectedLongBusModal(bus)}
                      className="group rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-xs hover:border-blue-400 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between space-y-4 cursor-pointer relative overflow-hidden"
                    >
                      <div className="space-y-3">
                        {/* Header */}
                        <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-2.5 dark:border-zinc-800">
                          <div>
                            <span className={`rounded-xl px-2.5 py-0.5 text-[11px] font-black ${bus.badgeClass}`}>
                              {lang === "bn" ? bus.operatorBn : bus.operatorEn}
                            </span>
                            <h4 className="text-sm font-black text-zinc-900 dark:text-zinc-100 mt-1 group-hover:text-blue-600 transition-colors">
                              {lang === "bn" ? bus.routeBn : bus.routeEn}
                            </h4>
                            <span className="text-[11px] text-zinc-500 font-semibold block mt-0.5">
                              {lang === "bn" ? bus.tagBn : bus.tagEn}
                            </span>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="font-mono text-[10px] text-zinc-400 font-bold block">
                              {state.regNumber}
                            </span>
                            <span className="rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-bold px-2 py-0.5 mt-1 inline-block">
                              ⏱️ {lang === "bn" ? bus.durationHoursBn : bus.durationHoursEn}
                            </span>
                          </div>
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

                        {/* Departure Timing & Fare Quick Highlights */}
                        <div className="rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 p-2.5 text-xs space-y-1.5 border border-blue-100/60 dark:border-blue-900/40">
                          <div className="flex items-start gap-1.5 text-zinc-700 dark:text-zinc-300">
                            <Clock className="h-3.5 w-3.5 text-blue-600 mt-0.5 shrink-0" />
                            <div>
                              <strong className="text-zinc-900 dark:text-zinc-100 text-[11px] block">
                                {lang === "bn" ? "বাস ছাড়ার সময়সূচি:" : "Departure Times:"}
                              </strong>
                              <span className="text-[11px] text-zinc-600 dark:text-zinc-400">
                                {lang === "bn" ? bus.departureScheduleBn : bus.departureScheduleEn}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-1 border-t border-blue-100 dark:border-blue-900/50 text-[11px]">
                            <span className="font-bold text-zinc-600 dark:text-zinc-300 flex items-center gap-1">
                              <Ticket className="h-3 w-3 text-emerald-600" />
                              <span>{lang === "bn" ? "ভাড়ার পরিসর:" : "Fare Range:"}</span>
                            </span>
                            <span className="font-mono font-black text-emerald-700 dark:text-emerald-400">
                              {bus.coachTypes[bus.coachTypes.length - 1]?.fareBn} – {bus.coachTypes[0]?.fareBn}
                            </span>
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

                        {/* Click Hint Bar */}
                        <div className="rounded-xl bg-zinc-100 dark:bg-zinc-800/80 px-2.5 py-1.5 text-center text-[10px] font-bold text-zinc-600 dark:text-zinc-300 group-hover:bg-blue-100 group-hover:text-blue-800 dark:group-hover:bg-blue-950 dark:group-hover:text-blue-300 transition-colors">
                          👆 {lang === "bn" ? "ক্লিক করে সময়সূচি, ভাড়ার তালিকা ও কাউন্টার ফোন নম্বর দেখুন" : "Click to view schedule, fare list & counter phones"}
                        </div>
                      </div>

                      {/* Card Bottom */}
                      <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => setSelectedLongBusModal(bus)}
                          className="font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>{lang === "bn" ? "সময়সূচি ও কাউন্টার ফোন" : "Schedule & Counters"}</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>

                        <a
                          href={bus.onlineBookingUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700 transition-colors shadow-2xs inline-flex items-center gap-1"
                        >
                          <span>{lang === "bn" ? "টিকিট" : "Book"}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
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

                  {/* Bottom Footer: Call Hotline, View Counters & Book Online */}
                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <button
                      onClick={() => setSelectedLongBusModal(bus)}
                      className="font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 inline-flex items-center gap-1 cursor-pointer bg-blue-50 dark:bg-blue-950/60 px-3 py-1.5 rounded-xl border border-blue-200 dark:border-blue-900 transition-colors"
                    >
                      <span>{lang === "bn" ? "সময়সূচি ও কাউন্টার ফোন" : "Schedules & Counters"}</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:${bus.hotline}`}
                        className="inline-flex items-center gap-1.5 font-bold text-zinc-700 hover:text-blue-600 dark:text-zinc-300 px-2 py-1"
                      >
                        <Phone className="h-3.5 w-3.5 text-blue-600" />
                        <span>{bus.hotline}</span>
                      </a>

                      <a
                        href={bus.onlineBookingUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-blue-700 transition-colors"
                      >
                        <span>{lang === "bn" ? "টিকিট" : "Book"}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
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

        {/* ========================================================= */}
        {/* TAB 4: BRIDGE & EXPRESSWAY TOLL PLAZAS LIVE QUEUES & RATES */}
        {/* ========================================================= */}
        {activeTab === "tolls" && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Toll Hero Banner */}
            <div className="rounded-3xl bg-gradient-to-r from-amber-950 via-zinc-900 to-indigo-950 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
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
                    ? "পদ্মা সেতু ও যমুনা সেতু টোল প্লাজায় ইটিসি (ETC FastPass) ও নগদ লেনের লাইভ অপেক্ষার সময় এবং টোল রেট।"
                    : "Live wait times for Padma & Jamuna Bridge toll plazas with ETC FastPass vs Cash lane comparison."}
                </p>

                <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold text-amber-200">
                  <span className="bg-white/10 px-3 py-1 rounded-full">{lang === "bn" ? "✓ পদ্মা ও যমুনা টোল প্লাজা কিউ" : "✓ Padma & Jamuna Toll Queue"}</span>
                  <span className="bg-white/10 px-3 py-1 rounded-full">{lang === "bn" ? "✓ ইটিসি ফাস্টপাস আরএফআইডি লেন" : "✓ ETC FastPass RFID Lanes"}</span>
                  <span className="bg-white/10 px-3 py-1 rounded-full">{lang === "bn" ? "✓ অফিশিয়াল যানবাহনভিত্তিক টোল চার্ট" : "✓ Official Vehicle Toll Rates"}</span>
                </div>
              </div>
            </div>

            {/* Sub-Tabs Switcher */}
            <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
              <button
                onClick={() => setTollSubTab("toll-live")}
                className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
                  tollSubTab === "toll-live"
                    ? "bg-amber-600 text-white shadow-md shadow-amber-600/20"
                    : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
                }`}
              >
                <Radio className="h-4 w-4" />
                <span>{lang === "bn" ? "🔴 লাইভ সেতু টোল প্লাজা কিউ" : "🔴 Live Bridge Toll Plaza Queues"}</span>
              </button>

              <button
                onClick={() => setTollSubTab("rate-chart")}
                className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
                  tollSubTab === "rate-chart"
                    ? "bg-amber-600 text-white shadow-md shadow-amber-600/20"
                    : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
                }`}
              >
                <Coins className="h-4 w-4" />
                <span>{lang === "bn" ? "🌉 অফিশিয়াল টোল চার্ট (পদ্মা, টানেল ও সেতু)" : "🌉 Official Bridge & Tunnel Toll Rates"}</span>
              </button>
            </div>

            {/* Sub-Tab 1: Live Bridge Toll Queues */}
            {tollSubTab === "toll-live" && (
              <div className="space-y-8 animate-in fade-in duration-200">
                {/* Bridge Toll Plazas Live Queues */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                      <Timer className="h-5 w-5 text-amber-600" />
                      <span>{lang === "bn" ? "পদ্মা ও যমুনা সেতু টোল প্লাজা লাইভ কিউ ও অপেক্ষার সময়" : "Padma & Jamuna Bridge Toll Plaza Queues"}</span>
                    </h3>
                    <p className="text-xs text-zinc-500">
                      {lang === "bn"
                        ? "ইটিসি ফাস্টপাস (নন-স্টপ আরএফআইডি) এবং সাধারণ নগদ টাকার লেনের লাইভ চিত্র।"
                        : "ETC FastPass RFID non-stop lanes vs Cash manual receipt lanes wait times."}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {TOLL_PLAZAS_LIVE.map((plaza) => (
                      <div
                        key={plaza.facilityId}
                        className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4 hover:border-amber-400 transition-all"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                          <div>
                            <h4 className="font-black text-base text-zinc-900 dark:text-zinc-100">
                              {plaza.facilityNameBn}
                            </h4>
                            <p className="text-xs text-amber-600 font-semibold mt-0.5">
                              {plaza.tollPlazaSideBn}
                            </p>
                          </div>

                          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 px-3 py-1 text-xs font-bold border border-emerald-200 dark:border-emerald-800 self-start sm:self-auto">
                            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                            <span>{plaza.openLanesCount}/{plaza.totalLanesCount} {lang === "bn" ? "লেন সচল" : "Lanes Open"}</span>
                          </div>
                        </div>

                        {/* Dual Wait Time Comparison */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-900 dark:bg-emerald-950/30 text-center">
                            <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 block">
                              {lang === "bn" ? "ইটিসি (ETC / D-Toll) লেন" : "ETC RFID FastPass"}
                            </span>
                            <strong className="text-2xl font-black text-emerald-700 dark:text-emerald-400 font-mono block mt-0.5">
                              {plaza.etcRfidWaitMinutes} {lang === "bn" ? "মিনিট" : "mins"}
                            </strong>
                            <span className="text-[10px] text-emerald-600">{lang === "bn" ? "নন-স্টপ অটো কাট" : "Non-stop Auto debit"}</span>
                          </div>

                          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-850 text-center">
                            <span className="text-[10px] font-bold text-zinc-500 block">
                              {lang === "bn" ? "সাধারণ ক্যাশ লেন" : "Cash / Manual Lane"}
                            </span>
                            <strong className="text-2xl font-black text-zinc-800 dark:text-zinc-200 font-mono block mt-0.5">
                              ~{plaza.cashWaitMinutes} {lang === "bn" ? "মিনিট" : "mins"}
                            </strong>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "ম্যানুয়াল রসিদ" : "Receipt queue"}</span>
                          </div>
                        </div>

                        <div className="text-xs text-zinc-600 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-800/40 p-3 rounded-2xl">
                          📢 {plaza.trafficConditionBn}
                        </div>

                        <div className="flex items-center justify-between text-xs pt-1 border-t border-zinc-100 dark:border-zinc-800">
                          <span className="text-zinc-400">
                            {lang === "bn" ? `লাইনে আনুমানিক ${plaza.queueLengthVehicles}টি গাড়ি অপেক্ষমাণ` : `~${plaza.queueLengthVehicles} vehicles in queue`}
                          </span>
                          <a
                            href={`tel:${plaza.controlRoomHelpline}`}
                            className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-bold hover:underline"
                          >
                            <Phone className="h-3 w-3" />
                            <span>{lang === "bn" ? `কন্ট্রোল রুম: ${plaza.controlRoomHelpline}` : `Control: ${plaza.controlRoomHelpline}`}</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Sub-Tab 2: Official Toll Rate Chart */}
            {tollSubTab === "rate-chart" && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* Facility Selector Chips */}
                <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                  {bangladeshTollFacilities.map((facility) => {
                    const isSelected = facility.id === activeFacility.id;
                    return (
                      <button
                        key={facility.id}
                        onClick={() => setSelectedFacilityId(facility.id)}
                        className={`whitespace-nowrap px-4 py-2.5 rounded-2xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                          isSelected
                            ? "bg-amber-600 text-white shadow-md shadow-amber-600/20"
                            : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
                        }`}
                      >
                        🌉 {facility.nameBn}
                      </button>
                    );
                  })}
                </div>

                {/* Active Facility Card */}
                <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-5">
                    <div>
                      <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 tracking-wider uppercase">
                        {activeFacility.typeBn} • {lang === "bn" ? `দৈর্ঘ্য ${activeFacility.lengthKm}` : `Length ${activeFacility.lengthKm}`}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 mt-1">
                        {activeFacility.nameBn}
                      </h3>
                      <p className="text-xs text-zinc-500 mt-1">
                        {lang === "bn" ? `সংযোগ: ${activeFacility.connectingRouteBn}` : `Route: ${activeFacility.connectingRouteBn}`}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-amber-50 px-4 py-2 dark:bg-amber-950/50 border border-amber-100 dark:border-amber-900 text-xs self-start">
                      <span className="text-zinc-500 block">{lang === "bn" ? "পরিচালনায়" : "Operated by"}</span>
                      <span className="font-bold text-zinc-800 dark:text-zinc-200">
                        {activeFacility.tollOperatorBn}
                      </span>
                    </div>
                  </div>

                  {/* Rates Table */}
                  <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-zinc-50 dark:bg-zinc-800/60 font-black text-zinc-700 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800">
                        <tr>
                          <th className="py-3 px-4">{lang === "bn" ? "যানবাহনের শ্রেণি" : "Vehicle Class"}</th>
                          <th className="py-3 px-4">{lang === "bn" ? "অফিশিয়াল টোল হার (টাকা)" : "Official Toll Rate (BDT)"}</th>
                          <th className="py-3 px-4">{lang === "bn" ? "বিশেষ নির্দেশনা ও নোট" : "Special Instructions / Notes"}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                        {activeFacility.rates.map((rate, idx) => (
                          <tr key={idx} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30">
                            <td className="py-3 px-4 font-bold text-zinc-900 dark:text-zinc-100">
                              {rate.vehicleTypeBn}
                            </td>
                            <td className="py-3 px-4 font-black text-amber-600 dark:text-amber-400 font-mono text-sm">
                              {typeof rate.rateTk === "number" ? `${rate.rateTk} ৳` : rate.rateTk}
                            </td>
                            <td className="py-3 px-4 text-zinc-500">
                              {rate.noteBn || "—"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Warning & Restrictions */}
                  <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4 dark:border-rose-900 dark:bg-rose-950/20 flex items-start gap-3 text-xs">
                    <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-rose-900 dark:text-rose-300 block font-bold mb-0.5">
                        {lang === "bn" ? "নিষিদ্ধ যানবাহন ও নিরাপত্তা সতর্কতা:" : "Prohibited Vehicles & Safety Notice:"}
                      </strong>
                      <p className="text-rose-800/90 dark:text-rose-400">
                        {activeFacility.prohibitedVehiclesBn}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-7 shadow-2xl dark:bg-zinc-900 dark:border dark:border-zinc-800 space-y-5">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`rounded-xl px-3 py-1 text-xs font-black shadow-xs ${selectedLongBusModal.badgeClass}`}>
                    🛣️ {lang === "bn" ? selectedLongBusModal.operatorBn : selectedLongBusModal.operatorEn}
                  </span>
                  <span className="rounded-full bg-blue-50 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300 text-[11px] font-black px-2.5 py-0.5 border border-blue-200 dark:border-blue-900">
                    {lang === "bn" ? `${selectedLongBusModal.divisionBn} বিভাগ` : `${selectedLongBusModal.divisionEn} Division`}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white">
                  {lang === "bn" ? selectedLongBusModal.routeBn : selectedLongBusModal.routeEn}
                </h3>
                <p className="text-xs text-zinc-500 font-semibold">
                  {lang === "bn" ? selectedLongBusModal.tagBn : selectedLongBusModal.tagEn}
                </p>
              </div>

              <button
                onClick={() => setSelectedLongBusModal(null)}
                className="rounded-full bg-zinc-100 p-2 text-zinc-500 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 cursor-pointer"
                title={lang === "bn" ? "বন্ধ করুন" : "Close"}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Highway Corridor & Trip Duration Info Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-850 p-3.5 border border-zinc-200/60 dark:border-zinc-800 space-y-1">
                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-wider block">
                  🛣️ {lang === "bn" ? "হাইওয়ে রুট ও করিডোর:" : "Highway Route Corridor:"}
                </span>
                <p className="font-bold text-zinc-800 dark:text-zinc-200 text-xs">
                  {lang === "bn" ? selectedLongBusModal.highwayRouteBn : selectedLongBusModal.highwayRouteEn}
                </p>
              </div>

              <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-850 p-3.5 border border-zinc-200/60 dark:border-zinc-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-black text-zinc-400 uppercase tracking-wider block">
                    ⏱️ {lang === "bn" ? "আনুমানিক ভ্রমণ সময়:" : "Estimated Duration:"}
                  </span>
                  <p className="font-black text-emerald-700 dark:text-emerald-400 text-sm mt-0.5">
                    {lang === "bn" ? selectedLongBusModal.durationHoursBn : selectedLongBusModal.durationHoursEn}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-black text-zinc-400 uppercase tracking-wider block">
                    📞 {lang === "bn" ? "জরুরি হটলাইন:" : "Helpline:"}
                  </span>
                  <a
                    href={`tel:${selectedLongBusModal.hotline}`}
                    className="font-mono font-black text-blue-600 hover:text-blue-700 dark:text-blue-400 text-sm mt-0.5 block"
                  >
                    {selectedLongBusModal.hotline}
                  </a>
                </div>
              </div>
            </div>

            {/* 1. DEPARTURE TIMING & SCHEDULE */}
            <div className="rounded-2xl border border-blue-200/80 bg-linear-to-br from-blue-50/70 to-indigo-50/50 p-4 sm:p-5 dark:border-blue-900/60 dark:bg-blue-950/20 space-y-3">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <h4 className="text-sm font-black text-blue-950 dark:text-blue-100">
                  {lang === "bn" ? "🕒 বাস ছাড়ার সময়সূচি (প্রতিদিনের রেগুলার ট্রিপ)" : "🕒 Departure Times & Regular Schedule"}
                </h4>
              </div>

              <div className="rounded-xl bg-white/90 dark:bg-zinc-850/90 p-3.5 border border-blue-100 dark:border-blue-900/50 shadow-2xs">
                <p className="text-sm font-black text-zinc-900 dark:text-white leading-relaxed">
                  {lang === "bn" ? selectedLongBusModal.departureScheduleBn : selectedLongBusModal.departureScheduleEn}
                </p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-2 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>
                    {lang === "bn"
                      ? "কাউন্টার ও জ্যামের কারণে শিডিউল সামান্য পরিবর্তিত হতে পারে। যাত্রার পূর্বে সংশ্লিষ্ট কাউন্টারে ফোন দেওয়ার পরামর্শ দেওয়া হচ্ছে।"
                      : "Schedules may slightly vary based on traffic conditions. Commuters are advised to contact counters prior to departure."}
                  </span>
                </p>
              </div>
            </div>

            {/* 2. COACH TYPES & TICKET FARES */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-black text-zinc-900 dark:text-white flex items-center gap-2">
                  <Ticket className="h-4 w-4 text-emerald-600" />
                  <span>{lang === "bn" ? "🎫 কোচের ধরন ও টিকিট ভাড়ার তালিকা" : "🎫 Coach Types & Ticket Fare Matrix"}</span>
                </h4>
                <span className="text-[11px] text-zinc-400 font-bold">
                  {lang === "bn" ? "সরকারি ভ্যাট ও টোল অন্তর্ভুক্ত" : "Includes Toll & VAT"}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedLongBusModal.coachTypes.map((c, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3.5 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 hover:bg-emerald-50/30 hover:border-emerald-300 dark:border-zinc-800 dark:bg-zinc-850 transition-colors"
                  >
                    <div>
                      <span className="font-black text-zinc-900 dark:text-white text-xs block">
                        {lang === "bn" ? c.typeBn : c.typeEn}
                      </span>
                      <span className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono mt-0.5 block">
                        🚌 {c.vehicleModel}
                      </span>
                    </div>
                    <div className="text-right pl-3 shrink-0">
                      <span className="font-mono font-black text-emerald-700 dark:text-emerald-400 text-sm sm:text-base">
                        {lang === "bn" ? c.fareBn : c.fareEn}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. COUNTER DETAILS & PHONE DIRECTORY */}
            <div className="space-y-4 pt-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-black text-zinc-900 dark:text-white flex items-center gap-2">
                  <Phone className="h-4 w-4 text-rose-600" />
                  <span>{lang === "bn" ? "🏢 কাউন্টার বিবরণ ও সরাসরি কল করার নম্বর" : "🏢 Counter Details & Direct Call Directory"}</span>
                </h4>
                <span className="text-[11px] text-emerald-600 font-bold">
                  {lang === "bn" ? "নম্বরে ক্লিক করে সরাসরি কল দিন" : "Tap number to call directly"}
                </span>
              </div>

              {/* Dhaka Counters */}
              <div className="rounded-2xl border border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-850 p-4 space-y-2.5">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-2 dark:border-zinc-800">
                  <span className="text-xs font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-blue-600" />
                    <span>{lang === "bn" ? "ঢাকার প্রধান কাউন্টারসমূহ:" : "Dhaka City Counters:"}</span>
                  </span>
                  <span className="text-[10px] text-zinc-400 font-bold">
                    {lang === "bn" ? "টিকেট বুকিং ও বাস ছাড়া" : "Boarding & Booking"}
                  </span>
                </div>

                {selectedLongBusModal.detailedCountersDhaka && selectedLongBusModal.detailedCountersDhaka.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedLongBusModal.detailedCountersDhaka.map((cnt, cIdx) => (
                      <div
                        key={cIdx}
                        className="rounded-xl border border-zinc-150 bg-zinc-50/80 p-2.5 dark:border-zinc-800 dark:bg-zinc-900 flex flex-col justify-between space-y-1.5"
                      >
                        <div>
                          <span className="font-bold text-zinc-900 dark:text-white text-xs block">
                            {cnt.counterBn}
                          </span>
                          {cnt.locationBn && (
                            <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block truncate">
                              📍 {cnt.locationBn}
                            </span>
                          )}
                        </div>
                        <a
                          href={`tel:${cnt.phone}`}
                          className="self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-mono font-bold transition-colors shadow-2xs"
                        >
                          <Phone className="h-3 w-3" />
                          <span>{cnt.phone}</span>
                        </a>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <p className="text-xs text-zinc-700 dark:text-zinc-300">
                      {selectedLongBusModal.countersDhaka.join(" • ")}
                    </p>
                    <a
                      href={`tel:${selectedLongBusModal.contactNumber.split(",")[0]}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold font-mono"
                    >
                      <Phone className="h-3 w-3" />
                      <span>{selectedLongBusModal.contactNumber}</span>
                    </a>
                  </div>
                )}
              </div>

              {/* Destination Counters */}
              <div className="rounded-2xl border border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-850 p-4 space-y-2.5">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-2 dark:border-zinc-800">
                  <span className="text-xs font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-rose-600" />
                    <span>{lang === "bn" ? "গন্তব্য ও জেলা শহরের কাউন্টারসমূহ:" : "Destination & Regional Counters:"}</span>
                  </span>
                  <span className="text-[10px] text-zinc-400 font-bold">
                    {lang === "bn" ? selectedLongBusModal.destinationCityBn : selectedLongBusModal.destinationCityEn}
                  </span>
                </div>

                {selectedLongBusModal.detailedCountersDest && selectedLongBusModal.detailedCountersDest.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedLongBusModal.detailedCountersDest.map((cnt, cIdx) => (
                      <div
                        key={cIdx}
                        className="rounded-xl border border-zinc-150 bg-zinc-50/80 p-2.5 dark:border-zinc-800 dark:bg-zinc-900 flex flex-col justify-between space-y-1.5"
                      >
                        <div>
                          <span className="font-bold text-zinc-900 dark:text-white text-xs block">
                            {cnt.counterBn}
                          </span>
                          {cnt.locationBn && (
                            <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block truncate">
                              📍 {cnt.locationBn}
                            </span>
                          )}
                        </div>
                        <a
                          href={`tel:${cnt.phone}`}
                          className="self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-mono font-bold transition-colors shadow-2xs"
                        >
                          <Phone className="h-3 w-3" />
                          <span>{cnt.phone}</span>
                        </a>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <p className="text-xs text-zinc-700 dark:text-zinc-300">
                      {selectedLongBusModal.countersDestination.join(" • ")}
                    </p>
                    <a
                      href={`tel:${selectedLongBusModal.contactNumber.split(",")[0]}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold font-mono"
                    >
                      <Phone className="h-3 w-3" />
                      <span>{selectedLongBusModal.contactNumber}</span>
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Bottom Action Bar */}
            <div className="pt-3 border-t border-zinc-200/80 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <a
                href={`tel:${selectedLongBusModal.hotline}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 font-bold text-rose-600 hover:text-rose-700 dark:text-rose-400 text-xs bg-rose-50 dark:bg-rose-950/60 px-4 py-2.5 rounded-xl border border-rose-200 dark:border-rose-900 transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>{lang === "bn" ? `হটলাইনে সরাসরি কল: ${selectedLongBusModal.hotline}` : `Hotline: ${selectedLongBusModal.hotline}`}</span>
              </a>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  onClick={() => setSelectedLongBusModal(null)}
                  className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 px-4 py-2.5 text-xs font-bold text-zinc-700 dark:text-zinc-200 cursor-pointer"
                >
                  {lang === "bn" ? "বন্ধ করুন" : "Close"}
                </button>

                <a
                  href={selectedLongBusModal.onlineBookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-xs font-bold text-white transition-colors shadow-md inline-flex items-center gap-1.5"
                >
                  <span>{lang === "bn" ? "অনলাইনে টিকিট কাটুন" : "Book Online"}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
