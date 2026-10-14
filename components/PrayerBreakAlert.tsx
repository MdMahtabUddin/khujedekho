// components/PrayerBreakAlert.tsx
"use client";

import React, { useState } from "react";
import { useLanguage } from "./LanguageContext";
import { Moon, Clock, Info, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";

export function PrayerBreakAlert() {
  const { lang } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  const PRAYER_SCHEDULE = [
    { nameBn: "ফজর", nameEn: "Fajr", time: "৪:৪০ AM", breakNote: "দোকানপাট সাধারণত বন্ধ থাকে" },
    { nameBn: "যোহর", nameEn: "Dhuhr", time: "১:১৫ PM", breakNote: "১:০০ PM – ১:৪৫ PM (নামাজের বিরতি)" },
    { nameBn: "জুমার নামাজ (শুক্রবার)", nameEn: "Jummah (Friday)", time: "১:৩০ PM", breakNote: "১২:৪৫ PM – ২:১৫ PM (অধিকাংশ মার্কেট বন্ধ)" },
    { nameBn: "আসর", nameEn: "Asr", time: "৪:৪৫ PM", breakNote: "৪:৩০ PM – ৫:০০ PM (১৫-২০ মিনিট বিরতি)" },
    { nameBn: "মাগরিব", nameEn: "Maghrib", time: "৫:৫৫ PM", breakNote: "৫:৫০ PM – ৬:২০ PM (দোকানের ঝাঁপ বন্ধ)" },
    { nameBn: "ইশা", nameEn: "Isha", time: "৭:১৫ PM", breakNote: "৭:০০ PM – ৭:৩০ PM (১৫ মিনিট বিরতি)" },
  ];

  return (
    <div className="rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-teal-50/50 to-white p-5 sm:p-6 shadow-xs dark:border-emerald-900/50 dark:from-emerald-950/20 dark:to-zinc-900">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
            <Moon className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full dark:bg-emerald-950 dark:text-emerald-300">
                {lang === "bn" ? "নামাজের বিরতি নোটিশ" : "Prayer Break Guide"}
              </span>
              <span className="text-xs text-zinc-500">Dhaka Timezone</span>
            </div>
            <h3 className="text-sm sm:text-base font-black text-zinc-900 dark:text-zinc-50 mt-0.5">
              {lang === "bn"
                ? "🕌 নামাজের সময় ও শুক্রবার জুমার বিরতির সতর্কতা"
                : "🕌 Prayer Breaks & Jummah Shopping Advisory"}
            </h3>
          </div>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="inline-flex items-center gap-1 self-start sm:self-auto rounded-xl border border-emerald-300 bg-white px-3.5 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-50 dark:border-emerald-800 dark:bg-zinc-850 dark:text-emerald-300 transition-colors"
        >
          <span>{expanded ? (lang === "bn" ? "সংক্ষেপ করুন" : "Hide Details") : (lang === "bn" ? "সময়সূচি দেখুন" : "View Schedule")}</span>
          {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
      </div>

      <p className="mt-2.5 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
        {lang === "bn"
          ? "বাংলাদেশে শুক্রবার জুমার নামাজে (দুপুর ১:০০ - ২:০০) এবং মাগরিবের সময়ে প্রায় সব লোকাল দোকান ২০-৪০ মিনিট সাময়িক বন্ধ থাকে। যাওয়ার আগে বিষয়টি মাথায় রাখুন।"
          : "In Bangladesh, shops typically observe a 20–40 min temporary closure during prayer times, especially during Friday Jummah (1:00 PM – 2:00 PM) and Maghrib."}
      </p>

      {expanded && (
        <div className="mt-4 pt-4 border-t border-emerald-200/70 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {PRAYER_SCHEDULE.map((p, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-3 border text-xs transition-colors ${
                p.nameEn.includes("Jummah")
                  ? "border-emerald-300 bg-emerald-100/70 font-semibold text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
                  : "border-zinc-200/80 bg-white/90 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold">{lang === "bn" ? p.nameBn : p.nameEn}</span>
                <span className="text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-zinc-900 px-2 py-0.5 rounded-md">
                  {p.time}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-zinc-600 dark:text-zinc-400">
                {p.breakNote}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
