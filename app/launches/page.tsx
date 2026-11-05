// app/launches/page.tsx - Ultra-Premium Animated Bangladesh Waterways & Real-Time Launch Tracking Engine
"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { launchRoutesData, sadarghatTerminalTips } from "@/lib/bangladeshWaterwaysData";
import {
  getLiveFerryGhats,
  BMD_RIVER_WARNING,
  FerryGhatLiveStatus,
} from "@/lib/ferryWaterwaysLive";
import {
  getAllLiveLaunches,
  getLiveLaunchStatus,
  DynamicLaunchTracking,
  BANGLADESH_LAUNCH_DATABASE,
} from "@/lib/launchLiveTracking";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import {
  Ship,
  Anchor,
  Clock,
  ArrowLeft,
  ArrowRight,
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
  ChevronDown,
  ChevronUp,
  Waves,
  Sparkles,
  MapPin,
  Calendar,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";





type ProcessedLaunch = (typeof BANGLADESH_LAUNCH_DATABASE)[number] & {
  depH: number;
  depM: number;
  departureTimeFormatted: string;
  diffMins: number;
  countdownLabel: string;
  statusBadgeClass: string;
  statusType: "upcoming" | "boarding" | "departing" | "sailing";
  deckFare: string;
  acFare: string;
  sortWeight: number;
};

export default function LaunchSchedulePage() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<"live-tracking" | "launches-all" | "ferry-live" | "weather-warning">("live-tracking");
  const [selectedRouteFilter, setSelectedRouteFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedLaunchModal, setSelectedLaunchModal] = useState<DynamicLaunchTracking | null>(null);
  const [launchDirection, setLaunchDirection] = useState<"up" | "down">("up");

  // 1. Current Real-Time Dhaka Minutes & Day Clock
  const [dhakaNowMins, setDhakaNowMins] = useState<number>(() => {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const bst = new Date(utc + 6 * 3600000);
    return bst.getHours() * 60 + bst.getMinutes();
  });

  useEffect(() => {
    const syncTime = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const bst = new Date(utc + 6 * 3600000);
      setDhakaNowMins(bst.getHours() * 60 + bst.getMinutes());
    };
    syncTime();
    const timer = setInterval(syncTime, 10000);
    return () => clearInterval(timer);
  }, []);

  // 2. Compute Real-time Departure & Countdown for all launches
  const processedAllLaunches: ProcessedLaunch[] = useMemo(() => {
    return BANGLADESH_LAUNCH_DATABASE.map((launch: any): ProcessedLaunch => {
      const baseHour = launch.baseDepartureHour || 20.0;
      const depH = Math.floor(baseHour);
      const depM = Math.round((baseHour - depH) * 60);
      const depMins = depH * 60 + depM;

      let diffMins = depMins - dhakaNowMins;
      // If it departed more than 4 hours ago, consider it for tomorrow
      if (diffMins < -240) {
        diffMins += 24 * 60;
      }

      const h12 = depH > 12 ? depH - 12 : depH === 0 ? 12 : depH;
      const ampm = depH >= 12 ? "PM" : "AM";
      const mPad = depM < 10 ? `0${depM}` : `${depM}`;
      const departureTimeFormatted = `${toBnDigit(h12)}:${toBnDigit(mPad)} ${ampm}`;

      let countdownLabel = "";
      let statusBadgeClass = "";
      let statusType: "upcoming" | "boarding" | "departing" | "sailing" = "upcoming";

      if (diffMins > 60) {
        const hrs = Math.floor(diffMins / 60);
        const mins = diffMins % 60;
        countdownLabel = `আর ${toBnDigit(hrs)} ঘণ্টা ${toBnDigit(mins)} মি. পর ছাড়বে`;
        statusBadgeClass = "bg-cyan-500/15 text-cyan-200 border-cyan-400/40";
        statusType = "upcoming";
      } else if (diffMins > 0 && diffMins <= 60) {
        countdownLabel = `বোর্ডিং চলছে (${toBnDigit(diffMins)} মি. বাকি)`;
        statusBadgeClass = "bg-amber-500/25 text-amber-200 border-amber-400/60 animate-pulse font-bold";
        statusType = "boarding";
      } else if (diffMins <= 0 && diffMins >= -45) {
        countdownLabel = "এখন ছাড়ছে (গেট ক্লোজিং)";
        statusBadgeClass = "bg-emerald-500/25 text-emerald-200 border-emerald-400/60 animate-pulse font-bold";
        statusType = "departing";
      } else {
        countdownLabel = "নদীতে চলমান";
        statusBadgeClass = "bg-blue-500/15 text-blue-200 border-blue-400/30";
        statusType = "sailing";
      }

      const deckFare = launch.cabins?.[3]?.fareBn || "৩৫০ ৳";
      const acFare = launch.cabins?.[1]?.fareBn || launch.cabins?.[0]?.fareBn || "১,২০০+ ৳";

      return {
        ...launch,
        depH,
        depM,
        departureTimeFormatted,
        diffMins,
        countdownLabel,
        statusBadgeClass,
        statusType,
        deckFare,
        acFare,
        sortWeight: diffMins < -45 ? diffMins + 1440 : diffMins,
      };
    }).sort((a, b) => a.sortWeight - b.sortWeight);
  }, [dhakaNowMins]);

  // 3. Top 3 Real-time Upcoming Launches
  const top3RealtimeLaunches: ProcessedLaunch[] = useMemo(() => {
    return processedAllLaunches.slice(0, 3);
  }, [processedAllLaunches]);

  const [scheduleRouteFilter, setScheduleRouteFilter] = useState<string>("all");
  const [scheduleSearchQuery, setScheduleSearchQuery] = useState<string>("");
  const [isScheduleExpanded, setIsScheduleExpanded] = useState<boolean>(true);

  const filteredScheduledLaunches: ProcessedLaunch[] = useMemo(() => {
    return processedAllLaunches.filter((ln: ProcessedLaunch) => {
      if (scheduleRouteFilter !== "all") {
        if (scheduleRouteFilter === "barishal" && !ln.destinationBn.includes("বরিশাল") && !ln.routeBn.includes("বরিশাল")) return false;
        if (scheduleRouteFilter === "chandpur" && !ln.destinationBn.includes("চাঁদপুর") && !ln.routeBn.includes("চাঁদপুর")) return false;
        if (scheduleRouteFilter === "bhola" && !ln.destinationBn.includes("ভোলা") && !ln.destinationBn.includes("ইলিশা") && !ln.destinationBn.includes("চরফ্যাশন")) return false;
        if (scheduleRouteFilter === "south" && !ln.destinationBn.includes("পটুয়াখালী") && !ln.destinationBn.includes("হাতিয়া") && !ln.destinationBn.includes("মনপুরা") && !ln.destinationBn.includes("বরগুনা") && !ln.destinationBn.includes("ঝালকাঠি")) return false;
      }
      if (scheduleSearchQuery.trim()) {
        const q = scheduleSearchQuery.trim().toLowerCase();
        return (
          ln.vesselNameBn.toLowerCase().includes(q) ||
          ln.vesselNameEn.toLowerCase().includes(q) ||
          ln.routeBn.toLowerCase().includes(q) ||
          ln.destinationBn.toLowerCase().includes(q) ||
          ln.departurePointBn.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [processedAllLaunches, scheduleRouteFilter, scheduleSearchQuery]);

  // Live BST Clock
  const [currentTimeStr, setCurrentTimeStr] = useState("");
  const [liveLaunches, setLiveLaunches] = useState<DynamicLaunchTracking[]>([]);

  // Real-time Dynamic Ferry Ghat Queues
  const [ferryGhats, setFerryGhats] = useState<FerryGhatLiveStatus[]>(() => getLiveFerryGhats());
  const [ferryFilter, setFerryFilter] = useState<string>("all");
  const [ferryRefreshKey, setFerryRefreshKey] = useState<number>(0);
  const [isRefreshingFerry, setIsRefreshingFerry] = useState<boolean>(false);
  const [lastRefreshedNotice, setLastRefreshedNotice] = useState<string>("");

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
      setLiveLaunches(getAllLiveLaunches(launchDirection));
    };

    updateTimeAndLaunches();
    const interval = setInterval(updateTimeAndLaunches, 1000);
    return () => clearInterval(interval);
  }, [launchDirection]);

  // Real-time Ferry Ghat periodic auto-refresh every 12 seconds
  useEffect(() => {
    setFerryGhats(getLiveFerryGhats(undefined, ferryRefreshKey));
    const ferryTimer = setInterval(() => {
      setFerryGhats(getLiveFerryGhats(undefined, ferryRefreshKey));
    }, 12000);
    return () => clearInterval(ferryTimer);
  }, [ferryRefreshKey]);

  const handleManualFerryRefresh = () => {
    setIsRefreshingFerry(true);
    const nextKey = ferryRefreshKey + 1;
    setFerryRefreshKey(nextKey);
    const freshData = getLiveFerryGhats(undefined, nextKey);
    setFerryGhats(freshData);
    setLastRefreshedNotice(lang === "bn" ? "ঘাট নিয়ন্ত্রণ কক্ষ থেকে সর্বশেষ তথ্য সফলভাবে সিঙ্ক হয়েছে!" : "Successfully synced latest data from BIWTC Ferry Control Rooms!");
    setTimeout(() => {
      setIsRefreshingFerry(false);
      setTimeout(() => setLastRefreshedNotice(""), 3500);
    }, 450);
  };

  const totalWaitingTrucksAll = ferryGhats.reduce((acc, g) => acc + g.waitingTrucksCount, 0);
  const totalWaitingBusesAll = ferryGhats.reduce((acc, g) => acc + g.waitingBusesCount, 0);
  const totalWaitingCarsAll = ferryGhats.reduce((acc, g) => acc + g.waitingSmallCarsCount, 0);
  const totalActiveFerriesAll = ferryGhats.reduce((acc, g) => acc + g.activeFerriesCount, 0);
  const totalFerriesAssignedAll = ferryGhats.reduce((acc, g) => acc + g.totalFerriesAssigned, 0);

  const filteredFerryGhats = ferryGhats.filter((g) => {
    if (ferryFilter === "all") return true;
    if (ferryFilter === "padma") return g.id.includes("paturia") || g.id.includes("shimulia");
    if (ferryFilter === "meghna") return g.id.includes("harina") || g.id.includes("ilisha");
    if (ferryFilter === "jamuna") return g.id.includes("aricha") || g.id.includes("chilmari");
    if (ferryFilter === "barishal-bhola") return g.id.includes("laharhat");
    return true;
  });

  // Filter launches
  const filteredLiveLaunches = liveLaunches.filter((l) => {
    if (selectedRouteFilter !== "all") {
      if (selectedRouteFilter === "barishal" && !l.routeBn.includes("বরিশাল") && !l.routeEn.includes("Barishal")) return false;
      if (selectedRouteFilter === "chandpur" && !l.routeBn.includes("চাঁদপুর") && !l.routeEn.includes("Chandpur")) return false;
      if (selectedRouteFilter === "bhola" && !l.routeBn.includes("ভোলা") && !l.routeBn.includes("চরফ্যাশন") && !l.routeEn.includes("Bhola") && !l.routeEn.includes("Fasson")) return false;
      if (selectedRouteFilter === "patuakhali" && !l.routeBn.includes("পটুয়াখালী") && !l.routeEn.includes("Patuakhali")) return false;
      if (selectedRouteFilter === "barguna_jhalakathi" && !l.routeBn.includes("বরগুনা") && !l.routeBn.includes("ঝালকাঠি") && !l.routeEn.includes("Barguna") && !l.routeEn.includes("Jhalakathi")) return false;
      if (selectedRouteFilter === "coastal" && !l.routeBn.includes("হাতিয়া") && !l.routeBn.includes("মনপুরা") && !l.routeEn.includes("Hatiya") && !l.routeEn.includes("Monpura")) return false;
      if (selectedRouteFilter === "steamer" && l.serviceCategory !== "biwtc_steamer") return false;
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
        {/* ========================================================================= */}
        {/* EXECUTIVE REAL-TIME DEPARTURE HUB: 3 UPCOMING LAUNCHES COUNTDOWN & FARES  */}
        {/* ========================================================================= */}
        <section className="rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-slate-950 via-zinc-900 to-cyan-950/80 text-white p-5 sm:p-7 shadow-2xl relative overflow-hidden group">
          {/* Ambient Lighting Orbs */}
          <div className="absolute -top-12 -right-12 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none group-hover:bg-cyan-500/25 transition-all duration-700" />
          <div className="absolute -bottom-12 -left-12 h-56 w-56 rounded-full bg-teal-500/10 blur-2xl pointer-events-none" />

          {/* Top Bar: Terminal Identity + Telemetry + Booking Trigger */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-600 text-white shadow-lg shadow-cyan-500/25 shrink-0">
                <Ship className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
                    সদরঘাট লঞ্চ টার্মিনাল লাইভ শিডিউল ও কেবিন ভাড়া
                  </h2>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[11px] font-black border border-cyan-400/30">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
                    </span>
                    <span>৪৩টি নৌযান লাইভ সিঙ্ক</span>
                  </span>
                </div>
                <p className="text-xs text-zinc-300/80 mt-1">
                  সদরঘাট নদীবন্দর থেকে বর্তমান ঘড়ির সময়ের সাথে সিঙ্ক করা পরবর্তী ৩টি আসন্ন লঞ্চ
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start lg:self-auto">
              <span className="text-[11px] font-mono text-zinc-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-cyan-400" />
                <span>BST {currentTimeStr}</span>
              </span>

              <a
                href="https://shohoz.com/launch-tickets"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white text-xs font-black shadow-md shadow-cyan-600/30 transition-all hover:scale-102 active:scale-95"
              >
                <span>অনলাইন কেবিন বুকিং</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href="tel:16111"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-200 text-xs font-bold border border-white/10 transition-all"
                title="বিআইডব্লিউটিএ নদীবন্দর হেল্পলাইন"
              >
                <Phone className="h-3.5 w-3.5 text-cyan-400" />
                <span>১৬১১১</span>
              </a>
            </div>
          </div>

          {/* 3 Real-time Upcoming Launches Countdown Section */}
          <div className="relative z-10 mt-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase text-cyan-300 tracking-wider flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                <span>এখন থেকে পরবর্তী ৩টি আসন্ন লঞ্চের লাইভ কাউন্টডাউন:</span>
              </span>
              <span className="text-[11px] text-zinc-400 font-mono hidden sm:inline">
                রিয়েল-টাইম অটো-সিঙ্ক
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {top3RealtimeLaunches.map((ln: ProcessedLaunch) => (
                <div
                  key={ln.id}
                  className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-4 sm:p-5 text-white hover:border-cyan-400/80 hover:bg-white/10 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-1 transition-all duration-300 shadow-xl relative overflow-hidden group/card flex flex-col justify-between space-y-3"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 opacity-80 group-hover/card:opacity-100 transition-opacity" />

                  {/* Card Top: Pontoon + Departure Time */}
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-[10px] font-bold text-cyan-200 truncate">
                      📍 {ln.departurePointBn}
                    </span>
                    <span className="px-2.5 py-1 rounded-xl bg-white/10 border border-white/15 font-mono text-xs font-black text-white shrink-0 tracking-wide">
                      {ln.departureTimeFormatted}
                    </span>
                  </div>

                  {/* Vessel Name & Route */}
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-white group-hover/card:text-cyan-300 transition-colors leading-tight">
                      {ln.vesselNameBn}
                    </h3>
                    <p className="text-xs text-zinc-300 flex items-center gap-1.5 mt-1 font-medium">
                      <span className="text-cyan-400 font-bold">ঢাকা</span>
                      <ArrowRight className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span className="text-white font-bold">{ln.destinationBn}</span>
                      <span className="text-zinc-400 text-[10px]">
                        ({ln.routeBn.includes("দ্রুততম") ? "দিনের দ্রুততম" : "সকাল/সন্ধ্যার সার্ভিস"})
                      </span>
                    </p>
                  </div>

                  {/* Live Real-Time Countdown Strip */}
                  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-black border ${ln.statusBadgeClass}`}>
                    <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping shrink-0" />
                    <span className="truncate">{ln.countdownLabel}</span>
                  </div>

                  {/* Fare Strip & Action Buttons */}
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] text-zinc-400 block font-medium">ভাড়া তালিকা</span>
                      <span className="font-mono text-xs font-bold text-white">
                        ডেক: {ln.deckFare} | এসি: {ln.acFare}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <a
                        href={`tel:${ln.contactNumber.split(",")[0].trim()}`}
                        className="p-2 rounded-xl bg-cyan-600/80 hover:bg-cyan-500 text-white transition-all shadow-xs"
                        title="লঞ্চ বুকিং নম্বরে কল করুন"
                      >
                        <Phone className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          const trackingObj = getLiveLaunchStatus(ln.id, "up");
                          setSelectedLaunchModal(trackingObj);
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-zinc-200 border border-white/10 transition-all cursor-pointer"
                      >
                        কেবিন
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Collapsible / Expandable Master Schedule Directory */}
          <div className="relative z-10 mt-6 pt-4 border-t border-white/10 space-y-4">
            <button
              type="button"
              onClick={() => setIsScheduleExpanded(!isScheduleExpanded)}
              className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-black text-white transition-all cursor-pointer shadow-xs"
            >
              <div className="flex items-center gap-2.5">
                <Ship className="h-4 w-4 text-cyan-400" />
                <span className="text-sm font-black">
                  সদরঘাট টার্মিনালের সকল প্রধান লঞ্চের লাইভ শিডিউল ও কেবিন ভাড়া
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-[10px] font-black">
                  {isScheduleExpanded ? "লুকান" : "ক্লিক করে সকল লঞ্চ দেখুন"}
                </span>
              </div>
              {isScheduleExpanded ? <ChevronUp className="h-4 w-4 text-cyan-400" /> : <ChevronDown className="h-4 w-4 text-cyan-400" />}
            </button>

            {isScheduleExpanded && (
              <div className="space-y-4 animate-in fade-in duration-200">
                {/* Route Switcher + Search Bar */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none text-xs font-bold">
                    {[
                      { id: "all", label: "সব রুট" },
                      { id: "barishal", label: "বরিশাল" },
                      { id: "chandpur", label: "চাঁদপুর" },
                      { id: "bhola", label: "ভোলা ও ইলিশা" },
                      { id: "south", label: "পটুয়াখালী ও হাতিয়া" },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setScheduleRouteFilter(tab.id)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                          scheduleRouteFilter === tab.id
                            ? "bg-cyan-600 text-white shadow-xs font-black ring-1 ring-cyan-400/50"
                            : "bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="relative w-full md:w-72">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                    <input
                      type="text"
                      value={scheduleSearchQuery}
                      onChange={(e) => setScheduleSearchQuery(e.target.value)}
                      placeholder="লঞ্চ বা রুট খুঁজুন..."
                      className="w-full pl-9 pr-8 py-2 rounded-xl text-xs bg-white/10 border border-white/15 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-white placeholder-zinc-400"
                    />
                    {scheduleSearchQuery && (
                      <button
                        type="button"
                        onClick={() => setScheduleSearchQuery("")}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white text-xs font-bold"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>

                {/* Grid of All Scheduled Launches */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredScheduledLaunches.map((ln: ProcessedLaunch) => (
                    <div
                      key={ln.id}
                      className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/60 transition-all space-y-2.5 relative overflow-hidden group flex flex-col justify-between"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold text-cyan-300 block">
                            {ln.departurePointBn}
                          </span>
                          <h4 className="font-black text-sm sm:text-base text-white group-hover:text-cyan-300 transition-colors">
                            {ln.vesselNameBn}
                          </h4>
                          <p className="text-xs text-zinc-400 mt-0.5">
                            {ln.routeBn}
                          </p>
                        </div>
                        <span className="text-xs font-mono font-black px-2.5 py-1 rounded-xl bg-white/10 text-white border border-white/15 shrink-0">
                          {ln.departureTimeFormatted}
                        </span>
                      </div>

                      <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${ln.statusBadgeClass}`}>
                          {ln.countdownLabel}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-zinc-300 shrink-0">
                          ডেক {ln.deckFare}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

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

            {/* UP & DOWN LINE SCHEDULE SELECTOR */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-2.5 sm:p-3 rounded-2xl shadow-xs">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setLaunchDirection("up")}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-black transition-all ${
                    launchDirection === "up"
                      ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md scale-102"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200"
                  }`}
                >
                  <Ship className="h-4 w-4" />
                  <span>{lang === "bn" ? "🚢 আপ-লাইন (ঢাকা সদরঘাট ➔ দক্ষিণাঞ্চল)" : "🚢 Up-Line (Dhaka ➔ South)"}</span>
                </button>

                <button
                  onClick={() => setLaunchDirection("down")}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-black transition-all ${
                    launchDirection === "down"
                      ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md scale-102"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200"
                  }`}
                >
                  <Anchor className="h-4 w-4" />
                  <span>{lang === "bn" ? "⚓ ডাউন-লাইন (দক্ষিণাঞ্চল ➔ ঢাকা সদরঘাট)" : "⚓ Down-Line (South ➔ Dhaka)"}</span>
                </button>
              </div>

              <div className="text-[11px] font-bold px-1">
                {launchDirection === "up" ? (
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{lang === "bn" ? "সদরঘাট থেকে বরিশাল, চাঁদপুর, ভোলা ও পটুয়াখালীমুখী" : "Outbound from Sadarghat to South"}</span>
                  </span>
                ) : (
                  <span className="text-cyan-700 dark:text-cyan-400 font-bold flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
                    <span>{lang === "bn" ? "বরিশাল, চাঁদপুর, ভোলা ও দক্ষিণাঞ্চল থেকে ঢাকামুখী" : "Inbound from South towards Dhaka"}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Quick Route Filter Pills & Search */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none text-xs font-bold">
                {[
                  { id: "all", bn: "সকল নৌরুট", en: "All Routes" },
                  { id: "barishal", bn: "ঢাকা ⇋ বরিশাল", en: "Dhaka - Barishal" },
                  { id: "chandpur", bn: "ঢাকা ⇋ চাঁদপুর", en: "Dhaka - Chandpur" },
                  { id: "bhola", bn: "ঢাকা ⇋ ভোলা ও চরফ্যাশন", en: "Dhaka - Bhola" },
                  { id: "patuakhali", bn: "ঢাকা ⇋ পটুয়াখালী", en: "Dhaka - Patuakhali" },
                  { id: "barguna_jhalakathi", bn: "বরগুনা ও ঝালকাঠি", en: "Barguna & Jhalakathi" },
                  { id: "coastal", bn: "হাতিয়া ও মনপুরা", en: "Hatiya & Monpura" },
                  { id: "steamer", bn: "রকেট স্টিমার (বিআইডব্লিউটিসি)", en: "BIWTC Steamers" },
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
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-xl bg-cyan-600 px-3 py-1 text-xs font-black text-white shadow-xs">
                            🚢 {lang === "bn" ? launch.vesselNameBn : launch.vesselNameEn}
                          </span>
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${
                            launch.direction === "up" ? "bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300" : "bg-cyan-50 text-cyan-800 border-cyan-300 dark:bg-cyan-950 dark:text-cyan-300"
                          }`}>
                            {launch.direction === "up" ? (lang === "bn" ? "আপ-লাইন" : "Up-Line") : (lang === "bn" ? "ডাউন-লাইন" : "Down-Line")}
                          </span>
                        </div>
                        <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 mt-2">
                          {lang === "bn" ? launch.routeBn : launch.routeEn}
                        </h3>

                        {/* From and To Badges */}
                        <div className="mt-2 space-y-1 text-xs">
                          <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300">
                            <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                            <span className="font-semibold text-zinc-500">{lang === "bn" ? "কোথা থেকে:" : "From:"}</span>
                            <strong className="text-zinc-900 dark:text-zinc-100">{launch.departurePointBn}</strong>
                          </div>
                          <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300">
                            <span className="h-2 w-2 rounded-full bg-rose-500 shrink-0" />
                            <span className="font-semibold text-zinc-500">{lang === "bn" ? "কোথায় যাচ্ছে:" : "To:"}</span>
                            <strong className="text-zinc-900 dark:text-zinc-100">{launch.destinationBn}</strong>
                          </div>
                        </div>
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
        {/* TAB 3: BIWTC FERRY GHAT LIVE QUEUE STATUS (DYNAMIC BST ENGINE) */}
        {/* ========================================================= */}
        {activeTab === "ferry-live" && (
          <div className="space-y-6">
            {/* Top Live KPI Overview & Refresh Bar */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-600 text-white shadow-md shadow-cyan-600/20">
                    <Truck className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                      <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
                        {lang === "bn" ? "বিআইডব্লিউটিসি ফেরিঘাট লাইভ কিউ মনিটর" : "BIWTC Ferry Terminals Live Queue Radar"}
                      </h2>
                    </div>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {lang === "bn"
                        ? "পদ্মা, মেঘনা, যমুনা ও ব্রহ্মপুত্র নৌরুটের প্রতিটি ফেরিঘাটে অপেক্ষমাণ বাস-ট্রাকের লাইভ সংখ্যা ও পারাপার সময়।"
                        : "Real-time queue tracking of freight trucks, passenger buses, and operational ferries across BD waterways."}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button
                    onClick={handleManualFerryRefresh}
                    disabled={isRefreshingFerry}
                    className="inline-flex items-center gap-2 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800 px-3.5 py-2 text-xs font-bold hover:bg-cyan-100 dark:hover:bg-cyan-900/60 transition-all shadow-2xs cursor-pointer active:scale-95 disabled:opacity-50"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${isRefreshingFerry ? "animate-spin text-cyan-600" : ""}`} />
                    <span>{lang === "bn" ? "এখনই রিফ্রেশ করুন" : "Refresh Now"}</span>
                  </button>
                </div>
              </div>

              {/* Toast / Sync Notification */}
              {lastRefreshedNotice && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-2.5 text-xs text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300 flex items-center gap-2 animate-in fade-in slide-in-from-top-1">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>{lastRefreshedNotice}</span>
                </div>
              )}

              {/* 4 Total Stats Banner */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="rounded-2xl border border-amber-200/70 bg-amber-50/50 p-3.5 dark:border-amber-900/40 dark:bg-amber-950/20">
                  <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 block mb-1">
                    🚛 {lang === "bn" ? "মোট অপেক্ষমাণ ট্রাক" : "Total Waiting Trucks"}
                  </span>
                  <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                    {totalWaitingTrucksAll}
                  </strong>
                </div>

                <div className="rounded-2xl border border-blue-200/70 bg-blue-50/50 p-3.5 dark:border-blue-900/40 dark:bg-blue-950/20">
                  <span className="text-[11px] font-bold text-blue-700 dark:text-blue-400 block mb-1">
                    🚌 {lang === "bn" ? "মোট অপেক্ষমাণ বাস" : "Total Waiting Buses"}
                  </span>
                  <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                    {totalWaitingBusesAll}
                  </strong>
                </div>

                <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/50 p-3.5 dark:border-emerald-900/40 dark:bg-emerald-950/20">
                  <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 block mb-1">
                    🚗 {lang === "bn" ? "মোট ছোট গাড়ি" : "Total Small Cars"}
                  </span>
                  <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                    {totalWaitingCarsAll}
                  </strong>
                </div>

                <div className="rounded-2xl border border-cyan-200/70 bg-cyan-50/50 p-3.5 dark:border-cyan-900/40 dark:bg-cyan-950/20">
                  <span className="text-[11px] font-bold text-cyan-700 dark:text-cyan-400 block mb-1">
                    ⛴️ {lang === "bn" ? "সক্রিয় ফেরি বহর" : "Active Ferries"}
                  </span>
                  <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                    {totalActiveFerriesAll}/{totalFerriesAssignedAll}
                  </strong>
                </div>
              </div>

              {/* Waterway River Region Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pt-2">
                {[
                  { id: "all", bn: "সকল ফেরিঘাট (৭টি)", en: "All Terminals (7)" },
                  { id: "padma", bn: "🌊 পদ্মা নদী (পাটুরিয়া ও শিমুলিয়া)", en: "Padma River" },
                  { id: "meghna", bn: "🌊 মেঘনা নদী (হরিণা ও ইলিশা)", en: "Meghna River" },
                  { id: "jamuna", bn: "🌊 যমুনা ও ব্রহ্মপুত্র (আরিচা ও চিলমারী)", en: "Jamuna & Brahmaputra" },
                  { id: "barishal-bhola", bn: "🌊 বরিশাল-ভোলা (লাহারহাট)", en: "Barishal - Bhola" },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFerryFilter(f.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-black whitespace-nowrap transition-all ${
                      ferryFilter === f.id
                        ? "bg-cyan-600 text-white shadow-xs"
                        : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                    }`}
                  >
                    {lang === "bn" ? f.bn : f.en}
                  </button>
                ))}
              </div>
            </div>

            {/* Ghats Live Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredFerryGhats.map((ghat) => (
                <div
                  key={ghat.id}
                  className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs hover:border-cyan-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 transition-all space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3.5">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="rounded-full bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300 px-2 py-0.5 text-[10px] font-black uppercase">
                            🌊 {lang === "bn" ? ghat.riverBn : ghat.riverEn}
                          </span>
                        </div>
                        <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                          {lang === "bn" ? ghat.ghatNameBn : ghat.ghatNameEn}
                        </h3>
                        <p className="text-xs text-zinc-500 mt-0.5">
                          {lang === "bn" ? ghat.connectingDistrictsBn : ghat.connectingDistrictsEn}
                        </p>
                      </div>

                      <span className={`rounded-full px-3 py-1 text-[11px] font-black border shrink-0 ${ghat.queueColor} flex items-center gap-1.5 shadow-2xs`}>
                        <span className="h-1.5 w-1.5 rounded-full bg-current animate-ping" />
                        <span>{lang === "bn" ? ghat.queueStatusBn : ghat.queueStatusEn}</span>
                      </span>
                    </div>

                    {/* Vehicle Queue Counts */}
                    <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
                      <div className="rounded-2xl border border-amber-200/60 bg-amber-50/40 p-3 dark:border-amber-900/40 dark:bg-amber-950/20">
                        <Truck className="h-4 w-4 text-amber-600 mx-auto mb-1" />
                        <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block font-bold">
                          {lang === "bn" ? "পণ্যবাহী ট্রাক" : "Trucks"}
                        </span>
                        <strong className="text-base font-mono font-black text-zinc-900 dark:text-white">
                          {ghat.waitingTrucksCount}
                        </strong>
                      </div>

                      <div className="rounded-2xl border border-blue-200/60 bg-blue-50/40 p-3 dark:border-blue-900/40 dark:bg-blue-950/20">
                        <Bus className="h-4 w-4 text-blue-600 mx-auto mb-1" />
                        <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block font-bold">
                          {lang === "bn" ? "যাত্রীবাহী বাস" : "Buses"}
                        </span>
                        <strong className="text-base font-mono font-black text-zinc-900 dark:text-white">
                          {ghat.waitingBusesCount}
                        </strong>
                      </div>

                      <div className="rounded-2xl border border-emerald-200/60 bg-emerald-50/40 p-3 dark:border-emerald-900/40 dark:bg-emerald-950/20">
                        <Car className="h-4 w-4 text-emerald-600 mx-auto mb-1" />
                        <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block font-bold">
                          {lang === "bn" ? "ছোট গাড়ি ও মাইক্রো" : "Cars/Micro"}
                        </span>
                        <strong className="text-base font-mono font-black text-zinc-900 dark:text-white">
                          {ghat.waitingSmallCarsCount}
                        </strong>
                      </div>
                    </div>

                    {/* Wait Time & Crossing Duration */}
                    <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs space-y-1.5 text-zinc-700 dark:text-zinc-300 border border-zinc-100 dark:border-zinc-800">
                      <p className="flex items-start gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-cyan-600 shrink-0 mt-0.5" />
                        <span>
                          <strong>{lang === "bn" ? "অপেক্ষার সময়: " : "Approx Wait: "}</strong>
                          {lang === "bn" ? ghat.approxWaitTimeBn : ghat.approxWaitTimeEn}
                        </span>
                      </p>
                      <p className="flex items-start gap-1.5">
                        <Waves className="h-3.5 w-3.5 text-cyan-600 shrink-0 mt-0.5" />
                        <span>
                          <strong>{lang === "bn" ? "পারাপার সময়: " : "Crossing Duration: "}</strong>
                          {lang === "bn" ? ghat.crossingDurationBn : ghat.crossingDurationEn}
                        </span>
                      </p>
                      <p className="flex items-start gap-1.5 text-[11px] text-zinc-500">
                        <AlertCircle className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
                        <span>
                          <strong>{lang === "bn" ? "চ্যানেল অবস্থা: " : "Channel Advisory: "}</strong>
                          {lang === "bn" ? ghat.channelConditionBn : ghat.channelConditionEn}
                        </span>
                      </p>
                    </div>

                    {/* Active Ferry Fleet on Duty */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-zinc-600 dark:text-zinc-400">
                          {lang === "bn" ? "সক্রিয় ফেরি বহর:" : "Active Fleet on Duty:"}
                        </span>
                        <span className="rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 px-2 py-0.5 text-[10px] font-black">
                          {ghat.activeFerriesCount}/{ghat.totalFerriesAssigned} {lang === "bn" ? "টি সচল" : "in service"}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {ghat.activeFerryNames.map((ferryName, idx) => (
                          <span
                            key={idx}
                            className="rounded-lg bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-[10px] font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-700"
                          >
                            ⛴️ {ferryName}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom / Contacts & Timestamp */}
                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <span className="text-[10px] font-mono text-zinc-400">
                      ⏱️ {lang === "bn" ? `হালনাগাদ: ${ghat.lastUpdatedMinutesAgo} মিনিট আগে (${ghat.lastUpdatedTimeStr})` : `Updated: ${ghat.lastUpdatedMinutesAgo}m ago (${ghat.lastUpdatedTimeStr})`}
                    </span>

                    <div className="flex items-center gap-3">
                      <a
                        href={`tel:${ghat.controlRoomPhone.split(" ")[0]}`}
                        className="font-bold text-cyan-700 hover:text-cyan-800 dark:text-cyan-400 inline-flex items-center gap-1 text-[11px]"
                      >
                        <Phone className="h-3 w-3" />
                        <span>{ghat.controlRoomPhone}</span>
                      </a>

                      <a
                        href="tel:16111"
                        className="rounded-lg bg-zinc-100 dark:bg-zinc-800 px-2 py-1 text-[10px] font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                      >
                        {lang === "bn" ? "হটলাইন ১৬১১১" : "Hotline 16111"}
                      </a>
                    </div>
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
