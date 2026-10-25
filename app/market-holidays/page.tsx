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

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 dark:bg-zinc-950 font-sans">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 mb-2 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-xs">
                <Store className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn"
                    ? "ঢাকার সকল মার্কেট ও শপিং মলের সাপ্তাহিক ছুটির তালিকা ও গাইড"
                    : "Dhaka Markets & Malls Weekly Holiday Guide"}
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                  কেনাকাটা করতে যাওয়ার আগে জেনে নিন আজ কোন মার্কেট বন্ধ, কোন মার্কেট কেন বিখ্যাত ও কেনাকাটার সেরা টিপস।
                </p>
              </div>
            </div>

            {/* Quick Cross-Nav Buttons */}
            <div className="flex items-center gap-2">
              <Link
                href="/tourist-places"
                className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-bold text-teal-800 hover:bg-teal-100 dark:border-teal-900/60 dark:bg-teal-950/40 dark:text-teal-300"
              >
                <span>🏖️ দর্শনীয় স্থান</span>
              </Link>
              <Link
                href="/hospitals"
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
              >
                <span>🏥 সরকারি হাসপাতাল</span>
              </Link>
            </div>
          </div>

          {/* Today Banner */}
          <div className="mt-5 flex items-center justify-between gap-2 rounded-2xl bg-indigo-50 border border-indigo-200/80 p-3 text-xs text-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200 dark:border-indigo-900">
            <div className="flex items-center gap-2">
              <span className="font-black text-sm">📅</span>
              <span>
                <strong>{formattedDateBn || `আজ ${todayNameBn}`}</strong>। নিচে আজকের বন্ধ বা খোলা মার্কেটগুলো এক ক্লিকে ফিল্টার করুন।
              </span>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-indigo-200/70 dark:bg-indigo-900 text-indigo-950 dark:text-indigo-100 px-2.5 py-0.5 text-[11px] font-bold">
              ঢাকা সময় (Asia/Dhaka) লাইভ
            </span>
          </div>

          {/* Quick Division Emergency Hubs Banner */}
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <Link
              href="/hospitals"
              className="flex items-center justify-between rounded-xl bg-rose-50/60 dark:bg-rose-950/30 p-2.5 border border-rose-200/60 dark:border-rose-900/50 hover:bg-rose-100/70 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="text-base">🏥</span>
                <div>
                  <p className="font-bold text-rose-900 dark:text-rose-200">ঢাকা, চট্টগ্রাম ও সিলেট হাসপাতাল</p>
                  <p className="text-[10px] text-rose-700/80 dark:text-rose-300">২৮টি জেলার বিশেষায়িত সরকারি সেবা</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-rose-500" />
            </Link>

            <Link
              href="/ambulance"
              className="flex items-center justify-between rounded-xl bg-amber-50/60 dark:bg-amber-950/30 p-2.5 border border-amber-200/60 dark:border-amber-900/50 hover:bg-amber-100/70 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="text-base">🚑</span>
                <div>
                  <p className="font-bold text-amber-900 dark:text-amber-200">২৪/৭ জরুরি অ্যাম্বুলেন্স ও আইসিইউ</p>
                  <p className="text-[10px] text-amber-700/80 dark:text-amber-300">লাইফ সাপোর্ট ও ফ্রিজিং অ্যাম্বুলেন্স</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-amber-500" />
            </Link>

            <Link
              href="/tourist-places"
              className="flex items-center justify-between rounded-xl bg-teal-50/60 dark:bg-teal-950/30 p-2.5 border border-teal-200/60 dark:border-teal-900/50 hover:bg-teal-100/70 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="text-base">🏖️</span>
                <div>
                  <p className="font-bold text-teal-900 dark:text-teal-200">দর্শনীয় স্থান ও ভ্রমণ ডিরেক্টরি</p>
                  <p className="text-[10px] text-teal-700/80 dark:text-teal-300">সাজেক, রাতারগুল, কক্সবাজার, লালবাগ</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-teal-500" />
            </Link>
          </div>

          {/* Filters Bar */}
          <div className="mt-5 space-y-3">
            {/* Search Input */}
            <div className="relative w-full max-w-lg">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="মার্কেট, এলাকা, শাড়ি, ল্যাপটপ, জুতো বা পাইকারি খুঁজুন..."
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden"
              />
            </div>

            {/* Day Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full scrollbar-none pb-1">
              {[
                { id: "all", label: "সকল মার্কেট" },
                { id: "today", label: `🔴 আজকে বন্ধ (${todayNameBn})` },
                { id: "today_open", label: `🟢 আজকে খোলা` },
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
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                    selectedDay === btn.id
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full scrollbar-none pb-1">
              {CATEGORY_FILTERS.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                    selectedCategory === cat.id
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs"
                      : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-800/80 dark:border-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredMarkets.map((m) => {
            const isClosedToday = m.offDayBn.includes(todayNameBn);

            return (
              <div
                key={m.id}
                className={`rounded-3xl border p-5 shadow-xs flex flex-col justify-between space-y-3.5 transition-all ${
                  isClosedToday
                    ? "border-rose-400 bg-linear-to-br from-rose-50/70 via-white to-white dark:border-rose-900 dark:from-rose-950/20 dark:via-zinc-900 dark:bg-zinc-900 ring-2 ring-rose-500/10"
                    : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-2.5 dark:border-zinc-800">
                    <span className="text-xs font-black text-zinc-700 dark:text-zinc-300 flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-indigo-600" />
                      {m.areaBn}
                    </span>

                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-black ${
                        isClosedToday
                          ? "bg-rose-600 text-white animate-pulse"
                          : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                      }`}
                    >
                      {isClosedToday ? "⚠️ আজ বন্ধ!" : `বন্ধ: ${m.offDayBn}`}
                    </span>
                  </div>

                  <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 mt-2.5">
                    {m.marketNameBn}
                  </h3>
                  <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-medium">
                    {m.marketNameEn}
                  </p>

                  {/* Why it's popular */}
                  {m.popularReasonBn && (
                    <div className="mt-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 p-2.5 border border-amber-200/50 dark:border-amber-900/40 text-xs text-amber-950 dark:text-amber-200">
                      <p>
                        🔥 <strong>কেন এত জনপ্রিয়:</strong> {m.popularReasonBn}
                      </p>
                    </div>
                  )}

                  {/* Specialty */}
                  <div className="mt-2.5 space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                    <p>
                      🛍️ <strong>বিখ্যাত:</strong> {m.famousForBn}
                    </p>
                    {m.specialtyBn && (
                      <p className="text-indigo-800 dark:text-indigo-300 font-semibold">
                        💎 <strong>বিশেষত্ব:</strong> {m.specialtyBn}
                      </p>
                    )}
                    {m.shoppingTipsBn && (
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                        💡 <strong>টিপস:</strong> {m.shoppingTipsBn}
                      </p>
                    )}
                  </div>

                  {m.halfDayBn && (
                    <p className="mt-2 text-[11px] text-amber-700 dark:text-amber-400 font-bold flex items-center gap-1">
                      <span>🌓</span>
                      <span><strong>অর্ধদিবস:</strong> {m.halfDayBn}</span>
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
                  <span className="flex items-center gap-1 font-medium">
                    <Clock className="h-3 w-3" />
                    {m.openTimeBn} – {m.closeTimeBn}
                  </span>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      m.googleMapsQuery || m.marketNameBn + " " + m.areaBn
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-[11px] font-bold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    <Navigation className="h-3 w-3 text-indigo-600 dark:text-indigo-400" />
                    <span>ম্যাপস</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
