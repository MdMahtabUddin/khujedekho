// components/TransitFourTabsHub.tsx - 5 Interactive Transit Tabs: Metro, Bus, Train, Launch, Plane
"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Train,
  Bus,
  Ship,
  Plane,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Radio,
  Search,
  MapPin,
  ArrowLeftRight,
  Clock,
  CreditCard,
} from "lucide-react";
import { getMetroSystemStatus, getBstDate, MetroSystemLiveStatus } from "@/lib/metroLiveTracking";
import { METRO_STATIONS, calculateMetroFare } from "@/lib/extraCivicData";
import { useSectionSettings } from "@/components/SectionSettingsContext";
import { SectionSettings } from "@/lib/sectionSettingsTypes";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import { DhakaLocalBusFinder } from "@/components/DhakaLocalBusFinder";
import { SectionUpgradeNotice } from "@/components/SectionUpgradeNotice";
import { BANGLADESH_INTERCITY_TRAINS } from "@/lib/trainLiveTracking";
import { BANGLADESH_LAUNCH_DATABASE } from "@/lib/launchLiveTracking";

export function TransitFourTabsHub() {
  type TransitTab = "metro" | "bus" | "train" | "launch" | "plane";
  const { isSectionEnabled } = useSectionSettings();
  const [activeTab, setActiveTab] = useState<TransitTab>("metro");

  const transitTabsList: {
    id: TransitTab;
    settingKey: keyof SectionSettings;
    labelBn: string;
    labelEn: string;
    subBn: string;
    icon: typeof Train;
    activeCls: string;
    iconCls: string;
  }[] = [
    { id: "metro", settingKey: "transitTabMetro", labelBn: "মেট্রোরেল", labelEn: "Metro Rail", subBn: "MRT Line-6", icon: Train, activeCls: "border-sky-500 bg-sky-50/90 dark:bg-sky-950/50 text-sky-900 dark:text-sky-200 shadow-sm", iconCls: "bg-sky-600 text-white" },
    { id: "bus", settingKey: "transitTabBus", labelBn: "বাস রুট", labelEn: "Bus Routes", subBn: "ঢাকা লোকাল", icon: Bus, activeCls: "border-sky-500 bg-sky-50/90 dark:bg-sky-950/50 text-sky-900 dark:text-sky-200 shadow-sm", iconCls: "bg-sky-600 text-white" },
    { id: "train", settingKey: "transitTabTrain", labelBn: "আন্তঃনগর ট্রেন", labelEn: "Intercity Trains", subBn: "বাংলাদেশ রেলওয়ে", icon: Train, activeCls: "border-sky-500 bg-sky-50/90 dark:bg-sky-950/50 text-sky-900 dark:text-sky-200 shadow-sm", iconCls: "bg-sky-600 text-white" },
    { id: "launch", settingKey: "transitTabLaunch", labelBn: "লঞ্চ শিডিউল", labelEn: "Launch Schedule", subBn: "সদরঘাট টার্মিনাল", icon: Ship, activeCls: "border-sky-500 bg-sky-50/90 dark:bg-sky-950/50 text-sky-900 dark:text-sky-200 shadow-sm", iconCls: "bg-sky-600 text-white" },
    { id: "plane", settingKey: "transitTabPlane", labelBn: "ফ্লাইট / প্লেন", labelEn: "Flights", subBn: "বিমানবন্দর ও FIDS", icon: Plane, activeCls: "border-sky-500 bg-sky-50/90 dark:bg-sky-950/50 text-sky-900 dark:text-sky-200 shadow-sm", iconCls: "bg-sky-600 text-white" },
  ];

  // Admin-off sections stay visible with an "আপগ্রেড চলছে" badge;
  // clicking one shows the upgrade panel instead of hiding the tab.
  const activeTabInfo = transitTabsList.find((t) => t.id === activeTab);
  const activeTabDisabled = activeTabInfo ? !isSectionEnabled(activeTabInfo.settingKey) : false;

  // Metro & BST live telemetry (auto-refreshes every 15 seconds)
  const [metroStatus, setMetroStatus] = useState<MetroSystemLiveStatus | null>(null);
  const [fromStationId, setFromStationId] = useState<string>("uttara-north");
  const [toStationId, setToStationId] = useState<string>("motijheel");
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
    const timer = setInterval(syncLiveTransit, 60 * 1000);
    return () => clearInterval(timer);
  }, []);

  // Helper to compute live departure status badge based on current BST time
  const getLiveDepartureStatus = (depHour: number, depMin: number, offDayBn?: string) => {
    const dayNameBnMap = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
    const currentDayBn = dayNameBnMap[bstDay];

    if (offDayBn && offDayBn !== "নেই (দৈনিক)" && offDayBn.includes(currentDayBn)) {
      return {
        label: "আজ সাপ্তাহিক বন্ধ",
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
        label: `শিডিউল অনুযায়ী আর ${toBnDigit(hrs)} ঘণ্টা ${toBnDigit(mins)} মি. পর`,
        cls: "bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300 border border-sky-300 dark:border-sky-800",
        diffMins: diff,
        isOff: false,
      };
    }
    if (diff > 0 && diff <= 60) {
      return {
        label: `ছাড়তে প্রায় ${toBnDigit(diff)} মি. বাকি (শিডিউল)`,
        cls: "bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-200 border border-amber-400 dark:border-amber-700 animate-pulse font-black",
        diffMins: diff,
        isOff: false,
      };
    }
    if (diff <= 0 && diff >= -300) {
      const passed = Math.abs(diff);
      return {
        label: `শিডিউল অনুযায়ী ${toBnDigit(passed)} মি. আগে ছেড়েছে`,
        cls: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800",
        diffMins: diff,
        isOff: false,
      };
    }
    return {
      label: "আজকের শিডিউল সম্পন্ন",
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

  return (
    <section className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-7 shadow-sm space-y-6">
        {/* Clean International-Standard Header & 5-Mode Transit Bar */}
        <div className="space-y-5 border-b border-zinc-100 dark:border-zinc-800 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-sky-500" />
                <span className="text-xs font-bold tracking-wide text-sky-700 dark:text-sky-400">
                  স্মার্ট ট্রানজিট হাব
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                মেট্রোরেল, বাস, ট্রেন, লঞ্চ ও ফ্লাইট শিডিউল
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                দেশের প্রধান ৫টি গণপরিবহন মাধ্যমের সময়সূচি, রুট ও ভাড়া এক জায়গায় — শিডিউলভিত্তিক হিসাব, সর্বশেষ যাচাই: ১১ ডিসেম্বর ২০২৬
              </p>
            </div>

            {bstTimeStr && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800/70 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 self-start">
                <Radio className="h-3.5 w-3.5 text-emerald-500" />
                <span>ঢাকার সময় {bstTimeStr}</span>
              </span>
            )}
          </div>

          {/* Modern Transit Mode Tabs — admin-off tabs stay visible with upgrade badge */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {transitTabsList.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              const isDisabled = !isSectionEnabled(tab.settingKey);
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as TransitTab)}
                  aria-pressed={isActive}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    isDisabled
                      ? isActive
                        ? "border-amber-400 bg-amber-50/90 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 shadow-sm"
                        : "border-dashed border-amber-300 dark:border-amber-800 bg-zinc-50/70 dark:bg-zinc-800/40 text-zinc-500 dark:text-zinc-400 hover:bg-amber-50/60 dark:hover:bg-amber-950/30"
                      : isActive
                        ? tab.activeCls
                        : "border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100/80 dark:hover:bg-zinc-800"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isDisabled
                        ? "bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800"
                        : isActive
                          ? tab.iconCls
                          : "bg-white dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border border-zinc-200/70 dark:border-zinc-700"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                      <span className="text-xs font-extrabold">{tab.labelBn}</span>
                      {isDisabled && (
                        <span className="shrink-0 rounded-full bg-amber-100 dark:bg-amber-950 border border-amber-300/80 dark:border-amber-800 px-1.5 py-px text-[9px] font-black text-amber-800 dark:text-amber-300">
                          আপগ্রেড চলছে
                        </span>
                      )}
                    </span>
                    <span className="block text-[10px] opacity-75 truncate">
                      {isDisabled ? "শীঘ্রই আবার চালু হবে" : tab.subBn}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Admin-off section: upgrade-in-progress message instead of content */}
        {activeTabDisabled && activeTabInfo && (
          <SectionUpgradeNotice
            titleBn={activeTabInfo.labelBn}
            titleEn={activeTabInfo.labelEn}
            icon={activeTabInfo.icon}
            links={transitTabsList
              .filter((t) => t.id !== activeTab && isSectionEnabled(t.settingKey))
              .map((t) => ({ labelBn: t.labelBn, onClick: () => setActiveTab(t.id) }))}
          />
        )}

        {/* TAB 1: METRO RAIL */}
        {!activeTabDisabled && activeTab === "metro" && (() => {
          const fareResult = calculateMetroFare(fromStationId, toStationId);
          return (
          <div className="space-y-5 animate-in fade-in duration-200">
            {/* Clean Interactive MRT Line-6 Planner Card */}
            <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 p-5 sm:p-6 shadow-xs space-y-5">
              {/* Top Header Row */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs">
                    <Train className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
                        ঢাকা মেট্রোরেল (MRT Line-6)
                      </h3>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-950/60 dark:border-emerald-800 dark:text-emerald-300">
                        ১৬ স্টেশন • উত্তরা ⇋ মতিঝিল
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {metroStatus?.isOpen
                        ? `আনুমানিক সচল: ${toBnDigit(metroStatus.activeTrainsCount)}টি ট্রেন • প্রতি ${toBnDigit(metroStatus.headwayMinutes)} মি. পরপর (শিডিউলভিত্তিক)`
                        : "প্রথম ট্রেন সকাল ৬:৩০ (উত্তরা) / ৭:১৫ (মতিঝিল), শেষ রাত ৯:৫০ / ১০:৩০ (শুক্রবার বিকাল ৩:০০ থেকে)"}
                    </p>
                  </div>
                </div>

                <Link
                  href="/transit-metro"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-bold shadow-xs transition-all active:scale-95 self-start md:self-auto"
                >
                  <span>স্টেশন ও ভাড়া দেখুন</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Interactive Route & Fare Planner */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                {/* Left: Station Selectors */}
                <div className="lg:col-span-7 rounded-xl bg-zinc-50/80 dark:bg-zinc-800/40 border border-zinc-200/70 dark:border-zinc-800 p-4 flex flex-col justify-center gap-3">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-2.5">
                    <div className="flex-1 space-y-1">
                      <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 block">
                        কোথা থেকে উঠবেন
                      </label>
                      <select
                        value={fromStationId}
                        onChange={(e) => setFromStationId(e.target.value)}
                        className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2.5 text-xs font-bold text-zinc-900 dark:text-white focus:border-emerald-500 focus:outline-none cursor-pointer"
                      >
                        {METRO_STATIONS.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.order}. {s.nameBn}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const prevFrom = fromStationId;
                        setFromStationId(toStationId);
                        setToStationId(prevFrom);
                      }}
                      title="স্টেশন অদল-বদল করুন"
                      className="h-9 w-9 shrink-0 self-center sm:self-end rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-emerald-600 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowLeftRight className="h-4 w-4" />
                    </button>

                    <div className="flex-1 space-y-1">
                      <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 block">
                        কোথায় নামবেন
                      </label>
                      <select
                        value={toStationId}
                        onChange={(e) => setToStationId(e.target.value)}
                        className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2.5 text-xs font-bold text-zinc-900 dark:text-white focus:border-emerald-500 focus:outline-none cursor-pointer"
                      >
                        {METRO_STATIONS.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.order}. {s.nameBn}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Right: Instant Fare & Time Output */}
                <div className="lg:col-span-5 grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 p-3 flex flex-col justify-center text-center">
                    <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400">একক টিকিট</span>
                    <span className="text-xl font-black font-mono text-zinc-900 dark:text-white mt-0.5">
                      ৳{toBnDigit(fareResult.singleFare)}
                    </span>
                  </div>

                  <div className="rounded-xl border border-emerald-200/90 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/30 p-3 flex flex-col justify-center text-center">
                    <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400">র‍্যাপিড পাস</span>
                    <span className="text-xl font-black font-mono text-emerald-700 dark:text-emerald-300 mt-0.5">
                      ৳{toBnDigit(fareResult.rapidPassFare)}
                    </span>
                    <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400">১০% ছাড়</span>
                  </div>

                  <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 p-3 flex flex-col justify-center text-center">
                    <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400">আনুমানিক সময়</span>
                    <span className="text-xl font-black font-mono text-zinc-900 dark:text-white mt-0.5">
                      ~{toBnDigit(fareResult.approxMinutes)} মি.
                    </span>
                    <span className="text-[9px] text-zinc-500">{toBnDigit(fareResult.stationCount)} স্টেশন</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          );
        })()}

        {/* TAB 2: DHAKA LOCAL BUS ROUTE & FARE FINDER */}
        {!activeTabDisabled && activeTab === "bus" && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bus className="h-4 w-4 text-sky-600" />
                  <h3 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white">
                    ঢাকা লোকাল বাস রুট, স্টপেজ ও বিআরটিএ ভাড়ার তালিকা
                  </h3>
                </div>
                <Link
                  href="/transit-buses"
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

        {/* TAB 3: REAL-TIME INTERCITY TRAINS */}
        {!activeTabDisabled && activeTab === "train" && (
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
                        আন্তঃনগর ট্রেনের শিডিউল (ঢাকা থেকে ছাড়া)
                      </h3>
                      <span className="text-[10px] font-black bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-800">
                        {toBnDigit(BANGLADESH_INTERCITY_TRAINS.length)}টি ট্রেন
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
                    href="/transit-trains"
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
                  শিডিউল অনুযায়ী পরবর্তী ৩টি আসন্ন ট্রেন:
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
                    <span>সকল আন্তঃনগর ট্রেনের সময়সূচী, ভাড়া ও সাপ্তাহিক বন্ধ তালিকা</span>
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
                          { id: "all", label: "সব রুট" },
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
          </div>
        )}

        {/* TAB 4: SADARGHAT LAUNCH TERMINAL REAL-TIME DEPARTURES */}
        {!activeTabDisabled && activeTab === "launch" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-850/60 p-4 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200/80 dark:border-zinc-700/80 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-md shadow-sky-600/25">
                    <Ship className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-black text-base sm:text-lg text-zinc-900 dark:text-white">
                        সদরঘাট লঞ্চের আনুমানিক শিডিউল ও কেবিন ভাড়া
                      </h3>
                      <span className="text-[10px] font-black bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 px-2 py-0.5 rounded-full border border-sky-300 dark:border-sky-800">
                        {toBnDigit(BANGLADESH_LAUNCH_DATABASE.length)}টি নৌযান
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
                    href="/transit-launches"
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
                  শিডিউল অনুযায়ী পরবর্তী ৩টি আসন্ন লঞ্চ (রোটেশন অনুযায়ী বদলাতে পারে):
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
                    <span>সদরঘাট টার্মিনালের প্রধান লঞ্চের আনুমানিক শিডিউল ও কেবিন ভাড়া — আজ কোনটি চলবে ঘাটে যাচাই করুন</span>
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

        {/* TAB 5: FLIGHTS & AIRPORTS */}
        {!activeTabDisabled && activeTab === "plane" && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
                <span className="text-[10px] uppercase font-black text-amber-700 dark:text-amber-400">
                  হযরত শাহজালাল বিমানবন্দর (DAC)
                </span>
                <p className="font-black text-sm text-zinc-900 dark:text-white">
                  টার্মিনাল ১ ও ২ সচল; টার্মিনাল ৩ সীমিতভাবে চালু হচ্ছে
                </p>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                  টার্মিনাল ৩: ১৬ ডিসেম্বর ২০২৬ উদ্বোধন, ১৭ ডিসেম্বর থেকে সীমিত ফ্লাইট। আন্তর্জাতিক ফ্লাইটে ৩ ঘণ্টা আগে পৌঁছান।
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
                <span className="text-[10px] uppercase font-black text-sky-700 dark:text-sky-300">
                  অভ্যন্তরীণ রুট সময়সূচি
                </span>
                <p className="font-black text-sm text-zinc-900 dark:text-white">
                  কক্সবাজার, সিলেট, চট্টগ্রাম, সৈয়দপুর, যশোর, রাজশাহী, বরিশাল
                </p>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                  বিমান বাংলাদেশ, ইউএস-বাংলা, নভোএয়ার ও এয়ার অ্যাস্ট্রা নিয়মিত শিডিউল চালায়।
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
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
                href="/transit-flights"
                className="inline-flex items-center gap-1.5 rounded-full bg-sky-600 text-white px-5 py-2 text-xs font-bold hover:bg-sky-700 transition-colors shadow-xs"
              >
                <span>ফ্লাইট তথ্য ও অফিসিয়াল FIDS লিংক দেখুন</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
