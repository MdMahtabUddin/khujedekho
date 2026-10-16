// app/live-tracking/page.tsx - Bangladesh Central Live Civic & Transit Tracking Hub
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { getMetroSystemStatus, MetroSystemLiveStatus, getBstDate } from "@/lib/metroLiveTracking";
import { getLiveCngRationingStatus, CngStationStatus } from "@/lib/cngRationingData";
import { BMD_RIVER_WARNING, BIWTC_FERRY_GHATS, LIVE_EN_ROUTE_LAUNCHES } from "@/lib/ferryWaterwaysLive";
import { ELEVATED_EXPRESSWAY_RAMPS, TOLL_PLAZAS_LIVE } from "@/lib/expresswayTollLive";
import { LIVE_AMBULANCE_FLEET } from "@/lib/ambulanceLiveTracking";
import { BANGLADESH_INTERCITY_TRAINS } from "@/lib/trainLiveTracking";
import {
  Train,
  Plane,
  Bus,
  Ship,
  Car,
  Siren,
  Fuel,
  ArrowRight,
  Radio,
  Clock,
  Compass,
  AlertTriangle,
  Sparkles,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  Activity,
  Layers,
  Zap,
  Wind,
  Truck,
  Droplet,
  Coins,
} from "lucide-react";

export default function LiveTrackingHubPage() {
  const { lang } = useLanguage();
  const [bstTimeStr, setBstTimeStr] = useState<string>("");
  const [metroStatus, setMetroStatus] = useState<MetroSystemLiveStatus>(getMetroSystemStatus());
  const [cngStatus, setCngStatus] = useState<CngStationStatus>(getLiveCngRationingStatus());

  useEffect(() => {
    const update = () => {
      const now = getBstDate();
      const h = String(now.getHours()).padStart(2, "0");
      const m = String(now.getMinutes()).padStart(2, "0");
      const s = String(now.getSeconds()).padStart(2, "0");
      setBstTimeStr(`${h}:${m}:${s}`);
      setMetroStatus(getMetroSystemStatus(now));
      setCngStatus(getLiveCngRationingStatus(now));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 dark:bg-zinc-950 font-sans">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 transition-colors"
            >
              <span>← মূল পাতায় ফিরুন</span>
            </Link>

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1 text-xs font-black text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 shadow-2xs">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>বাংলাদেশ স্ট্যান্ডার্ড টাইম (BST): {bstTimeStr || "লোড হচ্ছে..."}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-600/20">
              <Activity className="h-6 w-6 animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <span>বাংলাদেশ লাইভ ট্র্যাকিং হাব</span>
                <span className="text-xs bg-rose-600 text-white px-2.5 py-0.5 rounded-full font-bold">
                  LIVE HUB
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                ট্রেন, মেট্রোরেল, বিমান, বাস, ফেরিঘাট, টোল প্লাজা, গ্যাস রেশনিং ও অ্যাম্বুলেন্সের একক লাইভ ড্যাশবোর্ড।
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ============================================================== */}
        {/* REAL-TIME TOP ALERT TICKERS (CNG RATIONING & RIVER WEATHER) */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 1. CNG Rationing Live Card */}
          <div
            className={`rounded-3xl border p-5 shadow-xs flex flex-col justify-between ${
              cngStatus.isRationingActive
                ? "border-rose-300 bg-rose-50/70 dark:border-rose-900 dark:bg-rose-950/30"
                : "border-emerald-300 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/30"
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
                  <Fuel className="h-3.5 w-3.5 text-amber-600" />
                  <span>সরকারি সিএনজি গ্যাস রেশনিং লাইভ স্ট্যাটাস</span>
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-black ${cngStatus.statusBadgeColor}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current animate-ping" />
                  <span>{cngStatus.statusTitleBn}</span>
                </span>
              </div>

              <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                {cngStatus.isRationingActive
                  ? `গ্যাস চালু হতে বাকি: ${cngStatus.timeRemainingStr}`
                  : `পরবর্তী রেশনিং (বিকাল ৫টা) শুরু হতে বাকি: ${cngStatus.timeRemainingStr}`}
              </h3>

              <p className="text-xs text-zinc-600 dark:text-zinc-300">
                {cngStatus.statusMessageBn}
              </p>
            </div>

            <div className="pt-3 border-t border-zinc-200/60 dark:border-zinc-800 text-[11px] text-zinc-500 flex items-center justify-between">
              <span>{cngStatus.nextEventTimeStr}</span>
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                দর: ৪৩.০০ ৳/ঘনমিটার
              </span>
            </div>
          </div>

          {/* 2. BMD River Port Warning */}
          <div className="rounded-3xl border border-amber-300 bg-amber-50/70 p-5 shadow-xs dark:border-amber-900 dark:bg-amber-950/30 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 dark:text-amber-400 flex items-center gap-1.5">
                  <Ship className="h-3.5 w-3.5 text-cyan-600" />
                  <span>আবহাওয়া অধিদপ্তর ও বিআইডব্লিউটিএ নদীবন্দর সংকেত</span>
                </span>
                <span className="text-xs font-black bg-amber-500 text-white px-2.5 py-0.5 rounded-full">
                  সংকেত নং {BMD_RIVER_WARNING.signalNumber}
                </span>
              </div>

              <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                {BMD_RIVER_WARNING.signalNameBn}
              </h3>

              <p className="text-xs text-zinc-600 dark:text-zinc-300">
                {BMD_RIVER_WARNING.instructionsBn}
              </p>
            </div>

            <div className="pt-3 border-t border-amber-200 dark:border-amber-900/60 text-[11px] text-amber-800 dark:text-amber-400 flex items-center justify-between">
              <span>বন্দর: {BMD_RIVER_WARNING.affectedPortsBn.slice(0, 4).join(", ")} সহ অন্যান্য</span>
              <span className="font-semibold">{BMD_RIVER_WARNING.issuedAtBn}</span>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* 9 CORE REAL-TIME SERVICES GRID */}
        {/* ============================================================== */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Layers className="h-5 w-5 text-emerald-600" />
                <span>সকল লাইভ ট্র্যাকিং সার্ভিস ডিরেক্টরি</span>
              </h2>
              <p className="text-xs text-zinc-500">
                যেকোনো সার্ভিসে ক্লিক করে পূর্ণাঙ্গ লাইভ মনিটরিং পেজ ও বিস্তারিত তথ্য দেখুন।
              </p>
            </div>
            <span className="text-xs text-emerald-700 dark:text-emerald-400 font-bold">
              ৯টি কেন্দ্রীয় লাইভ ট্র্যাকিং সচল
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* 1. Metro Rail */}
            <Link
              href="/metro"
              className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs hover:border-teal-500 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-xs">
                    <Train className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-500 animate-ping" />
                    <span>১৬টি স্টেশন সচল</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 group-hover:text-teal-600 transition-colors">
                    ঢাকা মেট্রোরেল (MRT-6) লাইভ ট্র্যাকার
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                    প্রতিটি স্টেশনে পরবর্তী ট্রেনের আগমন কাউন্টডাউন, পিক/অফ-পিক অবস্থা এবং ১৬ স্টেশনের ভাড়া।
                  </p>
                </div>

                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                  <div>
                    ব্যবধান: <strong>{metroStatus.headwayMinutes} মিনিট</strong> (পিক/অফ-পিক)
                  </div>
                  <div>
                    সচল ট্রেন: <strong>{metroStatus.activeTrainsCount}টি ট্রেন</strong>
                  </div>
                  <div className="flex items-center gap-2 pt-1 text-[11px] font-bold border-t border-zinc-200/60 dark:border-zinc-700/60">
                    <span className="text-red-600 dark:text-red-400">🔴 উত্তরা অভিমুখী (লাল)</span>
                    <span>•</span>
                    <span className="text-emerald-600 dark:text-emerald-400">🟢 মতিঝিল অভিমুখী (সবুজ)</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs font-bold text-teal-700 dark:text-teal-400 group-hover:underline">
                <span>লাইভ ট্রেন আগমন দেখুন</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* 2. Railway Live Train Tracker */}
            <Link
              href="/trains"
              className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs hover:border-amber-500 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-600 text-white shadow-xs">
                    <Train className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping" />
                    <span>{BANGLADESH_INTERCITY_TRAINS.length}+ আন্তঃনগর ট্রেন</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 group-hover:text-amber-600 transition-colors">
                    বাংলাদেশ রেলওয়ে লাইভ ট্রেন ট্র্যাকার
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                    সুবর্ণ, সোনার বাংলা, কক্সবাজার এক্সপ্রেস সহ কোন ট্রেন কোন স্টেশনে আছে এবং লাইভ স্পিড ও বিলম্ব।
                  </p>
                </div>

                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                  <div>
                    লাইভ ট্র্যাকিং: <strong>ক্লিক করলেই স্টেশন স্টেপার</strong>
                  </div>
                  <div>
                    এসএমএস ট্র্যাকিং: <strong>TR &lt;TrainNo&gt; পাঠিয়ে ১৬৩১৮</strong>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs font-bold text-amber-700 dark:text-amber-400 group-hover:underline">
                <span>ট্রেনের লাইভ অবস্থান ট্র্যাক করুন</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* 3. Live Flight FIDS */}
            <Link
              href="/flights"
              className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs hover:border-sky-500 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-xs">
                    <Plane className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-500 animate-ping" />
                    <span>DAC • CGP • ZYL</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 group-hover:text-sky-600 transition-colors">
                    বিমানবন্দর লাইভ (LIVE) ফ্লাইট শিডিউল
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                    ঢাকা, চট্টগ্রাম ও সিলেট আন্তর্জাতিক বিমানবন্দরের লাইভ উড্ডয়ন/অবতরণ, টার্মিনাল গেট ও বিমান ভাড়া।
                  </p>
                </div>

                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                  <div>
                    রিয়েল-টাইম: <strong>২৪ ঘণ্টার অথেনটিক টাইমটেবিল</strong>
                  </div>
                  <div>
                    এয়ারলাইন্স: <strong>বিমান বাংলাদেশ, ইউএস-বাংলা, এমিরেটস</strong>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs font-bold text-sky-700 dark:text-sky-400 group-hover:underline">
                <span>লাইভ ফ্লাইট বোর্ড খুলুন</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* 4. BIWTC Ferry Ghat Queues */}
            <Link
              href="/launches"
              className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs hover:border-cyan-500 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-700 text-white shadow-xs">
                    <Ship className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-cyan-800 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-800 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-ping" />
                    <span>৫টি প্রধান ফেরিঘাট</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 group-hover:text-cyan-700 transition-colors">
                    বিআইডব্লিউটিসি ফেরিঘাট লাইভ কিউ
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                    পাটুরিয়া-দৌলতদিয়া, হরিণা ও কাজিরহাট ঘাটে অপেক্ষমাণ বাস-ট্রাকের লাইভ সংখ্যা ও পারাপার সময়।
                  </p>
                </div>

                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                  <div>
                    পাটুরিয়া ঘাট: <strong>১৪টি রো-রো ফেরি সচল</strong>
                  </div>
                  <div>
                    হটলাইন: <strong>১৬১১১ (বিআইডব্লিউটিসি)</strong>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs font-bold text-cyan-700 dark:text-cyan-400 group-hover:underline">
                <span>ঘাটের লাইভ যানজট দেখুন</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* 5. Live En-route Launches */}
            <Link
              href="/launches"
              className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs hover:border-teal-500 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-xs">
                    <Compass className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-teal-800 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-500 animate-ping" />
                    <span>সদরঘাট ⇋ দক্ষিণাঞ্চল</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 group-hover:text-teal-700 transition-colors">
                    নদীতে চলমান লঞ্চ লাইভ ট্র্যাকার
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                    মানামী, পারাবত-১২, সুন্দরবন-১৬ সহ কোন লঞ্চ এখন মেঘনা, পদ্মা বা কীর্তনখোলার কোন পয়েন্টে আছে।
                  </p>
                </div>

                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                  <div>
                    ট্র্যাকিং: <strong>লাইভ গতি (নট) ও পৌঁছার সময়</strong>
                  </div>
                  <div>
                    কেবিন ভাড়া: <strong>ডেক, সিঙ্গেল, ডাবল ও ভিআইপি এসি</strong>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs font-bold text-teal-700 dark:text-teal-400 group-hover:underline">
                <span>লঞ্চের নদী অবস্থান দেখুন</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* 6. Elevated Expressway & Bridge Tolls */}
            <Link
              href="/tolls"
              className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs hover:border-amber-500 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-700 text-white shadow-xs">
                    <Car className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-amber-800 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping" />
                    <span>৫টি র‍্যাম্প ও ৪টি মেগা সেতু</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 group-hover:text-amber-700 transition-colors">
                    এক্সপ্রেসওয়ে র‍্যাম্প ও টোল প্লাজা লাইভ কিউ
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                    কাওলা, ফার্মগেট র‍্যাম্প ট্রাফিক এবং পদ্মা ও যমুনা সেতু টোল প্লাজায় ইটিসি ফাস্টপাস লেনের অপেক্ষার সময়।
                  </p>
                </div>

                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                  <div>
                    কাওলা-ফার্মগেট: <strong>গড় গতি ৬০ কিমি/ঘণ্টা</strong>
                  </div>
                  <div>
                    পদ্মা সেতু টোল: <strong>ইটিসি আরএফআইডি ০ মিনিট অপেক্ষা</strong>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs font-bold text-amber-700 dark:text-amber-400 group-hover:underline">
                <span>র‍্যাম্প ট্রাফিক ও টোল কিউ দেখুন</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* 7. Dhaka City Bus & Traffic Signals */}
            <Link
              href="/buses"
              className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs hover:border-blue-500 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-xs">
                    <Bus className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-ping" />
                    <span>সিটি ও দূরপাল্লা</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 transition-colors">
                    ঢাকা বাস রুট ও ট্রাফিক সিগন্যাল পয়েন্ট
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                    রাইদা, অনাবিল, বিকাশ সহ সব বাসের স্টপেজ এবং যাত্রাপথের প্রতিটি ট্রাফিক সিগন্যালে গড় অপেক্ষার সময়।
                  </p>
                </div>

                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                  <div>
                    ট্রাফিক সিগন্যাল: <strong>বিজয় সরণি, বাংলামোটর, ফার্মগেট</strong>
                  </div>
                  <div>
                    দূরপাল্লার বাস: <strong>গ্রীন লাইন, এনা, হানিফ, শ্যামলী কাউন্টার</strong>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs font-bold text-blue-700 dark:text-blue-400 group-hover:underline">
                <span>বাস রুট ও ট্রাফিক সিগন্যাল দেখুন</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* 8. Emergency Ambulance Live Dispatch */}
            <Link
              href="/ambulance"
              className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs hover:border-rose-500 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-xs">
                    <Siren className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-ping" />
                    <span>২৪ ঘণ্টা ডিসপ্যাচ</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 group-hover:text-rose-600 transition-colors">
                    জরুরি অ্যাম্বুলেন্স লাইভ ডিসপ্যাচ
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                    আইসিইউ ভেন্টিলেটর ও লাইফ সাপোর্ট অ্যাম্বুলেন্স ইউনিট — সরাসরি দায়িত্বরত ডাক্তার/চালকের সাথে কলিং।
                  </p>
                </div>

                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                  <div>
                    রেসপন্স টাইম: <strong>গড় ৫–১০ মিনিটে পৌঁছাবে</strong>
                  </div>
                  <div>
                    জরুরি হটলাইন: <strong>৯৯৯ ও ১০৬১৬ (স্কয়ার)</strong>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs font-bold text-rose-700 dark:text-rose-400 group-hover:underline">
                <span>রেডি অ্যাম্বুলেন্স তালিকা দেখুন</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* 9. Daily Market & Gold Price */}
            <Link
              href="/bajaar"
              className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs hover:border-emerald-500 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-xs">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-emerald-800 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                    <span>দৈনিক আপডেট</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 transition-colors">
                    কাঁচাবাজার ও সোনার লাইভ দরদাম
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                    টিসিবি ও কারওয়ান বাজারের কাঁচাবাজারের পাইকারি ও খুচরা দরদাম এবং বাজুস নির্ধারিত সোনার সর্বশেষ রেট।
                  </p>
                </div>

                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                  <div>
                    সোনা: <strong>২২ ক্যারেট বাজুস রেট</strong>
                  </div>
                  <div>
                    কাঁচাবাজার: <strong>চাল, ডাল, আলু, পেঁয়াজ ও তেল</strong>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-400 group-hover:underline">
                <span>আজকের বাজার দর দেখুন</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* 10. Electricity & Loadshedding */}
            <Link
              href="/electricity"
              className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs hover:border-amber-500 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500 text-white shadow-xs">
                    <Zap className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping" />
                    <span>ডেসকো • ডিপিডিসি • নেসকো</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 group-hover:text-amber-600 transition-colors">
                    বিদ্যুৎ ও লোডশেডিং লাইভ নোটিস
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                    এলাকাভিত্তিক পাওয়ার বিভ্রাট, সাবস্টেশন গ্রিড রক্ষণাবেক্ষণ নোটিস এবং ২৪/৭ অভিযোগ হটলাইন।
                  </p>
                </div>

                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                  <div>
                    হটলাইন: <strong>ডেসকো ১৬১২০ • ডিপিডিসি ১৬১১৬</strong>
                  </div>
                  <div>
                    পিক আওয়ার: <strong>সন্ধ্যা ৫:০০ টা – রাত ১১:০০ টা</strong>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs font-bold text-amber-700 dark:text-amber-400 group-hover:underline">
                <span>এলাকাভিত্তিক নোটিস দেখুন</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* 11. Weather & AQI */}
            <Link
              href="/weather-aqi"
              className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs hover:border-sky-500 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-xs">
                    <Wind className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-500 animate-ping" />
                    <span>রিয়েল-টাইম AQI</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 group-hover:text-sky-600 transition-colors">
                    লাইভ বায়ুমান (AQI) ও বৃষ্টিতে জলাবদ্ধতা
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                    ঢাকা ও প্রধান শহরের এয়ার কোয়ালিটি ইনডেক্স, স্বাস্থ্য সতর্কতা এবং ড্রেনেজ হটস্পটের বাইপাস রুট।
                  </p>
                </div>

                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                  <div>
                    স্বাস্থ্য পরামর্শ: <strong>মাস্ক পরিধান নির্দেশিকা</strong>
                  </div>
                  <div>
                    জলাবদ্ধতা: <strong>মিরপুর, গ্রিন রোড ও শান্তিনগর</strong>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs font-bold text-sky-700 dark:text-sky-400 group-hover:underline">
                <span>বায়ুমান ও আবহাওয়া দেখুন</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* 12. TCB Subsidized Trucks */}
            <Link
              href="/tcb-trucks"
              className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs hover:border-emerald-500 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-xs">
                    <Truck className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                    <span>সাশ্রয়ী ভর্তুকি</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 transition-colors">
                    টিসিবি ট্রাকসেল স্পট ও ওএমএস খাদ্যপণ্য
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                    আজকের সক্রিয় ট্রাকের বিক্রয় স্থান, লাইন স্ট্যাটাস এবং তেল, ডাল, চিনি ও চালের সাশ্রয়ী মূল্যতালিকা।
                  </p>
                </div>

                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                  <div>
                    সয়াবিন তেল: <strong>১০০ ৳/লিটার (সাশ্রয় ৭০ ৳)</strong>
                  </div>
                  <div>
                    মসুর ডাল: <strong>৬০ ৳/কেজি • চাল: ৩০ ৳/কেজি</strong>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-400 group-hover:underline">
                <span>আজকের ট্রাকের স্পট দেখুন</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* 13. Forex & Remittance Calculator */}
            <Link
              href="/forex"
              className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs hover:border-teal-500 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-xs">
                    <Coins className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-500 animate-ping" />
                    <span>+২.৫% নগদ প্রণোদনা</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 group-hover:text-teal-600 transition-colors">
                    বৈদেশিক মুদ্রা ও রেমিট্যান্স ক্যালকুলেটর
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                    ডলার, রিয়াল, দিরহাম ও ইউরোর অফিশিয়াল ব্যাংক রেট, কার্ব মার্কেট ক্যাশ রেট এবং প্রণোদনা হিসাব।
                  </p>
                </div>

                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                  <div>
                    ডলার (USD): <strong>১২০.৫০ ৳ – ১২২.০০ ৳</strong>
                  </div>
                  <div>
                    রিয়াল (SAR): <strong>৩২.১২ ৳ • দিরহাম: ৩২.৮০ ৳</strong>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs font-bold text-teal-700 dark:text-teal-400 group-hover:underline">
                <span>মুদ্রার দর ও কনভার্টার খুলুন</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* 14. Emergency Blood Board */}
            <Link
              href="/blood"
              className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs hover:border-rose-500 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-xs">
                    <Droplet className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-ping" />
                    <span>জরুরি লাইভ রিকোয়েস্ট</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 group-hover:text-rose-600 transition-colors">
                    জরুরি রক্তের লাইভ আবেদন ও ডোনার ডিরেক্টরি
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                    হাসপাতালে চিকিৎসাধীন রোগীদের তাৎক্ষণিক রক্তের চাহিদা বোর্ড এবং সরাসরি আবেদন পোস্ট করার সুবিধা।
                  </p>
                </div>

                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                  <div>
                    সংগঠন: <strong>কোয়ান্টাম, রেড ক্রিসেন্ট, সন্ধানী ও বাঁধন</strong>
                  </div>
                  <div>
                    সরাসরি: <strong>এক ক্লিকে রক্তের আবেদন পোস্ট</strong>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs font-bold text-rose-700 dark:text-rose-400 group-hover:underline">
                <span>রক্তের আবেদন বোর্ড দেখুন</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
