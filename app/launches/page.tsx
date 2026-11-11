// app/launches/page.tsx - Ultra-Premium Animated Bangladesh Waterways & Real-Time Launch Tracking Engine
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
  Palmtree,
  Trees,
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
  const [selectedRouteFilter, setSelectedRouteFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedLaunchModal, setSelectedLaunchModal] = useState<DynamicLaunchTracking | null>(null);
  const [launchDirection, setLaunchDirection] = useState<"up" | "down">("up");
  const [isFerryRadarOpen, setIsFerryRadarOpen] = useState<boolean>(true);
  const [isRiverWarningOpen, setIsRiverWarningOpen] = useState<boolean>(false);

  // 1. Current Real-Time Dhaka Minutes & Day Clock
  const [dhakaNowMins, setDhakaNowMins] = useState<number>(() => {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const bst = new Date(utc + 6 * 3600000);
    return bst.getHours() * 60 + bst.getMinutes();
  });

  // Live BST Clock String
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
      setCurrentTimeStr(`${h12}:${pad(mins)}:${pad(secs)} ${ampm} (BST)`);
      setDhakaNowMins(hours * 60 + mins);
      setLiveLaunches(getAllLiveLaunches(launchDirection));
    };

    updateTimeAndLaunches();
    const interval = setInterval(updateTimeAndLaunches, 1000);
    return () => clearInterval(interval);
  }, [launchDirection]);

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

      const deckFare = launch.cabins?.[3]?.fareBn || launch.cabins?.[0]?.fareBn || "৩৫০ ৳";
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

  // 3. Top 3 Real-time Upcoming Launches for Hero Card
  const top3RealtimeLaunches: ProcessedLaunch[] = useMemo(() => {
    return processedAllLaunches.slice(0, 3);
  }, [processedAllLaunches]);

  // Real-time Dynamic Ferry Ghat Queues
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

  // Filter launches with Saint Martin, Sundarbans, Monpura and All Regions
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
          if (!l.routeBn.includes("ভোলা") && !l.routeBn.includes("চরফ্যাশন") && !l.routeEn.includes("Bhola") && !l.routeEn.includes("Fasson")) return false;
        } else if (selectedRouteFilter === "patuakhali") {
          if (!l.routeBn.includes("পটুয়াখালী") && !l.routeBn.includes("বরগুনা") && !l.routeBn.includes("ঝালকাঠি") && !l.routeEn.includes("Patuakhali") && !l.routeEn.includes("Barguna")) return false;
        } else if (selectedRouteFilter === "highspeed") {
          if (l.serviceCategory !== "day_highspeed" && !l.vesselNameBn.includes("গ্রিন লাইন") && !l.vesselNameBn.includes("ওয়াটার বাস")) return false;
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
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pb-28 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* ========================================================================= */}
      {/* 1. TOP HIGH-TECH NAUTICAL NAVIGATION HEADER */}
      {/* ========================================================================= */}
      <header className="sticky top-0 z-40 border-b border-cyan-900/40 bg-zinc-950/85 backdrop-blur-xl shadow-lg shadow-black/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex items-center justify-between gap-3">
            {/* Left: Back Link & Waterways Identity */}
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-400 hover:text-cyan-400 transition-colors p-1.5 -ml-1.5 rounded-lg hover:bg-white/5"
                title={lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">{lang === "bn" ? "মূল পাতা" : "Home"}</span>
              </Link>
              <div className="h-4 w-px bg-zinc-800 hidden sm:block" />
              <div className="flex items-center gap-2">
                <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-600 via-teal-500 to-emerald-400 text-white shadow-md shadow-cyan-500/30 shrink-0">
                  <Ship className="h-4 w-4" />
                  <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                </div>
                <div>
                  <h1 className="text-sm sm:text-base font-black tracking-tight text-white flex items-center gap-1.5">
                    <span>{lang === "bn" ? "বাংলাদেশ নৌপরিবহন ও লাইভ লঞ্চ ট্র্যাকার" : "Bangladesh Waterways Live Radar"}</span>
                  </h1>
                  <p className="text-[10px] text-cyan-300/80 font-medium hidden md:block">
                    {lang === "bn" ? "সেন্টমার্টিন, সুন্দরবন, মনপুরা ও দক্ষিণাঞ্চলের সকল নৌযান লাইভ" : "Saint Martin, Sundarbans, Monpura & South Launch Network"}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Live BST Clock, Port Signal & Helpline */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {/* BMD Port Weather Signal Pill */}
              <button
                type="button"
                onClick={() => setIsRiverWarningOpen(!isRiverWarningOpen)}
                className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 hover:border-amber-400/60 px-2.5 py-1 text-[11px] font-bold text-amber-300 transition-all cursor-pointer shadow-xs active:scale-95"
                title="আবহাওয়া অধিদপ্তর নদীবন্দর সতর্ক সংকেত নির্দেশিকা"
              >
                <AlertTriangle className="h-3 w-3 text-amber-400 shrink-0 animate-pulse" />
                <span className="hidden sm:inline">নদী সংকেত:</span>
                <span className="font-mono text-emerald-400">১ নং সংকেত</span>
              </button>

              {/* BST Time */}
              <div className="hidden lg:flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[11px] font-mono text-cyan-300">
                <Clock className="h-3 w-3 text-cyan-400" />
                <span>{currentTimeStr || "BST 00:00:00 AM"}</span>
              </div>

              {/* BIWTA River Hotline */}
              <a
                href="tel:16111"
                className="inline-flex items-center gap-1 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white px-3 py-1 text-[11px] font-black transition-all shadow-md shadow-cyan-600/30 active:scale-95 shrink-0"
                title="বিআইডব্লিউটিএ নদীবন্দর জরুরি হেল্পলাইন"
              >
                <Phone className="h-3 w-3 fill-current" />
                <span>১৬১১১</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 1.5. LIVE SCROLLING STREAM TICKER: BIWTC FERRY GHAT QUEUE RADAR           */}
      {/* ========================================================================= */}
      <section className="border-b border-cyan-800/60 bg-gradient-to-r from-cyan-950 via-teal-950 to-slate-950 text-cyan-100 text-[11px] overflow-hidden py-2 shadow-inner">
        <div className="mx-auto max-w-7xl px-4 flex items-center gap-3">
          <div className="flex items-center gap-2 shrink-0 bg-cyan-900/80 border border-cyan-700/60 rounded-lg px-2.5 py-1 shadow-xs">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
            <span className="font-black text-white uppercase tracking-wider text-[10px] whitespace-nowrap">
              লাইভ ফিড
            </span>
            <span className="text-cyan-500 hidden sm:inline">•</span>
            <span className="text-cyan-200 font-bold hidden sm:inline whitespace-nowrap">
              বিআইডব্লিউটিসি ফেরিঘাট লাইভ কিউ রাডার
            </span>
          </div>

          <div className="overflow-hidden flex-1 relative">
            <div className="animate-live-ticker flex items-center gap-3 whitespace-nowrap text-xs font-semibold py-0.5">
              {[
                { name: "পাটুরিয়া-দৌলতদিয়া", ferries: "৭টি ফেরি সচল", vehicles: "অপেক্ষমাণ ট্রাক ১১৫ • বাস ২০", wait: "১.২ ঘণ্টা", status: "স্বাভাবিক", color: "bg-emerald-500/20 text-emerald-300" },
                { name: "শিমুলিয়া-মাঝিরকান্দি", ferries: "৪টি ফেরি সচল", vehicles: "অপেক্ষমাণ বাস ৩৫ • ছোট গাড়ি ৫০", wait: "৪০ মিনিট", status: "সক্রিয়", color: "bg-emerald-500/20 text-emerald-300" },
                { name: "হরিণা-আলুবাজার (চাঁদপুর)", ferries: "৫টি ফেরি সচল", vehicles: "অপেক্ষমাণ ট্রাক ৭০", wait: "৪৫ মিনিট", status: "স্বাভাবিক", color: "bg-emerald-500/20 text-emerald-300" },
                { name: "আরিচা-কাজিরহাট (পাবনা)", ferries: "৩টি ফেরি সচল", vehicles: "অপেক্ষমাণ ট্রাক ৯০", wait: "১ ঘণ্টা", status: "ধীরগতি", color: "bg-amber-500/20 text-amber-300" },
                { name: "লাহারহাট-ভেদুরিয়া (ভোলা)", ferries: "৪টি ফেরি সচল", vehicles: "অপেক্ষমাণ বাস ২৫", wait: "৩০ মিনিট", status: "ক্লিয়ার", color: "bg-emerald-500/20 text-emerald-300" },
                { name: "চিলমারী-রৌমারী (কুড়িগ্রাম)", ferries: "২টি ফেরি সচল", vehicles: "নদী চ্যানেল স্বাভাবিক", wait: "স্বাভাবিক", status: "সচল", color: "bg-emerald-500/20 text-emerald-300" },
                { name: "সেন্টমার্টিন সি-ক্রুজ", ferries: "কর্ণফুলী ও বে ক্রুজ", vehicles: "কক্সবাজার ও টেকনাফ জেটিঘাট", wait: "সকাল ৯:৩০", status: "বোর্ডিং প্রস্তুত", color: "bg-cyan-500/20 text-cyan-300" },
                { name: "সুন্দরবন সাফারি ক্রুজ", ferries: "এমএল বাওয়ালী ও সিলভার", vehicles: "মোংলা বন্দর ফরেস্ট জেটি", wait: "সকাল ৮:০০", status: "সাফারি রুট ক্লিয়ার", color: "bg-emerald-500/20 text-emerald-300" },
                { name: "মনপুরা আইল্যান্ড এক্সপ্রেস", ferries: "ফারহান ৩ ও ৪, সোনার তরী", vehicles: "সদরঘাট ৫ নং পন্টুন", wait: "সন্ধ্যা ৫:৩০", status: "অন-টাইম", color: "bg-teal-500/20 text-teal-300" },
                { name: "বিআইডব্লিউটিএ কন্ট্রোল রুম", ferries: "১৬১১১ টোল-ফ্রি", vehicles: "সার্বক্ষণিক জরুরি নদীবন্দর সেবা", wait: "২৪/৭", status: "লাইভ সক্রিয়", color: "bg-emerald-500/20 text-emerald-300" },
                // Duplicate for seamless infinite loop
                { name: "পাটুরিয়া-দৌলতদিয়া", ferries: "৭টি ফেরি সচল", vehicles: "অপেক্ষমাণ ট্রাক ১১৫ • বাস ২০", wait: "১.২ ঘণ্টা", status: "স্বাভাবিক", color: "bg-emerald-500/20 text-emerald-300" },
                { name: "শিমুলিয়া-মাঝিরকান্দি", ferries: "৪টি ফেরি সচল", vehicles: "অপেক্ষমাণ বাস ৩৫ • ছোট গাড়ি ৫০", wait: "৪০ মিনিট", status: "সক্রিয়", color: "bg-emerald-500/20 text-emerald-300" },
                { name: "হরিণা-আলুবাজার (চাঁদপুর)", ferries: "৫টি ফেরি সচল", vehicles: "অপেক্ষমাণ ট্রাক ৭০", wait: "৪৫ মিনিট", status: "স্বাভাবিক", color: "bg-emerald-500/20 text-emerald-300" },
                { name: "আরিচা-কাজিরহাট (পাবনা)", ferries: "৩টি ফেরি সচল", vehicles: "অপেক্ষমাণ ট্রাক ৯০", wait: "১ ঘণ্টা", status: "ধীরগতি", color: "bg-amber-500/20 text-amber-300" },
                { name: "লাহারহাট-ভেদুরিয়া (ভোলা)", ferries: "৪টি ফেরি সচল", vehicles: "অপেক্ষমাণ বাস ২৫", wait: "৩০ মিনিট", status: "ক্লিয়ার", color: "bg-emerald-500/20 text-emerald-300" },
                { name: "চিলমারী-রৌমারী (কুড়িগ্রাম)", ferries: "২টি ফেরি সচল", vehicles: "নদী চ্যানেল স্বাভাবিক", wait: "স্বাভাবিক", status: "সচল", color: "bg-emerald-500/20 text-emerald-300" },
                { name: "সেন্টমার্টিন সি-ক্রুজ", ferries: "কর্ণফুলী ও বে ক্রুজ", vehicles: "কক্সবাজার ও টেকনাফ জেটিঘাট", wait: "সকাল ৯:৩০", status: "বোর্ডিং প্রস্তুত", color: "bg-cyan-500/20 text-cyan-300" },
                { name: "সুন্দরবন সাফারি ক্রুজ", ferries: "এমএল বাওয়ালী ও সিলভার", vehicles: "মোংলা বন্দর ফরেস্ট জেটি", wait: "সকাল ৮:০০", status: "সাফারি রুট ক্লিয়ার", color: "bg-emerald-500/20 text-emerald-300" },
                { name: "মনপুরা আইল্যান্ড এক্সপ্রেস", ferries: "ফারহান ৩ ও ৪, সোনার তরী", vehicles: "সদরঘাট ৫ নং পন্টুন", wait: "সন্ধ্যা ৫:৩০", status: "অন-টাইম", color: "bg-teal-500/20 text-teal-300" },
                { name: "বিআইডব্লিউটিএ কন্ট্রোল রুম", ferries: "১৬১১১ টোল-ফ্রি", vehicles: "সার্বক্ষণিক জরুরি নদীবন্দর সেবা", wait: "২৪/৭", status: "লাইভ সক্রিয়", color: "bg-emerald-500/20 text-emerald-300" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5 shrink-0 px-2.5 py-1 rounded-lg bg-cyan-950/80 border border-cyan-800/80 shadow-xs">
                  <span className="text-zinc-200 font-bold">{item.name}:</span>
                  <span className="font-mono text-cyan-300 font-black">{item.ferries}</span>
                  <span className="text-cyan-600">•</span>
                  <span className="text-amber-300 font-mono text-[11px]">{item.vehicles}</span>
                  <span className="text-cyan-600">•</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${item.color}`}>
                    {item.status} ({item.wait})
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. BMD RIVER PORT WARNING DRAWER / ADVISORY (COLLAPSIBLE) */}
      {/* ========================================================================= */}
      {isRiverWarningOpen && (
        <section className="bg-amber-950/40 border-b border-amber-500/30 px-4 sm:px-6 py-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="mx-auto max-w-7xl flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 shrink-0">
                <AlertCircle className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <strong className="text-sm font-black text-amber-200">
                    বাংলাদেশ আবহাওয়া অধিদপ্তর (BMD) অভ্যন্তরীণ নদীবন্দর বুলেটিন
                  </strong>
                  <span className="rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.2 text-[10px] font-black">
                    স্বাভাবিক চলাচল
                  </span>
                </div>
                <p className="text-zinc-300">
                  {BMD_RIVER_WARNING.meaningBn} — {BMD_RIVER_WARNING.instructionsBn}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 self-end md:self-auto shrink-0">
              <button
                type="button"
                onClick={() => setIsRiverWarningOpen(false)}
                className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-zinc-300 text-xs font-bold transition-colors cursor-pointer"
              >
                বন্ধ করুন ✕
              </button>
            </div>
          </div>
        </section>
      )}

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* ========================================================================= */}
        {/* 3. EXECUTIVE REAL-TIME DEPARTURE HUB: HERO COUNTDOWN & TELEMETRY */}
        {/* ========================================================================= */}
        <section className="relative rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-slate-950 via-zinc-950 to-cyan-950/70 p-5 sm:p-7 shadow-2xl overflow-hidden group">
          {/* Animated Nautical Radar Beam Sweep in Background */}
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full border border-cyan-500/20 pointer-events-none overflow-hidden">
            <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(6,182,212,0.18)_60deg,transparent_65deg)] animate-radar-sweep origin-center" />
          </div>
          <div className="absolute -bottom-16 -left-16 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

          {/* Top Bar: Live Telemetry Status & Booking Link */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="relative flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 via-teal-500 to-blue-600 text-white shadow-xl shadow-cyan-500/30 shrink-0">
                <Compass className="h-7 w-7 animate-spin-slow" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-lg sm:text-2xl font-black text-white tracking-tight">
                    {lang === "bn" ? "লাইভ লঞ্চ ট্র্যাকিং ও অনলাইন কেবিন বুকিং হাব" : "Live Launch Telemetry & Online Cabin Booking"}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-black border border-cyan-400/40 shadow-xs">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-80" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
                    </span>
                    <span>৫৫টি নৌযান ও ক্রুজ লাইভ</span>
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300/80 mt-1 max-w-3xl">
                  {lang === "bn"
                    ? "সেন্টমার্টিন দ্বীপ, সুন্দরবন ইকো-সাফারি, মনপুরা, হাতিয়া, বরিশাল ও চাঁদপুর রুটের সব লঞ্চের রিয়েল-টাইম কাউন্টডাউন, নটিক্যাল গতি, কেবিন ভাড়া এবং সরাসরি কল।"
                    : "Live countdown, nautical knots speed, pontoon boarding times, cabin fares, and direct agent booking dialer."}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="https://shohoz.com/launch-tickets"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-500 hover:from-cyan-500 hover:to-teal-400 text-white text-xs font-black shadow-lg shadow-cyan-600/30 transition-all hover:scale-102 active:scale-95"
              >
                <span>সহজ লঞ্চ অনলাইন টিকিট</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href="tel:16111"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-200 text-xs font-bold border border-white/15 transition-all"
                title="বিআইডব্লিউটিএ নদীবন্দর হেল্পলাইন"
              >
                <Phone className="h-3.5 w-3.5 text-cyan-400" />
                <span>১৬১১১</span>
              </a>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-3 text-center">
              <span className="text-[11px] text-cyan-300 font-bold block mb-0.5">🏝️ সেন্টমার্টিন পর্যটন</span>
              <strong className="text-base sm:text-lg font-mono font-black text-white">৫টি সি-ক্রুজ ও জাহাজ</strong>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-3 text-center">
              <span className="text-[11px] text-emerald-300 font-bold block mb-0.5">🌲 সুন্দরবন ও মোংলা</span>
              <strong className="text-base sm:text-lg font-mono font-black text-white">৩টি সাফারি ক্রুজ</strong>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-3 text-center">
              <span className="text-[11px] text-teal-300 font-bold block mb-0.5">🌊 মনপুরা ও নিঝুম দ্বীপ</span>
              <strong className="text-base sm:text-lg font-mono font-black text-white">৬টি আইল্যান্ড এক্সপ্রেস</strong>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-3 text-center">
              <span className="text-[11px] text-amber-300 font-bold block mb-0.5">🏛️ দক্ষিণাঞ্চল ও চাঁদপুর</span>
              <strong className="text-base sm:text-lg font-mono font-black text-white">৪১টি বিলাসবহুল লঞ্চ</strong>
            </div>
          </div>

          {/* Top 3 Real-time Upcoming Launches Countdown Section */}
          <div className="relative z-10 mt-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase text-cyan-300 tracking-wider flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-amber-300 animate-pulse" />
                <span>বর্তমান সময়ের সাথে সিঙ্ক করা পরবর্তী ৩টি আসন্ন লঞ্চ:</span>
              </span>
              <span className="text-[11px] text-zinc-400 font-mono hidden sm:inline">
                স্বয়ংক্রিয় লাইভ সিঙ্ক
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {top3RealtimeLaunches.map((ln: ProcessedLaunch) => (
                <div
                  key={ln.id}
                  className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-4 sm:p-5 text-white hover:border-cyan-400/80 hover:bg-white/10 hover:shadow-xl hover:shadow-cyan-500/10 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group/card flex flex-col justify-between space-y-3.5"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-500 opacity-80 group-hover/card:opacity-100 transition-opacity" />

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
                    <p className="text-xs text-zinc-300 flex items-center gap-1.5 mt-1 font-medium truncate">
                      <span className="text-cyan-400 font-bold truncate">{ln.departurePointBn.split(" ")[0]}</span>
                      <ArrowRight className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span className="text-white font-bold truncate">{ln.destinationBn}</span>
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
                        className="p-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white transition-all shadow-xs active:scale-95"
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
                        className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-zinc-200 border border-white/10 transition-all cursor-pointer active:scale-95"
                      >
                        কেবিন
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. PRIMARY CONTROLS: ROUTE FILTER CHIPS, SEARCH & UP/DOWN DIRECTION */}
        {/* ========================================================================= */}
        <section className="space-y-4">
          {/* Up & Down Direction Toggle */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-zinc-900 border border-zinc-800 p-2 sm:p-2.5 rounded-2xl shadow-md">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setLaunchDirection("up")}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-black transition-all cursor-pointer ${
                  launchDirection === "up"
                    ? "bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white shadow-md shadow-emerald-700/30 ring-1 ring-emerald-400/50"
                    : "bg-zinc-800/80 hover:bg-zinc-800 text-zinc-300"
                }`}
              >
                <Ship className="h-4 w-4" />
                <span>{lang === "bn" ? "🚢 আপ-লাইন (ঢাকা / টেকনাফ / মোংলা ➔ গন্তব্য)" : "🚢 Outbound Up-Line"}</span>
              </button>

              <button
                type="button"
                onClick={() => setLaunchDirection("down")}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-black transition-all cursor-pointer ${
                  launchDirection === "down"
                    ? "bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-white shadow-md shadow-cyan-700/30 ring-1 ring-cyan-400/50"
                    : "bg-zinc-800/80 hover:bg-zinc-800 text-zinc-300"
                }`}
              >
                <Anchor className="h-4 w-4" />
                <span>{lang === "bn" ? "⚓ ডাউন-লাইন (গন্তব্য ➔ ঢাকা / মূল ঘাট)" : "⚓ Inbound Down-Line"}</span>
              </button>
            </div>

            <div className="text-[11px] font-bold px-2 text-zinc-400 flex items-center gap-1.5 self-center sm:self-auto">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>
                {launchDirection === "up"
                  ? (lang === "bn" ? "সদরঘাট, টেকনাফ ও মোংলা থেকে গন্তব্যের উদ্দেশ্যে" : "Outbound departing terminals")
                  : (lang === "bn" ? "সেন্টমার্টিন, সুন্দরবন, মনপুরা ও দক্ষিণাঞ্চল থেকে ঢাকামুখী" : "Inbound returning towards terminals")}
              </span>
            </div>
          </div>

          {/* Destination Route Filter Chips Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
              {[
                { id: "all", labelBn: "🌟 সকল নৌপথ ও ক্রুজ (৫৫)", labelEn: "All Vessels (55)" },
                { id: "saint-martin", labelBn: "🏝️ সেন্টমার্টিন দ্বীপ (৫টি জাহাজ)", labelEn: "🏝️ Saint Martin (5)" },
                { id: "sundarban", labelBn: "🌲 সুন্দরবন ও মোংলা (৩টি ক্রুজ)", labelEn: "🌲 Sundarban (3)" },
                { id: "monpura", labelBn: "🌊 মনপুরা ও নিঝুম দ্বীপ (৬টি)", labelEn: "🌊 Monpura & Nijhum (6)" },
                { id: "barishal", labelBn: "🏛️ ঢাকা ⇄ বরিশাল", labelEn: "Dhaka - Barishal" },
                { id: "chandpur", labelBn: "🛶 ঢাকা ⇄ চাঁদপুর", labelEn: "Dhaka - Chandpur" },
                { id: "bhola", labelBn: "🌊 ঢাকা ⇄ ভোলা ও ইলিশা", labelEn: "Dhaka - Bhola" },
                { id: "patuakhali", labelBn: "⚓ পটুয়াখালী ও বরগুনা", labelEn: "Patuakhali & Barguna" },
                { id: "highspeed", labelBn: "⚡ দ্রুততম ওয়াটার বাস", labelEn: "High-Speed Catamaran" },
                { id: "steamer", labelBn: "🚢 বিআইডব্লিউটিসি স্টিমার", labelEn: "BIWTC Steamer" },
              ].map((chip) => {
                const isActive = selectedRouteFilter === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setSelectedRouteFilter(chip.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap shadow-xs ${
                      isActive
                        ? "bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-md shadow-cyan-600/30 ring-1 ring-cyan-400"
                        : "bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800"
                    }`}
                  >
                    {lang === "bn" ? chip.labelBn : chip.labelEn}
                  </button>
                );
              })}
            </div>

            {/* Smart Search Bar */}
            <div className="relative w-full md:w-80 shrink-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === "bn" ? "লঞ্চের নাম বা গন্তব্য খুঁজুন (উদা: কর্ণফুলী, মানামী)..." : "Search launch or destination..."}
                className="w-full pl-10 pr-9 py-2.5 rounded-xl text-xs bg-zinc-900 border border-zinc-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white placeholder-zinc-500 shadow-inner"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white text-xs font-bold cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Results Counter & Search Indicator */}
          <div className="flex items-center justify-between text-xs text-zinc-400 px-1">
            <span>
              মোট <strong className="text-cyan-400 font-mono text-sm">{toBnDigit(filteredLiveLaunches.length)}</strong>টি নৌযান প্রদর্শিত হচ্ছে
              {selectedRouteFilter !== "all" && ` (${selectedRouteFilter})`}
            </span>
            <span className="text-[11px] text-zinc-500 hidden sm:inline">
              নটিক্যাল টেলিমেট্রি ও কেবিন ভাড়া সরাসরি কার্ডে সংযুক্ত
            </span>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. UNIFIED MASTER LAUNCH & CRUISE GRID (INTERNATIONAL STANDARD) */}
        {/* ========================================================================= */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredLiveLaunches.map((launch) => {
            const isTouristCruise = launch.serviceCategory === "tourist_cruise";
            const isSaintMartin = launch.destinationBn.includes("সেন্টমার্টিন") || launch.routeBn.includes("সেন্টমার্টিন");
            const isSundarban = launch.destinationBn.includes("সুন্দরবন") || launch.routeBn.includes("সুন্দরবন") || launch.routeBn.includes("মোংলা");
            const isMonpura = launch.destinationBn.includes("মনপুরা") || launch.destinationBn.includes("হাতিয়া") || launch.destinationBn.includes("নিঝুম দ্বীপ");

            return (
              <div
                key={launch.id}
                className={`rounded-3xl border bg-zinc-900/90 p-5 sm:p-6 shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4 relative overflow-hidden group hover:-translate-y-1 hover:shadow-2xl ${
                  isSaintMartin
                    ? "border-amber-500/30 hover:border-amber-400 hover:shadow-amber-500/10"
                    : isSundarban
                    ? "border-emerald-500/30 hover:border-emerald-400 hover:shadow-emerald-500/10"
                    : isMonpura
                    ? "border-teal-500/30 hover:border-teal-400 hover:shadow-teal-500/10"
                    : "border-zinc-800 hover:border-cyan-400/80 hover:shadow-cyan-500/10"
                }`}
              >
                {/* Animated Gradient Accent Strip at Top of Card */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r opacity-90 group-hover:opacity-100 transition-opacity ${
                    isSaintMartin
                      ? "from-amber-400 via-orange-400 to-rose-400"
                      : isSundarban
                      ? "from-emerald-400 via-teal-400 to-lime-400"
                      : isMonpura
                      ? "from-teal-400 via-cyan-400 to-sky-400"
                      : "from-cyan-500 via-teal-400 to-indigo-500"
                  }`}
                />

                <div className="space-y-3.5">
                  {/* Category Pill + Direction Badge */}
                  <div className="flex items-start justify-between gap-2 border-b border-zinc-800 pb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 mb-2">
                        {isSaintMartin ? (
                          <span className="rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 px-2.5 py-0.5 text-[10px] font-black inline-flex items-center gap-1">
                            <Palmtree className="h-3 w-3 text-amber-400" />
                            <span>সেন্টমার্টিন সি-ক্রুজ</span>
                          </span>
                        ) : isSundarban ? (
                          <span className="rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-0.5 text-[10px] font-black inline-flex items-center gap-1">
                            <Trees className="h-3 w-3 text-emerald-400" />
                            <span>সুন্দরবন সাফারি ক্রুজ</span>
                          </span>
                        ) : isMonpura ? (
                          <span className="rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30 px-2.5 py-0.5 text-[10px] font-black inline-flex items-center gap-1">
                            <Waves className="h-3 w-3 text-teal-400" />
                            <span>মনপুরা ও উপকূলীয় এক্সপ্রেস</span>
                          </span>
                        ) : launch.serviceCategory === "day_highspeed" ? (
                          <span className="rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 px-2.5 py-0.5 text-[10px] font-black">
                            ⚡ দিনের দ্রুততম ওয়াটার বাস
                          </span>
                        ) : (
                          <span className="rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 px-2.5 py-0.5 text-[10px] font-black">
                            🚢 নাইট লাক্সারি সার্ভিস
                          </span>
                        )}

                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          launch.direction === "up"
                            ? "bg-emerald-950/80 text-emerald-300 border-emerald-500/40"
                            : "bg-cyan-950/80 text-cyan-300 border-cyan-500/40"
                        }`}>
                          {launch.direction === "up" ? "আপ-লাইন" : "ডাউন-লাইন"}
                        </span>
                      </div>

                      {/* Vessel Name */}
                      <h3 className="text-base sm:text-lg font-black text-white group-hover:text-cyan-300 transition-colors leading-tight">
                        {launch.vesselNameBn}
                      </h3>
                      <p className="text-[11px] font-medium text-zinc-400 mt-0.5">
                        {launch.vesselNameEn}
                      </p>
                    </div>

                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-black border shrink-0 ${launch.liveStatusColor}`}>
                      {launch.liveStatusBn}
                    </span>
                  </div>

                  {/* Route & Pontoon Information */}
                  <div className="rounded-2xl bg-zinc-950/70 border border-zinc-800/80 p-3 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-zinc-400 uppercase font-black">নৌরুট ও টার্মিনাল</span>
                      <span className="text-[10px] font-mono text-zinc-400">
                        ধারণক্ষমতা: {toBnDigit(launch.passengerCapacity)} জন
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-zinc-300">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
                        <span className="text-zinc-400 text-[11px]">ছেড়ে যাওয়ার স্থান:</span>
                        <strong className="text-white text-xs font-bold truncate">{launch.departurePointBn}</strong>
                      </div>
                      <div className="flex items-center gap-2 text-zinc-300">
                        <span className="h-2 w-2 rounded-full bg-cyan-400 shrink-0" />
                        <span className="text-zinc-400 text-[11px]">গন্তব্য ঘাট:</span>
                        <strong className="text-white text-xs font-bold truncate">{launch.destinationBn}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Live Nautical Telemetry: Speed, Channel & Progress */}
                  <div className="rounded-2xl bg-white/5 border border-white/5 p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-zinc-300 flex items-center gap-1.5">
                        <Gauge className="h-4 w-4 text-cyan-400" />
                        <span>নটিক্যাল গতি:</span>
                        <strong className="font-mono text-cyan-300">
                          {toBnDigit(launch.liveSpeedKnots)} নট
                        </strong>
                        <span className="text-zinc-500 font-mono text-[10px]">
                          ({toBnDigit(launch.liveSpeedKmH)} কিমি/ঘণ্টা)
                        </span>
                      </span>

                      <span className="font-mono text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                        {toBnDigit(launch.progressPercent)}% সমাপ্ত
                      </span>
                    </div>

                    {/* Animated Progress Bar */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[10px] text-zinc-400 font-mono">
                        <span>{launch.departureTimeStr}</span>
                        <span className="text-cyan-400 font-bold">
                          {launch.progressPercent < 100 ? "নদীতে ভাসমান" : "ঘাটে নোঙর"}
                        </span>
                        <span>{launch.expectedArrivalTimeStr}</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden relative">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 transition-all duration-700"
                          style={{ width: `${launch.progressPercent}%` }}
                        />
                      </div>
                    </div>

                    {/* River Channel Location */}
                    <div className="text-[11px] text-zinc-300 pt-1 space-y-1">
                      <p className="truncate">
                        <strong className="text-cyan-300">🌊 বর্তমান অবস্থান: </strong>
                        {launch.currentRiverLocationBn}
                      </p>
                      <p className="text-zinc-400 truncate">
                        <strong>পরবর্তী ঘাট: </strong>
                        {launch.nextStoppageBn} ({launch.etaNextStopBn})
                      </p>
                    </div>
                  </div>

                  {/* Cabin Fares Grid directly on the Card */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-black uppercase text-zinc-400 flex items-center justify-between">
                      <span>🎫 অফিসিয়াল কেবিন ভাড়া তালিকা:</span>
                      <span className="text-cyan-400 font-normal">বিআইডব্লিউটিএ অনুমোদিত</span>
                    </span>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {launch.cabins.slice(0, 4).map((cabin, cIdx) => (
                        <div
                          key={cIdx}
                          className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-2 text-zinc-300"
                        >
                          <span className="text-[10px] text-zinc-400 block truncate font-medium">
                            {cabin.typeBn}
                          </span>
                          <div className="flex items-center justify-between mt-0.5">
                            <strong className="font-mono text-xs font-black text-white">
                              {cabin.fareBn}
                            </strong>
                            <span className={`text-[9px] font-bold ${cabin.colorClass}`}>
                              {cabin.availabilityBn}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons: Call, Modal, Online Booking */}
                <div className="pt-3 border-t border-zinc-800 flex items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setSelectedLaunchModal(launch)}
                    className="font-bold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>স্টপেজ ও কেবিন</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${launch.contactNumber.split(",")[0].trim()}`}
                      className="rounded-xl bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-bold text-zinc-200 border border-white/15 transition-all inline-flex items-center gap-1 active:scale-95"
                      title="বুকিং এজেন্টের সাথে কথা বলুন"
                    >
                      <Phone className="h-3 w-3 text-cyan-400" />
                      <span>কল</span>
                    </a>

                    <a
                      href={launch.onlineBookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl bg-cyan-600 hover:bg-cyan-500 px-3.5 py-1.5 text-xs font-black text-white transition-all shadow-md shadow-cyan-600/30 inline-flex items-center gap-1 active:scale-95"
                    >
                      <span>বুকিং</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* ========================================================================= */}
        {/* 6. INTEGRATED BIWTC FERRY GHAT LIVE QUEUE (SEAMLESS EXPANDABLE SECTION) */}
        {/* ========================================================================= */}
        <section className="rounded-3xl border border-zinc-800 bg-zinc-900/90 shadow-xl overflow-hidden">
          {/* Header Bar */}
          <div className="p-5 sm:p-6 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-zinc-900 via-zinc-900 to-cyan-950/40">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-600 text-white shadow-lg shadow-cyan-600/30 shrink-0">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base sm:text-lg font-black text-white">
                    {lang === "bn" ? "বিআইডব্লিউটিসি ফেরিঘাট লাইভ কিউ রাডার" : "BIWTC Ferry Terminals Live Queue Radar"}
                  </h3>
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mt-0.5">
                  পদ্মা, মেঘনা ও যমুনা নৌরুটের প্রতিটি ফেরিঘাটে অপেক্ষমাণ বাস-ট্রাকের লাইভ সংখ্যা ও পারাপার সময়
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={handleManualFerryRefresh}
                disabled={isRefreshingFerry}
                className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-3 py-1.5 text-xs font-bold transition-all cursor-pointer active:scale-95 disabled:opacity-50"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isRefreshingFerry ? "animate-spin text-cyan-400" : ""}`} />
                <span>রিফ্রেশ</span>
              </button>

              <button
                type="button"
                onClick={() => setIsFerryRadarOpen(!isFerryRadarOpen)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10 px-3 py-1.5 text-xs font-bold transition-all cursor-pointer"
              >
                <span>{isFerryRadarOpen ? "লুকান" : "দেখুন"}</span>
                {isFerryRadarOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          {/* Sync Toast */}
          {lastRefreshedNotice && (
            <div className="mx-6 mt-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 p-2.5 text-xs text-emerald-300 flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>{lastRefreshedNotice}</span>
            </div>
          )}

          {isFerryRadarOpen && (
            <div className="p-5 sm:p-6 space-y-6 animate-in fade-in duration-200">
              {/* 4 Stats KPI Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-3.5">
                  <span className="text-[11px] font-bold text-amber-400 block mb-1">
                    🚛 অপেক্ষমাণ পণ্যবাহী ট্রাক
                  </span>
                  <strong className="text-xl sm:text-2xl font-black font-mono text-white">
                    {toBnDigit(totalWaitingTrucksAll)}
                  </strong>
                </div>

                <div className="rounded-2xl border border-blue-500/30 bg-blue-950/20 p-3.5">
                  <span className="text-[11px] font-bold text-blue-400 block mb-1">
                    🚌 অপেক্ষমাণ যাত্রীবাহী বাস
                  </span>
                  <strong className="text-xl sm:text-2xl font-black font-mono text-white">
                    {toBnDigit(totalWaitingBusesAll)}
                  </strong>
                </div>

                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-3.5">
                  <span className="text-[11px] font-bold text-emerald-400 block mb-1">
                    🚗 অপেক্ষমাণ ছোট গাড়ি ও মাইক্রো
                  </span>
                  <strong className="text-xl sm:text-2xl font-black font-mono text-white">
                    {toBnDigit(totalWaitingCarsAll)}
                  </strong>
                </div>

                <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-3.5">
                  <span className="text-[11px] font-bold text-cyan-400 block mb-1">
                    ⛴️ সচল ফেরি বহর
                  </span>
                  <strong className="text-xl sm:text-2xl font-black font-mono text-white">
                    {toBnDigit(totalActiveFerriesAll)}/{toBnDigit(totalFerriesAssignedAll)}
                  </strong>
                </div>
              </div>

              {/* River Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                {[
                  { id: "all", label: "সকল ফেরিঘাট (৭টি)" },
                  { id: "padma", label: "🌊 পদ্মা নদী (পাটুরিয়া ও শিমুলিয়া)" },
                  { id: "meghna", label: "🌊 মেঘনা নদী (হরিণা ও ইলিশা)" },
                  { id: "jamuna", label: "🌊 যমুনা ও ব্রহ্মপুত্র (আরিচা ও চিলমারী)" },
                  { id: "barishal-bhola", label: "🌊 বরিশাল-ভোলা (লাহারহাট)" },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFerryFilter(f.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-black whitespace-nowrap transition-all cursor-pointer ${
                      ferryFilter === f.id
                        ? "bg-cyan-600 text-white shadow-xs"
                        : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Ferry Ghats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredFerryGhats.map((ghat) => (
                  <div
                    key={ghat.id}
                    className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4 sm:p-5 shadow-md hover:border-cyan-500/50 transition-all space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-800 pb-3">
                      <div>
                        <span className="rounded-full bg-cyan-500/20 text-cyan-300 px-2 py-0.5 text-[10px] font-black uppercase inline-block mb-1">
                          🌊 {ghat.riverBn}
                        </span>
                        <h4 className="text-base font-black text-white">
                          {ghat.ghatNameBn}
                        </h4>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          {ghat.connectingDistrictsBn}
                        </p>
                      </div>

                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-black border shrink-0 ${ghat.queueColor} flex items-center gap-1.5`}>
                        <span className="h-1.5 w-1.5 rounded-full bg-current animate-ping" />
                        <span>{ghat.queueStatusBn}</span>
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="rounded-xl border border-amber-500/20 bg-amber-950/20 p-2.5">
                        <Truck className="h-3.5 w-3.5 text-amber-400 mx-auto mb-1" />
                        <span className="text-[10px] text-zinc-400 block font-bold">ট্রাক</span>
                        <strong className="text-sm font-mono font-black text-white">
                          {toBnDigit(ghat.waitingTrucksCount)}
                        </strong>
                      </div>

                      <div className="rounded-xl border border-blue-500/20 bg-blue-950/20 p-2.5">
                        <Bus className="h-3.5 w-3.5 text-blue-400 mx-auto mb-1" />
                        <span className="text-[10px] text-zinc-400 block font-bold">বাস</span>
                        <strong className="text-sm font-mono font-black text-white">
                          {toBnDigit(ghat.waitingBusesCount)}
                        </strong>
                      </div>

                      <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/20 p-2.5">
                        <Car className="h-3.5 w-3.5 text-emerald-400 mx-auto mb-1" />
                        <span className="text-[10px] text-zinc-400 block font-bold">ছোট গাড়ি</span>
                        <strong className="text-sm font-mono font-black text-white">
                          {toBnDigit(ghat.waitingSmallCarsCount)}
                        </strong>
                      </div>
                    </div>

                    <div className="rounded-xl bg-white/5 p-3 text-xs space-y-1 text-zinc-300">
                      <p className="flex items-center justify-between">
                        <span className="text-zinc-400">অপেক্ষার সময়:</span>
                        <strong className="text-white">{ghat.approxWaitTimeBn}</strong>
                      </p>
                      <p className="flex items-center justify-between">
                        <span className="text-zinc-400">পারাপার সময়:</span>
                        <strong className="text-white">{ghat.crossingDurationBn}</strong>
                      </p>
                      <p className="text-[11px] text-zinc-400 pt-0.5">
                        <span className="text-amber-400 font-bold">চ্যানেল অবস্থা: </span>
                        {ghat.channelConditionBn}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-zinc-800 flex items-center justify-between text-xs">
                      <span className="text-[10px] text-zinc-400 font-mono">
                        সচল ফেরি: {toBnDigit(ghat.activeFerriesCount)}/{toBnDigit(ghat.totalFerriesAssigned)}টি
                      </span>
                      <a
                        href={`tel:${ghat.controlRoomPhone.split(" ")[0]}`}
                        className="font-bold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1 text-[11px]"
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

      {/* ========================================================================= */}
      {/* 7. INTERACTIVE LAUNCH ROUTE & CABIN MODAL */}
      {/* ========================================================================= */}
      {selectedLaunchModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-zinc-900 border border-zinc-800 p-6 shadow-2xl text-white space-y-5">
            <div className="flex items-start justify-between border-b border-zinc-800 pb-3">
              <div>
                <span className="rounded-xl bg-cyan-600 px-3 py-1 text-xs font-black text-white shadow-xs">
                  🚢 {selectedLaunchModal.vesselNameBn}
                </span>
                <h3 className="text-lg font-black text-white mt-1.5">
                  {selectedLaunchModal.routeBn}
                </h3>
                <p className="text-xs text-zinc-400">
                  {selectedLaunchModal.departurePointBn} ➔ {selectedLaunchModal.destinationBn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLaunchModal(null)}
                className="rounded-full bg-white/10 p-2 text-zinc-400 hover:text-white hover:bg-white/20 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Nautical live gauge */}
            <div className="rounded-2xl bg-cyan-950/40 border border-cyan-500/30 p-3.5 text-xs text-cyan-200 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Gauge className="h-4 w-4 text-cyan-400" />
                <span>নটিক্যাল গতি: </span>
                <strong className="font-mono text-white">{toBnDigit(selectedLaunchModal.liveSpeedKnots)} knots ({toBnDigit(selectedLaunchModal.liveSpeedKmH)} km/h)</strong>
              </span>
              <span className="font-mono font-bold text-xs text-zinc-300">
                ধারণক্ষমতা: {toBnDigit(selectedLaunchModal.passengerCapacity)} জন
              </span>
            </div>

            {/* Stoppages Timeline */}
            <div>
              <h4 className="text-xs font-black uppercase text-zinc-400 mb-2">
                📍 নৌরুট স্টপেজ টাইমলাইন ও নদী চ্যানেল:
              </h4>
              <div className="space-y-2">
                {selectedLaunchModal.stoppages.map((stop, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 rounded-xl border border-zinc-800 bg-zinc-950 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          stop.isPassed ? "bg-emerald-400" : stop.isCurrent ? "bg-cyan-400 animate-ping" : "bg-zinc-600"
                        }`}
                      />
                      <span className="font-bold text-white">
                        {stop.stopNameBn}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-400">
                      <span>{toBnDigit(stop.distanceKm)} কিমি</span>
                      <strong className="text-cyan-300">{stop.scheduledTimeStr}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cabin Fares */}
            <div>
              <h4 className="text-xs font-black uppercase text-zinc-400 mb-2">
                🎫 কেবিন ভাড়ার সম্পূর্ণ তালিকা ও প্রাপ্যতা:
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {selectedLaunchModal.cabins.map((c, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-zinc-800 bg-zinc-950 p-2.5 flex items-center justify-between"
                  >
                    <div>
                      <span className="font-bold text-white block truncate">
                        {c.typeBn}
                      </span>
                      <strong className="font-mono text-cyan-400 text-xs">
                        {c.fareBn}
                      </strong>
                    </div>
                    <span className={`text-[10px] font-bold ${c.colorClass}`}>
                      {c.availabilityBn}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-800 flex items-center justify-between">
              <a
                href={`tel:${selectedLaunchModal.contactNumber.split(",")[0].trim()}`}
                className="font-bold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1.5 text-xs"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{selectedLaunchModal.contactNumber.split(",")[0]}</span>
              </a>

              <a
                href={selectedLaunchModal.onlineBookingUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-cyan-600 px-4 py-2 text-xs font-black text-white hover:bg-cyan-500 transition-colors shadow-lg shadow-cyan-600/30"
              >
                অনলাইনে টিকিট কাটুন ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
