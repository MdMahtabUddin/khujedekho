// app/holidays/page.tsx - Official Bangladesh Public & Government Holidays Calendar (2026-2027)
"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  Calendar,
  Clock,
  Sparkles,
  ArrowLeft,
  Search,
  Filter,
  Palmtree,
  Landmark,
  Share2,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  MapPin,
  CalendarDays,
  ShieldCheck,
  Star,
  Sun,
  Flame,
} from "lucide-react";
import {
  BANGLADESH_GOVT_HOLIDAYS,
  getNextBangladeshHoliday,
  toBnDigit,
  BANGLA_MONTHS,
  BANGLA_DAYS,
} from "@/lib/bangladeshDateHelper";

interface HolidayWithMeta {
  date: string;
  nameBn: string;
  nameEn: string;
  typeBn: string;
  affectedServices: string;
  category: "national" | "muslim" | "hindu" | "buddhist" | "christian" | "bank";
  year: number;
  monthIdx: number;
  dayOfMonth: number;
  dayOfWeekBn: string;
  isLongWeekend: boolean;
}

export default function HolidaysPage() {
  const { lang } = useLanguage();
  const availableYears = Array.from(new Set(BANGLADESH_GOVT_HOLIDAYS.map((h) => parseInt(h.date.slice(0, 4), 10)))).sort();
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState<number>(() =>
    availableYears.includes(currentYear) ? currentYear : availableYears[availableYears.length - 1]
  );
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedMonth, setSelectedMonth] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Live Next Holiday
  const nextHoliday = useMemo(() => {
    return getNextBangladeshHoliday();
  }, []);

  // Process all holidays with full meta
  const enrichedHolidays: HolidayWithMeta[] = useMemo(() => {
    return BANGLADESH_GOVT_HOLIDAYS.map((h) => {
      const parts = h.date.split("-");
      const year = parseInt(parts[0], 10);
      const monthIdx = parseInt(parts[1], 10) - 1;
      const dayOfMonth = parseInt(parts[2], 10);

      const d = new Date(year, monthIdx, dayOfMonth);
      const dayOfWeekIdx = d.getDay();
      const dayOfWeekBn = BANGLA_DAYS[dayOfWeekIdx];

      // Weekend bridge: Thursday (4) or Sunday (0) creates 3 continuous holiday days in BD (Fri/Sat weekend)
      const isLongWeekend =
        dayOfWeekIdx === 4 || dayOfWeekIdx === 0 || h.nameBn.includes("ঈদ");

      let category: HolidayWithMeta["category"] = "national";
      const name = h.nameBn.toLowerCase();
      if (
        name.includes("ঈদ") ||
        name.includes("শবে") ||
        name.includes("মিলাদুন্নবী") ||
        name.includes("আশুরা")
      ) {
        category = "muslim";
      } else if (name.includes("পূজা") || name.includes("জন্মাষ্টমী")) {
        category = "hindu";
      } else if (name.includes("বুদ্ধ")) {
        category = "buddhist";
      } else if (name.includes("বড়দিন") || name.includes("ক্রিসমাস")) {
        category = "christian";
      } else if (name.includes("ব্যাংক")) {
        category = "bank";
      } else {
        category = "national";
      }

      return {
        ...h,
        category,
        year,
        monthIdx,
        dayOfMonth,
        dayOfWeekBn,
        isLongWeekend,
      };
    });
  }, []);

  // Filtered dataset
  const filteredHolidays = useMemo(() => {
    return enrichedHolidays.filter((h) => {
      if (h.year !== selectedYear) return false;

      if (selectedCategory !== "all") {
        if (selectedCategory === "long_weekend") {
          if (!h.isLongWeekend) return false;
        } else if (selectedCategory === "general") {
          if (!h.typeBn.includes("সাধারণ")) return false;
        } else if (selectedCategory === "religious") {
          if (
            h.category !== "muslim" &&
            h.category !== "hindu" &&
            h.category !== "buddhist" &&
            h.category !== "christian"
          )
            return false;
        } else if (h.category !== selectedCategory) {
          return false;
        }
      }

      if (selectedMonth !== "all") {
        if (h.monthIdx !== parseInt(selectedMonth, 10)) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matches =
          h.nameBn.toLowerCase().includes(q) ||
          h.nameEn.toLowerCase().includes(q) ||
          h.date.includes(q) ||
          h.typeBn.toLowerCase().includes(q) ||
          h.affectedServices.toLowerCase().includes(q);
        if (!matches) return false;
      }

      return true;
    });
  }, [enrichedHolidays, selectedYear, selectedCategory, selectedMonth, searchQuery]);

  // Statistics
  const totalInYear = enrichedHolidays.filter((h) => h.year === selectedYear).length;
  const longWeekendsCount = enrichedHolidays.filter(
    (h) => h.year === selectedYear && h.isLongWeekend
  ).length;

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 dark:bg-zinc-950 font-sans">
      {/* Top Header */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{lang === "bn" ? "মূল পাতায় ফিরে যান" : "Back to Home"}</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-bold mb-2">
                <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                <span>
                  {lang === "bn"
                    ? "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার অনুমোদিত সরকারি ছুটির ক্যালেন্ডার"
                    : "Official Bangladesh Government Gazetted Holidays"}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight">
                {lang === "bn" ? "🎉 সরকারি ছুটির তালিকা ও লং উইকেন্ড" : "🎉 Bangladesh Govt Holidays"}
              </h1>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {lang === "bn"
                  ? "সাধারণ ছুটি, নির্বাহী আদেশে ছুটি, ধর্মীয় উৎসব ও টানা ছুটির সম্পূর্ণ সময়সূচী"
                  : "Complete official public holidays, gazetted leaves, bank holidays and extended weekends"}
              </p>
            </div>

            {/* Year Switcher */}
            <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-800 p-1.5 rounded-2xl border border-zinc-200 dark:border-zinc-700 shrink-0 self-start md:self-auto">
              <button
                onClick={() => setSelectedYear(2026)}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
                  selectedYear === 2026
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                {lang === "bn" ? `${toBnDigit(2026)} সাল${currentYear === 2026 ? " (চলতি)" : ""}` : `2026${currentYear === 2026 ? " (Current)" : ""}`}
              </button>
              <button
                onClick={() => setSelectedYear(2027)}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
                  selectedYear === 2027
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                {lang === "bn" ? `${toBnDigit(2027)} সাল${currentYear === 2027 ? " (চলতি)" : " (আগামী)"}` : `2027${currentYear === 2027 ? " (Current)" : " (Upcoming)"}`}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mt-6 space-y-6">
        {/* Next Holiday Live Countdown Banner */}
        {nextHoliday && (
          <div className="rounded-3xl border border-emerald-300/80 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 p-6 text-white shadow-xl shadow-emerald-900/10">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider">
                  <Clock className="h-3.5 w-3.5 text-amber-300 animate-pulse" />
                  <span>{lang === "bn" ? "পরবর্তী সরকারি ছুটি" : "Next Upcoming Holiday"}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black">{nextHoliday.nameBn}</h2>
                <p className="text-xs sm:text-sm text-emerald-100 flex items-center gap-2 flex-wrap">
                  <span className="font-bold">
                    📅 {nextHoliday.date} ({nextHoliday.dayOfWeekBn})
                  </span>
                  <span>•</span>
                  <span>{nextHoliday.affectedServices}</span>
                </p>
              </div>

              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-3.5 rounded-2xl border border-white/20 self-stretch sm:self-auto justify-between sm:justify-start">
                <div className="text-center sm:text-right">
                  <span className="block text-[10px] uppercase font-bold text-emerald-200">
                    {lang === "bn" ? "কাউন্টডাউন" : "Countdown"}
                  </span>
                  <span className="text-2xl sm:text-3xl font-black text-amber-300">
                    {nextHoliday.statusTextBn}
                  </span>
                </div>
                {nextHoliday.isLongWeekend && (
                  <div className="pl-3 border-l border-white/20 text-center">
                    <span className="text-xl">🏖️</span>
                    <span className="block text-[9px] font-bold text-amber-200 uppercase">
                      {lang === "bn" ? "লং উইকেন্ড" : "Long Weekend"}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <span className="text-[11px] font-bold text-zinc-500 uppercase">
              {lang === "bn" ? `${toBnDigit(selectedYear)} সালের মোট ছুটি` : `Total in ${selectedYear}`}
            </span>
            <p className="text-2xl font-black text-zinc-900 dark:text-zinc-100 mt-1">
              {toBnDigit(totalInYear)} <span className="text-xs font-normal text-zinc-500">দিন</span>
            </p>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
            <span className="text-[11px] font-bold text-amber-800 dark:text-amber-300 uppercase flex items-center gap-1">
              <Palmtree className="h-3.5 w-3.5 text-amber-600" />
              <span>{lang === "bn" ? "টানা ৩+ দিন ছুটি (ট্যুর)" : "Long Weekends"}</span>
            </span>
            <p className="text-2xl font-black text-amber-900 dark:text-amber-100 mt-1">
              {toBnDigit(longWeekendsCount)} <span className="text-xs font-normal text-amber-700">টি</span>
            </p>
          </div>
          <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-4 dark:border-sky-900/50 dark:bg-sky-950/20">
            <span className="text-[11px] font-bold text-sky-800 dark:text-sky-300 uppercase flex items-center gap-1">
              <Landmark className="h-3.5 w-3.5 text-sky-600" />
              <span>{lang === "bn" ? "সাধারণ ও জাতীয় ছুটি" : "General Holidays"}</span>
            </span>
            <p className="text-2xl font-black text-sky-900 dark:text-sky-100 mt-1">
              {toBnDigit(enrichedHolidays.filter((h) => h.year === selectedYear && h.typeBn.includes("সাধারণ")).length)}{" "}
              <span className="text-xs font-normal text-sky-700">দিন</span>
            </p>
          </div>
          <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-4 dark:border-rose-900/50 dark:bg-rose-950/20">
            <span className="text-[11px] font-bold text-rose-800 dark:text-rose-300 uppercase flex items-center gap-1">
              <Star className="h-3.5 w-3.5 text-rose-600" />
              <span>{lang === "bn" ? "ধর্মীয় উৎসবের ছুটি" : "Religious Festivals"}</span>
            </span>
            <p className="text-2xl font-black text-rose-900 dark:text-rose-100 mt-1">
              {toBnDigit(
                enrichedHolidays.filter(
                  (h) =>
                    h.year === selectedYear &&
                    (h.category === "muslim" ||
                      h.category === "hindu" ||
                      h.category === "buddhist" ||
                      h.category === "christian")
                ).length
              )}{" "}
              <span className="text-xs font-normal text-rose-700">দিন</span>
            </p>
          </div>
        </div>

        {/* Search & Category Filter Section */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === "bn"
                    ? "ছুটির নাম দিয়ে খুঁজুন (যেমন: ঈদ, পূজা, স্বাধীনতা দিবস, বৈশাখ)..."
                    : "Search holiday by name..."
                }
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-4 text-xs font-semibold placeholder-zinc-400 focus:border-emerald-500 focus:bg-white focus:outline-hidden dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </div>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="px-4 py-2 text-xs font-bold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
              >
                {lang === "bn" ? "মুছে ফেলুন" : "Clear"}
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3.5 py-1.5 rounded-full transition-all shrink-0 ${
                selectedCategory === "all"
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 hover:bg-zinc-200"
              }`}
            >
              {lang === "bn" ? "সব ছুটি" : "All Holidays"}
            </button>
            <button
              onClick={() => setSelectedCategory("long_weekend")}
              className={`px-3.5 py-1.5 rounded-full transition-all shrink-0 flex items-center gap-1.5 ${
                selectedCategory === "long_weekend"
                  ? "bg-amber-600 text-white shadow-sm"
                  : "bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 hover:bg-amber-100"
              }`}
            >
              <span>🏖️</span>
              <span>{lang === "bn" ? "লং উইকেন্ড (টানা ছুটি)" : "Long Weekends"}</span>
            </button>
            <button
              onClick={() => setSelectedCategory("general")}
              className={`px-3.5 py-1.5 rounded-full transition-all shrink-0 ${
                selectedCategory === "general"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 hover:bg-emerald-100"
              }`}
            >
              {lang === "bn" ? "সাধারণ ছুটি" : "General Holidays"}
            </button>
            <button
              onClick={() => setSelectedCategory("muslim")}
              className={`px-3.5 py-1.5 rounded-full transition-all shrink-0 ${
                selectedCategory === "muslim"
                  ? "bg-teal-600 text-white shadow-sm"
                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 hover:bg-zinc-200"
              }`}
            >
              {lang === "bn" ? "🌙 মুসলিম পর্ব (ঈদ/শবে কদর)" : "Muslim Holidays"}
            </button>
            <button
              onClick={() => setSelectedCategory("hindu")}
              className={`px-3.5 py-1.5 rounded-full transition-all shrink-0 ${
                selectedCategory === "hindu"
                  ? "bg-orange-600 text-white shadow-sm"
                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 hover:bg-zinc-200"
              }`}
            >
              {lang === "bn" ? "🪔 হিন্দু উৎসব (পূজা/জন্মাষ্টমী)" : "Hindu Holidays"}
            </button>
            <button
              onClick={() => setSelectedCategory("buddhist")}
              className={`px-3.5 py-1.5 rounded-full transition-all shrink-0 ${
                selectedCategory === "buddhist"
                  ? "bg-amber-700 text-white shadow-sm"
                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 hover:bg-zinc-200"
              }`}
            >
              {lang === "bn" ? "☸️ বৌদ্ধ (বুদ্ধ পূর্ণিমা)" : "Buddhist"}
            </button>
            <button
              onClick={() => setSelectedCategory("christian")}
              className={`px-3.5 py-1.5 rounded-full transition-all shrink-0 ${
                selectedCategory === "christian"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 hover:bg-zinc-200"
              }`}
            >
              {lang === "bn" ? "✝️ খ্রিস্টান (বড়দিন)" : "Christian"}
            </button>
          </div>

          {/* Month Selector Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[11px] font-bold border-t border-zinc-100 dark:border-zinc-800 pt-3">
            <span className="text-zinc-400 shrink-0 text-xs mr-1">মাস:</span>
            <button
              onClick={() => setSelectedMonth("all")}
              className={`px-2.5 py-1 rounded-lg transition-all shrink-0 ${
                selectedMonth === "all"
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-black"
                  : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              {lang === "bn" ? "সকল মাস" : "All Months"}
            </button>
            {BANGLA_MONTHS.map((m, idx) => (
              <button
                key={m}
                onClick={() => setSelectedMonth(String(idx))}
                className={`px-2.5 py-1 rounded-lg transition-all shrink-0 ${
                  selectedMonth === String(idx)
                    ? "bg-emerald-600 text-white font-black shadow-xs"
                    : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Holiday Card List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-zinc-500">
            <span>
              {lang === "bn"
                ? `প্রদর্শন করা হচ্ছে: ${toBnDigit(filteredHolidays.length)}টি ছুটির দিন`
                : `Showing ${filteredHolidays.length} holidays`}
            </span>
            <span>
              {selectedYear === 2026 ? "২০২৬ সরকারি গেজেট (৯ নভেম্বর ২০২৫)" : "২০২৭ প্রাক্কলিত তালিকা (চাঁদ-নির্ভর তারিখ সম্ভাব্য)"}
            </span>
          </div>

          {filteredHolidays.length === 0 ? (
            <div className="rounded-3xl border border-zinc-200 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
              <Calendar className="h-10 w-10 text-zinc-400 mx-auto mb-3" />
              <p className="text-sm font-bold text-zinc-700 dark:text-zinc-300">
                {lang === "bn" ? "কোন ছুটি পাওয়া যায়নি" : "No holidays found"}
              </p>
              <p className="text-xs text-zinc-500 mt-1">
                {lang === "bn"
                  ? "অনুগ্রহ করে অন্য মাস বা ক্যাটাগরি ফিল্টার নির্বাচন করুন"
                  : "Please choose another month or filter"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredHolidays.map((h, i) => (
                <div
                  key={`${h.date}-${i}`}
                  className="group rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-xs hover:border-emerald-500/50 hover:shadow-md transition-all dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <div className="flex items-start gap-4">
                    {/* Date Badge */}
                    <div className="flex flex-col items-center justify-center h-16 w-16 rounded-2xl bg-emerald-50 border border-emerald-200/70 text-emerald-950 dark:bg-emerald-950/40 dark:border-emerald-800/60 dark:text-emerald-300 shrink-0">
                      <span className="text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                        {BANGLA_MONTHS[h.monthIdx]}
                      </span>
                      <span className="text-2xl font-black leading-none">
                        {toBnDigit(h.dayOfMonth)}
                      </span>
                      <span className="text-[9px] font-semibold text-zinc-500 dark:text-zinc-400 mt-0.5">
                        {h.dayOfWeekBn}
                      </span>
                    </div>

                    {/* Holiday Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 text-[10px] font-bold">
                          {h.typeBn}
                        </span>
                        {h.isLongWeekend && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300 text-[10px] font-black flex items-center gap-1">
                            <span>🏖️</span>
                            <span>লং উইকেন্ড</span>
                          </span>
                        )}
                      </div>

                      <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {h.nameBn}
                      </h3>
                      <p className="text-xs text-zinc-500 font-medium">{h.nameEn}</p>

                      <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed bg-zinc-50 dark:bg-zinc-950/50 p-2.5 rounded-xl border border-zinc-100 dark:border-zinc-800/80">
                        <strong className="text-zinc-700 dark:text-zinc-300">প্রভাব:</strong>{" "}
                        {h.affectedServices}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Long Weekend Tourist Places Bridge */}
        <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-orange-50 p-6 dark:border-amber-900/60 dark:bg-gradient-to-br dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-amber-800 dark:text-amber-400">
                <Palmtree className="h-4 w-4 text-amber-600" />
                <span>লং উইকেন্ড ট্রিপ প্ল্যানার</span>
              </span>
              <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100">
                টানা ছুটির দিনে ঘুরে আসুন বাংলাদেশের শীর্ষ পর্যটন কেন্দ্রগুলো
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                সাজেক ভ্যালি, কক্সবাজার, রাতারগুল কিংবা জাফলং — হোটেল, বাস ও ট্রেন শিডিউল দেখে রাখুন।
              </p>
            </div>
            <Link
              href="/tourist-places"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-amber-600 text-white hover:bg-amber-700 text-xs font-black shadow-sm shrink-0 transition-all"
            >
              <span>পর্যটন স্পট দেখুন</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Gazetted Leave Rules & Notes */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 space-y-3">
          <h4 className="text-xs font-black uppercase tracking-wider text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>জনপ্রশাসন মন্ত্রণালয় বিধিমালা ও গেজেট নির্দেশনা</span>
          </h4>
          <ul className="space-y-2 text-xs text-zinc-600 dark:text-zinc-400 list-disc pl-5 leading-relaxed">
            <li>
              <strong>সাধারণ ছুটি (General Holidays):</strong> সকল সরকারি, আধা-সরকারি, স্বায়ত্তশাসিত প্রতিষ্ঠান, সুপ্রিম কোর্টসহ নিম্ন আদালত এবং তফসিলি ব্যাংকের লেনদেন সম্পূর্ণরূপে বন্ধ থাকবে।
            </li>
            <li>
              <strong>নির্বাহী আদেশে সরকারি ছুটি:</strong> নির্বাহী আদেশে প্রদত্ত ছুটির দিনগুলোতে জরুরি সেবা ব্যতিরেকে সকল সরকারি ও বেসরকারি দপ্তর বন্ধ থাকে।
            </li>
            <li>
              <strong>চাঁদ দেখার ওপর নির্ভরশীল ছুটি:</strong> ঈদুল ফিতর, ঈদুল আজহা, আশুরা ও শবে কদরের মতো ধর্মীয় ছুটিগুলো জাতীয় চাঁদ দেখা কমিটির ঘোষণার ভিত্তিতে পরিবর্তিত হতে পারে।
            </li>
            <li>
              <strong>ঐচ্ছিক ছুটি (Optional Holidays):</strong> নিজ নিজ ধর্মীয় উৎসব উপলক্ষে বছরে সর্বোচ্চ ৩ দিন ঐচ্ছিক ছুটি গ্রহণের সুযোগ রয়েছে।
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
