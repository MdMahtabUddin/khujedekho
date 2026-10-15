// app/launches/page.tsx - Sadarghat Launch Schedule, Live Ferry Ghat Queues & Riverine Transit Guide
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { launchRoutesData, sadarghatTerminalTips } from "@/lib/bangladeshWaterwaysData";
import {
  BIWTC_FERRY_GHATS,
  LIVE_EN_ROUTE_LAUNCHES,
  BMD_RIVER_WARNING,
  FerryGhatLiveStatus,
  LaunchLiveEnRoute,
} from "@/lib/ferryWaterwaysLive";
import {
  Ship,
  Anchor,
  Clock,
  ArrowLeft,
  Search,
  Phone,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
  ExternalLink,
  LifeBuoy,
  Radio,
  Truck,
  Car,
  Bus,
  Gauge,
  Compass,
  AlertTriangle,
} from "lucide-react";

export default function LaunchSchedulePage() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<"ferry-live" | "launch-live" | "cabin-rates">("ferry-live");
  const [selectedRouteId, setSelectedRouteId] = useState<string>("dhaka-barishal");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredRoutes = launchRoutesData.filter((route) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      route.nameBn.toLowerCase().includes(q) ||
      route.name.toLowerCase().includes(q) ||
      route.routeBn.toLowerCase().includes(q) ||
      route.destinationBn.toLowerCase().includes(q) ||
      route.vessels.some((v) => v.toLowerCase().includes(q))
    );
  });

  const activeRoute =
    filteredRoutes.find((r) => r.id === selectedRouteId) || filteredRoutes[0] || launchRoutesData[0];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Top Breadcrumb & Live Banner */}
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
        </Link>
        <div className="inline-flex items-center gap-2 rounded-full bg-cyan-100 dark:bg-cyan-950/80 px-3.5 py-1 text-xs font-bold text-cyan-800 dark:text-cyan-300">
          <Anchor className="h-3.5 w-3.5" />
          <span>বিআইডব্লিউটিসি ফেরি ও সদরঘাট লাইভ নৌপথ ট্র্যাকার</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="mx-auto max-w-7xl rounded-3xl bg-linear-to-r from-cyan-950 via-teal-950 to-zinc-900 text-white p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-cyan-200 backdrop-blur-md">
            <Radio className="h-4 w-4 text-cyan-300 animate-pulse" />
            <span>বাংলাদেশ নৌপরিবহন ও ফেরিঘাট লাইভ সার্ভিস</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            ফেরিঘাট লাইভ কিউ ও লঞ্চ ট্র্যাকার
          </h1>

          <p className="text-xs sm:text-sm text-cyan-100/90 leading-relaxed">
            পাটুরিয়া-দৌলতদিয়া, হরিণা ও কাজিরহাট ফেরিঘাটে অপেক্ষমাণ গাড়ির লাইভ সংখ্যা, নদী পারাপার সময়,
            সদরঘাট থেকে দক্ষিণাঞ্চলের লঞ্চগুলোর বর্তমান নদীর অবস্থান এবং অফিশিয়াল কেবিন ভাড়ার তালিকা।
          </p>

          <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold text-cyan-200">
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ ফেরিঘাটে গাড়ির লাইভ কিউ</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ নদীতে চলমান লঞ্চের অবস্থান</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ নদীবন্দর আবহাওয়া সতর্ক সংকেত</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ হটলাইন: ১৬১১১</span>
          </div>
        </div>
      </div>

      {/* BMD Weather Warning Alert Banner */}
      <div className="mx-auto max-w-7xl rounded-2xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white font-black text-sm">
            {BMD_RIVER_WARNING.signalNumber}
          </div>
          <div>
            <div className="text-xs font-black text-amber-900 dark:text-amber-200 flex items-center gap-2">
              <span>{BMD_RIVER_WARNING.signalNameBn}</span>
              <span className="text-[10px] bg-amber-200 dark:bg-amber-900 px-2 py-0.5 rounded-full text-amber-800 dark:text-amber-300">
                {BMD_RIVER_WARNING.issuedAtBn}
              </span>
            </div>
            <p className="text-xs text-amber-800/90 dark:text-amber-300/80 mt-0.5">
              {BMD_RIVER_WARNING.instructionsBn}
            </p>
          </div>
        </div>

        <div className="text-[11px] font-bold text-amber-800 dark:text-amber-400 shrink-0">
          আক্রান্ত বন্দর: {BMD_RIVER_WARNING.affectedPortsBn.join(", ")}
        </div>
      </div>

      {/* Main Tab Switcher */}
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <button
            onClick={() => setActiveTab("ferry-live")}
            className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 ${
              activeTab === "ferry-live"
                ? "bg-cyan-700 text-white shadow-md shadow-cyan-700/20"
                : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
            }`}
          >
            <Anchor className="h-4 w-4" />
            <span>⛴️ বিআইডব্লিউটিসি ফেরিঘাট লাইভ কিউ ({BIWTC_FERRY_GHATS.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("launch-live")}
            className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 ${
              activeTab === "launch-live"
                ? "bg-cyan-700 text-white shadow-md shadow-cyan-700/20"
                : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
            }`}
          >
            <Ship className="h-4 w-4" />
            <span>🚢 নদীতে চলমান লঞ্চ ট্র্যাকার ({LIVE_EN_ROUTE_LAUNCHES.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("cabin-rates")}
            className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 ${
              activeTab === "cabin-rates"
                ? "bg-cyan-700 text-white shadow-md shadow-cyan-700/20"
                : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
            }`}
          >
            <Compass className="h-4 w-4" />
            <span>📋 সদরঘাট রুট ও কেবিন ভাড়া চার্ট</span>
          </button>
        </div>
      </div>

      {/* ============================================================== */}
      {/* TAB 1: BIWTC FERRY GHAT LIVE QUEUE */}
      {/* ============================================================== */}
      {activeTab === "ferry-live" && (
        <div className="mx-auto max-w-7xl space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BIWTC_FERRY_GHATS.map((ghat) => (
              <div
                key={ghat.id}
                className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                  <div>
                    <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100">
                      {ghat.ghatNameBn}
                    </h3>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {ghat.connectingDistrictsBn}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-black self-start ${ghat.queueColor}`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current animate-ping" />
                    <span>{ghat.queueStatus}</span>
                  </span>
                </div>

                {/* Queue Statistics Badges */}
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-2xl bg-zinc-50 p-2.5 dark:bg-zinc-800/60 border border-zinc-100 dark:border-zinc-800">
                    <span className="text-[10px] text-zinc-500 font-bold block flex items-center justify-center gap-1">
                      <Truck className="h-3 w-3 text-amber-600" /> ট্রাক/পণ্যবাহী
                    </span>
                    <span className="text-lg font-black text-zinc-900 dark:text-zinc-100 font-mono">
                      {ghat.waitingTrucksCount}
                    </span>
                    <span className="text-[9px] text-zinc-400 block">টি অপেক্ষমাণ</span>
                  </div>

                  <div className="rounded-2xl bg-zinc-50 p-2.5 dark:bg-zinc-800/60 border border-zinc-100 dark:border-zinc-800">
                    <span className="text-[10px] text-zinc-500 font-bold block flex items-center justify-center gap-1">
                      <Bus className="h-3 w-3 text-blue-600" /> যাত্রীবাহী বাস
                    </span>
                    <span className="text-lg font-black text-zinc-900 dark:text-zinc-100 font-mono">
                      {ghat.waitingBusesCount}
                    </span>
                    <span className="text-[9px] text-zinc-400 block">টি অপেক্ষমাণ</span>
                  </div>

                  <div className="rounded-2xl bg-zinc-50 p-2.5 dark:bg-zinc-800/60 border border-zinc-100 dark:border-zinc-800">
                    <span className="text-[10px] text-zinc-500 font-bold block flex items-center justify-center gap-1">
                      <Car className="h-3 w-3 text-emerald-600" /> কার ও মাইক্রো
                    </span>
                    <span className="text-lg font-black text-zinc-900 dark:text-zinc-100 font-mono">
                      {ghat.waitingSmallCarsCount}
                    </span>
                    <span className="text-[9px] text-zinc-400 block">টি অপেক্ষমাণ</span>
                  </div>
                </div>

                {/* Operational Details */}
                <div className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-800/40 p-3.5 rounded-2xl">
                  <div>
                    ⏳ <strong>আনুমানিক অপেক্ষার সময়:</strong> {ghat.approxWaitTimeBn}
                  </div>
                  <div>
                    ⛴️ <strong>সচল ফেরির সংখ্যা:</strong> {ghat.activeFerriesCount}টি (মোট {ghat.totalFerriesAssigned}টির মধ্যে)
                  </div>
                  <div>
                    ⏱️ <strong>পারাপার সময়:</strong> {ghat.crossingDurationBn}
                  </div>
                  <div>
                    🌊 <strong>নাব্য ও চ্যানেল:</strong> {ghat.channelConditionBn}
                  </div>
                </div>

                {/* Active Ferry Names */}
                <div className="text-[11px] text-zinc-500">
                  <span className="font-bold text-zinc-700 dark:text-zinc-300">বর্তমান সচল ফেরি: </span>
                  {ghat.activeFerryNames.join(", ")}
                </div>

                {/* Footer Hotlines */}
                <div className="flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800 pt-3 text-xs">
                  <span className="text-zinc-500">
                    কন্ট্রোল রুম: <strong className="text-zinc-800 dark:text-zinc-200">{ghat.controlRoomPhone}</strong>
                  </span>
                  <a
                    href="tel:16111"
                    className="inline-flex items-center gap-1 text-cyan-700 dark:text-cyan-400 font-bold hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>হটলাইন ১৬১১১</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 2: LIVE EN-ROUTE LAUNCHES */}
      {/* ============================================================== */}
      {activeTab === "launch-live" && (
        <div className="mx-auto max-w-7xl space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {LIVE_EN_ROUTE_LAUNCHES.map((launch) => (
              <div
                key={launch.id}
                className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-3.5"
              >
                <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
                  <div>
                    <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                      {launch.vesselNameBn}
                    </h3>
                    <span className="text-xs text-cyan-700 dark:text-cyan-400 font-bold block">
                      {launch.routeBn}
                    </span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-black ${launch.liveStatusColor}`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                    <span>{launch.liveStatus}</span>
                  </span>
                </div>

                <div className="space-y-1 text-xs text-zinc-600 dark:text-zinc-300">
                  <div className="flex items-center justify-between">
                    <span>প্রস্থান ঘাট:</span>
                    <span className="font-bold">{launch.departurePointBn}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>ছাড়ার সময়:</span>
                    <span className="font-bold text-zinc-900 dark:text-zinc-100">{launch.departureTimeStr}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>সম্ভাব্য পৌঁছার সময়:</span>
                    <span className="font-bold text-emerald-600">{launch.expectedArrivalTimeStr}</span>
                  </div>
                </div>

                {/* Live River Location Card */}
                <div className="rounded-2xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200/80 dark:border-cyan-900 p-3 space-y-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wider text-cyan-800 dark:text-cyan-300 flex items-center gap-1">
                    <Radio className="h-3 w-3 animate-pulse text-cyan-600" />
                    <span>বর্তমান নদী অবস্থান:</span>
                  </span>
                  <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                    {launch.currentRiverLocationBn}
                  </p>
                  <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-1 border-t border-cyan-100 dark:border-cyan-900/40">
                    <span>গতি: <strong>{launch.liveSpeedKnots} নট</strong></span>
                    <span>পরবর্তী ঘাট: <strong>{launch.nextStoppageBn}</strong></span>
                  </div>
                </div>

                {/* Progress bar */}
                <div>
                  <div className="flex justify-between text-[10px] text-zinc-400 font-bold mb-1">
                    <span>রুট প্রগ্রেস</span>
                    <span>{launch.progressPercent}% সম্পন্ন</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full bg-cyan-600 rounded-full transition-all duration-500"
                      style={{ width: `${launch.progressPercent}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800 pt-2.5 text-xs">
                  <span className="text-zinc-400 text-[11px]">
                    ধারণক্ষমতা: {launch.passengerCapacity} জন
                  </span>
                  <a
                    href={`tel:${launch.contactNumber}`}
                    className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-bold hover:underline"
                  >
                    <Phone className="h-3 w-3" />
                    <span>{launch.contactNumber}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 3: CABIN RATES & TRADITIONAL SCHEDULE */}
      {/* ============================================================== */}
      {activeTab === "cabin-rates" && (
        <div className="mx-auto max-w-7xl space-y-6">
          {/* Quick Search */}
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="লঞ্চের নাম বা গন্তব্য খুঁজুন (যেমন: মানামী, চাঁদপুর)..."
              className="w-full rounded-2xl border border-zinc-200 bg-white py-2 pl-10 pr-4 text-xs font-medium focus:border-cyan-500 focus:outline-hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 shadow-xs"
            />
          </div>

          {/* Route Horizontal Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {filteredRoutes.map((route) => {
              const isSelected = route.id === activeRoute.id;
              return (
                <button
                  key={route.id}
                  onClick={() => setSelectedRouteId(route.id)}
                  className={`whitespace-nowrap px-4 py-2 rounded-2xl text-xs font-bold transition-all shrink-0 ${
                    isSelected
                      ? "bg-cyan-700 text-white shadow-md shadow-cyan-700/20"
                      : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  ⚓ {route.routeBn}
                </button>
              );
            })}
          </div>

          {/* Active Route Details Card */}
          <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-5">
              <div>
                <span className="text-[11px] font-bold text-cyan-700 dark:text-cyan-400 tracking-wider uppercase">
                  {activeRoute.frequencyBn} • সময় লাগে {activeRoute.estimatedHours}
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100">
                  {activeRoute.nameBn}
                </h2>
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 mt-1">
                  <span>ঘাট: <strong>{activeRoute.departurePointBn}</strong></span>
                  <span>→</span>
                  <span>গন্তব্য: <strong>{activeRoute.destinationBn}</strong></span>
                </div>
              </div>

              <div className="rounded-2xl bg-cyan-50 px-4 py-2.5 dark:bg-cyan-950/50 border border-cyan-100 dark:border-cyan-900 self-start">
                <span className="text-[10px] text-cyan-800 dark:text-cyan-300 font-bold block">
                  ছাড়ার সময়
                </span>
                <span className="text-sm font-black text-zinc-900 dark:text-zinc-100">
                  {activeRoute.departureTime}
                </span>
              </div>
            </div>

            {/* Cabin Fares Grid */}
            <div className="space-y-3">
              <h3 className="text-sm font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                <span>🎫 কেবিন ও ডেক টিকিট ভাড়া চার্ট</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-2xl border border-zinc-200 p-4 text-center dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850">
                  <span className="text-xs font-bold text-zinc-500 block">সাধারণ ডেক</span>
                  <span className="text-xl font-black text-zinc-900 dark:text-zinc-100 font-mono mt-1 block">
                    {activeRoute.cabinFares.deck} ৳
                  </span>
                  <span className="text-[10px] text-zinc-400">প্রতি জন</span>
                </div>

                <div className="rounded-2xl border border-zinc-200 p-4 text-center dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850">
                  <span className="text-xs font-bold text-zinc-500 block">সিঙ্গেল এসি কেবিন</span>
                  <span className="text-xl font-black text-cyan-700 dark:text-cyan-400 font-mono mt-1 block">
                    {activeRoute.cabinFares.singleAc} ৳
                  </span>
                  <span className="text-[10px] text-zinc-400">১ জনের জন্য বেড</span>
                </div>

                <div className="rounded-2xl border border-zinc-200 p-4 text-center dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850">
                  <span className="text-xs font-bold text-zinc-500 block">ডাবল এসি কেবিন</span>
                  <span className="text-xl font-black text-cyan-700 dark:text-cyan-400 font-mono mt-1 block">
                    {activeRoute.cabinFares.doubleAc} ৳
                  </span>
                  <span className="text-[10px] text-zinc-400">২ জনের বেড</span>
                </div>

                <div className="rounded-2xl border border-cyan-400 bg-cyan-700 text-white p-4 text-center shadow-md shadow-cyan-700/20">
                  <span className="text-xs font-bold text-cyan-100 block">ভিআইপি কেবিন</span>
                  <span className="text-xl font-black text-white font-mono mt-1 block">
                    {activeRoute.cabinFares.vipAc} ৳
                  </span>
                  <span className="text-[10px] text-cyan-200">ফ্রিজ, টিভি ও সোফা সহ</span>
                </div>
              </div>
            </div>

            {/* Launch Fleet on this Route */}
            <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
              <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
                এই রুটের জনপ্রিয় বিলাসবহুল লঞ্চসমূহ:
              </span>
              <div className="flex flex-wrap gap-2">
                {activeRoute.vessels.map((vessel, idx) => (
                  <span
                    key={idx}
                    className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-bold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                  >
                    🚢 {vessel}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
