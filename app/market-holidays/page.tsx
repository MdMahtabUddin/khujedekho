// app/market-holidays/page.tsx - Complete Dhaka Market Weekly Holidays, Specialty & Shopping Guide
"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  DHAKA_MARKET_HOLIDAYS,
  MarketHoliday,
} from "@/lib/bangladeshTransitData";
import {
  ArrowLeft,
  Store,
  Calendar,
  Clock,
  MapPin,
  Search,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Navigation,
  HelpCircle,
  ShoppingBag,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Compass,
} from "lucide-react";
import { getDhakaDayInfo } from "@/lib/bangladeshDateHelper";

export default function MarketHolidaysPage() {
  const { lang } = useLanguage();
  const [selectedDay, setSelectedDay] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [todayNameBn, setTodayNameBn] = useState<string>("রবিবার");
  const [formattedDateBn, setFormattedDateBn] = useState<string>("");

  useEffect(() => {
    const info = getDhakaDayInfo();
    setTodayNameBn(info.dayBn);
    setFormattedDateBn(info.formattedDateBn);
  }, []);

  const CATEGORY_FILTERS = [
    { id: "all", label: "সকল ক্যাটাগরি" },
    { id: "clothing", label: "👗 পোশাক ও শাড়ি", match: ["পোশাক", "শাড়ি", "ফ্যাশন", "বুটিক", "কাপড়"] },
    { id: "gadget", label: "💻 ইলেকট্রনিক্স ও আইটি", match: ["ইলেকট্রনিক্স", "আইটি", "গ্যাজেট", "কম্পিউটার", "মোবাইল"] },
    { id: "jewelry", label: "💍 জুয়েলারি ও স্বর্ণ", match: ["জুয়েলারি", "স্বর্ণ", "অলঙ্কার"] },
    { id: "wholesale", label: "📦 পাইকারি বাজার", match: ["পাইকারি", "আড়ত", "মোকাম"] },
    { id: "books", label: "📚 বই ও স্টেশনারি", match: ["বই", "প্রিন্টিং", "স্টেশনারি"] },
    { id: "footwear", label: "👟 জুতো ও চামড়া", match: ["জুতো", "লেদার", "ফুটওয়্যার"] },
    { id: "grocery", label: "🥦 কাঁচাবাজার ও খাদ্য", match: ["কাঁচাবাজার", "মাছ", "ফল", "গ্রোসারি"] },
  ];

  const filteredMarkets = useMemo(() => {
    return DHAKA_MARKET_HOLIDAYS.filter((m) => {
      // Day filter
      if (selectedDay === "today") {
        if (m.offDayBn !== todayNameBn) return false;
      } else if (selectedDay === "today_open") {
        if (m.offDayBn === todayNameBn) return false;
      } else if (selectedDay !== "all") {
        if (!m.offDayBn.includes(selectedDay)) return false;
      }

      // Category filter
      if (selectedCategory !== "all") {
        const catObj = CATEGORY_FILTERS.find((c) => c.id === selectedCategory);
        if (catObj && catObj.match) {
          const text = (m.categoryTagBn || "" + " " + m.famousForBn + " " + (m.specialtyBn || "")).toLowerCase();
          const matches = catObj.match.some((kw) => text.includes(kw.toLowerCase()));
          if (!matches) return false;
        }
      }

      // Search query
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        const matches =
          m.marketNameBn.toLowerCase().includes(q) ||
          m.marketNameEn.toLowerCase().includes(q) ||
          m.areaBn.toLowerCase().includes(q) ||
          m.famousForBn.toLowerCase().includes(q) ||
          (m.specialtyBn && m.specialtyBn.toLowerCase().includes(q)) ||
          (m.popularReasonBn && m.popularReasonBn.toLowerCase().includes(q));
        if (!matches) return false;
      }

      return true;
    });
  }, [selectedDay, selectedCategory, search, todayNameBn]);

  const openTodayCount = useMemo(
    () => DHAKA_MARKET_HOLIDAYS.filter((m) => !m.offDayBn.includes(todayNameBn)).length,
    [todayNameBn]
  );
  const closedTodayCount = useMemo(
    () => DHAKA_MARKET_HOLIDAYS.filter((m) => m.offDayBn.includes(todayNameBn)).length,
    [todayNameBn]
  );

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 dark:bg-zinc-950 font-sans">
      {/* Clean International Header */}
      <header className="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
            </Link>

            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/70 px-3 py-1 text-xs font-semibold text-indigo-800 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300">
              <Calendar className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>{formattedDateBn || `আজ ${todayNameBn}`} • ঢাকা সময় (লাইভ)</span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm">
                <Store className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-100">
                  {lang === "bn"
                    ? "ঢাকার মার্কেট ও শপিং মলের সাপ্তাহিক ছুটির তালিকা"
                    : "Dhaka Markets & Malls Weekly Holiday Guide"}
                </h1>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-2xl">
                  কেনাকাটা করতে যাওয়ার আগে দেখে নিন আজ কোন মার্কেট খোলা বা বন্ধ, খোলার সময় এবং বিশেষায়িত পণ্যের তথ্য।
                </p>
              </div>
            </div>

            {/* 3 Clean Interactive KPI Cards */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setSelectedDay("all")}
                className={`rounded-2xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                  selectedDay === "all"
                    ? "border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40 ring-1 ring-indigo-500/30"
                    : "border-zinc-200 bg-zinc-50/60 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900"
                }`}
              >
                <span className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider">মোট মার্কেট</span>
                <span className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-100">
                  {DHAKA_MARKET_HOLIDAYS.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedDay(selectedDay === "today_open" ? "all" : "today_open")}
                className={`rounded-2xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                  selectedDay === "today_open"
                    ? "border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 ring-1 ring-emerald-500/30"
                    : "border-emerald-200/80 bg-emerald-50/40 hover:bg-emerald-50 dark:border-emerald-900/50 dark:bg-emerald-950/20"
                }`}
              >
                <span className="block text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                  আজ খোলা
                </span>
                <span className="text-lg sm:text-xl font-black text-emerald-700 dark:text-emerald-300">
                  {openTodayCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedDay(selectedDay === "today" ? "all" : "today")}
                className={`rounded-2xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                  selectedDay === "today"
                    ? "border-rose-500 bg-rose-50/80 dark:bg-rose-950/40 ring-1 ring-rose-500/30"
                    : "border-rose-200/80 bg-rose-50/40 hover:bg-rose-50 dark:border-rose-900/50 dark:bg-rose-950/20"
                }`}
              >
                <span className="block text-[10px] font-bold text-rose-700 dark:text-rose-400 uppercase tracking-wider">
                  আজ বন্ধ
                </span>
                <span className="text-lg sm:text-xl font-black text-rose-700 dark:text-rose-300">
                  {closedTodayCount}
                </span>
              </button>
            </div>
          </div>

          {/* Unified Search & Filter Toolbar */}
          <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950/50 p-3.5 space-y-3">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="মার্কেট, এলাকা, শাড়ি, ল্যাপটপ, জুতো বা পাইকারি খুঁজুন..."
                  className="w-full rounded-xl border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-xs font-semibold text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
                />
              </div>

              {(search || selectedDay !== "all" || selectedCategory !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSelectedDay("all");
                    setSelectedCategory("all");
                  }}
                  className="rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-bold text-zinc-600 hover:text-rose-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 shrink-0 cursor-pointer"
                >
                  ফিল্টার রিসেট
                </button>
              )}
            </div>

            {/* Day Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full scrollbar-none">
              {[
                { id: "all", label: "সব মার্কেট" },
                { id: "today_open", label: "আজ খোলা" },
                { id: "today", label: `আজ বন্ধ (${todayNameBn})` },
                { id: "রবিবার", label: "রবিবার বন্ধ" },
                { id: "সোমবার", label: "সোমবার বন্ধ" },
                { id: "মঙ্গলবার", label: "মঙ্গলবার বন্ধ" },
                { id: "বুধবার", label: "বুধবার বন্ধ" },
                { id: "বৃহস্পতিবার", label: "বৃহস্পতিবার বন্ধ" },
                { id: "শুক্রবার", label: "শুক্রবার বন্ধ" },
                { id: "শনিবার", label: "শনিবার বন্ধ" },
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setSelectedDay(btn.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    selectedDay === btn.id
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "bg-white border border-zinc-200/80 text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full scrollbar-none pt-1 border-t border-zinc-200/60 dark:border-zinc-800/80">
              {CATEGORY_FILTERS.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    selectedCategory === cat.id
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:bg-white dark:text-zinc-400 dark:hover:bg-zinc-900"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100">
            {filteredMarkets.length} টি মার্কেট পাওয়া গেছে
          </h2>
          <span className="text-xs text-zinc-500 font-bold">
            সাপ্তাহিক রুটিন ও বিশেষত্ব
          </span>
        </div>

        {/* Markets Cards Grid */}
        {filteredMarkets.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 py-14 text-center space-y-3">
            <Store className="h-9 w-9 text-zinc-400 mx-auto" />
            <p className="text-sm font-bold text-zinc-700 dark:text-zinc-300">
              এই ফিল্টারের সাথে কোনো মার্কেট পাওয়া যায়নি
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedDay("all");
                setSelectedCategory("all");
              }}
              className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 cursor-pointer"
            >
              সকল মার্কেট দেখুন
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredMarkets.map((m) => {
              const isClosedToday = m.offDayBn.includes(todayNameBn);

              return (
                <div
                  key={m.id}
                  className={`rounded-2xl border p-5 shadow-xs flex flex-col justify-between space-y-4 transition-all hover:shadow-md ${
                    isClosedToday
                      ? "border-rose-300/80 bg-rose-50/30 dark:border-rose-900/70 dark:bg-rose-950/15"
                      : "border-zinc-200/90 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
                      <span className="text-xs font-bold text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                        {m.areaBn}
                      </span>

                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-black ${
                          isClosedToday
                            ? "bg-rose-600 text-white"
                            : "bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-950/60 dark:border-emerald-800 dark:text-emerald-300"
                        }`}
                      >
                        {isClosedToday ? "আজ বন্ধ" : `বন্ধ: ${m.offDayBn}`}
                      </span>
                    </div>

                    <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 mt-3 leading-snug">
                      {m.marketNameBn}
                    </h3>
                    <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-medium mt-0.5">
                      {m.marketNameEn}
                    </p>

                    {m.popularReasonBn && (
                      <p className="mt-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-2.5 border border-zinc-200/60 dark:border-zinc-700/60 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                        <strong className="text-zinc-900 dark:text-zinc-100">জনপ্রিয়তা:</strong> {m.popularReasonBn}
                      </p>
                    )}

                    <div className="mt-3 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      <p>
                        <strong className="text-zinc-800 dark:text-zinc-200">বিখ্যাত:</strong> {m.famousForBn}
                      </p>
                      {m.specialtyBn && (
                        <p className="text-indigo-700 dark:text-indigo-300 font-medium">
                          <strong>বিশেষত্ব:</strong> {m.specialtyBn}
                        </p>
                      )}
                      {m.shoppingTipsBn && (
                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          <strong>টিপস:</strong> {m.shoppingTipsBn}
                        </p>
                      )}
                    </div>

                    {m.halfDayBn && (
                      <p className="mt-2.5 text-[11px] text-amber-700 dark:text-amber-400 font-semibold flex items-center gap-1.5">
                        <Clock className="h-3 w-3 shrink-0" />
                        <span>অর্ধদিবস: {m.halfDayBn}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Clock className="h-3.5 w-3.5 text-zinc-400" />
                      {m.openTimeBn} – {m.closeTimeBn}
                    </span>

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        m.googleMapsQuery || m.marketNameBn + " " + m.areaBn
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-bold text-zinc-700 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 transition-colors"
                    >
                      <Navigation className="h-3 w-3 text-indigo-600 dark:text-indigo-400" />
                      <span>ম্যাপস</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
