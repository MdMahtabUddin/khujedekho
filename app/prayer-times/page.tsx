"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Clock,
  Sun,
  Moon,
  Calendar,
  MapPin,
  ArrowLeft,
  Sparkles,
  Compass,
} from "lucide-react";
import {
  BD_DIVISIONS_PRAYER_OFFSETS,
  getLivePrayerTimes,
} from "@/lib/bangladeshPrayerTimes";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

export default function PrayerTimesPage() {
  const [divisionId, setDivisionId] = useState("dhaka");
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const live = useMemo(() => getLivePrayerTimes(divisionId, now), [divisionId, now]);

  const weeklyRows = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      const data = getLivePrayerTimes(divisionId, d);
      const label =
        i === 0
          ? "আজ"
          : i === 1
            ? "আগামীকাল"
            : d.toLocaleDateString("bn-BD", { weekday: "short", day: "numeric", month: "short" });
      return {
        label,
        fajr: data.prayers.find((p) => p.id === "fajr")?.timeBn || "",
        dhuhr: data.prayers.find((p) => p.id === "dhuhr")?.timeBn || "",
        asr: data.prayers.find((p) => p.id === "asr")?.timeBn || "",
        maghrib: data.prayers.find((p) => p.id === "maghrib")?.timeBn || "",
        isha: data.prayers.find((p) => p.id === "isha")?.timeBn || "",
      };
    });
  }, [divisionId, now]);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-400 hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          হোমপেজে ফিরে যান
        </Link>

        {/* Hero Header */}
        <section className="rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-950/60 via-zinc-900 to-zinc-950 p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
                <Sparkles className="h-3.5 w-3.5" />
                ইসলামিক ফাউন্ডেশন বাংলাদেশ মানদণ্ড
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">
                আজকের নামাজের সময়সূচি ও বাংলা ক্যালেন্ডার
              </h1>
              <p className="text-xs sm:text-sm text-zinc-300 flex items-center gap-2 flex-wrap">
                <Calendar className="h-4 w-4 text-emerald-400" />
                <span>{live.bengaliCalendar.dayBn}</span>
                <span>•</span>
                <span>{live.bengaliCalendar.fullTextBn}</span>
                {live.isFridayJummah && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-bold">
                    আজ পবিত্র জুমআহ
                  </span>
                )}
              </p>
            </div>

            <div className="w-full md:w-64">
              <label className="block text-[11px] font-bold text-zinc-400 mb-1.5 flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                বিভাগ নির্বাচন করুন
              </label>
              <select
                value={divisionId}
                onChange={(e) => setDivisionId(e.target.value)}
                className="w-full rounded-xl bg-zinc-950 border border-zinc-700 px-3.5 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-emerald-500"
              >
                {BD_DIVISIONS_PRAYER_OFFSETS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.nameBn} ({d.nameEn})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Live Next Prayer Banner */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-zinc-950/80 border border-emerald-500/30 p-4">
              <p className="text-[11px] font-bold text-zinc-400">পরবর্তী ওয়াক্ত</p>
              <p className="text-lg font-black text-emerald-400 mt-0.5">
                {live.nextPrayer.nameBn} • {live.nextPrayer.timeBn}
              </p>
              <p className="text-xs text-zinc-300 mt-1 flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-emerald-400" />
                {live.countdownBn}
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950/80 border border-zinc-800 p-4">
              <p className="text-[11px] font-bold text-zinc-400 flex items-center gap-1.5">
                <Moon className="h-3.5 w-3.5 text-sky-400" />
                সেহরির শেষ সময়
              </p>
              <p className="text-lg font-black text-white mt-0.5">{live.sahriEndTimeBn}</p>
              <p className="text-[11px] text-zinc-400 mt-1">{live.division.nameBn}</p>
            </div>

            <div className="rounded-2xl bg-zinc-950/80 border border-zinc-800 p-4">
              <p className="text-[11px] font-bold text-zinc-400 flex items-center gap-1.5">
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                ইফতারের সময় (মাগরিব)
              </p>
              <p className="text-lg font-black text-amber-300 mt-0.5">{live.iftarTimeBn}</p>
              <p className="text-[11px] text-zinc-400 mt-1">{live.division.nameBn}</p>
            </div>
          </div>
        </section>

        {/* Prayer Cards Grid */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {live.prayers.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl border p-4 transition-all ${
                item.isCurrent
                  ? "bg-emerald-950/50 border-emerald-500 shadow-lg shadow-emerald-500/10"
                  : item.isNext
                    ? "bg-sky-950/40 border-sky-500/60"
                    : "bg-zinc-900/90 border-zinc-800"
              }`}
            >
              <p className="text-xs font-bold text-zinc-400">{item.nameEn}</p>
              <h2 className="text-base font-black text-white mt-0.5">{item.nameBn}</h2>
              <p className="text-lg font-black text-emerald-400 mt-2 font-mono">{item.timeBn}</p>
              <p className="text-[11px] text-zinc-300 mt-1.5 font-semibold">{item.statusBadgeBn}</p>
            </div>
          ))}
        </section>

        {/* 7-Day Table */}
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/80 overflow-hidden">
          <div className="px-5 py-4 border-b border-zinc-800 flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
              <Compass className="h-4 w-4 text-emerald-400" />
              আগামী {toBnDigit(7)} দিনের নামাজের সময়সূচি ({live.division.nameBn})
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-950 text-zinc-400 font-bold border-b border-zinc-800">
                <tr>
                  <th className="px-4 py-3">দিন / তারিখ</th>
                  <th className="px-4 py-3">ফজর</th>
                  <th className="px-4 py-3">যোহর</th>
                  <th className="px-4 py-3">আসর</th>
                  <th className="px-4 py-3">মাগরিব</th>
                  <th className="px-4 py-3">এশা</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/70">
                {weeklyRows.map((row, idx) => (
                  <tr key={idx} className={idx === 0 ? "bg-emerald-950/25 font-bold" : ""}>
                    <td className="px-4 py-3 text-white">{row.label}</td>
                    <td className="px-4 py-3 font-mono text-zinc-200">{row.fajr}</td>
                    <td className="px-4 py-3 font-mono text-zinc-200">{row.dhuhr}</td>
                    <td className="px-4 py-3 font-mono text-zinc-200">{row.asr}</td>
                    <td className="px-4 py-3 font-mono text-amber-300">{row.maghrib}</td>
                    <td className="px-4 py-3 font-mono text-zinc-200">{row.isha}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
