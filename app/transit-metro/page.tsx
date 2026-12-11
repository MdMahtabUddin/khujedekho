// app/transit-metro/page.tsx - Dhaka Metro Rail (MRT Line-6) Live Tracking, Next Train Countdown & Smart Fare Guide
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { METRO_STATIONS, calculateMetroFare } from "@/lib/extraCivicData";
import {
  getMetroSystemStatus,
  getBstDate,
  getNextTrainArrivals,
  MetroSystemLiveStatus,
  NextTrainArrival,
} from "@/lib/metroLiveTracking";
import {
  ArrowLeft,
  ArrowLeftRight,
  Train,
  Clock,
  CreditCard,
  MapPin,
  PhoneCall,
  Timer,
} from "lucide-react";

export default function MetroPage() {
  const { lang } = useLanguage();
  const [fromStationId, setFromStationId] = useState<string>("uttara-north");
  const [toStationId, setToStationId] = useState<string>("motijheel");
  const [trackedStationId, setTrackedStationId] = useState<string>("farmgate");

  const [systemStatus, setSystemStatus] = useState<MetroSystemLiveStatus>(getMetroSystemStatus());
  const [arrivals, setArrivals] = useState<{
    downTrain: NextTrainArrival | null;
    upTrain: NextTrainArrival | null;
  }>(getNextTrainArrivals(trackedStationId));

  useEffect(() => {
    const interval = setInterval(() => {
      const nowBst = getBstDate();
      setSystemStatus(getMetroSystemStatus(nowBst));
      setArrivals(getNextTrainArrivals(trackedStationId, nowBst));
    }, 1000);
    return () => clearInterval(interval);
  }, [trackedStationId]);

  const fareResult = calculateMetroFare(fromStationId, toStationId);

  const swapStations = () => {
    const temp = fromStationId;
    setFromStationId(toStationId);
    setToStationId(temp);
  };

  const trackedStation =
    METRO_STATIONS.find((s) => s.id === trackedStationId) || METRO_STATIONS[10];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 pb-20 font-sans">
      {/* Clean International Header */}
      <header className="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-3 py-1 text-[11px] font-mono font-semibold text-zinc-600 dark:text-zinc-300">
                <Clock className="h-3 w-3 text-emerald-600" />
                <span>BST {systemStatus.currentBstTimeStr}</span>
              </span>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                  systemStatus.isOpen
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                    : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${systemStatus.isOpen ? "bg-emerald-500" : "bg-rose-500"}`} />
                <span>
                  {systemStatus.isOpen
                    ? systemStatus.currentMode === "PEAK"
                      ? "পিক আওয়ার (৫-৮ মি.)"
                      : "অফ-পিক (৮-১০ মি.)"
                    : "মেট্রো বন্ধ"}
                </span>
              </span>

              <a
                href="tel:16145"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 text-xs font-bold shadow-xs transition-colors"
                title="মেট্রোরেল কাস্টমার সাপোর্ট হেল্পলাইন"
              >
                <PhoneCall className="h-3 w-3" />
                <span>১৬১৪৫</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-xs">
                <Train className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "ঢাকা মেট্রোরেল (MRT Line-6) লাইভ রাডার" : "Dhaka Metro Rail (MRT Line-6) Live"}
                </h1>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
                  উত্তরা উত্তর ⇄ মতিঝিল ১৬ স্টেশনের পরবর্তী ট্রেন কাউন্টডাউন, শিডিউলভিত্তিক আনুমানিক ট্র্যাক ও ভাড়া ক্যালকুলেটর।
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-7 space-y-7">
        {/* 1. LIVE NEXT TRAIN ARRIVAL COUNTDOWN */}
        <section className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-7 shadow-xs space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-5">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800 px-3 py-0.5 text-[11px] font-bold">
                <Timer className="h-3.5 w-3.5" />
                <span>পরবর্তী ট্রেনের আনুমানিক আগমন (শিডিউলভিত্তিক)</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white pt-1">
                {trackedStation.nameBn} স্টেশন ({trackedStation.areaBn})
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                স্টেশন নির্বাচন করলেই উভয় দিকের পরবর্তী ট্রেনের আনুমানিক সময় দেখা যাবে (শিডিউলভিত্তিক হিসাব, লাইভ ট্র্যাকিং নয়)।
              </p>
            </div>

            <div className="space-y-1 shrink-0">
              <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400 block">
                স্টেশন পরিবর্তন করুন:
              </label>
              <select
                value={trackedStationId}
                onChange={(e) => setTrackedStationId(e.target.value)}
                className="w-full sm:w-auto rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-4 py-2.5 text-xs font-bold text-zinc-900 dark:text-white focus:border-emerald-500 focus:outline-none cursor-pointer"
              >
                {METRO_STATIONS.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.order}. {st.nameBn} ({st.areaBn})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Up Line: Uttara North */}
            <div className="rounded-2xl bg-zinc-50/80 dark:bg-zinc-800/40 p-5 border border-zinc-200/80 dark:border-zinc-800 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-black text-rose-700 dark:text-rose-400">
                    উত্তরা উত্তর অভিমুখী
                  </span>
                  <span className="text-[11px] text-zinc-500 block font-semibold mt-0.5">
                    আপ-লাইন • প্ল্যাটফর্ম ১
                  </span>
                </div>
                <span className="text-[10px] bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200/80 dark:border-rose-800 px-2.5 py-0.5 rounded-full font-bold">
                  উত্তরগামী
                </span>
              </div>

              {arrivals.upTrain ? (
                <div className="space-y-2.5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-black font-mono text-zinc-900 dark:text-white tracking-tight">
                      {String(arrivals.upTrain.minutesUntilArrival).padStart(2, "0")}:
                      {String(arrivals.upTrain.secondsUntilArrival).padStart(2, "0")}
                    </span>
                    <span className="text-xs text-rose-600 dark:text-rose-400 font-bold">মিনিট বাকি</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-600 dark:text-zinc-300 pt-2.5 border-t border-zinc-200/70 dark:border-zinc-700/60">
                    <span>
                      নির্ধারিত: <strong className="text-zinc-900 dark:text-white font-mono">{arrivals.upTrain.scheduledTimeStr}</strong>
                    </span>
                    <span>•</span>
                    <span>
                      সাধারণত ভিড়: <strong className="text-amber-600 dark:text-amber-400">{arrivals.upTrain.crowdLevel}</strong>
                    </span>
                    <span>•</span>
                    <span>
                      ব্যবধান: <strong className="text-zinc-900 dark:text-white font-mono">{arrivals.upTrain.headwayMinutes} মি.</strong>
                    </span>
                  </div>
                </div>
              ) : (
                <p className="py-3 text-xs text-zinc-500">
                  উত্তরা উত্তর প্রথম স্টেশন হওয়ায় এখান থেকে উত্তরগামী ট্রেন নেই।
                </p>
              )}
            </div>

            {/* Down Line: Motijheel */}
            <div className="rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 p-5 border border-emerald-200/80 dark:border-emerald-900/50 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-black text-emerald-700 dark:text-emerald-400">
                    মতিঝিল অভিমুখী
                  </span>
                  <span className="text-[11px] text-zinc-500 block font-semibold mt-0.5">
                    ডাউন-লাইন • প্ল্যাটফর্ম ২
                  </span>
                </div>
                <span className="text-[10px] bg-emerald-100/80 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 rounded-full font-bold">
                  দক্ষিণগামী
                </span>
              </div>

              {arrivals.downTrain ? (
                <div className="space-y-2.5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-black font-mono text-emerald-700 dark:text-emerald-300 tracking-tight">
                      {String(arrivals.downTrain.minutesUntilArrival).padStart(2, "0")}:
                      {String(arrivals.downTrain.secondsUntilArrival).padStart(2, "0")}
                    </span>
                    <span className="text-xs text-emerald-700 dark:text-emerald-400 font-bold">মিনিট বাকি</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-600 dark:text-zinc-300 pt-2.5 border-t border-emerald-200/70 dark:border-emerald-800/50">
                    <span>
                      নির্ধারিত: <strong className="text-zinc-900 dark:text-white font-mono">{arrivals.downTrain.scheduledTimeStr}</strong>
                    </span>
                    <span>•</span>
                    <span>
                      সাধারণত ভিড়: <strong className="text-amber-600 dark:text-amber-400">{arrivals.downTrain.crowdLevel}</strong>
                    </span>
                    <span>•</span>
                    <span>
                      ব্যবধান: <strong className="text-zinc-900 dark:text-white font-mono">{arrivals.downTrain.headwayMinutes} মি.</strong>
                    </span>
                  </div>
                </div>
              ) : (
                <p className="py-3 text-xs text-zinc-500">
                  মতিঝিল শেষ স্টেশন হওয়ায় এখান থেকে দক্ষিণগামী ট্রেন নেই।
                </p>
              )}
            </div>
          </div>

          <div className="text-xs text-zinc-500 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-zinc-100 dark:border-zinc-800">
            <span className="font-medium text-emerald-700 dark:text-emerald-400">{systemStatus.statusMessageBn}</span>
            <span>
              আনুমানিক সচল ট্রেন (শিডিউলভিত্তিক): <strong className="text-zinc-900 dark:text-white font-mono">{systemStatus.activeTrainsCount} টি</strong>
            </span>
          </div>
        </section>

        {/* 2. INTERACTIVE 16-STATION ROUTE MAP */}
        <section className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-7 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-black text-base sm:text-lg text-zinc-900 dark:text-white">
                  ১৬টি স্টেশনের শিডিউলভিত্তিক আনুমানিক অবস্থান
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  যেকোনো স্টেশনে ক্লিক করে ওই স্টেশনের আনুমানিক আগমন কাউন্টডাউন দেখুন
                </p>
              </div>
            </div>

            {/* Direction Legend */}
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 text-white px-2.5 py-0.5">
                ↓ মতিঝিলমুখী
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-600 text-white px-2.5 py-0.5">
                ↑ উত্তরামুখী
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2.5">
            {METRO_STATIONS.map((st) => {
              const isSelected = st.id === trackedStationId;
              const trainsAtStation = systemStatus.activeTrains.filter(
                (t) => t.currentStationId === st.id
              );
              const hasDownTrain = trainsAtStation.some((t) => t.direction === "DOWN");
              const hasUpTrain = trainsAtStation.some((t) => t.direction === "UP");
              const hasTrain = trainsAtStation.length > 0;

              return (
                <button
                  key={st.id}
                  onClick={() => setTrackedStationId(st.id)}
                  className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between min-h-[96px] cursor-pointer ${
                    isSelected
                      ? "border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/50 ring-2 ring-emerald-500/30"
                      : hasTrain
                      ? "border-emerald-300/80 bg-emerald-50/30 dark:border-emerald-800 dark:bg-emerald-950/20 hover:border-emerald-400"
                      : "border-zinc-200/80 bg-zinc-50/60 dark:border-zinc-800 dark:bg-zinc-800/40 hover:border-zinc-300 dark:hover:border-zinc-700"
                  }`}
                >
                  <div className="flex items-start justify-between gap-1 w-full">
                    <span
                      className={`h-5 w-5 shrink-0 rounded-full flex items-center justify-center text-[10px] font-black ${
                        isSelected
                          ? "bg-emerald-600 text-white"
                          : "bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200"
                      }`}
                    >
                      {st.order}
                    </span>

                    {hasTrain && (
                      <div className="flex flex-col items-end gap-1">
                        {hasDownTrain && (
                          <span className="rounded-full bg-emerald-600 text-white text-[9px] px-1.5 py-0.5 font-bold leading-none whitespace-nowrap">
                            ↓ মতিঝিল
                          </span>
                        )}
                        {hasUpTrain && (
                          <span className="rounded-full bg-sky-600 text-white text-[9px] px-1.5 py-0.5 font-bold leading-none whitespace-nowrap">
                            ↑ উত্তরা
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-2">
                    <h5
                      className={`text-xs font-black truncate ${
                        isSelected ? "text-emerald-800 dark:text-emerald-300" : "text-zinc-900 dark:text-white"
                      }`}
                    >
                      {st.nameBn}
                    </h5>
                    <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block truncate mt-0.5">
                      {st.areaBn}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 3. INTERACTIVE FARE CALCULATOR */}
        <section className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-7 shadow-xs space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-200/80 dark:border-emerald-800">
                ভাড়া ক্যালকুলেটর
              </span>
              <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white mt-1.5">
                স্টেশন নির্বাচন করে সরাসরি ভাড়া ও সময় দেখুন
              </h3>
            </div>
            <span className="text-xs font-semibold text-zinc-500">
              সর্বনিম্ন ২০ ৳ • র‍্যাপিড পাসে ১০% ছাড়
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-center">
            <div className="md:col-span-3 space-y-1.5">
              <label className="text-xs font-bold text-zinc-600 dark:text-zinc-300 block">
                কোথা থেকে উঠবেন:
              </label>
              <select
                value={fromStationId}
                onChange={(e) => setFromStationId(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-3 text-xs sm:text-sm font-bold text-zinc-900 dark:text-white focus:border-emerald-500 focus:outline-none cursor-pointer"
              >
                {METRO_STATIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.order}. {s.nameBn} ({s.areaBn})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-1 flex justify-center pt-2 md:pt-5">
              <button
                type="button"
                onClick={swapStations}
                title="স্টেশন অদল-বদল করুন"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 border border-zinc-200 dark:border-zinc-700 transition-colors cursor-pointer"
              >
                <ArrowLeftRight className="h-4 w-4" />
              </button>
            </div>

            <div className="md:col-span-3 space-y-1.5">
              <label className="text-xs font-bold text-zinc-600 dark:text-zinc-300 block">
                কোথায় যাবেন:
              </label>
              <select
                value={toStationId}
                onChange={(e) => setToStationId(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-3 text-xs sm:text-sm font-bold text-zinc-900 dark:text-white focus:border-emerald-500 focus:outline-none cursor-pointer"
              >
                {METRO_STATIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.order}. {s.nameBn} ({s.areaBn})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 p-5 text-center space-y-1">
              <span className="text-[11px] font-bold text-zinc-500 block">সিঙ্গেল জার্নি টিকিট</span>
              <p className="text-3xl font-black text-zinc-900 dark:text-white font-mono">
                {fareResult.singleFare} ৳
              </p>
              <span className="text-[10px] text-zinc-500">কাউন্টার ও ভেন্ডিং মেশিন</span>
            </div>

            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-5 text-center space-y-1">
              <span className="text-[11px] font-black text-emerald-700 dark:text-emerald-300 block">MRT / র‍্যাপিড পাস (১০% ছাড়)</span>
              <p className="text-3xl font-black text-emerald-700 dark:text-emerald-400 font-mono">
                {fareResult.rapidPassFare} ৳
              </p>
              <span className="text-[10px] text-emerald-700/80 dark:text-emerald-300/80">প্রতি ট্রিপে স্বয়ংক্রিয় ছাড়</span>
            </div>

            <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 p-5 text-center space-y-1">
              <span className="text-[11px] font-bold text-zinc-500 block">আনুমানিক সময় ও দূরত্ব</span>
              <p className="text-3xl font-black text-zinc-900 dark:text-white font-mono">
                ~{fareResult.approxMinutes} মি.
              </p>
              <span className="text-[10px] text-zinc-500">{fareResult.stationCount}টি স্টেশন ব্যবধান</span>
            </div>
          </div>
        </section>

        {/* 4. METRO TIMINGS & RAPID PASS RULES */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-3 shadow-xs">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-black text-base">
              <Clock className="h-5 w-5" />
              <h3>মেট্রোরেল সময়সূচি ও ট্রেনের ব্যবধান</h3>
            </div>
            <div className="space-y-2 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
              <p>• <strong>শনি–বৃহস্পতি:</strong> প্রথম ট্রেন সকাল ৬:৩০ (উত্তরা উত্তর) / ৭:১৫ (মতিঝিল), শেষ ট্রেন রাত ৯:৫০ / ১০:৩০।</p>
              <p>• <strong>শুক্রবার:</strong> প্রথম ট্রেন বিকাল ৩:০০ (উত্তরা উত্তর) / ৩:২০ (মতিঝিল), শেষ ট্রেন রাত ৯:৫০ / ১০:৩০।</p>
              <p>• <strong>পিক আওয়ার (কর্মদিবস):</strong> প্রায় প্রতি ৫ মিনিট পরপর ট্রেন (DMTCL টাইমটেবিল, ১৯ নভেম্বর ২০২৬)।</p>
              <p>• <strong>অফ-পিক:</strong> ৬–৮ মিনিট, ভোর/রাত ও শুক্র-শনিবারে সর্বোচ্চ ২০ মিনিট পর্যন্ত ব্যবধান হতে পারে।</p>
              <p>• <strong>ছাড়:</strong> ৬৫+ বয়সী ও প্রতিবন্ধী যাত্রীদের একক টিকিটে ২৫% ছাড় (কাউন্টারে NID/সুবর্ণা কার্ড দেখিয়ে, ২৫ মে ২০২৬ থেকে)।</p>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-3 shadow-xs">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-black text-base">
              <CreditCard className="h-5 w-5" />
              <h3>এমআরটি ও র‍্যাপিড পাস নিয়ম</h3>
            </div>
            <div className="space-y-2 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
              <p>• <strong>পাস কেনা:</strong> MRT Pass ৫০০ টাকা (২০০ জামানত + ৩০০ ব্যালেন্স); Rapid Pass ৪০০ টাকা (২০০ + ২০০)।</p>
              <p>• <strong>১০% ছাড়:</strong> প্রতিটি ট্রিপে মূল ভাড়ার উপর ১০% ছাড়।</p>
              <p>• <strong>রিচার্জ:</strong> কাউন্টারে সাধারণত ১০০–১,০০০ টাকা, অনলাইনে ১০০–৫,০০০ টাকা; সর্বোচ্চ ব্যালেন্স ১০,০০০ টাকা।</p>
              <p>• <strong>হেল্পলাইন:</strong> ১৬১৪৫ (DMTCL, সকাল ৮টা–রাত ৯টা)।</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
