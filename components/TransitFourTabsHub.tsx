// components/TransitFourTabsHub.tsx - 4 Interactive Transit Tabs: Metro/Bus, Trains/Launches, Flights, Civic Documents
"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Train,
  Bus,
  Ship,
  Plane,
  FileText,
  Clock,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Radio,
  Search,
  MapPin,
  Sparkles,
  Ticket,
  Calendar,
  Zap,
  Info,
} from "lucide-react";
import { getMetroSystemStatus, getBstDate, MetroSystemLiveStatus } from "@/lib/metroLiveTracking";
import { CITIZEN_CHECKLIST_DATA } from "@/lib/healthcarePricingData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import { DhakaLocalBusFinder } from "@/components/DhakaLocalBusFinder";
import { BANGLADESH_INTERCITY_TRAINS, LiveTrain } from "@/lib/trainLiveTracking";
import { BANGLADESH_LAUNCH_DATABASE } from "@/lib/launchLiveTracking";

export function TransitFourTabsHub() {
  type TransitTab = "metro_bus" | "train_launch" | "flight" | "civic_fees";
  const [activeTab, setActiveTab] = useState<TransitTab>("metro_bus");

  // Metro & BST live telemetry (auto-refreshes every 15 seconds)
  const [metroStatus, setMetroStatus] = useState<MetroSystemLiveStatus | null>(null);
  const [bstTotalMins, setBstTotalMins] = useState<number>(720);
  const [bstDay, setBstDay] = useState<number>(0);
  const [bstTimeStr, setBstTimeStr] = useState<string>("");

  // Filters & Search for Trains and Launches
  const [trainFilter, setTrainFilter] = useState<string>("all");
  const [trainSearch, setTrainSearch] = useState<string>("");
  const [launchFilter, setLaunchFilter] = useState<string>("all");
  const [launchSearch, setLaunchSearch] = useState<string>("");
  const [showAllTrains, setShowAllTrains] = useState<boolean>(false);
  const [showAllLaunches, setShowAllLaunches] = useState<boolean>(false);

  useEffect(() => {
    const syncLiveTransit = () => {
      const bst = getBstDate();
      setMetroStatus(getMetroSystemStatus(bst));
      const hours = bst.getHours();
      const mins = bst.getMinutes();
      setBstTotalMins(hours * 60 + mins);
      setBstDay(bst.getDay());
      const h12 = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
      const ampm = hours >= 12 ? "PM" : "AM";
      const mStr = mins < 10 ? `0${mins}` : `${mins}`;
      setBstTimeStr(`${toBnDigit(h12)}:${toBnDigit(mStr)} ${ampm}`);
    };
    syncLiveTransit();
    const timer = setInterval(syncLiveTransit, 15000);
    return () => clearInterval(timer);
  }, []);

  // Helper to compute live departure status badge based on current BST time
  const getLiveDepartureStatus = (depHour: number, depMin: number, offDayBn?: string) => {
    const dayNameBnMap = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
    const currentDayBn = dayNameBnMap[bstDay];

    if (offDayBn && offDayBn !== "নেই (দৈনিক)" && offDayBn.includes(currentDayBn)) {
      return {
        label: "🔴 আজ সাপ্তাহিক বন্ধ",
        cls: "bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300 border border-rose-300 dark:border-rose-800",
        diffMins: 9999,
        isOff: true,
      };
    }

    const depMins = depHour * 60 + depMin;
    let diff = depMins - bstTotalMins;

    // If it departed more than 5 hours ago, consider it for tomorrow
    if (diff < -300) {
      diff += 24 * 60;
    }

    if (diff > 60) {
      const hrs = Math.floor(diff / 60);
      const mins = diff % 60;
      return {
        label: `🕒 আর ${toBnDigit(hrs)} ঘণ্টা ${toBnDigit(mins)} মি. পর ছাড়বে`,
        cls: "bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300 border border-sky-300 dark:border-sky-800",
        diffMins: diff,
        isOff: false,
      };
    }
    if (diff > 0 && diff <= 60) {
      return {
        label: `🟡 বোর্ডিং চলছে (${toBnDigit(diff)} মি. বাকি)`,
        cls: "bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-200 border border-amber-400 dark:border-amber-700 animate-pulse font-black",
        diffMins: diff,
        isOff: false,
      };
    }
    if (diff <= 0 && diff >= -300) {
      const passed = Math.abs(diff);
      return {
        label: `🟢 যাত্রাপথে সচল (${toBnDigit(passed)} মি. আগে ছেড়েছে)`,
        cls: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800",
        diffMins: diff,
        isOff: false,
      };
    }
    return {
      label: "✔️ আজকের ট্রিপ সম্পন্ন",
      cls: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700",
      diffMins: diff,
      isOff: false,
    };
  };

  // 1. Process All Trains & Compute Real-Time Schedules
  const processedTrains = useMemo(() => {
    return BANGLADESH_INTERCITY_TRAINS.map((train) => {
      const [depH, depM] = (train.departureTime || "08:00").split(":").map(Number);
      const status = getLiveDepartureStatus(depH, depM, train.offDayBn);
      const sortWeight = status.isOff ? 50000 : status.diffMins < 0 ? status.diffMins + 1440 : status.diffMins;

      return {
        ...train,
        depH,
        depM,
        liveStatus: status,
        sortWeight,
      };
    }).sort((a, b) => a.sortWeight - b.sortWeight);
  }, [bstTotalMins, bstDay]);

  // Top 3 Real-time Upcoming Trains (Departing next right now!)
  const top3RealtimeTrains = useMemo(() => {
    const activeUpcoming = processedTrains.filter((t) => !t.liveStatus.isOff);
    return activeUpcoming.slice(0, 3);
  }, [processedTrains]);

  // Filtered All Trains
  const filteredAllTrains = useMemo(() => {
    return processedTrains.filter((t) => {
      const matchesFilter =
        trainFilter === "all" ||
        (trainFilter === "ctg" && (t.destinationBn.includes("চট্টগ্রাম") || t.destinationBn.includes("কক্সবাজার"))) ||
        (trainFilter === "sylhet" && t.destinationBn.includes("সিলেট")) ||
        (trainFilter === "rajshahi" && t.destinationBn.includes("রাজশাহী")) ||
        (trainFilter === "khulna" && (t.destinationBn.includes("খুলনা") || t.destinationBn.includes("বেনাপোল"))) ||
        (trainFilter === "north" && (t.destinationBn.includes("পঞ্চগড়") || t.destinationBn.includes("কুড়িগ্রাম")));

      const q = trainSearch.trim().toLowerCase();
      const matchesSearch =
        !q ||
        t.nameBn.toLowerCase().includes(q) ||
        t.trainNo.includes(q) ||
        t.destinationBn.toLowerCase().includes(q);

      return matchesFilter && matchesSearch;
    });
  }, [processedTrains, trainFilter, trainSearch]);

  // 2. Process All Launches & Compute Real-Time Schedules
  const processedLaunches = useMemo(() => {
    return BANGLADESH_LAUNCH_DATABASE.map((launch) => {
      const baseHour = launch.baseDepartureHour || 20.0;
      const depH = Math.floor(baseHour);
      const depM = Math.round((baseHour - depH) * 60);
      const status = getLiveDepartureStatus(depH, depM);
      const sortWeight = status.diffMins < 0 ? status.diffMins + 1440 : status.diffMins;

      const formatTime = (h: number, m: number) => {
        const h12 = h > 12 ? h - 12 : h === 0 ? 12 : h;
        const ampm = h >= 12 ? "PM" : "AM";
        const mStr = m < 10 ? `0${m}` : `${m}`;
        return `${toBnDigit(h12)}:${toBnDigit(mStr)} ${ampm}`;
      };

      const fareSummary =
        launch.cabins?.[3]?.fareBn
          ? `ডেক: ${launch.cabins[3].fareBn} | কেবিন: ${launch.cabins[1]?.fareBn || "১,২০০ ৳"}`
          : "ডেক: ৩৫০ ৳ | এসি কেবিন: ১,২০০+ ৳";

      return {
        ...launch,
        depH,
        depM,
        departureTimeFormatted: formatTime(depH, depM),
        liveStatus: status,
        fareSummary,
        sortWeight,
      };
    }).sort((a, b) => a.sortWeight - b.sortWeight);
  }, [bstTotalMins, bstDay]);

  // Top 3 Real-time Upcoming Launches (Departing next right now!)
  const top3RealtimeLaunches = useMemo(() => {
    return processedLaunches.slice(0, 3);
  }, [processedLaunches]);

  // Filtered All Launches
  const filteredAllLaunches = useMemo(() => {
    return processedLaunches.filter((l) => {
      const matchesFilter =
        launchFilter === "all" ||
        (launchFilter === "barishal" && l.destinationBn.includes("বরিশাল")) ||
        (launchFilter === "chandpur" && l.destinationBn.includes("চাঁদপুর")) ||
        (launchFilter === "bhola" && (l.destinationBn.includes("ভোলা") || l.destinationBn.includes("ইলিশা"))) ||
        (launchFilter === "south" && (l.destinationBn.includes("পটুয়াখালী") || l.destinationBn.includes("হাতিয়া") || l.destinationBn.includes("মনপুরা")));

      const q = launchSearch.trim().toLowerCase();
      const matchesSearch =
        !q ||
        l.vesselNameBn.toLowerCase().includes(q) ||
        l.destinationBn.toLowerCase().includes(q) ||
        l.routeBn.toLowerCase().includes(q);

      return matchesFilter && matchesSearch;
    });
  }, [processedLaunches, launchFilter, launchSearch]);

  // Collapsible document checklist state
  const [expandedChecklistId, setExpandedChecklistId] = useState<string | null>("chk-passport");

  return (
    <section className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-7 shadow-sm space-y-6">
        {/* Clean International-Standard Header */}
        <div className="space-y-4 border-b border-zinc-100 dark:border-zinc-800 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="inline-flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-sky-500" />
              <span className="text-xs font-bold tracking-wide text-sky-700 dark:text-sky-400">
                স্মার্ট ট্রানজিট ও নাগরিক যাতায়াত হাব
              </span>
            </div>

            {bstTimeStr && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800/70 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                <Radio className="h-3 w-3 text-emerald-500" />
                <span>BST {bstTimeStr} • লাইভ ট্র্যাকিং</span>
              </span>
            )}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                মেট্রোরেল, বাস রুট, আন্তঃনগর ট্রেন ও লঞ্চ শিডিউল
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                রিয়েল-টাইম সময়সূচি, রুট ফাইন্ডার ও জরুরি নাগরিক সেবা এক প্ল্যাটফর্মে
              </p>
            </div>

            {/* 4 Clean Segmented Tabs (Single Icon, No Clipping) */}
            <div className="flex flex-wrap sm:inline-flex items-center gap-1 rounded-2xl bg-zinc-100/90 dark:bg-zinc-800/80 p-1 border border-zinc-200/70 dark:border-zinc-700/60 self-start lg:self-auto">
              {[
                { id: "metro_bus", labelBn: "মেট্রোরেল ও বাস", icon: Bus },
                { id: "train_launch", labelBn: "ট্রেন ও লঞ্চ", icon: Train },
                { id: "flight", labelBn: "ফ্লাইট ও বিমানবন্দর", icon: Plane },
                { id: "civic_fees", labelBn: "পাসপোর্ট ও ফি", icon: FileText },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TransitTab)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                      isActive
                        ? "bg-white dark:bg-zinc-900 text-sky-700 dark:text-sky-300 shadow-sm ring-1 ring-zinc-200/80 dark:ring-zinc-700"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                    }`}
                  >
                    <Icon className={`h-3.5 w-3.5 ${isActive ? "text-sky-600 dark:text-sky-400" : ""}`} />
                    <span>{tab.labelBn}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* TAB 1: MODERN INTERNATIONAL STANDARD METRO RAIL & LOCAL BUS FINDER */}
        {activeTab === "metro_bus" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* 1. Modern International MRT Line-6 Command Center */}
            <div className="rounded-3xl bg-gradient-to-br from-emerald-950 via-teal-900 to-zinc-950 text-white p-4 sm:p-6 shadow-xl border border-emerald-800/40 relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-8 -mr-8 h-48 w-48 rounded-full bg-emerald-500/15 blur-2xl pointer-events-none" />

              <div className="relative z-10 space-y-4">
                {/* Metro Header Row */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-lg shadow-emerald-500/30">
                      <Train className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-500/30 text-emerald-300 border border-emerald-400/40">
                          MRT Line-6 লাইভ
                        </span>
                        <span className="text-xs text-emerald-200/80 font-medium">
                          দিয়াবাড়ি (উত্তরা উত্তর) ⇋ মতিঝিল
                        </span>
                      </div>
                      <h3 className="text-base sm:text-xl font-black text-white mt-0.5">
                        ঢাকা মেট্রোরেল রিয়েল-টাইম ট্রাফিক ও স্টেশন রাডার
                      </h3>
                    </div>
                  </div>

                  {/* Status Pill */}
                  <div className="flex items-center gap-2 self-start md:self-auto">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md px-3.5 py-1.5 text-xs font-black text-white border border-white/15">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                      </span>
                      <span>
                        {metroStatus?.isOpen
                          ? `${toBnDigit(metroStatus.activeTrainsCount)}টি ট্রেন লাইনে সচল • স্বাভাবিক`
                          : "মেট্রোরেল এই মুহূর্তে বন্ধ"}
                      </span>
                    </span>
                  </div>
                </div>

                {/* International Visual Transit Line Map (Uttara ⇋ Motijheel) */}
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-emerald-300 flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                      <span>উত্তরা উত্তর (দিয়াবাড়ি)</span>
                    </span>
                    <span className="text-[11px] text-white/60 hidden sm:inline">
                      ১৬টি স্টেশন • সম্পূর্ণ এলিভেটেড রুট • শীতাতপ নিয়ন্ত্রিত
                    </span>
                    <span className="font-bold text-emerald-300 flex items-center gap-1.5">
                      <span>মতিঝিল (শাপলা চত্বর)</span>
                      <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                    </span>
                  </div>

                  {/* Graphical Transit Line */}
                  <div className="relative flex items-center justify-between py-2 px-2">
                    <div className="absolute left-3 right-3 h-1.5 bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 rounded-full" />
                    {[
                      "উত্তরা উত্তর",
                      "পল্লবী",
                      "মিরপুর-১০",
                      "কাজীপাড়া",
                      "ফার্মগেট",
                      "কারওয়ান বাজার",
                      "শাহবাগ",
                      "মতিঝিল",
                    ].map((stn, idx) => (
                      <div key={idx} className="relative z-10 flex flex-col items-center">
                        <div className="h-4 w-4 rounded-full bg-white border-2 border-emerald-600 shadow-sm flex items-center justify-center">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                        </div>
                        <span className="text-[9.5px] font-bold text-emerald-100/90 mt-1 hidden md:block whitespace-nowrap">
                          {stn}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3 Executive Metro Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="p-3 rounded-2xl bg-white/10 border border-white/15 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-emerald-300 block">
                      ⏱️ হেডওয়ে ও ট্রিপ ফ্রিকোয়েন্সি
                    </span>
                    <p className="text-sm font-black text-white">
                      {metroStatus?.isOpen
                        ? `প্রতি ${toBnDigit(metroStatus.headwayMinutes)} মিনিট পরপর ট্রেন`
                        : "সকাল ৭:১০ - রাত ৯:৪০"}
                    </p>
                    <p className="text-[11px] text-emerald-100/75">
                      পিক আওয়ারে প্রতি ৫-৮ মিনিট এবং অফ-পিক আওয়ারে প্রতি ১০-১২ মিনিট পরপর ট্রেন ছাড়ে।
                    </p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/10 border border-white/15 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-emerald-300 block">
                      💳 ভাড়া ও ১০% ছাড়
                    </span>
                    <p className="text-sm font-black text-white">
                      সর্বনিম্ন ৳২০ • সর্বোচ্চ ৳১০০
                    </p>
                    <p className="text-[11px] text-emerald-100/75">
                      এমআরটি পাস (MRT Pass) বা র‍্যাপিড পাস ব্যবহারকারীদের জন্য স্বয়ংক্রিয় ১০% সরকারি ছাড়।
                    </p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/10 border border-white/15 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-emerald-300 block">
                      🗺️ পূর্ণাঙ্গ স্টেশন এক্সিট ও রাডার
                    </span>
                    <p className="text-sm font-black text-white">
                      লিফট, এস্কেলেটর ও গেট ম্যাপ
                    </p>
                    <Link
                      href="/metro"
                      className="text-[11px] font-black text-amber-300 hover:text-white underline inline-flex items-center gap-1 mt-0.5"
                    >
                      <span>মেট্রো লাইভ পেজে সম্পূর্ণ বিস্তারিত দেখুন</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Modern Dhaka Local Bus Route & Fare Finder */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bus className="h-4 w-4 text-sky-600" />
                  <h3 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white">
                    ঢাকা লোকাল বাস রুট, স্টপেজ ও বিআরটিএ ভাড়ার তালিকা
                  </h3>
                </div>
                <Link
                  href="/buses"
                  className="text-xs font-bold text-sky-600 hover:underline inline-flex items-center gap-1"
                >
                  <span>সকল বাস ডিরেক্টরি</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              <DhakaLocalBusFinder />
            </div>
          </div>
        )}

        {/* TAB 2: REAL-TIME INTERCITY TRAINS & LAUNCH DEPARTURES (COMPREHENSIVE) */}
        {activeTab === "train_launch" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* SECTION A: BANGLADESH RAILWAY REAL-TIME TRAIN DEPARTURES */}
            <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-850/60 p-4 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200/80 dark:border-zinc-700/80 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md shadow-emerald-600/25">
                    <Train className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-black text-base sm:text-lg text-zinc-900 dark:text-white">
                        আন্তঃনগর ট্রেন লাইভ ট্র্যাকিং ও তাৎক্ষণিক শিডিউল
                      </h3>
                      <span className="text-[10px] font-black bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-800">
                        ১৫টি ট্রেন লাইভ
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      কমলাপুর রেলওয়ে স্টেশন থেকে বর্তমান ঘড়ির সময়ের সাথে সিঙ্ক করা পরবর্তী ৩টি আসন্ন ট্রেন
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href="https://eticket.railway.gov.bd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-xs transition-all"
                  >
                    <span>অনলাইন টিকিট ক্রয়</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    href="/trains"
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                  >
                    <span>সম্পূর্ণ হাব</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* 3 Real-time Upcoming Hero Train Cards */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-black uppercase text-zinc-600 dark:text-zinc-400 tracking-wider block">
                  ⚡ এখন থেকে পরবর্তী ৩টি আসন্ন ট্রেনের লাইভ কাউন্টডাউন:
                </span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {top3RealtimeTrains.map((tr) => (
                    <div
                      key={tr.id}
                      className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-emerald-200/90 dark:border-emerald-800/80 shadow-xs hover:border-emerald-500 transition-all space-y-2.5 relative overflow-hidden group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block">
                            ট্রেন নং {tr.trainNo}
                          </span>
                          <h4 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white leading-tight">
                            {tr.nameBn}
                          </h4>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                            {tr.originBn} ➔ {tr.destinationBn}
                          </p>
                        </div>

                        <span className="text-xs font-mono font-black px-2.5 py-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 shrink-0">
                          {toBnDigit(tr.departureTime)}
                        </span>
                      </div>

                      {/* Live Status Pill */}
                      <div className="pt-1 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${tr.liveStatus.cls}`}>
                          {tr.liveStatus.label}
                        </span>

                        <span className="text-[11px] font-bold text-zinc-600 dark:text-zinc-300">
                          শোভন: ৳ {toBnDigit(tr.fare?.shovonChair || 375)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Collapsible / Expandable Complete List of 15 Trains */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowAllTrains(!showAllTrains)}
                  className="w-full flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-750 text-xs font-black text-zinc-800 dark:text-zinc-200 hover:bg-emerald-50/50 dark:hover:bg-zinc-800 transition-all cursor-pointer shadow-2xs"
                >
                  <div className="flex items-center gap-2">
                    <Train className="h-4 w-4 text-emerald-600" />
                    <span>সকল ১৫টি আন্তঃনগর ট্রেনের সময়সূচী, ভাড়া ও সাপ্তাহিক বন্ধ তালিকা</span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px]">
                      {showAllTrains ? "লুকান" : "ক্লিক করে দেখুন"}
                    </span>
                  </div>
                  {showAllTrains ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>

                {showAllTrains && (
                  <div className="mt-3 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3 animate-in fade-in duration-150">
                    {/* Filters & Search */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none text-[11px]">
                        {[
                          { id: "all", label: "সব রুট (১৫টি)" },
                          { id: "ctg", label: "চট্টগ্রাম ও কক্সবাজার" },
                          { id: "sylhet", label: "সিলেট" },
                          { id: "rajshahi", label: "রাজশাহী" },
                          { id: "khulna", label: "খুলনা ও বেনাপোল" },
                          { id: "north", label: "উত্তরবঙ্গ" },
                        ].map((btn) => (
                          <button
                            key={btn.id}
                            type="button"
                            onClick={() => setTrainFilter(btn.id)}
                            className={`px-2.5 py-1 rounded-lg font-bold transition-all whitespace-nowrap cursor-pointer ${
                              trainFilter === btn.id
                                ? "bg-emerald-600 text-white shadow-2xs font-black"
                                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900"
                            }`}
                          >
                            {btn.label}
                          </button>
                        ))}
                      </div>

                      <div className="relative w-full sm:w-56">
                        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                        <input
                          type="text"
                          value={trainSearch}
                          onChange={(e) => setTrainSearch(e.target.value)}
                          placeholder="ট্রেন বা গন্তব্য খুঁজুন..."
                          className="w-full pl-8 pr-3 py-1.5 rounded-xl text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                        />
                      </div>
                    </div>

                    {/* All Trains Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[420px] overflow-y-auto pr-1">
                      {filteredAllTrains.map((tr) => (
                        <div
                          key={tr.id}
                          className="p-3 rounded-xl bg-zinc-50/70 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 space-y-1.5 text-xs hover:border-emerald-400 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-black text-zinc-900 dark:text-white">
                              {tr.nameBn} ({tr.trainNo})
                            </span>
                            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                              {toBnDigit(tr.departureTime)}
                            </span>
                          </div>
                          <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                            {tr.originBn} ➔ {tr.destinationBn}
                          </p>
                          <div className="flex items-center justify-between text-[10px] text-zinc-500 pt-1 border-t border-zinc-200/50 dark:border-zinc-700/50">
                            <span>বন্ধ: {tr.offDayBn}</span>
                            <span className={`px-1.5 py-0.2 rounded-md ${tr.liveStatus.cls}`}>
                              {tr.liveStatus.label}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* SECTION B: SADARGHAT LAUNCH TERMINAL REAL-TIME DEPARTURES */}
            <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-850/60 p-4 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200/80 dark:border-zinc-700/80 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-md shadow-sky-600/25">
                    <Ship className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-black text-base sm:text-lg text-zinc-900 dark:text-white">
                        সদরঘাট লঞ্চ টার্মিনাল লাইভ শিডিউল ও কেবিন ভাড়া
                      </h3>
                      <span className="text-[10px] font-black bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 px-2 py-0.5 rounded-full border border-sky-300 dark:border-sky-800">
                        ৪৩টি নৌযান লাইভ
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      সদরঘাট নদীবন্দর থেকে বর্তমান ঘড়ির সময়ের সাথে সিঙ্ক করা পরবর্তী ৩টি আসন্ন লঞ্চ
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href="https://shohoz.com/launch-tickets"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-black shadow-xs transition-all"
                  >
                    <span>অনলাইন কেবিন বুকিং</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    href="/launches"
                    className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 dark:text-sky-400 hover:underline"
                  >
                    <span>সম্পূর্ণ হাব</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* 3 Real-time Upcoming Hero Launch Cards */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-black uppercase text-zinc-600 dark:text-zinc-400 tracking-wider block">
                  ⚡ এখন থেকে পরবর্তী ৩টি আসন্ন লঞ্চের লাইভ কাউন্টডাউন:
                </span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {top3RealtimeLaunches.map((ln) => (
                    <div
                      key={ln.id}
                      className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-sky-200/90 dark:border-sky-800/80 shadow-xs hover:border-sky-500 transition-all space-y-2.5 relative overflow-hidden group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-black uppercase tracking-wider text-sky-700 dark:text-sky-400 block">
                            {ln.departurePointBn}
                          </span>
                          <h4 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white leading-tight">
                            {ln.vesselNameBn}
                          </h4>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                            {ln.routeBn}
                          </p>
                        </div>

                        <span className="text-xs font-mono font-black px-2.5 py-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 shrink-0">
                          {ln.departureTimeFormatted}
                        </span>
                      </div>

                      {/* Live Status Pill */}
                      <div className="pt-1 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${ln.liveStatus.cls}`}>
                          {ln.liveStatus.label}
                        </span>

                        <span className="text-[11px] font-bold text-zinc-600 dark:text-zinc-300">
                          {ln.fareSummary}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Collapsible / Expandable Complete List of Launches */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowAllLaunches(!showAllLaunches)}
                  className="w-full flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-750 text-xs font-black text-zinc-800 dark:text-zinc-200 hover:bg-sky-50/50 dark:hover:bg-zinc-800 transition-all cursor-pointer shadow-2xs"
                >
                  <div className="flex items-center gap-2">
                    <Ship className="h-4 w-4 text-sky-600" />
                    <span>সদরঘাট টার্মিনালের সকল প্রধান লঞ্চের লাইভ শিডিউল ও কেবিন ভাড়া</span>
                    <span className="px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 text-[10px]">
                      {showAllLaunches ? "লুকান" : "ক্লিক করে দেখুন"}
                    </span>
                  </div>
                  {showAllLaunches ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>

                {showAllLaunches && (
                  <div className="mt-3 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3 animate-in fade-in duration-150">
                    {/* Filters & Search */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none text-[11px]">
                        {[
                          { id: "all", label: "সব রুট" },
                          { id: "barishal", label: "বরিশাল" },
                          { id: "chandpur", label: "চাঁদপুর" },
                          { id: "bhola", label: "ভোলা ও ইলিশা" },
                          { id: "south", label: "পটুয়াখালী ও হাতিয়া" },
                        ].map((btn) => (
                          <button
                            key={btn.id}
                            type="button"
                            onClick={() => setLaunchFilter(btn.id)}
                            className={`px-2.5 py-1 rounded-lg font-bold transition-all whitespace-nowrap cursor-pointer ${
                              launchFilter === btn.id
                                ? "bg-sky-600 text-white shadow-2xs font-black"
                                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900"
                            }`}
                          >
                            {btn.label}
                          </button>
                        ))}
                      </div>

                      <div className="relative w-full sm:w-56">
                        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                        <input
                          type="text"
                          value={launchSearch}
                          onChange={(e) => setLaunchSearch(e.target.value)}
                          placeholder="লঞ্চ বা রুট খুঁজুন..."
                          className="w-full pl-8 pr-3 py-1.5 rounded-xl text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                        />
                      </div>
                    </div>

                    {/* All Launches Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[420px] overflow-y-auto pr-1">
                      {filteredAllLaunches.map((ln) => (
                        <div
                          key={ln.id}
                          className="p-3 rounded-xl bg-zinc-50/70 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 space-y-1.5 text-xs hover:border-sky-400 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-black text-zinc-900 dark:text-white">
                              {ln.vesselNameBn}
                            </span>
                            <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
                              {ln.departureTimeFormatted}
                            </span>
                          </div>
                          <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                            {ln.routeBn}
                          </p>
                          <div className="flex items-center justify-between text-[10px] text-zinc-500 pt-1 border-t border-zinc-200/50 dark:border-zinc-700/50">
                            <span>{ln.fareSummary}</span>
                            <span className={`px-1.5 py-0.2 rounded-md ${ln.liveStatus.cls}`}>
                              {ln.liveStatus.label}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FLIGHTS & AIRPORTS */}
        {activeTab === "flight" && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-1">
                <span className="text-[10px] uppercase font-black text-amber-700 dark:text-amber-400">
                  হযরত শাহজালাল বিমানবন্দর (DAC)
                </span>
                <p className="font-black text-sm text-zinc-900 dark:text-white">
                  🟢 রানওয়ে ও টার্মিনাল ১, ২ ও ৩ সচল
                </p>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                  আন্তর্জাতিক ফ্লাইটে ৩ ঘণ্টা এবং অভ্যন্তরীণ ফ্লাইটে ১.৫ ঘণ্টা পূর্বে পৌঁছান।
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 space-y-1">
                <span className="text-[10px] uppercase font-black text-sky-700 dark:text-sky-300">
                  অভ্যন্তরীণ রুট সময়সূচি
                </span>
                <p className="font-black text-sm text-zinc-900 dark:text-white">
                  কক্সবাজার, সিলেট, চট্টগ্রাম, সৈয়দপুর
                </p>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                  বিমান বাংলাদেশ, ইউএস-বাংলা ও নভোএয়ার নিয়মিত শিডিউল।
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
                <span className="text-[10px] uppercase font-black text-emerald-700 dark:text-emerald-400">
                  এয়ারপোর্ট যাতায়াত
                </span>
                <p className="font-black text-sm text-zinc-900 dark:text-white">
                  এলিভেটেড এক্সপ্রেসওয়ে ও বিআরটিসি শাটল
                </p>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                  ফার্মগেট থেকে এয়ারপোর্টে মাত্র ১৫-২০ মিনিটে এক্সপ্রেসওয়ে দিয়ে পৌঁছানো যায়।
                </p>
              </div>
            </div>

            <div className="text-center pt-2">
              <Link
                href="/flights"
                className="inline-flex items-center gap-1.5 rounded-full bg-sky-600 text-white px-5 py-2 text-xs font-bold hover:bg-sky-700 transition-colors shadow-xs"
              >
                <span>ফ্লাইট শিডিউল ও লাইভ FIDS বোর্ড দেখুন</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}

        {/* TAB 4: PASSPORT, BRTA & NID CIVIC CHECKLIST */}
        {activeTab === "civic_fees" && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3.5 flex items-center gap-2.5 text-xs text-emerald-900 dark:text-emerald-200">
              <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
              <p>
                <strong>📋 দালালমুক্ত সরকারি সেবার গাইড:</strong> পাসপোর্ট, এনআইডি বা ড্রাইভিং লাইসেন্স করতে কোনো দালালকে টাকা দেবেন না। নিচে প্রয়োজনীয় কাগজপত্রের তালিকা দেওয়া হলো।
              </p>
            </div>

            <div className="space-y-3">
              {CITIZEN_CHECKLIST_DATA.map((item) => {
                const isExpanded = expandedChecklistId === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-850 p-4 transition-all"
                  >
                    <button
                      onClick={() => setExpandedChecklistId(isExpanded ? null : item.id)}
                      className="w-full flex items-center justify-between gap-3 text-left font-bold text-xs sm:text-sm text-zinc-900 dark:text-white cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span>{item.serviceTitleBn}</span>
                        <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded-md">
                          ফি: {item.officialFeeBn}
                        </span>
                      </div>
                      {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>

                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-2.5 text-xs text-zinc-600 dark:text-zinc-300 animate-in fade-in duration-150">
                        <p className="font-black text-zinc-800 dark:text-zinc-200">প্রয়োজনীয় কাগজপত্র:</p>
                        <ul className="space-y-1 list-disc pl-4 text-[11px]">
                          {item.requiredDocumentsBn.map((doc, i) => (
                            <li key={i}>{doc}</li>
                          ))}
                        </ul>

                        <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-900 dark:text-amber-200">
                          <strong>💡 পরামর্শ:</strong> {item.tipsBn}
                        </div>

                        <div className="pt-1 flex items-center justify-end">
                          <a
                            href={item.officialPortalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:underline"
                          >
                            <span>সরকারি অফিশিয়াল পোর্টালে যান</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
