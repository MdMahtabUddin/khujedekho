// app/market-holidays/page.tsx - Dhaka Market Weekly Off-Days Directory (আজ কোন মার্কেট বন্ধ?)
"use client";

import React, { useState, useEffect } from "react";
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
} from "lucide-react";
import { getDhakaDayInfo } from "@/lib/bangladeshDateHelper";

export default function MarketHolidaysPage() {
  const { lang } = useLanguage();
  const [selectedDay, setSelectedDay] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [todayNameBn, setTodayNameBn] = useState<string>("রবিবার");
  const [formattedDateBn, setFormattedDateBn] = useState<string>("");

  useEffect(() => {
    const info = getDhakaDayInfo();
    setTodayNameBn(info.dayBn);
    setFormattedDateBn(info.formattedDateBn);
  }, []);

  const filteredMarkets = DHAKA_MARKET_HOLIDAYS.filter((m) => {
    if (selectedDay === "today" && m.offDayBn !== todayNameBn) return false;
    if (selectedDay === "today_open" && m.offDayBn === todayNameBn) return false;
    if (selectedDay !== "all" && selectedDay !== "today" && selectedDay !== "today_open" && m.offDayBn !== selectedDay) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        m.marketNameBn.toLowerCase().includes(q) ||
        m.areaBn.toLowerCase().includes(q) ||
        m.famousForBn.toLowerCase().includes(q)
      );
    }
    return true;
  });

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
          <div className="flex items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-xs">
              <Store className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "ঢাকার মার্কেট ও শপিং মলের সাপ্তাহিক বন্ধের দিন" : "Dhaka Markets Weekly Off-Day Directory"}
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                কেনাকাটা করতে যাওয়ার আগে দেখে নিন আজ কোন মার্কেট বন্ধ — নিউমার্কেট, বসুন্ধরা সিটি, মৌচাক ও যমুনা ফিউচার পার্ক।
              </p>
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

          {/* Filters Bar */}
          <div className="mt-5 flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="মার্কেট বা এলাকা খুঁজুন..."
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden"
              />
            </div>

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
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                    selectedDay === btn.id
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {btn.label}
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
            সাপ্তাহিক রুটিন
          </span>
        </div>

        {/* Markets Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMarkets.map((m) => {
            const isClosedToday = m.offDayBn === todayNameBn;

            return (
              <div
                key={m.id}
                className={`rounded-3xl border p-5 shadow-xs flex flex-col justify-between space-y-3 transition-all ${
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
                          : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                      }`}
                    >
                      {isClosedToday ? "⚠️ আজ বন্ধ!" : `বন্ধ: ${m.offDayBn}`}
                    </span>
                  </div>

                  <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 mt-2">
                    {m.marketNameBn}
                  </h3>

                  <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                    🛍️ <strong>বিখ্যাত:</strong> {m.famousForBn}
                  </p>

                  {m.halfDayBn && (
                    <p className="mt-1 text-[11px] text-amber-700 dark:text-amber-400 font-bold">
                      🌓 <strong>অর্ধদিবস:</strong> {m.halfDayBn}
                    </p>
                  )}
                </div>

                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {m.openTimeBn} – {m.closeTimeBn}
                  </span>
                  <span className="font-bold text-indigo-700 dark:text-indigo-400">
                    {m.marketNameEn.split(" ")[0]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
