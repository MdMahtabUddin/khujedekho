// app/launches/page.tsx - Ultra-Premium Animated Bangladesh Waterways & Real-Time Launch Tracking Engine
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { launchRoutesData, sadarghatTerminalTips } from "@/lib/bangladeshWaterwaysData";
import {
  BIWTC_FERRY_GHATS,
  BMD_RIVER_WARNING,
  FerryGhatLiveStatus,
} from "@/lib/ferryWaterwaysLive";
import {
  getAllLiveLaunches,
  getLiveLaunchStatus,
  DynamicLaunchTracking,
  BANGLADESH_LAUNCH_DATABASE,
} from "@/lib/launchLiveTracking";
import {
  Ship,
  Anchor,
  Clock,
  ArrowLeft,
  Search,
  Phone,
  ShieldCheck,
  AlertCircle,
  ExternalLink,
  LifeBuoy,
  Radio,
  Truck,
  Car,
  Bus,
  Gauge,
  Compass,
  AlertTriangle,
  X,
  ChevronRight,
  Waves,
  Sparkles,
  MapPin,
  Calendar,
  CheckCircle2,
} from "lucide-react";

export default function LaunchSchedulePage() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<"live-tracking" | "launches-all" | "ferry-live" | "weather-warning">("live-tracking");
  const [selectedRouteFilter, setSelectedRouteFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedLaunchModal, setSelectedLaunchModal] = useState<DynamicLaunchTracking | null>(null);

  // Live BST Clock
  const [currentTimeStr, setCurrentTimeStr] = useState("");
  const [liveLaunches, setLiveLaunches] = useState<DynamicLaunchTracking[]>([]);

  useEffect(() => {
    const updateTimeAndLaunches = () => {
      const now = new Date();
      // BST UTC+6
      const bst = new Date(now.getTime() + 6 * 60 * 60 * 1000);
      const hours = bst.getUTCHours();
      const mins = bst.getUTCMinutes();
      const secs = bst.getUTCSeconds();
      const ampm = hours >= 12 ? "PM" : "AM";
      const h12 = hours % 12 || 12;
      const pad = (n: number) => (n < 10 ? "0" + n : n);
      setCurrentTimeStr(`${h12}:${pad(mins)}:${pad(secs)} ${ampm} (BST)`);
      setLiveLaunches(getAllLiveLaunches());
    };

    updateTimeAndLaunches();
    const interval = setInterval(updateTimeAndLaunches, 1000);
    return () => clearInterval(interval);
  }, []);

  // Filter launches
  const filteredLiveLaunches = liveLaunches.filter((l) => {
    if (selectedRouteFilter !== "all") {
      if (selectedRouteFilter === "barishal" && !l.routeBn.includes("বরিশাল") && !l.routeEn.includes("Barishal")) return false;
      if (selectedRouteFilter === "chandpur" && !l.routeBn.includes("চাঁদপুর") && !l.routeEn.includes("Chandpur")) return false;
      if (selectedRouteFilter === "bhola" && !l.routeBn.includes("ভোলা") && !l.routeEn.includes("Bhola")) return false;
      if (selectedRouteFilter === "patuakhali" && !l.routeBn.includes("পটুয়াখালী") && !l.routeEn.includes("Patuakhali")) return false;
      if (selectedRouteFilter === "coastal" && !l.routeBn.includes("হাতিয়া") && !l.routeBn.includes("মনপুরা") && !l.routeEn.includes("Hatiya") && !l.routeEn.includes("Monpura")) return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        l.vesselNameBn.toLowerCase().includes(q) ||
        l.vesselNameEn.toLowerCase().includes(q) ||
        l.routeBn.toLowerCase().includes(q) ||
        l.routeEn.toLowerCase().includes(q) ||
        l.destinationBn.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-24 font-sans">
      {/* 1. TOP HEADER & LIVE RADAR BANNER */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 shadow-2xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-cyan-700 dark:text-zinc-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
            </Link>

            {/* Live Clock & Radar Status */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span className="text-[11px] font-mono font-bold text-cyan-700 dark:text-cyan-400">
                {currentTimeStr}
              </span>
              <span className="text-zinc-300 dark:text-zinc-700">•</span>
              <span className="rounded-full bg-cyan-100 text-cyan-800 dark:bg-cyan-950/80 dark:text-cyan-300 px-2.5 py-0.5 text-[10px] font-black uppercase">
                {lang === "bn" ? "নৌপথ লাইভ জিপিএস সক্রিয়" : "River GPS Tracking Active"}
              </span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-600 text-white shadow-md shadow-cyan-500/20">
                <Ship className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "বাংলাদেশ নৌপরিবহন ও লাইভ লঞ্চ ট্র্যাকার" : "Bangladesh Waterways & Live Launch Tracker"}
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                  {lang === "bn"
                    ? "সদরঘাট থেকে পদ্মা, মেঘনা ও কীর্তনখোলা নদীতে চলমান সব লঞ্চের রিয়েল-টাইম গতি, অবস্থান এবং ফেরিঘাট লাইভ কিউ।"
                    : "Real-time nautical tracking of all launches across Meghna, Padma, & Kirtankhola, plus BIWTC ferry queues."}
                </p>
              </div>
            </div>

            {/* 4 PRIMARY TABS */}
            <div className="flex items-center gap-1 rounded-2xl bg-zinc-100 dark:bg-zinc-800 p-1 overflow-x-auto scrollbar-none border border-zinc-200 dark:border-zinc-700">
              <button
                onClick={() => setActiveTab("live-tracking")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap ${
                  activeTab === "live-tracking"
                    ? "bg-cyan-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <Radio className="h-3.5 w-3.5 animate-pulse" />
                <span>{lang === "bn" ? "🔴 লাইভ লঞ্চ ট্র্যাকিং" : "🔴 Live Launch Radar"}</span>
              </button>

              <button
                onClick={() => setActiveTab("launches-all")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap ${
                  activeTab === "launches-all"
                    ? "bg-cyan-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <span>🚢 {lang === "bn" ? "সকল লঞ্চ ও কেবিন ভাড়া" : "All Launches & Cabins"}</span>
              </button>

              <button
                onClick={() => setActiveTab("ferry-live")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap ${
                  activeTab === "ferry-live"
                    ? "bg-cyan-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <Truck className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "ফেরিঘাট লাইভ কিউ" : "Ferry Ghat Queues"}</span>
              </button>

              <button
                onClick={() => setActiveTab("weather-warning")}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition-all whitespace-nowrap ${
                  activeTab === "weather-warning"
                    ? "bg-amber-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "নদীবন্দর সতর্ক সংকেত" : "River Port Warnings"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ========================================================= */}
        {/* TAB 1: REAL-TIME LAUNCH TRACKING RADAR */}
        {/* ========================================================= */}
        {activeTab === "live-tracking" && (
          <div className="space-y-6">
            {/* Real-time River Condition Notice Bar */}
            <div className="rounded-3xl border border-cyan-200 bg-linear-to-r from-cyan-950 via-teal-950 to-zinc-900 text-white p-5 sm:p-6 shadow-md relative overflow-hidden">
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-0.5 text-xs font-bold text-cyan-200">
                    <Radio className="h-3.5 w-3.5 text-cyan-300 animate-pulse" />
                    <span>{lang === "bn" ? "সদরঘাট বিআইডব্লিউটিএ লাইভ মনিটরিং" : "BIWTA River Control Live Monitoring"}</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-black text-white">
                    {lang === "bn" ? "দক্ষিণাঞ্চল ও চাঁদপুরের নৌরুটে চলমান লঞ্চসমূহ" : "En-Route Passenger Vessels Across Southern Waterways"}
                  </h2>
                  <p className="text-xs text-cyan-100/80">
                    {lang === "bn"
                      ? "পদ্মা, মেঘনা, তেঁতুলিয়া ও কীর্তনখোলা মোহনায় নটিক্যাল গতি (Knots), বর্তমান নদী চ্যানেল এবং পরবর্তী ঘাট স্পর্শের সময়।"
                      : "Real-time nautical speeds (knots), river channels, and arrival times across Padma, Meghna, and Kirtankhola."}
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 text-xs font-mono shrink-0">
                  <div className="rounded-2xl bg-white/10 p-2.5 text-center">
                    <span className="block text-[10px] text-cyan-300 uppercase">{lang === "bn" ? "নদীবন্দর সংকেত" : "Port Signal"}</span>
                    <strong className="text-sm font-bold text-emerald-300">{lang === "bn" ? "১ নং সংকেত (স্বাভাবিক)" : "Signal No. 1 (Normal)"}</strong>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-2.5 text-center">
                    <span className="block text-[10px] text-cyan-300 uppercase">{lang === "bn" ? "নৌ হেল্পলাইন" : "Helpline"}</span>
                    <strong className="text-sm font-bold text-white">16111</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Route Filter Pills & Search */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none text-xs font-bold">
                {[
                  { id: "all", bn: "সকল নৌরুট", en: "All Routes" },
                  { id: "barishal", bn: "ঢাকা ⇋ বরিশাল", en: "Dhaka - Barishal" },
                  { id: "chandpur", bn: "ঢাকা ⇋ চাঁদপুর", en: "Dhaka - Chandpur" },
                  { id: "bhola", bn: "ঢাকা ⇋ ভোলা", en: "Dhaka - Bhola" },
                  { id: "patuakhali", bn: "ঢাকা ⇋ পটুয়াখালী", en: "Dhaka - Patuakhali" },
                  { id: "coastal", bn: "হাতিয়া ও মনপুরা", en: "Hatiya & Monpura" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedRouteFilter(item.id)}
                    className={`rounded-xl px-3.5 py-1.5 transition-all whitespace-nowrap ${
                      selectedRouteFilter === item.id
                        ? "bg-cyan-600 text-white shadow-xs"
                        : "bg-white text-zinc-700 hover:bg-zinc-100 border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    }`}
                  >
                    {lang === "bn" ? item.bn : item.en}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === "bn" ? "লঞ্চের নাম খুঁজুন (উদা: মানামী, পারাবত)..." : "Search launch (e.g. Manami)..."}
                  className="w-full rounded-xl border border-zinc-200 bg-white py-1.5 pl-8 pr-3 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 focus:outline-hidden focus:ring-2 focus:ring-cyan-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                />
              </div>
            </div>

            {/* LIVE TRACKING LAUNCHES GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredLiveLaunches.map((launch) => (
                <div
                  key={launch.id}
                  className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs hover:border-cyan-400 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="rounded-xl bg-cyan-600 px-3 py-1 text-xs font-black text-white shadow-xs">
                            🚢 {lang === "bn" ? launch.vesselNameBn : launch.vesselNameEn}
                          </span>
                        </div>
                        <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 mt-1.5">
                          {lang === "bn" ? launch.routeBn : launch.routeEn}
                        </h3>
                        <span className="text-[11px] text-zinc-500 font-semibold">
                          {lang === "bn" ? `${launch.departurePointBn} থেকে ছাড়া` : `Departing from ${launch.departurePointEn}`}
                        </span>
                      </div>

                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-black border shrink-0 ${launch.liveStatusColor}`}>
                        {lang === "bn" ? launch.liveStatusBn : launch.liveStatusEn}
                      </span>
                    </div>

                    {/* Speed Gauge & Nautical Flow */}
                    <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3.5 space-y-2.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-zinc-600 dark:text-zinc-300 flex items-center gap-1.5">
                          <Gauge className="h-4 w-4 text-cyan-600" />
                          <span>{lang === "bn" ? "নটিক্যাল গতি:" : "Nautical Speed:"}</span>
                          <strong className="font-mono text-cyan-700 dark:text-cyan-400">
                            {launch.liveSpeedKnots} {lang === "bn" ? "নট" : "knots"} ({launch.liveSpeedKmH} {lang === "bn" ? "কিমি/ঘণ্টা" : "km/h"})
                          </strong>
                        </span>

                        <span className="font-mono text-[10px] text-zinc-500 font-bold">
                          {launch.progressPercent}% {lang === "bn" ? "পথ সমাপ্ত" : "Completed"}
                        </span>
                      </div>

                      {/* Animated Progress Bar */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold">
                          <span>{launch.departureTimeStr}</span>
                          <span className="text-cyan-600 dark:text-cyan-400 font-mono">
                            {launch.progressPercent < 100 ? (lang === "bn" ? "নদীতে ভাসমান" : "Sailing") : (lang === "bn" ? "ঘাটে পৌঁছানো" : "Arrived")}
                          </span>
                          <span>{launch.expectedArrivalTimeStr}</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden relative">
                          <div
                            className="h-full rounded-full bg-linear-to-r from-cyan-500 to-teal-500 transition-all duration-500"
                            style={{ width: `${launch.progressPercent}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* River Coordinates & Location */}
                    <div className="text-xs space-y-1.5 text-zinc-700 dark:text-zinc-300">
                      <p>
                        <strong className="text-zinc-900 dark:text-zinc-100">
                          {lang === "bn" ? "🌊 বর্তমান নদীর অবস্থান: " : "🌊 Current River Point: "}
                        </strong>
                        {lang === "bn" ? launch.currentRiverLocationBn : launch.currentRiverLocationEn}
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        <strong>{lang === "bn" ? "পরবর্তী ঘাট/সংকেত: " : "Next Ghat/Buoy: "}</strong>
                        {lang === "bn" ? launch.nextStoppageBn : launch.nextStoppageEn} (
                        {lang === "bn" ? launch.etaNextStopBn : launch.etaNextStopEn})
                      </p>
                    </div>

                    {/* Cabin Rates Quick Bar */}
                    <div className="flex items-center justify-between text-[11px] pt-1">
                      <span className="text-zinc-500">
                        {lang === "bn" ? "কেবিন ভাড়া:" : "Cabin Fares:"}
                      </span>
                      <span className="font-bold text-zinc-800 dark:text-zinc-200 font-mono">
                        {launch.cabins[1]?.fareBn} ({lang === "bn" ? "ডাবল" : "Double"})
                      </span>
                    </div>
                  </div>

                  {/* Card Bottom */}
                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                    <button
                      onClick={() => setSelectedLaunchModal(launch)}
                      className="font-bold text-cyan-700 hover:text-cyan-800 dark:text-cyan-400 inline-flex items-center gap-1"
                    >
                      <span>{lang === "bn" ? "রুট ও কেবিন তালিকা" : "Route & Cabins"}</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>

                    <a
                      href={`tel:${launch.contactNumber.split(",")[0]}`}
                      className="rounded-xl bg-cyan-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-cyan-700 transition-colors shadow-2xs inline-flex items-center gap-1"
                    >
                      <Phone className="h-3 w-3" />
                      <span>{lang === "bn" ? "বুকিং কল" : "Call"}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: ALL BANGLADESH LAUNCHES & CABIN FARES */}
        {/* ========================================================= */}
        {activeTab === "launches-all" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {BANGLADESH_LAUNCH_DATABASE.map((item) => (
                <div
                  key={item.id}
                  className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs hover:border-cyan-400 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                      <div>
                        <span className="rounded-xl bg-cyan-700 px-3 py-1 text-xs font-black text-white shadow-xs">
                          🚢 {lang === "bn" ? item.vesselNameBn : item.vesselNameEn}
                        </span>
                        <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100 mt-1.5">
                          {lang === "bn" ? item.routeBn : item.routeEn}
                        </h3>
                        <p className="text-xs text-zinc-500">
                          {lang === "bn" ? item.departurePointBn : item.departurePointEn}
                        </p>
                      </div>

                      <span className="rounded-full bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-black px-2.5 py-1 border border-emerald-200 dark:border-emerald-800 shrink-0">
                        ⏱️ {item.durationHours} {lang === "bn" ? "ঘণ্টা যাত্রা" : "hours"}
                      </span>
                    </div>

                    {/* Cabin Fares Grid */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-black uppercase text-zinc-400 block">
                        🎫 {lang === "bn" ? "কেবিনের ধরন ও অফিসিয়াল ভাড়া:" : "Cabin Types & Official Fares:"}
                      </span>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {item.cabins.map((c, cIdx) => (
                          <div
                            key={cIdx}
                            className="rounded-xl border border-zinc-100 bg-zinc-50/70 p-2.5 dark:border-zinc-800 dark:bg-zinc-850"
                          >
                            <span className="text-[10px] text-zinc-500 block truncate">
                              {lang === "bn" ? c.typeBn : c.typeEn}
                            </span>
                            <div className="flex items-center justify-between mt-0.5">
                              <strong className="text-xs font-mono font-black text-zinc-900 dark:text-white">
                                {lang === "bn" ? c.fareBn : c.fareEn}
                              </strong>
                              <span className={`text-[9px] font-bold ${c.colorClass}`}>
                                {lang === "bn" ? c.availabilityBn : c.availabilityEn}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Stoppage list */}
                    <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-600 dark:text-zinc-300">
                      <strong>{lang === "bn" ? "নৌরুট চ্যানেল:" : "Channel Route:"} </strong>
                      {item.routeStops.map((s) => (lang === "bn" ? s.nameBn : s.nameEn)).join(" ➔ ")}
                    </div>
                  </div>

                  {/* Card Bottom */}
                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                    <a
                      href={`tel:${item.contactNumber.split(",")[0]}`}
                      className="font-bold text-zinc-700 hover:text-cyan-600 dark:text-zinc-300 inline-flex items-center gap-1.5"
                    >
                      <Phone className="h-3.5 w-3.5 text-cyan-600" />
                      <span>{item.contactNumber.split(",")[0]}</span>
                    </a>

                    <a
                      href={item.onlineBookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-xl bg-cyan-600 px-4 py-2 text-xs font-bold text-white hover:bg-cyan-700 transition-colors shadow-2xs"
                    >
                      {lang === "bn" ? "কেবিন বুকিং" : "Book Cabin"}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: BIWTC FERRY GHAT LIVE QUEUE STATUS */}
        {/* ========================================================= */}
        {activeTab === "ferry-live" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {BIWTC_FERRY_GHATS.map((ghat) => (
                <div
                  key={ghat.id}
                  className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4"
                >
                  <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                    <div>
                      <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                        {lang === "bn" ? ghat.ghatNameBn : ghat.ghatNameEn}
                      </h3>
                      <p className="text-xs text-zinc-500 mt-0.5">{ghat.connectingDistrictsBn}</p>
                    </div>

                    <span className={`rounded-full px-3 py-1 text-[11px] font-black border ${ghat.queueColor}`}>
                      {ghat.queueStatus}
                    </span>
                  </div>

                  {/* Vehicle Queue Counts */}
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="rounded-2xl border border-zinc-100 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-850">
                      <Truck className="h-4 w-4 text-amber-600 mx-auto mb-1" />
                      <span className="text-[10px] text-zinc-400 block">{lang === "bn" ? "ট্রাক" : "Trucks"}</span>
                      <strong className="text-base font-mono font-black text-zinc-900 dark:text-white">
                        {ghat.waitingTrucksCount}
                      </strong>
                    </div>

                    <div className="rounded-2xl border border-zinc-100 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-850">
                      <Bus className="h-4 w-4 text-blue-600 mx-auto mb-1" />
                      <span className="text-[10px] text-zinc-400 block">{lang === "bn" ? "বাস" : "Buses"}</span>
                      <strong className="text-base font-mono font-black text-zinc-900 dark:text-white">
                        {ghat.waitingBusesCount}
                      </strong>
                    </div>

                    <div className="rounded-2xl border border-zinc-100 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-850">
                      <Car className="h-4 w-4 text-emerald-600 mx-auto mb-1" />
                      <span className="text-[10px] text-zinc-400 block">{lang === "bn" ? "ছোট গাড়ি" : "Small Cars"}</span>
                      <strong className="text-base font-mono font-black text-zinc-900 dark:text-white">
                        {ghat.waitingSmallCarsCount}
                      </strong>
                    </div>
                  </div>

                  <div className="text-xs space-y-1.5 text-zinc-600 dark:text-zinc-300">
                    <p>
                      <strong>{lang === "bn" ? "অপেক্ষার সময়: " : "Approx Wait: "}</strong> {ghat.approxWaitTimeBn}
                    </p>
                    <p>
                      <strong>{lang === "bn" ? "পারাপার সময়: " : "Crossing Duration: "}</strong> {ghat.crossingDurationBn}
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      <strong>{lang === "bn" ? "চ্যানেল অবস্থা: " : "Channel Condition: "}</strong> {ghat.channelConditionBn}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-500">
                      {lang === "bn" ? "সক্রিয় ফেরি: " : "Active Ferries: "}
                      <strong className="text-zinc-900 dark:text-white">{ghat.activeFerriesCount}/{ghat.totalFerriesAssigned}</strong>
                    </span>

                    <a
                      href={`tel:${ghat.emergencyHotline}`}
                      className="font-bold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1"
                    >
                      <Phone className="h-3 w-3" />
                      <span>{ghat.controlRoomPhone}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: BMD RIVER PORT WARNING SIGNALS */}
        {/* ========================================================= */}
        {activeTab === "weather-warning" && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="rounded-3xl border border-amber-200 bg-amber-50/70 p-6 dark:border-amber-900/60 dark:bg-amber-950/20 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500 text-white shadow-md">
                  <AlertTriangle className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-lg font-black text-amber-950 dark:text-amber-100">
                    {lang === "bn" ? "বাংলাদেশ আবহাওয়া অধিদপ্তর নদীবন্দর সতর্ক সংকেত নির্দেশিকা" : "BMD River Port Warning Signals Guide"}
                  </h2>
                  <p className="text-xs text-amber-800/90 dark:text-amber-300">
                    {lang === "bn"
                      ? "নদী অববাহিকায় ঝড়-বৃষ্টি ও কালবৈশাখীর সময়ে নৌযান চলাচলের জন্য সরকারি নির্দেশনা।"
                      : "Official navigational precautions during river storm and squall warnings."}
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2 text-xs">
                {[
                  {
                    num: "১",
                    nameBn: "১ নম্বর দূরবর্তী সতর্ক সংকেত",
                    meaningBn: "নদীবন্দরে ঝড়ো বাতাসের সম্ভাবনা রয়েছে। ৬৫ ফুটের নিচের ছোট নৌযান সাবধানে চলাচল করবে।",
                    color: "bg-emerald-100 text-emerald-800 border-emerald-300",
                  },
                  {
                    num: "২",
                    nameBn: "২ নম্বর হুঁশিয়ারি সংকেত",
                    meaningBn: "বাতাসের গতি ঘণ্টায় ৫০–৬০ কিমি। ৬৫ ফুটের নিচের সব ছোট নৌযান চলাচল তাৎক্ষণিক বন্ধ থাকবে।",
                    color: "bg-amber-100 text-amber-800 border-amber-300",
                  },
                  {
                    num: "৩",
                    nameBn: "৩ নম্বর স্থানীয় সতর্ক সংকেত",
                    meaningBn: "বাতাসের গতি ঘণ্টায় ৬১–৮৮ কিমি। মাঝারি ও বড় লঞ্চ ব্যতীত কোনো নৌযান চলবে না, নিরাপদ আশ্রয়ে থাকতে হবে।",
                    color: "bg-orange-100 text-orange-800 border-orange-300",
                  },
                  {
                    num: "৪",
                    nameBn: "৪ নম্বর মহাবিপদ সংকেত",
                    meaningBn: "অতি তীব্র ঝড় বা ঘূর্ণিঝড় আঘাত হানছে। সকল ধরনের লঞ্চ, ফেরি ও স্টিমার চলাচল সম্পূর্ণ নিষিদ্ধ।",
                    color: "bg-rose-100 text-rose-800 border-rose-300",
                  },
                ].map((sig) => (
                  <div
                    key={sig.num}
                    className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900 border border-amber-100 dark:border-zinc-800 flex items-start gap-3"
                  >
                    <span className={`rounded-xl px-2.5 py-1 font-mono font-black text-xs border ${sig.color}`}>
                      {sig.num}
                    </span>
                    <div>
                      <strong className="text-zinc-900 dark:text-white block font-black">
                        {sig.nameBn}
                      </strong>
                      <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                        {sig.meaningBn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ========================================================= */}
      {/* INTERACTIVE LAUNCH ROUTE & CABIN MODAL */}
      {/* ========================================================= */}
      {selectedLaunchModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl dark:bg-zinc-900 dark:border dark:border-zinc-800 space-y-4">
            <div className="flex items-start justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
              <div>
                <span className="rounded-xl bg-cyan-600 px-3 py-1 text-xs font-black text-white shadow-xs">
                  🚢 {lang === "bn" ? selectedLaunchModal.vesselNameBn : selectedLaunchModal.vesselNameEn}
                </span>
                <h3 className="text-lg font-black text-zinc-900 dark:text-white mt-1.5">
                  {lang === "bn" ? selectedLaunchModal.routeBn : selectedLaunchModal.routeEn}
                </h3>
              </div>
              <button
                onClick={() => setSelectedLaunchModal(null)}
                className="rounded-full bg-zinc-100 p-2 text-zinc-500 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Nautical live gauge */}
            <div className="rounded-2xl bg-cyan-50/70 p-3 dark:bg-cyan-950/30 text-xs text-cyan-950 dark:text-cyan-200 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Gauge className="h-4 w-4 text-cyan-600" />
                <span>{lang === "bn" ? "নটিক্যাল স্পিড: " : "Nautical Speed: "}</span>
                <strong>{selectedLaunchModal.liveSpeedKnots} knots</strong>
              </span>
              <span className="font-mono font-bold text-xs">
                {lang === "bn" ? "যাত্রী ধারণক্ষমতা: " : "Capacity: "} {selectedLaunchModal.passengerCapacity} {lang === "bn" ? "জন" : "pax"}
              </span>
            </div>

            {/* Stoppages Timeline */}
            <div>
              <h4 className="text-xs font-black uppercase text-zinc-400 mb-2">
                📍 {lang === "bn" ? "নৌরুট স্টপেজ টাইমলাইন:" : "River Route Stoppages Timeline:"}
              </h4>
              <div className="space-y-2">
                {selectedLaunchModal.stoppages.map((stop, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 rounded-xl border border-zinc-100 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-850 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          stop.isPassed ? "bg-emerald-500" : stop.isCurrent ? "bg-cyan-500 animate-ping" : "bg-zinc-300"
                        }`}
                      />
                      <span className="font-bold text-zinc-900 dark:text-white">
                        {lang === "bn" ? stop.stopNameBn : stop.stopNameEn}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-500">
                      <span>{stop.distanceKm} km</span>
                      <strong className="text-zinc-800 dark:text-zinc-200">{stop.scheduledTimeStr}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cabin Fares */}
            <div>
              <h4 className="text-xs font-black uppercase text-zinc-400 mb-2">
                🎫 {lang === "bn" ? "কেবিন ভাড়ার তালিকা ও প্রাপ্যতা:" : "Cabin Fares & Availability:"}
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {selectedLaunchModal.cabins.map((c, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-zinc-100 bg-zinc-50 p-2.5 dark:border-zinc-800 dark:bg-zinc-850 flex items-center justify-between"
                  >
                    <div>
                      <span className="font-bold text-zinc-800 dark:text-zinc-200 block truncate">
                        {lang === "bn" ? c.typeBn : c.typeEn}
                      </span>
                      <strong className="font-mono text-cyan-700 dark:text-cyan-400 text-xs">
                        {lang === "bn" ? c.fareBn : c.fareEn}
                      </strong>
                    </div>
                    <span className={`text-[10px] font-bold ${c.colorClass}`}>
                      {lang === "bn" ? c.availabilityBn : c.availabilityEn}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
              <a
                href={`tel:${selectedLaunchModal.contactNumber.split(",")[0]}`}
                className="font-bold text-cyan-600 inline-flex items-center gap-1.5 text-xs"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{selectedLaunchModal.contactNumber.split(",")[0]}</span>
              </a>

              <a
                href={selectedLaunchModal.onlineBookingUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-cyan-600 px-4 py-2 text-xs font-bold text-white hover:bg-cyan-700 transition-colors shadow-2xs"
              >
                {lang === "bn" ? "অনলাইনে কেবিন বুকিং" : "Book Cabin"}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
