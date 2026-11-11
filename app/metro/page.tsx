// app/metro/page.tsx - Dhaka Metro Rail (MRT Line-6) Live Tracking, Next Train Countdown & Smart Fare Guide
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { METRO_STATIONS, calculateMetroFare } from "@/lib/extraCivicData";
import {
  getMetroSystemStatus,
  getNextTrainArrivals,
  MetroSystemLiveStatus,
  NextTrainArrival,
} from "@/lib/metroLiveTracking";
import {
  ArrowLeft,
  Train,
  Clock,
  CreditCard,
  MapPin,
  ShieldCheck,
  PhoneCall,
  Sparkles,
  ArrowRight,
  Info,
  Activity,
  Users,
  Compass,
  Radio,
  Timer,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  Zap,
} from "lucide-react";

export default function MetroPage() {
  const { lang } = useLanguage();
  const [fromStationId, setFromStationId] = useState<string>("uttara-north");
  const [toStationId, setToStationId] = useState<string>("motijheel");
  const [trackedStationId, setTrackedStationId] = useState<string>("farmgate");

  // Live Metro State
  const [systemStatus, setSystemStatus] = useState<MetroSystemLiveStatus>(getMetroSystemStatus());
  const [arrivals, setArrivals] = useState<{
    downTrain: NextTrainArrival | null;
    upTrain: NextTrainArrival | null;
  }>(getNextTrainArrivals(trackedStationId));

  // Ticker to update countdown every second
  useEffect(() => {
    const interval = setInterval(() => {
      const nowBst = new Date();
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

  const upTrains = systemStatus.activeTrains.filter((t) => t.direction === "UP");
  const downTrains = systemStatus.activeTrains.filter((t) => t.direction === "DOWN");

  const METRO_TICKER_ITEMS = [
    { title: "উত্তরা উত্তর ⇄ মতিঝিল", desc: "১৬টি স্টেশনে মেট্রো চলাচল স্বাভাবিক", tag: "স্বাভাবিক", color: "bg-emerald-500/20 text-emerald-300" },
    { title: "পিক আওয়ার হেডওয়ে", desc: "প্রতি ৫ মিনিট পরপর পরবর্তী ট্রেন", tag: "৫ মি. ব্যবধান", color: "bg-teal-500/20 text-teal-300" },
    { title: "অফ-পিক আওয়ার হেডওয়ে", desc: "প্রতি ৮ মিনিট ব্যবধানে ট্রেন সার্ভিস", tag: "৮ মি. ব্যবধান", color: "bg-cyan-500/20 text-cyan-300" },
    { title: "র‍্যাপিড পাস ও এমআরটি পাস", desc: "স্বয়ংক্রিয়ভাবে মূল ভাড়ায় ১০% ছাড়", tag: "১০% সেভিংস", color: "bg-amber-500/20 text-amber-300" },
    { title: "ভাড়া কাঠামো", desc: "সর্বনিম্ন ২০ ৳ • সর্বোচ্চ ১০০ ৳ (উত্তরা ⇄ মতিঝিল)", tag: "২০-১০০ ৳", color: "bg-emerald-500/20 text-emerald-300" },
    { title: "প্রথম ট্রেন", desc: "সকাল ৭:১০ (উত্তরা উত্তর ও মতিঝিল উভয় প্রান্ত হতে)", tag: "৭:১০ AM", color: "bg-teal-500/20 text-teal-300" },
    { title: "শেষ ট্রেন", desc: "রাত ৯:৪০ (মতিঝিল থেকে উত্তরা উত্তর অভিমুখী)", tag: "৯:৪০ PM", color: "bg-rose-500/20 text-rose-300" },
    { title: "শুক্রবার বিশেষ সময়সূচী", desc: "দুপুর ৩:০০ থেকে রাত ৯:৪০ পর্যন্ত", tag: "শুক্র ৩ PM - ৯:৪০ PM", color: "bg-purple-500/20 text-purple-300" },
    { title: "মহিলা ও বিশেষ চাহিদাসম্পন্ন কামরা", desc: "প্রতিটি ট্রেনের ২য় কোচে অগ্রাধিকার সংরক্ষিত", tag: "সংরক্ষিত", color: "bg-pink-500/20 text-pink-300" },
    { title: "ডিএমটিসিএল হটলাইন", desc: "১৬১২২ (মেট্রোরেল কাস্টমার সাপোর্ট)", tag: "১৬১২২", color: "bg-emerald-500/20 text-emerald-300" },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pb-24 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* ========================================================================= */}
      {/* 1. TOP HEADER                                                             */}
      {/* ========================================================================= */}
      <header className="sticky top-0 z-40 border-b border-emerald-900/40 bg-zinc-950/85 backdrop-blur-xl shadow-lg shadow-black/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-400 hover:text-emerald-400 transition-colors p-1.5 -ml-1.5 rounded-lg hover:bg-white/5"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">{lang === "bn" ? "মূল পাতা" : "Home"}</span>
              </Link>
              <div className="h-4 w-px bg-zinc-800 hidden sm:block" />
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-cyan-400 text-white shadow-md shadow-emerald-500/30 shrink-0">
                  <Train className="h-4 w-4" />
                  <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                </div>
                <div>
                  <h1 className="text-sm sm:text-base font-black tracking-tight text-white flex items-center gap-2">
                    <span>{lang === "bn" ? "ঢাকা মেট্রোরেল (MRT Line-6) লাইভ ট্র্যাকার" : "Dhaka Metro Rail Live Radar"}</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2 py-0.2 rounded-full font-black">
                      LIVE
                    </span>
                  </h1>
                </div>
              </div>
            </div>

            {/* Right: Status Pill & Time */}
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[11px] font-mono text-emerald-300">
                <Clock className="h-3 w-3 text-emerald-400" />
                <span>BST {systemStatus.currentBstTimeStr}</span>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-black shadow-xs ${
                  systemStatus.isOpen
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                    : "border-rose-500/40 bg-rose-500/10 text-rose-300"
                }`}
              >
                <Radio className="h-3 w-3 animate-pulse text-emerald-400" />
                <span>
                  {systemStatus.isOpen
                    ? systemStatus.currentMode === "PEAK"
                      ? "পিক আওয়ার (৫-৮ মি.)"
                      : "অফ-পিক (৮-১০ মি.)"
                    : "মেট্রো বন্ধ"}
                </span>
              </span>

              <a
                href="tel:16122"
                className="hidden md:inline-flex items-center gap-1 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1 text-[11px] font-black transition-all shadow-md shadow-emerald-600/30 active:scale-95 shrink-0"
                title="মেট্রোরেল কাস্টমার সাপোর্ট হেল্পলাইন"
              >
                <PhoneCall className="h-3 w-3 fill-current" />
                <span>১৬১২২</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 2. LIVE SCROLLING STREAM TICKER: METRO MRT-6 REAL-TIME BULLETIN          */}
      {/* ========================================================================= */}
      <section className="border-b border-emerald-800/60 bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-950 text-emerald-100 text-[11px] overflow-hidden py-2 shadow-inner">
        <div className="mx-auto max-w-7xl px-4 flex items-center gap-3">
          <div className="flex items-center gap-2 shrink-0 bg-emerald-900/80 border border-emerald-700/60 rounded-lg px-2.5 py-1 shadow-xs">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
            <span className="font-black text-white uppercase tracking-wider text-[10px] whitespace-nowrap">
              লাইভ ফিড
            </span>
            <span className="text-emerald-500 hidden sm:inline">•</span>
            <span className="text-emerald-200 font-bold hidden sm:inline whitespace-nowrap">
              মেট্রোরেল MRT-6 ট্রানজিট রাডার
            </span>
          </div>

          <div className="overflow-hidden flex-1 relative">
            <div className="animate-live-ticker flex items-center gap-3 whitespace-nowrap text-xs font-semibold py-0.5">
              {[...METRO_TICKER_ITEMS, ...METRO_TICKER_ITEMS].map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5 shrink-0 px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-800/80 shadow-xs">
                  <span className="text-zinc-200 font-bold">{item.title}:</span>
                  <span className="text-emerald-300 font-medium text-[11px]">{item.desc}</span>
                  <span className="text-emerald-600">•</span>
                  <span className={`text-[10px] font-black px-1.5 py-0.2 rounded ${item.color}`}>
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* ========================================================================= */}
        {/* 3. HERO: REAL-TIME NEXT TRAIN ARRIVAL COUNTDOWN                          */}
        {/* ========================================================================= */}
        <section className="relative rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-950 via-zinc-950 to-teal-950/70 p-5 sm:p-7 shadow-2xl overflow-hidden group">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent animate-beam-shimmer pointer-events-none" />
          <div className="pointer-events-none absolute -top-20 -right-20 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl animate-aurora-glow" />

          {/* Top Row: Station Selector & Title */}
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3 py-0.5 text-xs font-black shadow-xs">
                <Timer className="h-3.5 w-3.5 text-emerald-400" />
                <span>পরবর্তী ট্রেন আগমন কাউন্টডাউন</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {trackedStation.nameBn} স্টেশন ({trackedStation.areaBn})
              </h2>
              <p className="text-xs text-zinc-300/80">
                যেকোনো স্টেশন সিলেক্ট করলেই স্বয়ংক্রিয়ভাবে উভয় প্ল্যাটফর্মের পরবর্তী ট্রেনের কাউন্টডাউন দেখা যাবে।
              </p>
            </div>

            {/* Station Quick Selector Dropdown */}
            <div className="space-y-1 shrink-0">
              <label className="text-xs font-bold text-emerald-300 block">
                স্টেশন পরিবর্তন করুন:
              </label>
              <select
                value={trackedStationId}
                onChange={(e) => setTrackedStationId(e.target.value)}
                className="w-full sm:w-auto rounded-xl border border-emerald-500/40 bg-zinc-900 px-4 py-2.5 text-xs font-black text-white shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-400 cursor-pointer"
              >
                {METRO_STATIONS.map((st) => (
                  <option key={st.id} value={st.id} className="text-zinc-100 bg-zinc-900">
                    {st.order}. {st.nameBn} ({st.areaBn})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Dual Direction Live Cards (Uttara: RED, Motijheel: GREEN) */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
            {/* Direction 1: Up Line towards Uttara North */}
            <div className="rounded-2xl bg-zinc-900/90 p-5 border border-red-500/40 space-y-3.5 shadow-xl relative overflow-hidden group/card hover:border-red-400 transition-all">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-rose-400 to-amber-500" />
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-black text-red-300 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-red-400 animate-ping" />
                    <span>🔴 উত্তরা উত্তর অভিমুখী</span>
                  </span>
                  <span className="text-[11px] text-red-400 block font-bold mt-0.5">
                    আপ-লাইন (প্ল্যাটফর্ম ১)
                  </span>
                </div>
                <span className="text-[10px] bg-red-500/20 text-red-300 border border-red-400/40 px-2.5 py-0.5 rounded-full font-black">
                  উত্তরগামী
                </span>
              </div>

              {arrivals.upTrain ? (
                <div className="space-y-2.5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-black font-mono text-red-300 tracking-tight">
                      {String(arrivals.upTrain.minutesUntilArrival).padStart(2, "0")}:
                      {String(arrivals.upTrain.secondsUntilArrival).padStart(2, "0")}
                    </span>
                    <span className="text-xs text-red-200 font-bold">মিনিট বাকি</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-300 pt-2 border-t border-red-500/20">
                    <div>
                      নির্ধারিত সময়: <strong className="text-white font-mono">{arrivals.upTrain.scheduledTimeStr}</strong>
                    </div>
                    <div>•</div>
                    <div>
                      ভিড়: <span className="text-amber-300 font-bold">{arrivals.upTrain.crowdLevel}</span>
                    </div>
                    <div>•</div>
                    <div>
                      ব্যবধান: <strong className="text-white font-mono">{arrivals.upTrain.headwayMinutes} মিনিট</strong>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-4 text-xs text-zinc-400">
                  উত্তরা উত্তর প্রথম স্টেশন হওয়ায় এখান থেকে কোনো উত্তরগামী ট্রেন নেই।
                </div>
              )}
            </div>

            {/* Direction 2: Down Line towards Motijheel */}
            <div className="rounded-2xl bg-zinc-900/90 p-5 border border-emerald-500/40 space-y-3.5 shadow-xl relative overflow-hidden group/card hover:border-emerald-400 transition-all">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500" />
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-black text-emerald-300 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>🟢 মতিঝিল অভিমুখী</span>
                  </span>
                  <span className="text-[11px] text-emerald-400 block font-bold mt-0.5">
                    ডাউন-লাইন (প্ল্যাটফর্ম ২)
                  </span>
                </div>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 px-2.5 py-0.5 rounded-full font-black">
                  দক্ষিণগামী
                </span>
              </div>

              {arrivals.downTrain ? (
                <div className="space-y-2.5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-black font-mono text-emerald-300 tracking-tight">
                      {String(arrivals.downTrain.minutesUntilArrival).padStart(2, "0")}:
                      {String(arrivals.downTrain.secondsUntilArrival).padStart(2, "0")}
                    </span>
                    <span className="text-xs text-emerald-200 font-bold">মিনিট বাকি</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-300 pt-2 border-t border-emerald-500/20">
                    <div>
                      নির্ধারিত সময়: <strong className="text-white font-mono">{arrivals.downTrain.scheduledTimeStr}</strong>
                    </div>
                    <div>•</div>
                    <div>
                      ভিড়: <span className="text-amber-300 font-bold">{arrivals.downTrain.crowdLevel}</span>
                    </div>
                    <div>•</div>
                    <div>
                      ব্যবধান: <strong className="text-white font-mono">{arrivals.downTrain.headwayMinutes} মিনিট</strong>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-4 text-xs text-zinc-400">
                  মতিঝিল শেষ স্টেশন হওয়ায় এখান থেকে কোনো দক্ষিণগামী ট্রেন নেই।
                </div>
              )}
            </div>
          </div>

          <div className="relative z-10 text-xs text-zinc-400 flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-white/10 mt-5">
            <span className="text-emerald-300 font-medium">📢 {systemStatus.statusMessageBn}</span>
            <span className="font-bold text-white">
              ডিএমটিসিএল কাস্টমার কেয়ার: <strong className="text-emerald-400">১৬১২২</strong>
            </span>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. INTERACTIVE 16-STATION ROUTE RADAR                                    */}
        {/* ========================================================================= */}
        <section className="rounded-3xl border border-zinc-800 bg-zinc-900/90 p-5 sm:p-7 shadow-xl space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-black text-base sm:text-lg text-white">
                  ১৬টি স্টেশনের লাইভ ট্র্যাক ম্যাপ ও ট্রেনের অবস্থান
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  উত্তরা উত্তর (দিয়াবাড়ী) ⇄ মতিঝিল রুট • যেকোনো স্টেশনে ক্লিক করে লাইভ আগমন দেখুন
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-zinc-400">
                মোট <strong className="text-emerald-400 font-mono text-sm">{systemStatus.activeTrainsCount}টি ট্রেন</strong> সার্বক্ষণিক সচল
              </span>
            </div>
          </div>

          {/* 16 Station Interactive Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2.5">
            {METRO_STATIONS.map((st) => {
              const isSelected = st.id === trackedStationId;
              const trainsAtStation = systemStatus.activeTrains.filter(
                (t) => t.currentStationId === st.id
              );
              const hasTrain = trainsAtStation.length > 0;

              return (
                <button
                  key={st.id}
                  onClick={() => setTrackedStationId(st.id)}
                  className={`p-3 rounded-2xl border text-left transition-all relative flex flex-col justify-between min-h-[96px] group cursor-pointer ${
                    isSelected
                      ? "border-emerald-400 bg-emerald-950/60 ring-2 ring-emerald-400/60 shadow-lg scale-102"
                      : hasTrain
                      ? "border-emerald-600/50 bg-emerald-950/20 hover:border-emerald-500"
                      : "border-zinc-800 bg-zinc-950 hover:border-zinc-700 hover:bg-zinc-850"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-black ${
                        isSelected
                          ? "bg-emerald-500 text-zinc-950"
                          : "bg-zinc-800 text-zinc-300"
                      }`}
                    >
                      {st.order}
                    </span>

                    {hasTrain && (
                      <span
                        title="স্টেশনে ট্রেন অবস্থান করছে"
                        className="flex items-center justify-center rounded-full bg-emerald-500 text-zinc-950 text-[10px] px-1.5 py-0.5 font-black shadow-xs animate-pulse"
                      >
                        ট্রেন
                      </span>
                    )}
                  </div>

                  <div className="mt-2">
                    <h5
                      className={`text-xs font-black truncate ${
                        isSelected ? "text-emerald-300" : "text-white"
                      }`}
                    >
                      {st.nameBn}
                    </h5>
                    <span className="text-[10px] text-zinc-400 block truncate mt-0.5">
                      {st.areaBn}
                    </span>
                  </div>

                  {hasTrain ? (
                    <div className="mt-1 pt-1 border-t border-emerald-800/50 flex items-center gap-1 text-[9px] font-bold text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                      <span>প্ল্যাটফর্মে ট্রেন</span>
                    </div>
                  ) : (
                    <span className="text-[9px] text-zinc-500 block mt-1">প্ল্যাটফর্ম ১ ও ২</span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. INTERACTIVE FARE CALCULATOR & RAPID PASS GUIDE                        */}
        {/* ========================================================================= */}
        <section className="rounded-3xl border border-emerald-500/30 bg-zinc-900/90 p-5 sm:p-7 shadow-xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-zinc-800 pb-4">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400 bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                ভাড়া ক্যালকুলেটর
              </span>
              <h3 className="text-base sm:text-lg font-black text-white mt-1.5">
                স্টেশন নির্বাচন করুন ও সরাসরি ভাড়া এবং ছাড় দেখুন
              </h3>
            </div>
            <span className="text-xs font-bold text-zinc-400">
              সর্বনিম্ন ২০ ৳ • র‍্যাপিড পাসে স্বয়ংক্রিয় ১০% ছাড়
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-center">
            {/* From Station */}
            <div className="md:col-span-3 space-y-1.5">
              <label className="text-xs font-bold text-zinc-300 block">
                কোথা থেকে উঠবেন (প্রস্থান স্টেশন):
              </label>
              <select
                value={fromStationId}
                onChange={(e) => setFromStationId(e.target.value)}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 p-3 text-xs sm:text-sm font-bold text-white shadow-inner focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {METRO_STATIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.order}. {s.nameBn} ({s.areaBn})
                  </option>
                ))}
              </select>
            </div>

            {/* Swap Button */}
            <div className="md:col-span-1 flex justify-center pt-2 md:pt-4">
              <button
                type="button"
                onClick={swapStations}
                title="স্টেশন অদল-বদল করুন"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border border-emerald-500/30 transition-transform active:rotate-180 cursor-pointer"
              >
                ⇄
              </button>
            </div>

            {/* To Station */}
            <div className="md:col-span-3 space-y-1.5">
              <label className="text-xs font-bold text-zinc-300 block">
                কোথায় যাবেন (গন্তব্য স্টেশন):
              </label>
              <select
                value={toStationId}
                onChange={(e) => setToStationId(e.target.value)}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 p-3 text-xs sm:text-sm font-bold text-white shadow-inner focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {METRO_STATIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.order}. {s.nameBn} ({s.areaBn})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Result Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 text-center space-y-1">
              <span className="text-[11px] font-bold text-zinc-400 block">সিঙ্গেল জার্নি টিকিট ভাড়া</span>
              <p className="text-3xl font-black text-white font-mono">
                {fareResult.singleFare} ৳
              </p>
              <span className="text-[10px] text-zinc-500">কাউন্টার ও ভেন্ডিং মেশিন টিকিট</span>
            </div>

            <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/30 p-5 text-center shadow-lg shadow-emerald-500/10 space-y-1">
              <span className="text-[11px] font-black text-emerald-300 block">MRT / র‍্যাপিড পাস ভাড়া (১০% ছাড়)</span>
              <p className="text-3xl font-black text-emerald-400 font-mono">
                {fareResult.rapidPassFare} ৳
              </p>
              <span className="text-[10px] text-emerald-300/80">সরাসরি কার্ড সুইপে প্রতি ট্রিপে সেভিংস</span>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 text-center space-y-1">
              <span className="text-[11px] font-bold text-zinc-400 block">আনুমানিক সময় ও দূরত্ব</span>
              <p className="text-3xl font-black text-cyan-400 font-mono">
                ~{fareResult.approxMinutes} মিনিট
              </p>
              <span className="text-[10px] text-zinc-500">{fareResult.stationCount}টি স্টেশন ব্যবধান</span>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 6. METRO OPERATING TIMINGS & RAPID PASS RULES                           */}
        {/* ========================================================================= */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/90 p-6 space-y-3 shadow-xl">
            <div className="flex items-center gap-2 text-emerald-400 font-black text-base">
              <Clock className="h-5 w-5" />
              <h3>মেট্রোরেল সময়সূচি ও ট্রেনের ব্যবধান</h3>
            </div>
            <div className="space-y-2 text-xs text-zinc-300">
              <p>
                • <strong>শনিবার থেকে বৃহস্পতিবার:</strong> সকাল ৭:১০ থেকে রাত ৯:৪০ পর্যন্ত নিয়মিত ট্রেন চলে।
              </p>
              <p>
                • <strong>শুক্রবার বিশেষ সময়:</strong> দুপুর ৩:০০ থেকে রাত ৯:৪০ পর্যন্ত ট্রেন চলাচল করে (সকালে বন্ধ থাকে)।
              </p>
              <p>
                • <strong>পিক আওয়ার (সকাল ৮:০০ – ১১:০০ ও বিকাল ৪:০০ – রাত ৮:০০):</strong> প্রতি ৫ থেকে ৮ মিনিট পরপর ট্রেন ছাড়ে।
              </p>
              <p>
                • <strong>অফ-পিক আওয়ার:</strong> প্রতি ৮ থেকে ১০ মিনিট পরপর ট্রেন চলাচল করে।
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/90 p-6 space-y-3 shadow-xl">
            <div className="flex items-center gap-2 text-emerald-400 font-black text-base">
              <CreditCard className="h-5 w-5" />
              <h3>এমআরটি ও র‍্যাপিড পাস নেওয়ার নিয়ম</h3>
            </div>
            <div className="space-y-2 text-xs text-zinc-300">
              <p>
                • <strong>পাস কেনা:</strong> যেকোনো মেট্রো স্টেশনের টিকিট কাউন্টারে ৫০০ টাকা দিয়ে কার্ড সংগ্রহ করা যায় (২০০ টাকা জামানত + ৩০০ টাকা ব্যালেন্স)।
              </p>
              <p>
                • <strong>১০% ছাড়:</strong> প্রতিটি ট্রিপে স্বয়ংক্রিয়ভাবে মূল ভাড়ার উপর ১০% ছাড় প্রযোজ্য।
              </p>
              <p>
                • <strong>রিচার্জ:</strong> ভেন্ডিং মেশিন বা কাউন্টার থেকে সর্বনিম্ন ১০০ টাকা থেকে সর্বোচ্চ ১০,০০০ টাকা রিচার্জ সম্ভব।
              </p>
              <p>
                • <strong>হেল্পলাইন:</strong> ১৬১২২ (মেট্রোরেল ও যাত্রী সহায়তার হটলাইন)।
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
