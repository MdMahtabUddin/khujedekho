// components/BangladeshPrayerTimesHub.tsx - Live Islamic Prayer Times, Next Wakht Countdown & Bengali San Calendar
"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  Clock,
  Compass,
  MapPin,
  Moon,
  Sun,
  Sunrise,
  Sunset,
  Sparkles,
  Calendar,
  CheckCircle2,
  Copy,
  Check,
  ChevronRight,
  Bell,
  Volume2,
} from "lucide-react";
import {
  getLivePrayerTimes,
  BD_DIVISIONS_PRAYER_OFFSETS,
  LivePrayerTimesResult,
} from "@/lib/bangladeshPrayerTimes";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

export function BangladeshPrayerTimesHub() {
  const [selectedDivision, setSelectedDivision] = useState<string>("dhaka");
  const [copied, setCopied] = useState<boolean>(false);
  const [prayerData, setPrayerData] = useState<LivePrayerTimesResult>(() =>
    getLivePrayerTimes("dhaka")
  );

  // Auto-refresh every 30 seconds so countdown & active prayer stay 100% synchronized
  const refreshTimes = useCallback(() => {
    setPrayerData(getLivePrayerTimes(selectedDivision));
  }, [selectedDivision]);

  useEffect(() => {
    refreshTimes();
    const timer = setInterval(refreshTimes, 30000);
    return () => clearInterval(timer);
  }, [refreshTimes]);

  const copySchedule = () => {
    const text = `🕌 আজকের নামাজের সময়সূচি (${prayerData.division.nameBn}):\n` +
      prayerData.prayers.map((p) => `• ${p.nameBn}: ${p.timeBn}`).join("\n") +
      `\n🌙 সেহরির শেষ সময়: ${prayerData.sahriEndTimeBn}\n🌅 ইফতারের সময়: ${prayerData.iftarTimeBn}\n📅 বাংলা তারিখ: ${prayerData.bengaliCalendar.fullTextBn}\nউৎস: খুঁজেদেখো (khujedekho.vercel.app)`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const getPrayerIcon = (id: string) => {
    switch (id) {
      case "fajr":
        return <Moon className="h-5 w-5 text-indigo-400" />;
      case "sunrise":
        return <Sunrise className="h-5 w-5 text-amber-400" />;
      case "dhuhr":
        return <Sun className="h-5 w-5 text-yellow-500" />;
      case "asr":
        return <Sun className="h-5 w-5 text-orange-400" />;
      case "maghrib":
        return <Sunset className="h-5 w-5 text-rose-400" />;
      case "isha":
        return <Moon className="h-5 w-5 text-purple-400" />;
      default:
        return <Clock className="h-5 w-5 text-emerald-400" />;
    }
  };

  return (
    <section className="w-full my-6 sm:my-8">
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-emerald-500/25 dark:border-emerald-500/20 bg-gradient-to-br from-emerald-950/70 via-zinc-950 to-teal-950/70 p-4 sm:p-6 lg:p-8 shadow-xl text-white backdrop-blur-xl group hover:border-emerald-500/40 transition-all duration-500">
        {/* Animated Traveling Border Beam */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 via-teal-300 to-transparent animate-beam-shimmer pointer-events-none" />

        {/* Ambient background glow orbs */}
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none animate-aurora-glow" />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-teal-500/15 blur-3xl pointer-events-none animate-pulse-subtle" />

        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-start sm:items-center gap-3">
            <div className="relative flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-zinc-950 shadow-lg shadow-emerald-500/25">
              <Compass className="h-6 w-6 sm:h-7 sm:w-7 text-white animate-spin-slow" />
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400" />
              </span>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
                  <span>নামাজের সময়সূচি ও বঙ্গাব্দ দিনপঞ্জি</span>
                </h2>
                <span className="inline-flex items-center gap-1 text-[11px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  লাইভ ওয়াক্ত
                </span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-300 mt-1 flex flex-wrap items-center gap-2">
                <span>ইসলামিক ফাউন্ডেশন বাংলাদেশ সময় অনুযায়ী</span>
                <span className="text-zinc-500 hidden sm:inline">•</span>
                <span className="text-emerald-300 font-semibold bg-white/5 px-2 py-0.5 rounded-md border border-white/10">
                  📅 {prayerData.bengaliCalendar.fullTextBn}
                </span>
              </p>
            </div>
          </div>

          {/* Division Selector & Share Button */}
          <div className="flex items-center gap-2.5 self-start md:self-auto shrink-0 flex-wrap">
            <div className="flex items-center gap-1.5 bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-xl border border-white/15 transition-colors">
              <MapPin className="h-4 w-4 text-emerald-400 shrink-0" />
              <select
                value={selectedDivision}
                onChange={(e) => setSelectedDivision(e.target.value)}
                className="bg-transparent text-xs sm:text-sm font-bold text-white focus:outline-hidden cursor-pointer"
                aria-label="বিভাগ নির্বাচন করুন"
              >
                {BD_DIVISIONS_PRAYER_OFFSETS.map((d) => (
                  <option key={d.id} value={d.id} className="bg-zinc-900 text-white">
                    {d.nameBn}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={copySchedule}
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer"
              title="আজকের পূর্ণাঙ্গ সময়সূচি কপি করুন"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-white" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "কপি হয়েছে!" : "কপি করুন"}</span>
            </button>
          </div>
        </div>

        {/* Hero Upcoming Wakht Alert Banner */}
        <div className="my-5 rounded-2xl bg-gradient-to-r from-emerald-900/60 via-zinc-900/80 to-teal-900/60 border border-emerald-500/30 p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 shrink-0">
              {getPrayerIcon(prayerData.nextPrayer.id)}
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                {prayerData.currentPrayer
                  ? `বর্তমান ওয়াক্ত: ${prayerData.currentPrayer.nameBn}`
                  : "আসন্ন ওয়াক্ত"}
              </div>
              <div className="text-lg sm:text-xl font-black text-white mt-0.5">
                পরবর্তী ওয়াক্ত: <span className="text-amber-300">{prayerData.nextPrayer.nameBn}</span> —{" "}
                <span className="font-mono text-emerald-300">{prayerData.nextPrayer.timeBn}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 self-stretch md:self-auto justify-between md:justify-end">
            <div className="text-left md:text-right">
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-amber-300 bg-amber-500/20 border border-amber-500/40 px-3 py-1 rounded-full shadow-xs">
                <Clock className="h-3.5 w-3.5 animate-pulse" />
                <span>আর {prayerData.countdownBn}</span>
              </span>
            </div>
          </div>
        </div>

        {/* 6 Grid Prayer Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3.5">
          {prayerData.prayers.map((prayer) => {
            const isCurrent = prayer.isCurrent;
            const isNext = prayer.isNext;

            return (
              <div
                key={prayer.id}
                className={`relative overflow-hidden rounded-xl sm:rounded-2xl p-3 sm:p-4 border transition-all select-none ${
                  isCurrent
                    ? "bg-gradient-to-b from-emerald-600/30 to-emerald-950/60 border-emerald-400/70 shadow-lg shadow-emerald-500/20 ring-1 ring-emerald-400/50"
                    : isNext
                    ? "bg-gradient-to-b from-amber-600/20 to-zinc-900/60 border-amber-400/50"
                    : "bg-white/5 hover:bg-white/10 border-white/10"
                }`}
              >
                {/* Active Indicator Top Glow */}
                {isCurrent && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 animate-pulse" />
                )}

                <div className="flex items-center justify-between gap-1 mb-2">
                  <div className="flex items-center gap-1.5">
                    {getPrayerIcon(prayer.id)}
                    <span className="font-black text-xs sm:text-sm text-zinc-100">{prayer.nameBn}</span>
                  </div>
                  {isCurrent && (
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                    </span>
                  )}
                </div>

                <div className="font-mono text-base sm:text-lg lg:text-xl font-black text-white tracking-tight">
                  {prayer.timeBn}
                </div>

                <div className="mt-2 text-[10px] font-bold truncate">
                  {isCurrent ? (
                    <span className="text-emerald-300 font-extrabold">🟢 ওয়াক্ত চলছে</span>
                  ) : isNext ? (
                    <span className="text-amber-300">⏳ আসন্ন ওয়াক্ত</span>
                  ) : (
                    <span className="text-zinc-400">{prayer.statusBadgeBn}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Quick Row: Sahri End, Iftar Time & Sunnah Fasting Reminders */}
        <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <div className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-lg">
              <span className="text-zinc-400">🌙 সেহরির শেষ সময়:</span>
              <span className="font-mono font-bold text-emerald-300">{prayerData.sahriEndTimeBn}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-lg">
              <span className="text-zinc-400">🌅 আজকের ইফতার:</span>
              <span className="font-mono font-bold text-amber-300">{prayerData.iftarTimeBn}</span>
            </div>
            <div className="hidden lg:inline-flex items-center gap-1.5 text-zinc-300">
              <Sparkles className="h-3.5 w-3.5 text-yellow-400" />
              <span>সোমবার ও বৃহস্পতিবার নফল রোজা রাখা সুন্নাত</span>
            </div>
          </div>

          <div className="text-[11px] text-zinc-400 flex items-center gap-1">
            <span>বিভাগ পরিবর্তনের সাথে সাথে স্থানীয় সময় অটোমেটিক সমন্বয় হয়</span>
          </div>
        </div>
      </div>
    </section>
  );
}
