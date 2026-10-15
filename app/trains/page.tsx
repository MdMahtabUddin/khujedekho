// app/trains/page.tsx - Bangladesh Railway Live Train Tracking & Station Progress System
"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  BANGLADESH_INTERCITY_TRAINS,
  LiveTrain,
  getTrainLiveState,
  TrainLiveState,
} from "@/lib/trainLiveTracking";
import {
  ArrowLeft,
  Train,
  Clock,
  MapPin,
  Calendar,
  ExternalLink,
  Search,
  RefreshCw,
  Sparkles,
  ChevronRight,
  X,
  Gauge,
  CheckCircle2,
  AlertCircle,
  PhoneCall,
  Ticket,
} from "lucide-react";

export default function TrainsSchedulePage() {
  const { lang } = useLanguage();
  const [search, setSearch] = useState("");
  const [selectedDest, setSelectedDest] = useState("all");
  const [currentTime, setCurrentTime] = useState<string>("");
  const [autoRefreshSecs, setAutoRefreshSecs] = useState<number>(15);
  const [selectedTrain, setSelectedTrain] = useState<LiveTrain | null>(null);

  // Live Clock & 15-second Refresh
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };

    updateTime();
    const interval = setInterval(() => {
      updateTime();
      setAutoRefreshSecs((prev) => (prev <= 1 ? 15 : prev - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const destinations = [
    "all",
    "চট্টগ্রাম",
    "কক্সবাজার",
    "সিলেট",
    "রাজশাহী",
    "খুলনা",
    "পঞ্চগড়",
    "কুড়িগ্রাম",
    "বেনাপোল",
  ];

  const filteredTrains = BANGLADESH_INTERCITY_TRAINS.filter((t) => {
    if (selectedDest !== "all" && !t.destinationBn.includes(selectedDest)) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        t.nameBn.toLowerCase().includes(q) ||
        t.nameEn.toLowerCase().includes(q) ||
        t.destinationBn.toLowerCase().includes(q) ||
        t.trainNo.includes(q)
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 dark:bg-zinc-950 font-sans">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 shadow-2xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
            </Link>

            {/* Live Clock & Auto-refresh status */}
            <div className="flex items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 dark:bg-emerald-950/80 px-3.5 py-1 text-xs font-bold text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                <span>বাংলাদেশ সময়: {currentTime || "লাইভ"} (BST)</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 px-3 py-1 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                <Clock className="h-3 w-3 text-sky-600" />
                <span>অটো-রিফ্রেশ: {autoRefreshSecs}s</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-600 text-white shadow-md">
              <Train className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "বাংলাদেশ রেলওয়ে ট্রেন লাইভ ট্র্যাকিং ও সময়সূচি" : "Bangladesh Railway Live Train Tracking"}
                </h1>
                <span className="rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-300/50 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider">
                  লাইভ স্টেশন ট্র্যাকার
                </span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                কোন ট্রেন এখন কোন স্টেশনে আছে তা দেখতে ট্রেনের নামের উপর ক্লিক করুন। লাইভ গতি ও স্টপেজ গাইড।
              </p>
            </div>
          </div>

          {/* Interactive Filter & Search Bar */}
          <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ট্রেনের নাম, নম্বর বা গন্তব্য খুঁজুন (উদা: সুবর্ণ, ৮১৩, কক্সবাজার)..."
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50/70 py-2.5 pl-10 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-amber-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
              />
            </div>

            {/* Quick Destination Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none w-full md:w-auto text-xs font-bold">
              <span className="text-zinc-400 shrink-0 text-[11px]">গন্তব্য:</span>
              {destinations.map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDest(d)}
                  className={`rounded-xl px-3 py-1.5 transition-all whitespace-nowrap ${
                    selectedDest === d
                      ? "bg-amber-600 text-white shadow-xs"
                      : "bg-white border border-zinc-200 text-zinc-700 hover:border-amber-300 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  {d === "all" ? "সব ট্রেন" : d}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Banner Alert with Official SMS Tracker Guide */}
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/40 dark:bg-amber-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="text-base">📱</span>
            <span className="text-zinc-700 dark:text-zinc-300">
              <strong>এসএমএস ট্র্যাকিং টিপস:</strong> যেকোনো মোবাইল থেকে <code className="bg-white dark:bg-zinc-800 px-1.5 py-0.5 rounded font-mono font-bold text-amber-800 dark:text-amber-300">TR &lt;Train No&gt;</code> লিখে পাঠিয়ে দিন <code className="bg-white dark:bg-zinc-800 px-1.5 py-0.5 rounded font-mono font-bold text-amber-800 dark:text-amber-300">16318</code> নম্বরে।
            </span>
          </div>
          <a
            href="https://eticket.railway.gov.bd"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 inline-flex items-center gap-1 font-bold text-amber-800 dark:text-amber-300 hover:underline"
          >
            <span>বাংলাদেশ রেলওয়ে অফিসিয়াল ই-টিকেট</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* Live Train Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {filteredTrains.map((train) => {
            const live = getTrainLiveState(train);

            return (
              <div
                key={train.id}
                onClick={() => setSelectedTrain(train)}
                className="group cursor-pointer rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs hover:border-amber-400 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  {/* Train Header: No, Name & Live Status Badge */}
                  <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-black text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-md border border-amber-200/60 dark:border-amber-800/60">
                          ট্রেন নং {train.trainNo}
                        </span>
                        <span className="text-[10px] text-zinc-400 font-bold">
                          {train.typeBn}
                        </span>
                      </div>
                      <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100 group-hover:text-amber-600 transition-colors mt-1">
                        {train.nameBn}
                      </h2>
                      <p className="text-[11px] text-zinc-400 font-sans">
                        {train.nameEn} • {train.zone} ({train.routeType})
                      </p>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-black shrink-0 ${live.statusBadgeColor}`}
                    >
                      {live.status === "EN_ROUTE" && (
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                      )}
                      <span>{live.statusBadgeBn}</span>
                    </span>
                  </div>

                  {/* Route & Times */}
                  <div className="mt-3.5 grid grid-cols-2 gap-2 bg-zinc-50 dark:bg-zinc-800/50 p-3 rounded-2xl">
                    <div>
                      <span className="text-[10px] text-zinc-400 font-bold block uppercase">
                        প্রারম্ভিক স্টেশন
                      </span>
                      <p className="text-xs sm:text-sm font-black text-zinc-800 dark:text-zinc-200">
                        {train.originBn}
                      </p>
                      <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                        {train.departureTimeFormatted}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-zinc-400 font-bold block uppercase">
                        গন্তব্য স্টেশন
                      </span>
                      <p className="text-xs sm:text-sm font-black text-zinc-800 dark:text-zinc-200">
                        {train.destinationBn}
                      </p>
                      <span className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400">
                        {train.arrivalTimeFormatted}
                      </span>
                    </div>
                  </div>

                  {/* LIVE CURRENT STATION / POSITION HIGHLIGHT BOX */}
                  <div className="mt-3 rounded-2xl border border-amber-200/70 bg-gradient-to-r from-amber-50/70 to-orange-50/50 p-3.5 dark:border-amber-900/40 dark:from-amber-950/30 dark:to-zinc-900">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-amber-600 animate-bounce" />
                        <div>
                          <span className="text-[10px] font-black text-amber-800 dark:text-amber-400 uppercase tracking-wider block">
                            লাইভ অবস্থান:
                          </span>
                          <span className="font-black text-zinc-900 dark:text-zinc-100">
                            {live.currentSegmentBn}
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] font-bold text-zinc-400 block">বিলম্ব স্ট্যাটাস:</span>
                        <span className={`text-xs font-black ${live.delayMinutes > 0 ? "text-amber-700 dark:text-amber-400" : "text-emerald-600"}`}>
                          {live.delayTextBn}
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-2.5 space-y-1">
                      <div className="flex items-center justify-between text-[10px] text-zinc-500 font-bold">
                        <span>রুটের অগ্রগতি ({live.progressPercent}%)</span>
                        <span>পরবর্তী: {live.nextStationNameBn} ({live.nextStationEta})</span>
                      </div>
                      <div className="w-full bg-zinc-200 dark:bg-zinc-700 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-amber-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${live.progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer: Fares & Click to View Live Details */}
                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Ticket className="h-3.5 w-3.5 text-zinc-400" />
                    <span className="text-zinc-500 text-[11px]">শোভন:</span>
                    <span className="font-black text-zinc-900 dark:text-zinc-200">৳ {train.fare.shovonChair}</span>
                    <span className="text-zinc-400">•</span>
                    <span className="text-zinc-500 text-[11px]">স্নিগ্ধা:</span>
                    <span className="font-black text-zinc-900 dark:text-zinc-200">৳ {train.fare.snigdha}</span>
                  </div>

                  <div className="inline-flex items-center gap-1 font-bold text-amber-700 dark:text-amber-400 group-hover:translate-x-1 transition-transform">
                    <span>স্টেশন ট্র্যাকার দেখুন</span>
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* ========================================================= */}
      {/* LIVE TRAIN STATION PROGRESS MODAL / STEPPER DRAWER */}
      {/* ========================================================= */}
      {selectedTrain && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200 overflow-y-auto">
          <div className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-zinc-900 shadow-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-5 my-8 max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setSelectedTrain(null)}
              className="absolute right-4 top-4 p-2 rounded-full bg-zinc-100 text-zinc-500 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Modal Header */}
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-black text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 px-2 py-0.5 rounded-md border border-amber-200 dark:border-amber-800">
                  ট্রেন নং {selectedTrain.trainNo}
                </span>
                <span className="text-xs text-zinc-400 font-bold">
                  {selectedTrain.typeBn} • {selectedTrain.zone}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 mt-1">
                {selectedTrain.nameBn} (লাইভ স্টেশন ট্র্যাকার)
              </h2>
              <p className="text-xs text-zinc-500">
                {selectedTrain.originBn} ➔ {selectedTrain.destinationBn} • বন্ধের দিন: {selectedTrain.offDayBn}
              </p>
            </div>

            {/* Live State Summary Bar inside Modal */}
            {(() => {
              const live = getTrainLiveState(selectedTrain);
              return (
                <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/40 dark:bg-amber-950/30 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-emerald-500 animate-ping" />
                      <span className="font-black text-xs text-zinc-900 dark:text-zinc-100">
                        {live.currentSegmentBn}
                      </span>
                    </div>
                    <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-black ${live.statusBadgeColor}`}>
                      {live.statusBadgeBn}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center border-t border-amber-200/60 dark:border-amber-900/40 pt-2 text-xs">
                    <div>
                      <span className="text-[10px] text-zinc-400 block font-bold">বর্তমান গতি</span>
                      <span className="font-black text-zinc-900 dark:text-zinc-100">{live.currentSpeedKmH} km/h</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-400 block font-bold">বিলম্ব সময়</span>
                      <span className={`font-black ${live.delayMinutes > 0 ? "text-amber-700" : "text-emerald-600"}`}>
                        {live.delayTextBn}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-400 block font-bold">পরবর্তী গন্তব্য</span>
                      <span className="font-black text-zinc-900 dark:text-zinc-100">{live.nextStationNameBn}</span>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Vertical Station Timeline (Stepper) */}
            <div>
              <h3 className="text-xs font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-amber-600" />
                <span>রুটের সকল স্টেশন ও সময়সূচি (লাইভ প্রগ্রেস)</span>
              </h3>

              {(() => {
                const live = getTrainLiveState(selectedTrain);

                return (
                  <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-zinc-200 dark:before:bg-zinc-700">
                    {selectedTrain.stations.map((stn, idx) => {
                      const isPassed = live.passedStationIndices.includes(idx);
                      const isCurrent = live.currentStationIndex === idx;

                      return (
                        <div key={stn.stationCode} className="relative flex items-start justify-between gap-3 text-xs">
                          {/* Dot indicator on timeline */}
                          <div
                            className={`absolute -left-6 top-1 h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                              isCurrent
                                ? "bg-amber-600 text-white ring-4 ring-amber-200 dark:ring-amber-900 animate-pulse"
                                : isPassed
                                ? "bg-emerald-600 text-white"
                                : "bg-zinc-200 text-zinc-500 dark:bg-zinc-700 dark:text-zinc-400"
                            }`}
                          >
                            {isCurrent ? "🚂" : isPassed ? "✓" : idx + 1}
                          </div>

                          <div className="pl-3 space-y-0.5">
                            <div className="flex items-center gap-2">
                              <span
                                className={`font-black ${
                                  isCurrent
                                    ? "text-amber-600 dark:text-amber-400 text-sm"
                                    : isPassed
                                    ? "text-zinc-900 dark:text-zinc-100"
                                    : "text-zinc-500 dark:text-zinc-400"
                                }`}
                              >
                                {stn.stationNameBn}
                              </span>
                              {isCurrent && (
                                <span className="bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
                                  বর্তমান অবস্থান
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-zinc-400">
                              প্ল্যাটফর্ম: {stn.platform} • দূরত্ব: {stn.distanceKm} কিমি
                            </p>
                          </div>

                          <div className="text-right shrink-0">
                            <span className="font-mono font-bold text-zinc-800 dark:text-zinc-200 block">
                              আগমনি: {stn.scheduledArrival}
                            </span>
                            <span className="text-[10px] text-zinc-400 block font-mono">
                              প্রস্থান: {stn.scheduledDeparture}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>

            {/* Ticket Fares Chart */}
            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 space-y-2">
              <h4 className="text-xs font-black uppercase text-zinc-700 dark:text-zinc-300">
                🎫 টিকিট ভাড়ার তালিকা (বাংলাদেশ রেলওয়ে নির্ধারিত):
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-2 text-center border border-zinc-100 dark:border-zinc-750">
                  <span className="text-[10px] text-zinc-400 block">শোভন চেয়ার</span>
                  <span className="font-black text-zinc-900 dark:text-zinc-100">৳ {selectedTrain.fare.shovonChair}</span>
                </div>
                <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-2 text-center border border-zinc-100 dark:border-zinc-750">
                  <span className="text-[10px] text-zinc-400 block">স্নিগ্ধা (এসি চেয়ার)</span>
                  <span className="font-black text-zinc-900 dark:text-zinc-100">৳ {selectedTrain.fare.snigdha}</span>
                </div>
                <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-2 text-center border border-zinc-100 dark:border-zinc-750">
                  <span className="text-[10px] text-zinc-400 block">এসি সিট</span>
                  <span className="font-black text-zinc-900 dark:text-zinc-100">৳ {selectedTrain.fare.acSeat}</span>
                </div>
                <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-2 text-center border border-zinc-100 dark:border-zinc-750">
                  <span className="text-[10px] text-zinc-400 block">এসি বার্থ</span>
                  <span className="font-black text-zinc-900 dark:text-zinc-100">৳ {selectedTrain.fare.acBerth || "--"}</span>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
              <button
                onClick={() => setSelectedTrain(null)}
                className="rounded-xl border border-zinc-200 px-4 py-2 text-xs font-bold text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300"
              >
                বন্ধ করুন
              </button>
              <a
                href="https://eticket.railway.gov.bd"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-5 py-2 text-xs font-bold text-white shadow-md hover:bg-amber-700 transition-colors"
              >
                <span>রেলওয়ে ই-টিকেট বুকিং</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
