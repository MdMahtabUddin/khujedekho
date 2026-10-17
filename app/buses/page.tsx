// app/buses/page.tsx - Bangladesh Intercity Express Bus Transit & Highway Hub
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  BANGLADESH_LONG_ROUTE_BUSES,
  LongRouteBus,
} from "@/lib/longRouteBusData";
import {
  BANGLADESH_HIGHWAY_CORRIDORS,
  getLiveBusStatus,
} from "@/lib/busLiveTracking";
import { bangladeshTollFacilities } from "@/lib/bridgeTollsData";
import {
  TOLL_PLAZAS_LIVE,
} from "@/lib/expresswayTollLive";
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
  Timer,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

export default function BusRoutesPage() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<"long_route" | "live_tracking" | "tolls" | "terminals_fares">("long_route");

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
      } else if (tab === "live_tracking" || tab === "live" || tab === "tracking") {
        setActiveTab("live_tracking");
      } else if (tab === "terminals" || tab === "fares" || tab === "student_fares") {
        setActiveTab("terminals_fares");
      } else {
        setActiveTab("long_route");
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

  // Intercity Route Filters
  const [longRouteSearch, setLongRouteSearch] = useState("");
  const [selectedDivision, setSelectedDivision] = useState("all");
  const [selectedCoachType, setSelectedCoachType] = useState("all");
  const [selectedLongBusModal, setSelectedLongBusModal] = useState<LongRouteBus | null>(null);

  const longRouteDivisions = [
    { id: "all", bn: "সকল বিভাগ", en: "All Divisions" },
    { id: "চট্টগ্রাম", bn: "চট্টগ্রাম", en: "Chattogram" },
    { id: "সিলেট", bn: "সিলেট", en: "Sylhet" },
    { id: "রাজশাহী", bn: "রাজশাহী", en: "Rajshahi" },
    { id: "খুলনা", bn: "খুলনা", en: "Khulna" },
    { id: "বরিশাল", bn: "বরিশাল", en: "Barishal" },
    { id: "রংপুর", bn: "রংপুর", en: "Rangpur" },
    { id: "ময়মনসিংহ", bn: "ময়মনসিংহ", en: "Mymensingh" },
    { id: "ঢাকা", bn: "ঢাকা", en: "Dhaka" },
  ];

  const coachTypeFilters = [
    { id: "all", bn: "সকল ক্যাটাগরি", en: "All Classes" },
    { id: "sleeper", bn: "স্লিপার কোচ", en: "Sleeper Coach" },
    { id: "multiaxle", bn: "মাল্টি-অ্যাক্সেল স্ক্যানিয়া", en: "Multi-Axle Scania" },
    { id: "ac", bn: "এসি বিজনেস ক্লাস", en: "AC Business" },
    { id: "nonac", bn: "নন-এসি চেয়ার কোচ", en: "Non-AC" },
  ];

  const filteredLongBuses = BANGLADESH_LONG_ROUTE_BUSES.filter((b) => {
    if (selectedDivision !== "all" && b.divisionBn !== selectedDivision) return false;

    if (selectedCoachType !== "all") {
      const coachText = b.coachTypes.map((c) => c.typeBn + " " + c.typeEn + " " + c.vehicleModel).join(" ").toLowerCase();
      if (selectedCoachType === "sleeper" && !coachText.includes("স্লিপার") && !coachText.includes("sleeper")) return false;
      if (selectedCoachType === "multiaxle" && !coachText.includes("মাল্টি-অ্যাক্সেল") && !coachText.includes("scania") && !coachText.includes("multi-axle")) return false;
      if (selectedCoachType === "ac" && !coachText.includes("এসি") && !coachText.includes("ac")) return false;
      if (selectedCoachType === "nonac" && !coachText.includes("নন-এসি") && !coachText.includes("non-ac") && !coachText.includes("চেয়ার")) return false;
    }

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

            {/* Live Clock & Highway Telemetry Status */}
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
                {lang === "bn" ? "হাইওয়ে ট্রানজিট সক্রিয়" : "Highway Transit Active"}
              </span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-500/20">
                <Bus className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight">
                  {lang === "bn" ? "বাংলাদেশ দূরপাল্লার বাস ও এক্সপ্রেসওয়ে হাব" : "Bangladesh Intercity Express Bus & Toll Hub"}
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                  {lang === "bn"
                    ? "সকল বিভাগের দূরপাল্লার বাস, লাইভ হাইওয়ে ট্র্যাকিং, কাউন্টার ফোন নম্বর ও পদ্মা-যমুনা সেতু টোল প্লাজা।"
                    : "Inter-district express coaches, highway live tracking, terminal counters directory & bridge toll queues."}
                </p>
              </div>
            </div>

            {/* 4 PRIMARY NAVIGATION TABS (NO LOCAL BUSES) */}
            <div className="flex items-center gap-1 rounded-2xl bg-zinc-100 dark:bg-zinc-800 p-1 overflow-x-auto scrollbar-none border border-zinc-200 dark:border-zinc-700">
              <button
                onClick={() => setActiveTab("long_route")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === "long_route"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <span>🛣️ {lang === "bn" ? "দূরপাল্লার সকল বাস ও রুট" : "Intercity Buses & Routes"}</span>
              </button>

              <button
                onClick={() => setActiveTab("live_tracking")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === "live_tracking"
                    ? "bg-rose-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <Radio className="h-3.5 w-3.5 animate-pulse" />
                <span>{lang === "bn" ? "🔴 হাইওয়ে বাস লাইভ ট্র্যাকিং" : "🔴 Highway Live Radar"}</span>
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
                <span>🌉 {lang === "bn" ? "সেতু ও এক্সপ্রেসওয়ে টোল" : "Bridge & Expressway Tolls"}</span>
              </button>

              <button
                onClick={() => setActiveTab("terminals_fares")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === "terminals_fares"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <Building className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "টার্মিনাল ও বিআরটিএ চার্ট" : "Terminals & BRTA Fares"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ========================================================= */}
        {/* TAB 1: ALL INTERCITY BUSES & ROUTES DIRECTORY */}
        {/* ========================================================= */}
        {activeTab === "long_route" && (
          <div className="space-y-6">
            {/* National Intercity Bus Banner */}
            <div className="rounded-3xl bg-linear-to-r from-indigo-950 via-slate-900 to-blue-950 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
              <div className="relative z-10 max-w-3xl space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-indigo-200 backdrop-blur-md">
                  <Sparkles className="h-4 w-4 text-indigo-300" />
                  <span>{lang === "bn" ? "জাতীয় দূরপাল্লার হাইওয়ে নেটওয়ার্ক" : "National Highway Bus Transit Network"}</span>
                </div>

                <h2 className="text-xl sm:text-3xl font-black tracking-tight">
                  {lang === "bn" ? "বাংলাদেশের সকল জেলা ও মহাসড়কের দূরপাল্লার কোচ" : "Intercity Express Coaches Across Bangladesh"}
                </h2>

                <p className="text-xs sm:text-sm text-indigo-100/90 leading-relaxed">
                  {lang === "bn"
                    ? "গ্রিন লাইন, হানিফ, সোহাগ, শ্যামলী, সেন্টমার্টিন ও দেশ ট্রাভেলস সহ সকল অপারেটরের স্লিপার ও এসি বাস, কাউন্টারের সরাসরি নম্বর, ছাড়ার সময়সূচি এবং অনলাইন টিকিট লিংক।"
                    : "Comprehensive directory of AC Sleeper, Scania Multi-Axle and Non-AC coaches with direct counter phone numbers, departure times and online booking."}
                </p>

                <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold text-indigo-200">
                  <span className="bg-white/10 px-3 py-1 rounded-full">{lang === "bn" ? `✓ ${BANGLADESH_LONG_ROUTE_BUSES.length}টি প্রধান দূরপাল্লার অপারেটর` : `✓ ${BANGLADESH_LONG_ROUTE_BUSES.length} Major Operators`}</span>
                  <span className="bg-white/10 px-3 py-1 rounded-full">{lang === "bn" ? "✓ ৮টি বিভাগের সংযোগ রুট" : "✓ 8 Divisional Routes"}</span>
                  <span className="bg-white/10 px-3 py-1 rounded-full">{lang === "bn" ? "✓ শতভাগ সরাসরি কাউন্টার হেল্পলাইন" : "✓ 100% Direct Counter Helplines"}</span>
                </div>
              </div>
            </div>

            {/* Search & Comprehensive Filters */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Search Field */}
                <div className="relative w-full lg:w-96">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                  <input
                    type="text"
                    value={longRouteSearch}
                    onChange={(e) => setLongRouteSearch(e.target.value)}
                    placeholder={lang === "bn" ? "অপারেটর, শহর বা কাউন্টার খুঁজুন (উদা: হানিফ, কক্সবাজার, সিলেট)..." : "Search operator, city, or counter..."}
                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  />
                  {longRouteSearch && (
                    <button
                      onClick={() => setLongRouteSearch("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Division Filter Buttons */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
                  <span className="text-zinc-400 shrink-0 text-[11px]">{lang === "bn" ? "বিভাগ:" : "Division:"}</span>
                  {longRouteDivisions.map((div) => (
                    <button
                      key={div.id}
                      onClick={() => setSelectedDivision(div.id)}
                      className={`rounded-xl px-3 py-1.5 transition-all whitespace-nowrap cursor-pointer ${
                        selectedDivision === div.id
                          ? "bg-indigo-600 text-white shadow-xs font-black"
                          : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                      }`}
                    >
                      {lang === "bn" ? div.bn : div.en}
                    </button>
                  ))}
                </div>
              </div>

              {/* Coach Type Filter Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-zinc-100 dark:border-zinc-800 scrollbar-none text-xs">
                <span className="text-zinc-400 shrink-0 text-[11px] font-bold">{lang === "bn" ? "কোচের ধরন:" : "Coach Type:"}</span>
                {coachTypeFilters.map((cType) => (
                  <button
                    key={cType.id}
                    onClick={() => setSelectedCoachType(cType.id)}
                    className={`rounded-lg px-2.5 py-1 transition-all whitespace-nowrap cursor-pointer text-[11px] font-bold ${
                      selectedCoachType === cType.id
                        ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                        : "bg-zinc-50 border border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-850 dark:text-zinc-400"
                    }`}
                  >
                    {lang === "bn" ? cType.bn : cType.en}
                  </button>
                ))}
                {(selectedDivision !== "all" || selectedCoachType !== "all" || longRouteSearch) && (
                  <button
                    onClick={() => {
                      setSelectedDivision("all");
                      setSelectedCoachType("all");
                      setLongRouteSearch("");
                    }}
                    className="text-xs font-bold text-rose-600 hover:underline ml-2 whitespace-nowrap cursor-pointer"
                  >
                    {lang === "bn" ? "রিসেট ✕" : "Reset ✕"}
                  </button>
                )}
              </div>
            </div>

            {/* Results Count Bar */}
            <div className="flex items-center justify-between text-xs font-bold text-zinc-500">
              <span>
                {lang === "bn"
                  ? `মোট ${filteredLongBuses.length}টি দূরপাল্লার বাস রুট পাওয়া গেছে`
                  : `Showing ${filteredLongBuses.length} Intercity Bus Routes`}
              </span>
              <span className="hidden sm:inline text-zinc-400">
                {lang === "bn" ? "কাউন্টারের নম্বর দেখতে যেকোনো বাসের কার্ডে ক্লিক করুন" : "Click any card for full counters directory"}
              </span>
            </div>

            {/* Long Route Buses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredLongBuses.map((bus) => (
                <div
                  key={bus.id}
                  onClick={() => setSelectedLongBusModal(bus)}
                  className="group rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs hover:border-indigo-400 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between space-y-4 cursor-pointer relative overflow-hidden"
                >
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`rounded-xl px-3 py-1 text-xs font-black shadow-xs ${bus.badgeClass}`}>
                            🛣️ {lang === "bn" ? bus.operatorBn : bus.operatorEn}
                          </span>
                          <span className="text-[10px] text-zinc-400 font-bold">
                            {lang === "bn" ? `${bus.divisionBn} বিভাগ` : `${bus.divisionEn} Division`}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100 mt-1.5 leading-snug">
                          {lang === "bn" ? bus.routeBn : bus.routeEn}
                        </h3>
                        <span className="text-[11px] text-zinc-500 font-semibold block mt-0.5">
                          {lang === "bn" ? bus.tagBn : bus.tagEn}
                        </span>
                      </div>

                      <span className="rounded-full bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-black px-2.5 py-1 border border-emerald-200 dark:border-emerald-800 shrink-0">
                        ⏱️ {lang === "bn" ? bus.durationHoursBn : bus.durationHoursEn}
                      </span>
                    </div>

                    {/* From / To Direction Row */}
                    <div className="flex items-center justify-between text-xs font-black text-zinc-900 dark:text-white bg-zinc-50 dark:bg-zinc-800/60 p-2.5 rounded-2xl">
                      <span className="text-indigo-700 dark:text-indigo-300">
                        🟢 {bus.originCityBn}
                      </span>
                      <ArrowRight className="h-4 w-4 text-zinc-400" />
                      <span className="text-rose-700 dark:text-rose-300">
                        🔴 {bus.destinationCityBn}
                      </span>
                    </div>

                    {/* Highway Route */}
                    <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-700 dark:text-zinc-300">
                      <strong>{lang === "bn" ? "মহাসড়ক করিডোর: " : "Corridor: "}</strong>
                      <span className="text-zinc-600 dark:text-zinc-400">
                        {lang === "bn" ? bus.highwayRouteBn : bus.highwayRouteEn}
                      </span>
                    </div>

                    {/* Coach Types & Ticket Fares */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-black uppercase text-zinc-400 block">
                        🎫 {lang === "bn" ? "কোচের ধরন ও টিকিট ভাড়া:" : "Coach Types & Fares:"}
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {bus.coachTypes.slice(0, 4).map((c, cIdx) => (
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

                    {/* Counters Summary */}
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 pt-1">
                      <p className="line-clamp-1">
                        <strong>{lang === "bn" ? "কাউন্টার: " : "Counters: "}</strong>
                        {bus.countersDhaka.slice(0, 3).join(", ")} ও {bus.countersDestination.slice(0, 2).join(", ")}
                      </p>
                    </div>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => setSelectedLongBusModal(bus)}
                      className="font-black text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>{lang === "bn" ? "সময়সূচি ও কাউন্টার" : "Schedules & Counters"}</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:${bus.hotline}`}
                        className="rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-750 text-zinc-700 dark:text-zinc-300 px-2.5 py-1.5 text-xs font-bold transition-colors inline-flex items-center gap-1"
                        title={lang === "bn" ? "হটলাইনে কল করুন" : "Call Hotline"}
                      >
                        <Phone className="h-3.5 w-3.5 text-indigo-600" />
                        <span>{bus.hotline}</span>
                      </a>

                      <a
                        href={bus.onlineBookingUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 text-xs font-bold text-white transition-colors shadow-2xs inline-flex items-center gap-1"
                      >
                        <span>{lang === "bn" ? "টিকিট" : "Book"}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredLongBuses.length === 0 && (
              <div className="rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-700 p-12 text-center space-y-3">
                <Bus className="h-10 w-10 text-zinc-400 mx-auto" />
                <h3 className="text-base font-black text-zinc-700 dark:text-zinc-300">
                  {lang === "bn" ? "কোনো দূরপাল্লার বাস পাওয়া যায়নি" : "No Intercity Buses Found"}
                </h3>
                <p className="text-xs text-zinc-500">
                  {lang === "bn" ? "অনুগ্রহ করে অন্য কোনো অপারেটর, জেলা বা ফিল্টার দিয়ে চেষ্টা করুন।" : "Try searching by another district or operator name."}
                </p>
                <button
                  onClick={() => {
                    setSelectedDivision("all");
                    setSelectedCoachType("all");
                    setLongRouteSearch("");
                  }}
                  className="rounded-xl bg-indigo-600 text-white px-4 py-2 text-xs font-bold shadow-xs hover:bg-indigo-700"
                >
                  {lang === "bn" ? "সকল বাস দেখুন" : "View All Buses"}
                </button>
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: LIVE HIGHWAY BUS TRACKING RADAR & CORRIDORS */}
        {/* ========================================================= */}
        {activeTab === "live_tracking" && (
          <div className="space-y-6">
            {/* Live Highway Corridor Speed Index Banner */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <Gauge className="h-5 w-5 text-emerald-600" />
                  <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
                    {lang === "bn" ? "জাতীয় মহাসড়ক করিডোর লাইভ গতি ও অবস্থা" : "National Highway Corridor Speeds & Status"}
                  </h2>
                </div>
                <span className="text-xs text-zinc-500 font-bold">
                  {lang === "bn" ? "মহাসড়ক নজরদারি ও লাইভ ট্র্যাকিং সক্রিয়" : "Live highway telemetry active"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {BANGLADESH_HIGHWAY_CORRIDORS.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-2xl border border-zinc-150 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-850 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase truncate">
                          {lang === "bn" ? c.nameBn : c.nameEn}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[9px] font-black shrink-0 ${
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

            {/* Highway Coaches Live Telemetry Cards */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200/80 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-3 w-3 rounded-full bg-rose-500 animate-ping" />
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                      <span>{lang === "bn" ? "মহাসড়কে চলমান দূরপাল্লার এক্সপ্রেস বাস রাডার" : "Highway Express Buses Live Telemetry"}</span>
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 font-bold">
                        {BANGLADESH_LONG_ROUTE_BUSES.length}টি বাস সক্রিয়
                      </span>
                    </h3>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {lang === "bn"
                        ? "মহাসড়কে চলমান প্রতিটি কোচের বর্তমান গতি, মধ্যবর্তী বিরতি পয়েন্ট ও আনুমানিক পৌঁছানোর সময় লাইভ আপডেট।"
                        : "Real-time highway speed, midway food village break points and destination arrival countdown."}
                    </p>
                  </div>
                </div>

                {/* Division Pill filter in Radar */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
                  {longRouteDivisions.slice(0, 6).map((div) => (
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

              {/* Highway Radar Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredLongBuses.map((bus) => {
                  const state = getLiveBusStatus(bus.id, false);
                  return (
                    <div
                      key={bus.id}
                      onClick={() => setSelectedLongBusModal(bus)}
                      className="group rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-xs hover:border-rose-400 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between space-y-4 cursor-pointer relative overflow-hidden"
                    >
                      <div className="space-y-3">
                        {/* Header */}
                        <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-2.5 dark:border-zinc-800">
                          <div>
                            <span className={`rounded-xl px-2.5 py-0.5 text-xs font-black shadow-xs ${bus.badgeClass}`}>
                              🚌 {lang === "bn" ? bus.operatorBn : bus.operatorEn}
                            </span>
                            <span className="text-[10px] text-zinc-400 font-bold block mt-1 font-mono">
                              {state.regNumber}
                            </span>
                          </div>

                          <span className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 px-2 py-0.5 text-[10px] font-black">
                            {lang === "bn" ? state.statusBadgeBn : state.statusBadgeEn}
                          </span>
                        </div>

                        {/* Origin to Destination */}
                        <div className="flex items-center justify-between text-xs font-black text-zinc-900 dark:text-white bg-zinc-50 dark:bg-zinc-800/60 p-2.5 rounded-2xl">
                          <span className="text-indigo-700 dark:text-indigo-300">
                            🟢 {bus.originCityBn}
                          </span>
                          <ArrowRight className="h-4 w-4 text-zinc-400" />
                          <span className="text-rose-700 dark:text-rose-300">
                            🔴 {bus.destinationCityBn}
                          </span>
                        </div>

                        {/* Speedometer Bar */}
                        <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 space-y-1.5 border border-zinc-150 dark:border-zinc-800">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                              <Gauge className="h-3.5 w-3.5 text-rose-600" />
                              <span>{lang === "bn" ? "মহাসড়ক গতি:" : "Highway Speed:"}</span>
                              <strong className="font-mono text-zinc-900 dark:text-white">
                                {state.currentSpeedKmH} {lang === "bn" ? "কিমি/ঘণ্টা" : "km/h"}
                              </strong>
                            </span>

                            <span className="font-mono text-[10px] font-black text-rose-700 dark:text-rose-400">
                              {state.progressPercent}% সম্পন্ন
                            </span>
                          </div>

                          {/* Progress Bar */}
                          <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-rose-500 to-emerald-500 transition-all duration-300"
                              style={{ width: `${state.progressPercent}%` }}
                            />
                          </div>
                        </div>

                        {/* Current Location & Next Rest Stop */}
                        <div className="text-xs space-y-1.5 text-zinc-600 dark:text-zinc-300">
                          <div className="flex items-start gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-rose-500 shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-zinc-900 dark:text-zinc-100">
                                {lang === "bn" ? "বর্তমান অবস্থান: " : "Current Location: "}
                              </strong>
                              <span>{lang === "bn" ? state.currentLocationBn : state.currentLocationEn}</span>
                            </div>
                          </div>

                          <div className="text-[11px] text-zinc-500 dark:text-zinc-400 pl-5">
                            <strong>{lang === "bn" ? "পরবর্তী বিরতি / পয়েন্ট: " : "Next Stop: "}</strong>
                            <span>{lang === "bn" ? state.nextStopBn : state.nextStopEn}</span>
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold ml-1">
                              ({lang === "bn" ? state.etaNextStopBn : state.etaNextStopEn})
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Card Bottom */}
                      <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => setSelectedLongBusModal(bus)}
                          className="font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>{lang === "bn" ? "সময়সূচি ও কাউন্টার" : "Schedule & Counters"}</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>

                        <a
                          href={bus.onlineBookingUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700 transition-colors shadow-2xs inline-flex items-center gap-1"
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
        {/* TAB 3: BRIDGE & EXPRESSWAY TOLL PLAZAS LIVE QUEUES & RATES */}
        {/* ========================================================= */}
        {activeTab === "tolls" && (
          <div className="space-y-8 animate-in fade-in duration-200">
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

        {/* ========================================================= */}
        {/* TAB 4: CENTRAL TERMINALS & INTERCITY BRTA FARE DIRECTORY */}
        {/* ========================================================= */}
        {activeTab === "terminals_fares" && (
          <div className="space-y-6 max-w-5xl mx-auto">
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

              {/* Private AC Coach Hubs */}
              <div className="rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 p-4 border border-indigo-100 dark:border-indigo-900/50 space-y-2">
                <span className="font-black text-indigo-950 dark:text-indigo-200 text-xs block">
                  🏢 {lang === "bn" ? "ব্যক্তিগত এসি ও বিজনেস ক্লাস কোচের কেন্দ্রীয় জোন:" : "Private AC & Business Class Coach Hubs:"}
                </span>
                <p className="text-xs text-indigo-800/80 dark:text-indigo-300 leading-relaxed">
                  {lang === "bn"
                    ? "গ্রিন লাইন, সোহাগ, দেশ ট্রাভেলস, শ্যামলী ও সেন্টমার্টিনের প্রিমিয়াম স্লিপার ও স্ক্যানিয়া বাসগুলোর কেন্দ্রীয় কাউন্টার পান্থপথ, আরামবাগ ও রাজারবাগে অবস্থিত।"
                    : "Premium AC sleeper and Scania coaches major head offices are located at Panthapath, Arambagh and Rajarbagh."}
                </p>
              </div>
            </div>

            {/* BRTA Official Per KM Fare Chart for Intercity */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
              <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <FileText className="h-5 w-5 text-indigo-600" />
                <span>{lang === "bn" ? "বিআরটিএ দূরপাল্লার বাস ভাড়া ও নীতিমালা" : "BRTA Official Intercity Fare Chart"}</span>
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/60 text-zinc-600 dark:text-zinc-300">
                      <th className="p-3 font-bold">{lang === "bn" ? "কোচের ধরন" : "Service Type"}</th>
                      <th className="p-3 font-bold">{lang === "bn" ? "প্রতি কিমি সরকারি ভাড়া" : "Per KM Official Rate"}</th>
                      <th className="p-3 font-bold">{lang === "bn" ? "সর্বনিম্ন ভাড়া" : "Min Fare"}</th>
                      <th className="p-3 font-bold">{lang === "bn" ? "টোল ও অতিরিক্ত সুবিধা" : "Tolls & Amenities"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 text-zinc-700 dark:text-zinc-300">
                    <tr>
                      <td className="p-3 font-bold">{lang === "bn" ? "দূরপাল্লার নন-এসি চেয়ার কোচ" : "Inter-District Non-AC"}</td>
                      <td className="p-3 font-mono font-bold text-emerald-600">২.১৫ ৳ / কিমি</td>
                      <td className="p-3 font-mono font-bold">৫০ ৳</td>
                      <td className="p-3 text-[11px] text-zinc-500">{lang === "bn" ? "মহাসড়ক ও সেতু টোল অন্তর্ভুক্ত" : "Highway and bridge tolls included"}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">{lang === "bn" ? "দূরপাল্লার এসি ইকোনমি / বিজনেস" : "Inter-District AC Business"}</td>
                      <td className="p-3 font-mono font-bold text-indigo-600">৩.৫০ – ৪.৫০ ৳ / কিমি</td>
                      <td className="p-3 font-mono font-bold">৫০০ ৳</td>
                      <td className="p-3 text-[11px] text-zinc-500">{lang === "bn" ? "হুন্দাই ও স্ক্যানিয়া মাল্টি-অ্যাক্সেল" : "Hyundai & Scania Multi-Axle"}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">{lang === "bn" ? "লাক্সারি এসি স্লিপার ক্লাস (ডাবল ডেকার)" : "Luxury AC Sleeper Class"}</td>
                      <td className="p-3 font-mono font-bold text-purple-600">৫.০০ – ৬.৫০ ৳ / কিমি</td>
                      <td className="p-3 font-mono font-bold">১,২০০ ৳</td>
                      <td className="p-3 text-[11px] text-zinc-500">{lang === "bn" ? "পূর্ণাঙ্গ বেড, চার্জিং পোর্ট ও ওয়াইফাই" : "Full sleeper bed, USB charging & WiFi"}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Helplines */}
              <div className="rounded-2xl border border-zinc-150 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-850 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <span className="font-bold text-zinc-800 dark:text-zinc-200 block">
                    {lang === "bn" ? "অতিরিক্ত ভাড়া বা অনিয়ম সংক্রান্ত বিআরটিএ অভিযোগ হেল্পলাইন:" : "BRTA Fare Discrepancy & Complaint Line:"}
                  </span>
                  <span className="text-[11px] text-zinc-500">
                    {lang === "bn" ? "টিকিট ও বাসের নম্বর সহ সরাসরি ফোন দিন" : "Provide ticket & bus registration number"}
                  </span>
                </div>
                <div className="flex items-center gap-3 font-mono font-bold">
                  <a href="tel:16107" className="text-emerald-700 dark:text-emerald-400 hover:underline">
                    📞 বিআরটিএ: ১৬১০৭
                  </a>
                  <a href="tel:999" className="text-rose-700 dark:text-rose-400 hover:underline">
                    🚨 জরুরি: ৯৯৯
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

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
                  <span className="rounded-full bg-indigo-50 text-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-300 text-[11px] font-black px-2.5 py-0.5 border border-indigo-200 dark:border-indigo-900">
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
                  🛣️ {lang === "bn" ? "মহাসড়ক রুট ও করিডোর:" : "Highway Route Corridor:"}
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
                    className="font-mono font-black text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 text-sm mt-0.5 block"
                  >
                    {selectedLongBusModal.hotline}
                  </a>
                </div>
              </div>
            </div>

            {/* 1. DEPARTURE TIMING & SCHEDULE */}
            <div className="rounded-2xl border border-indigo-200/80 bg-linear-to-br from-indigo-50/70 to-blue-50/50 p-4 sm:p-5 dark:border-indigo-900/60 dark:bg-indigo-950/20 space-y-3">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                <h4 className="text-sm font-black text-indigo-950 dark:text-indigo-100">
                  {lang === "bn" ? "🕒 বাস ছাড়ার সময়সূচি (প্রতিদিনের নিয়মিত ট্রিপ)" : "🕒 Departure Times & Regular Schedule"}
                </h4>
              </div>

              <div className="rounded-xl bg-white/90 dark:bg-zinc-850/90 p-3.5 border border-indigo-100 dark:border-indigo-900/50 shadow-2xs">
                <p className="text-sm font-black text-zinc-900 dark:text-white leading-relaxed">
                  {lang === "bn" ? selectedLongBusModal.departureScheduleBn : selectedLongBusModal.departureScheduleEn}
                </p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-2 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>
                    {lang === "bn"
                      ? "কাউন্টার ও মহাসড়কের যানজটের কারণে শিডিউল সামান্য পরিবর্তিত হতে পারে। যাত্রার পূর্বে সংশ্লিষ্ট কাউন্টারে ফোন দেওয়ার পরামর্শ দেওয়া হচ্ছে।"
                      : "Schedules may slightly vary based on highway conditions. Commuters are advised to contact counters prior to departure."}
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
                    <MapPin className="h-3.5 w-3.5 text-indigo-600" />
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
                  className="rounded-xl bg-indigo-600 hover:bg-indigo-700 px-5 py-2.5 text-xs font-bold text-white transition-colors shadow-md inline-flex items-center gap-1.5"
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
