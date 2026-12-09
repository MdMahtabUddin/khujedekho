// app/launches/page.tsx - Clean Modern International Standard Bangladesh Waterways & Live Launch Hub
"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  getLiveFerryGhats,
  BMD_RIVER_WARNING,
  FerryGhatLiveStatus,
} from "@/lib/ferryWaterwaysLive";
import {
  getAllLiveLaunches,
  DynamicLaunchTracking,
  BANGLADESH_LAUNCH_DATABASE,
} from "@/lib/launchLiveTracking";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import {
  Ship,
  Clock,
  Search,
  Phone,
  AlertCircle,
  ExternalLink,
  Truck,
  Car,
  Bus,
  Gauge,
  AlertTriangle,
  X,
  ChevronDown,
  ChevronUp,
  MapPin,
  CheckCircle2,
  RefreshCw,
  ArrowUpRight,
  SlidersHorizontal,
} from "lucide-react";

type ProcessedLaunch = (typeof BANGLADESH_LAUNCH_DATABASE)[number] & {
  depH: number;
  depM: number;
  departureTimeFormatted: string;
  diffMins: number;
  countdownLabel: string;
  statusType: "upcoming" | "boarding" | "departing" | "sailing";
  deckFare: string;
  acFare: string;
  sortWeight: number;
};

export default function LaunchSchedulePage() {
  const { lang } = useLanguage();
  const [selectedRouteFilter, setSelectedRouteFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedLaunchModal, setSelectedLaunchModal] = useState<DynamicLaunchTracking | null>(null);
  const [launchDirection, setLaunchDirection] = useState<"up" | "down">("up");
  const [isFerryRadarOpen, setIsFerryRadarOpen] = useState<boolean>(true);
  const [isRiverWarningOpen, setIsRiverWarningOpen] = useState<boolean>(false);

  const [dhakaNowMins, setDhakaNowMins] = useState<number>(() => {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const bst = new Date(utc + 6 * 3600000);
    return bst.getHours() * 60 + bst.getMinutes();
  });

  const [currentTimeStr, setCurrentTimeStr] = useState<string>("");
  const [liveLaunches, setLiveLaunches] = useState<DynamicLaunchTracking[]>([]);

  useEffect(() => {
    const updateTimeAndLaunches = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const bst = new Date(utc + 6 * 3600000);
      const hours = bst.getHours();
      const mins = bst.getMinutes();
      const secs = bst.getSeconds();
      const ampm = hours >= 12 ? "PM" : "AM";
      const h12 = hours % 12 || 12;
      const pad = (n: number) => (n < 10 ? "0" + n : n);
      setCurrentTimeStr(`${h12}:${pad(mins)}:${pad(secs)} ${ampm} BST`);
      setDhakaNowMins(hours * 60 + mins);
      setLiveLaunches(getAllLiveLaunches(launchDirection));
    };

    updateTimeAndLaunches();
    const interval = setInterval(updateTimeAndLaunches, 1000);
    return () => clearInterval(interval);
  }, [launchDirection]);

  const processedAllLaunches: ProcessedLaunch[] = useMemo(() => {
    return BANGLADESH_LAUNCH_DATABASE.map((launch: any): ProcessedLaunch => {
      const baseHour = launch.baseDepartureHour || 20.0;
      const depH = Math.floor(baseHour);
      const depM = Math.round((baseHour - depH) * 60);
      const depMins = depH * 60 + depM;

      let diffMins = depMins - dhakaNowMins;
      if (diffMins < -240) {
        diffMins += 24 * 60;
      }

      const h12 = depH > 12 ? depH - 12 : depH === 0 ? 12 : depH;
      const ampm = depH >= 12 ? "PM" : "AM";
      const mPad = depM < 10 ? `0${depM}` : `${depM}`;
      const departureTimeFormatted = `${toBnDigit(h12)}:${toBnDigit(mPad)} ${ampm}`;

      let countdownLabel = "";
      let statusType: "upcoming" | "boarding" | "departing" | "sailing" = "upcoming";

      if (diffMins > 60) {
        const hrs = Math.floor(diffMins / 60);
        const mins = diffMins % 60;
        countdownLabel = `${toBnDigit(hrs)} ঘণ্টা ${toBnDigit(mins)} মি. পর`;
        statusType = "upcoming";
      } else if (diffMins > 0 && diffMins <= 60) {
        countdownLabel = `বোর্ডিং (${toBnDigit(diffMins)} মি. বাকি)`;
        statusType = "boarding";
      } else if (diffMins <= 0 && diffMins >= -45) {
        countdownLabel = "এখন ছাড়ছে";
        statusType = "departing";
      } else {
        countdownLabel = "নদীতে চলমান";
        statusType = "sailing";
      }

      const deckFare = launch.cabins?.[3]?.fareBn || launch.cabins?.[0]?.fareBn || "৳৩৫০";
      const acFare = launch.cabins?.[1]?.fareBn || launch.cabins?.[0]?.fareBn || "৳১,২০০+";

      return {
        ...launch,
        depH,
        depM,
        departureTimeFormatted,
        diffMins,
        countdownLabel,
        statusType,
        deckFare,
        acFare,
        sortWeight: diffMins < -45 ? diffMins + 1440 : diffMins,
      };
    }).sort((a, b) => a.sortWeight - b.sortWeight);
  }, [dhakaNowMins]);

  const top3RealtimeLaunches = useMemo(
    () => processedAllLaunches.slice(0, 3),
    [processedAllLaunches]
  );

  // BIWTC Ferry Ghats
  const [ferryGhats, setFerryGhats] = useState<FerryGhatLiveStatus[]>(() => getLiveFerryGhats());
  const [ferryFilter, setFerryFilter] = useState<string>("all");
  const [ferryRefreshKey, setFerryRefreshKey] = useState<number>(0);
  const [isRefreshingFerry, setIsRefreshingFerry] = useState<boolean>(false);
  const [lastRefreshedNotice, setLastRefreshedNotice] = useState<string>("");

  useEffect(() => {
    setFerryGhats(getLiveFerryGhats(undefined, ferryRefreshKey));
    const ferryTimer = setInterval(() => {
      setFerryGhats(getLiveFerryGhats(undefined, ferryRefreshKey));
    }, 15000);
    return () => clearInterval(ferryTimer);
  }, [ferryRefreshKey]);

  const handleManualFerryRefresh = () => {
    setIsRefreshingFerry(true);
    const nextKey = ferryRefreshKey + 1;
    setFerryRefreshKey(nextKey);
    setFerryGhats(getLiveFerryGhats(undefined, nextKey));
    setLastRefreshedNotice(
      lang === "bn"
        ? "আনুমানিক চিত্র আপডেট হয়েছে (সময়ভিত্তিক মডেল)।"
        : "Estimate picture updated (time-of-day model)."
    );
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

  const filteredLiveLaunches = useMemo(() => {
    return liveLaunches.filter((l) => {
      if (selectedRouteFilter !== "all") {
        if (selectedRouteFilter === "saint-martin") {
          const isSm =
            l.destinationBn.includes("সেন্টমার্টিন") ||
            l.destinationEn.toLowerCase().includes("saint martin") ||
            l.routeBn.includes("সেন্টমার্টিন") ||
            l.routeEn.toLowerCase().includes("saint martin");
          if (!isSm) return false;
        } else if (selectedRouteFilter === "sundarban") {
          const isSb =
            l.destinationBn.includes("সুন্দরবন") ||
            l.destinationEn.toLowerCase().includes("sundarban") ||
            l.routeBn.includes("সুন্দরবন") ||
            l.routeBn.includes("মোংলা") ||
            l.routeEn.toLowerCase().includes("mongla") ||
            l.routeEn.toLowerCase().includes("sundarban");
          if (!isSb) return false;
        } else if (selectedRouteFilter === "monpura") {
          const isMp =
            l.destinationBn.includes("মনপুরা") ||
            l.destinationBn.includes("হাতিয়া") ||
            l.destinationBn.includes("নিঝুম দ্বীপ") ||
            l.destinationEn.toLowerCase().includes("monpura") ||
            l.destinationEn.toLowerCase().includes("hatiya") ||
            l.destinationEn.toLowerCase().includes("nijhum") ||
            l.routeBn.includes("মনপুরা") ||
            l.routeBn.includes("হাতিয়া") ||
            l.routeBn.includes("নিঝুম দ্বীপ") ||
            l.routeEn.toLowerCase().includes("monpura");
          if (!isMp) return false;
        } else if (selectedRouteFilter === "barishal") {
          if (!l.routeBn.includes("বরিশাল") && !l.routeEn.includes("Barishal")) return false;
        } else if (selectedRouteFilter === "chandpur") {
          if (!l.routeBn.includes("চাঁদপুর") && !l.routeEn.includes("Chandpur")) return false;
        } else if (selectedRouteFilter === "bhola") {
          if (
            !l.routeBn.includes("ভোলা") &&
            !l.routeBn.includes("চরফ্যাশন") &&
            !l.routeEn.includes("Bhola") &&
            !l.routeEn.includes("Fasson")
          )
            return false;
        } else if (selectedRouteFilter === "patuakhali") {
          if (
            !l.routeBn.includes("পটুয়াখালী") &&
            !l.routeBn.includes("বরগুনা") &&
            !l.routeBn.includes("ঝালকাঠি") &&
            !l.routeEn.includes("Patuakhali") &&
            !l.routeEn.includes("Barguna")
          )
            return false;
        } else if (selectedRouteFilter === "highspeed") {
          if (
            l.serviceCategory !== "day_highspeed" &&
            !l.vesselNameBn.includes("গ্রিন লাইন") &&
            !l.vesselNameBn.includes("ওয়াটার বাস")
          )
            return false;
        } else if (selectedRouteFilter === "steamer") {
          if (l.serviceCategory !== "biwtc_steamer") return false;
        }
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return (
          l.vesselNameBn.toLowerCase().includes(q) ||
          l.vesselNameEn.toLowerCase().includes(q) ||
          l.routeBn.toLowerCase().includes(q) ||
          l.routeEn.toLowerCase().includes(q) ||
          l.destinationBn.toLowerCase().includes(q) ||
          l.departurePointBn.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [liveLaunches, selectedRouteFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-zinc-50/70 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 pb-20">
      {/* ===================================================================== */}
      {/* 1. CLEAN INTERNATIONAL HEADER                                         */}
      {/* ===================================================================== */}
      <header className="border-b border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 sm:py-6 space-y-4">
          <div className="flex items-center justify-between gap-3 text-xs">
            <nav className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
              <Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                {lang === "bn" ? "হোম" : "Home"}
              </Link>
              <span>/</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-medium">
                {lang === "bn" ? "লঞ্চ ও নৌপরিবহন" : "Launches & Waterways"}
              </span>
            </nav>

            <div className="flex items-center gap-4">
              <Link
                href="/buses"
                className="hidden sm:inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white font-medium transition-colors"
              >
                <span>{lang === "bn" ? "বাস রুট" : "Bus Routes"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/trains"
                className="inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white font-medium transition-colors"
              >
                <span>{lang === "bn" ? "ট্রেন সময়সূচি" : "Train Schedule"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  {lang === "bn"
                    ? "বাংলাদেশ নৌপরিবহন, লঞ্চ ও ফেরিঘাট হাব"
                    : "Bangladesh Waterways, Launches & Ferry Hub"}
                </h1>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>{currentTimeStr || "BST Live"}</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {lang === "bn"
                  ? "সদরঘাট, টেকনাফ ও মোংলা থেকে বরিশাল, চাঁদপুর, ভোলা, সেন্টমার্টিন ও সুন্দরবন রুটের লঞ্চ সময়সূচি, কেবিন ভাড়া এবং ফেরিঘাটের আনুমানিক কিউ চিত্র।"
                  : "Live launch schedules, cabin fares, river channel positions, and BIWTC ferry ghat queue status."}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setIsRiverWarningOpen(!isRiverWarningOpen)}
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50 dark:bg-amber-950/40 text-xs font-semibold text-amber-800 dark:text-amber-300 cursor-pointer"
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "নদী সংকেত: ১ নং" : "Signal: #1"}</span>
              </button>

              <a
                href="tel:16111"
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 text-xs font-semibold transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>BIWTA ১৬১১১</span>
              </a>
            </div>
          </div>

          {isRiverWarningOpen && (
            <div className="rounded-xl border border-amber-200/80 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-3.5 flex items-start justify-between gap-3 text-xs">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="font-bold text-amber-900 dark:text-amber-200">
                    {lang === "bn"
                      ? "আবহাওয়া অধিদপ্তর (BMD) অভ্যন্তরীণ নদীবন্দর বুলেটিন — স্বাভাবিক চলাচল"
                      : "BMD Inland River Port Bulletin — Normal Operation"}
                  </div>
                  <p className="text-zinc-600 dark:text-zinc-300">
                    {BMD_RIVER_WARNING.meaningBn} — {BMD_RIVER_WARNING.instructionsBn}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsRiverWarningOpen(false)}
                className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {/* =================================================================== */}
        {/* 2. COMPACT NEXT 3 UPCOMING DEPARTURES                               */}
        {/* =================================================================== */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-zinc-900 dark:text-white">
              {lang === "bn" ? "পরবর্তী ৩টি আসন্ন লঞ্চ ছাড়ার সময়" : "Next 3 Upcoming Departures"}
            </h2>
            <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
              {lang === "bn" ? "সদরঘাট / মূল ঘাট সময়সূচি" : "Terminal schedule"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {top3RealtimeLaunches.map((launch, idx) => (
              <div
                key={launch.id}
                className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 flex flex-col justify-between gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                      #{toBnDigit(idx + 1)} • {launch.departureTimeFormatted}
                    </span>
                    <h3 className="text-sm font-bold text-zinc-950 dark:text-white truncate mt-0.5">
                      {lang === "bn" ? launch.vesselNameBn : launch.vesselNameEn}
                    </h3>
                  </div>

                  <span
                    className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold shrink-0 ${
                      launch.statusType === "boarding"
                        ? "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                        : launch.statusType === "departing"
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                        : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                    }`}
                  >
                    {launch.countdownLabel}
                  </span>
                </div>

                <div className="text-xs text-zinc-600 dark:text-zinc-400 truncate">
                  {lang === "bn" ? launch.routeBn : launch.routeEn}
                </div>

                <div className="pt-2.5 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                  <span className="text-zinc-500 dark:text-zinc-400 tabular-nums">
                    {lang === "bn" ? "ডেক:" : "Deck:"}{" "}
                    <strong className="text-zinc-900 dark:text-white">{launch.deckFare}</strong>
                  </span>
                  <span className="text-zinc-500 dark:text-zinc-400 tabular-nums">
                    {lang === "bn" ? "কেবিন:" : "Cabin:"}{" "}
                    <strong className="text-zinc-900 dark:text-white">{launch.acFare}</strong>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =================================================================== */}
        {/* 3. UNIFIED DIRECTION, ROUTE FILTER & SEARCH TOOLBAR                 */}
        {/* =================================================================== */}
        <section className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3.5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Direction Switcher */}
            <div className="inline-flex rounded-xl bg-zinc-100 dark:bg-zinc-800 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLaunchDirection("up")}
                className={`px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  launchDirection === "up"
                    ? "bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white shadow-2xs"
                    : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                }`}
              >
                {lang === "bn" ? "আপ-লাইন (ঢাকা ➔ গন্তব্য)" : "Outbound (From Terminal)"}
              </button>
              <button
                type="button"
                onClick={() => setLaunchDirection("down")}
                className={`px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  launchDirection === "down"
                    ? "bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white shadow-2xs"
                    : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                }`}
              >
                {lang === "bn" ? "ডাউন-লাইন (গন্তব্য ➔ ঢাকা)" : "Inbound (To Terminal)"}
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === "bn"
                    ? "লঞ্চের নাম বা গন্তব্য খুঁজুন (যেমন: মানামী, বরিশাল)..."
                    : "Search vessel or route..."
                }
                className="w-full h-9 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-800/60 pl-9 pr-8 text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Clean Route Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none text-xs pt-2 border-t border-zinc-100 dark:border-zinc-800">
            <SlidersHorizontal className="h-3.5 w-3.5 text-zinc-400 shrink-0 mr-1" />
            {[
              { id: "all", labelBn: `সব নৌযান (${toBnDigit(liveLaunches.length)})`, labelEn: `All (${liveLaunches.length})` },
              { id: "barishal", labelBn: "ঢাকা ⇄ বরিশাল", labelEn: "Barishal" },
              { id: "chandpur", labelBn: "ঢাকা ⇄ চাঁদপুর", labelEn: "Chandpur" },
              { id: "bhola", labelBn: "ভোলা ও ইলিশা", labelEn: "Bhola" },
              { id: "patuakhali", labelBn: "পটুয়াখালী ও বরগুনা", labelEn: "Patuakhali" },
              { id: "saint-martin", labelBn: "সেন্টমার্টিন", labelEn: "Saint Martin" },
              { id: "sundarban", labelBn: "সুন্দরবন ও মোংলা", labelEn: "Sundarban" },
              { id: "monpura", labelBn: "মনপুরা ও হাতিয়া", labelEn: "Monpura" },
              { id: "highspeed", labelBn: "ওয়াটার বাস", labelEn: "High-Speed" },
              { id: "steamer", labelBn: "স্টিমার", labelEn: "Steamer" },
            ].map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setSelectedRouteFilter(chip.id)}
                className={`px-3 py-1 rounded-full font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedRouteFilter === chip.id
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                }`}
              >
                {lang === "bn" ? chip.labelBn : chip.labelEn}
              </button>
            ))}
          </div>
        </section>

        {/* =================================================================== */}
        {/* 4. CLEAN LAUNCH & CRUISE LISTING GRID                               */}
        {/* =================================================================== */}
        <section className="space-y-3">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>
              {lang === "bn"
                ? `${toBnDigit(filteredLiveLaunches.length)}টি নৌযান প্রদর্শিত হচ্ছে`
                : `Showing ${filteredLiveLaunches.length} vessels`}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredLiveLaunches.map((launch) => (
              <article
                key={launch.id}
                className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 flex flex-col justify-between gap-4 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
              >
                {/* Header */}
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-zinc-950 dark:text-white truncate">
                        {lang === "bn" ? launch.vesselNameBn : launch.vesselNameEn}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                        {lang === "bn" ? launch.routeBn : launch.routeEn}
                      </p>
                    </div>

                    <span className="rounded-full bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-[10.5px] font-semibold text-zinc-700 dark:text-zinc-300 shrink-0 tabular-nums">
                      {toBnDigit(launch.progressPercent)}%
                    </span>
                  </div>

                  {/* Departure -> Arrival & Progress */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <div>
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100 block">
                          {launch.departurePointBn}
                        </span>
                        <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400 tabular-nums">
                          {launch.departureTimeStr}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100 block">
                          {launch.destinationBn}
                        </span>
                        <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                          {launch.expectedArrivalTimeStr}
                        </span>
                      </div>
                    </div>

                    <div className="h-1 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: `${launch.progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* River Channel & Speed */}
                  <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg px-2.5 py-1.5">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <MapPin className="h-3 w-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span className="truncate">{launch.currentRiverLocationBn}</span>
                    </span>
                    <span className="font-mono tabular-nums shrink-0 ml-2 inline-flex items-center gap-1">
                      <Gauge className="h-3 w-3" />
                      <span>{toBnDigit(launch.liveSpeedKnots)} kt</span>
                    </span>
                  </div>

                  {/* Clean Cabin Fare Grid */}
                  <div className="pt-2.5 border-t border-zinc-100 dark:border-zinc-800/80 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                    {launch.cabins.slice(0, 4).map((cabin, cIdx) => (
                      <div key={cIdx} className="flex items-baseline justify-between gap-1">
                        <span className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                          {cabin.typeBn}
                        </span>
                        <span className="font-mono font-semibold text-zinc-900 dark:text-white tabular-nums shrink-0">
                          {cabin.fareBn}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Clean Action Bar */}
                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedLaunchModal(launch)}
                    className="flex-1 h-9 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-800/60 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 transition-colors cursor-pointer"
                  >
                    {lang === "bn" ? "স্টপেজ ও কেবিন" : "Stops & Cabins"}
                  </button>

                  {launch.contactNumber && (
                  <a
                    href={`tel:${launch.contactNumber.split(",")[0].trim()}`}
                    className="h-9 px-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white hover:bg-zinc-50 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1 transition-colors"
                    title="কল করুন"
                  >
                    <Phone className="h-3.5 w-3.5 text-emerald-600" />
                    <span>{lang === "bn" ? "কল" : "Call"}</span>
                  </a>
                  )}

                  <a
                    href={launch.onlineBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 px-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 text-xs font-semibold inline-flex items-center gap-1 transition-colors"
                  >
                    <span>{lang === "bn" ? "বুকিং" : "Book"}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* =================================================================== */}
        {/* 5. BIWTC FERRY GHAT LIVE QUEUE RADAR                                */}
        {/* =================================================================== */}
        <section className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
          <div className="p-5 border-b border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/70 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                <Ship className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-zinc-950 dark:text-white">
                  {lang === "bn"
                    ? "বিআইডব্লিউটিসি ফেরিঘাট আনুমানিক কিউ চিত্র"
                    : "BIWTC Ferry Ghat Live Queue"}
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {lang === "bn"
                    ? "পদ্মা, মেঘনা ও যমুনা নৌরুটের ফেরিঘাটে আনুমানিক অপেক্ষমাণ যানবাহন ও পারাপার সময় (সময়ভিত্তিক মডেল — BIWTC-এর রিয়েল-টাইম ডেটা নয়)"
                    : "Waiting vehicles and crossing duration across major ferry terminals"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={handleManualFerryRefresh}
                disabled={isRefreshingFerry}
                className="h-9 px-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isRefreshingFerry ? "animate-spin" : ""}`} />
                <span>{lang === "bn" ? "রিফ্রেশ" : "Refresh"}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsFerryRadarOpen(!isFerryRadarOpen)}
                className="h-9 px-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-semibold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>{isFerryRadarOpen ? "লুকান" : "দেখুন"}</span>
                {isFerryRadarOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          {lastRefreshedNotice && (
            <div className="mx-5 mt-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-3 py-2 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{lastRefreshedNotice}</span>
            </div>
          )}

          {isFerryRadarOpen && (
            <div className="p-5 space-y-5">
              {/* Compact 4-Metric Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/70 dark:border-zinc-800 p-3">
                  <span className="text-zinc-500 block">{lang === "bn" ? "আনুমানিক সচল ফেরি" : "Active Ferries (est.)"}</span>
                  <strong className="text-base font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-400 mt-0.5 block">
                    {toBnDigit(totalActiveFerriesAll)} / {toBnDigit(totalFerriesAssignedAll)}
                  </strong>
                </div>
                <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/70 dark:border-zinc-800 p-3">
                  <span className="text-zinc-500 block">{lang === "bn" ? "আনুমানিক অপেক্ষমাণ বাস" : "Waiting Buses (est.)"}</span>
                  <strong className="text-base font-bold font-mono tabular-nums text-zinc-900 dark:text-white mt-0.5 block">
                    {toBnDigit(totalWaitingBusesAll)}
                  </strong>
                </div>
                <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/70 dark:border-zinc-800 p-3">
                  <span className="text-zinc-500 block">{lang === "bn" ? "আনুমানিক অপেক্ষমাণ ট্রাক" : "Waiting Trucks (est.)"}</span>
                  <strong className="text-base font-bold font-mono tabular-nums text-zinc-900 dark:text-white mt-0.5 block">
                    {toBnDigit(totalWaitingTrucksAll)}
                  </strong>
                </div>
                <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/70 dark:border-zinc-800 p-3">
                  <span className="text-zinc-500 block">{lang === "bn" ? "আনুমানিক ছোট গাড়ি" : "Small Cars (est.)"}</span>
                  <strong className="text-base font-bold font-mono tabular-nums text-zinc-900 dark:text-white mt-0.5 block">
                    {toBnDigit(totalWaitingCarsAll)}
                  </strong>
                </div>
              </div>

              {/* Ferry Region Filter */}
              <div className="flex items-center gap-1.5 flex-wrap text-xs">
                {[
                  { id: "all", bn: "সকল ফেরিঘাট", en: "All Ghats" },
                  { id: "padma", bn: "পাটুরিয়া-দৌলতদিয়া", en: "Paturia" },
                  { id: "meghna", bn: "চাঁদপুর-শরীয়তপুর", en: "Meghna" },
                  { id: "jamuna", bn: "আরিচা-কাজিরহাট", en: "Jamuna" },
                  { id: "barishal-bhola", bn: "লাহারহাট-ভেদুরিয়া", en: "Barishal-Bhola" },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFerryFilter(f.id)}
                    className={`px-3 py-1 rounded-full font-medium transition-colors cursor-pointer ${
                      ferryFilter === f.id
                        ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                        : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                    }`}
                  >
                    {lang === "bn" ? f.bn : f.en}
                  </button>
                ))}
              </div>

              {/* Ferry Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredFerryGhats.map((ghat) => (
                  <div
                    key={ghat.id}
                    className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-800/30 p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                          {lang === "bn" ? ghat.ghatNameBn : ghat.ghatNameEn}
                        </h3>
                        <span className="text-[11px] text-zinc-500">
                          {ghat.routeBn}
                        </span>
                      </div>
                      <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 shrink-0">
                        {toBnDigit(ghat.activeFerriesCount)}/{toBnDigit(ghat.totalFerriesAssigned)} সচল
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center text-xs bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200/70 dark:border-zinc-800 p-2">
                      <div>
                        <Truck className="h-3.5 w-3.5 text-zinc-400 mx-auto mb-0.5" />
                        <span className="font-mono font-bold text-zinc-900 dark:text-white block">
                          {toBnDigit(ghat.waitingTrucksCount)}
                        </span>
                        <span className="text-[10px] text-zinc-500">ট্রাক</span>
                      </div>
                      <div className="border-l border-zinc-100 dark:border-zinc-800">
                        <Bus className="h-3.5 w-3.5 text-zinc-400 mx-auto mb-0.5" />
                        <span className="font-mono font-bold text-zinc-900 dark:text-white block">
                          {toBnDigit(ghat.waitingBusesCount)}
                        </span>
                        <span className="text-[10px] text-zinc-500">বাস</span>
                      </div>
                      <div className="border-l border-zinc-100 dark:border-zinc-800">
                        <Car className="h-3.5 w-3.5 text-zinc-400 mx-auto mb-0.5" />
                        <span className="font-mono font-bold text-zinc-900 dark:text-white block">
                          {toBnDigit(ghat.waitingSmallCarsCount)}
                        </span>
                        <span className="text-[10px] text-zinc-500">গাড়ি</span>
                      </div>
                    </div>

                    <div className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                      <div className="flex justify-between">
                        <span>অপেক্ষা:</span>
                        <strong className="text-zinc-900 dark:text-white">{ghat.approxWaitTimeBn}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>পারাপার:</span>
                        <strong className="text-zinc-900 dark:text-white">{ghat.crossingDurationBn}</strong>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-zinc-200/70 dark:border-zinc-800 flex items-center justify-between text-xs">
                      <span className="text-[11px] text-zinc-500 truncate">{ghat.channelConditionBn}</span>
                      <a
                        href={`tel:${ghat.controlRoomPhone.split(" ")[0]}`}
                        className="font-semibold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1 shrink-0 ml-2"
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
        </section>
      </main>

      {/* ===================================================================== */}
      {/* 6. CLEAN LAUNCH ROUTE & CABIN MODAL                                   */}
      {/* ===================================================================== */}
      {selectedLaunchModal && (
        <div
          onClick={() => setSelectedLaunchModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl"
          >
            <div className="p-5 border-b border-zinc-100 dark:border-zinc-800 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                  {selectedLaunchModal.vesselNameBn}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  {selectedLaunchModal.routeBn} • {selectedLaunchModal.departurePointBn} →{" "}
                  {selectedLaunchModal.destinationBn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLaunchModal(null)}
                className="h-8 w-8 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 flex items-center justify-center text-zinc-600 dark:text-zinc-300 cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 space-y-5">
              <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-800 p-3 text-xs flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300">
                  <Gauge className="h-4 w-4 text-emerald-600" />
                  <span>নটিক্যাল গতি:</span>
                  <strong className="font-mono text-zinc-900 dark:text-white">
                    {toBnDigit(selectedLaunchModal.liveSpeedKnots)} knots ({toBnDigit(selectedLaunchModal.liveSpeedKmH)} km/h)
                  </strong>
                </span>
                <span className="font-mono text-zinc-600 dark:text-zinc-300">
                  ধারণক্ষমতা: {toBnDigit(selectedLaunchModal.passengerCapacity)} জন
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase text-zinc-500 tracking-wider">
                  স্টপেজ সময়সূচি
                </h4>
                <div className="divide-y divide-zinc-100 dark:divide-zinc-800 rounded-xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden">
                  {selectedLaunchModal.stoppages.map((stop, idx) => (
                    <div
                      key={idx}
                      className={`px-3.5 py-2.5 flex items-center justify-between text-xs ${
                        stop.isCurrent ? "bg-emerald-50/70 dark:bg-emerald-950/30" : "bg-white dark:bg-zinc-900"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${
                            stop.isPassed
                              ? "bg-emerald-600"
                              : stop.isCurrent
                              ? "bg-emerald-500 ring-4 ring-emerald-500/20"
                              : "bg-zinc-300 dark:bg-zinc-700"
                          }`}
                        />
                        <span className="font-semibold text-zinc-900 dark:text-white">
                          {stop.stopNameBn}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-500 tabular-nums">
                        <span>{toBnDigit(stop.distanceKm)} কিমি</span>
                        <strong className="text-zinc-900 dark:text-white">{stop.scheduledTimeStr}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase text-zinc-500 tracking-wider">
                  কেবিন ভাড়া ও প্রাপ্যতা
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {selectedLaunchModal.cabins.map((c, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-800/40 p-2.5 flex items-center justify-between"
                    >
                      <div>
                        <span className="font-semibold text-zinc-900 dark:text-white block">
                          {c.typeBn}
                        </span>
                        <strong className="font-mono text-emerald-700 dark:text-emerald-400">
                          {c.fareBn}
                        </strong>
                      </div>
                      <span className="text-[10.5px] font-medium text-zinc-500 dark:text-zinc-400">
                        {c.availabilityBn}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900 flex items-center justify-between">
              {selectedLaunchModal.contactNumber ? (
              <a
                href={`tel:${selectedLaunchModal.contactNumber.split(",")[0].trim()}`}
                className="font-semibold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1.5 text-xs"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{selectedLaunchModal.contactNumber.split(",")[0]}</span>
              </a>
              ) : <span />}

              <a
                href={selectedLaunchModal.onlineBookingUrl}
                target="_blank"
                rel="noreferrer"
                className="h-9 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-xs font-semibold text-white dark:text-zinc-900 inline-flex items-center gap-1.5"
              >
                <span>অনলাইনে টিকিট কাটুন</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
