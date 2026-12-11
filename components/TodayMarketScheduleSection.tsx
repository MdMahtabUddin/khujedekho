// components/TodayMarketScheduleSection.tsx - Top Priority Market Holiday & Open/Close Schedule
"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Clock,
  MapPin,
  ExternalLink,
  Search,
  Sparkles,
  Info,
  Car,
  Compass,
} from "lucide-react";
import {
  getDhakaMarketsToday,
  getDhakaDayInfo,
  MarketStatusSummary,
  toBnDigit,
} from "@/lib/bangladeshDateHelper";

export function TodayMarketScheduleSection() {
  const [dayInfo, setDayInfo] = useState<any>(null);
  const [marketData, setMarketData] = useState<{
    closedMarkets: MarketStatusSummary[];
    halfDayMarkets: MarketStatusSummary[];
    openMarkets: MarketStatusSummary[];
    todayDayBn: string;
    isJummahBreak: boolean;
  } | null>(null);

  const [activeTab, setActiveTab] = useState<"closed" | "open">("closed");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let initialized = false;
    const syncMarkets = () => {
      setDayInfo(getDhakaDayInfo());
      const data = getDhakaMarketsToday();
      setMarketData(data);
      if (!initialized) {
        initialized = true;
        if (data.closedMarkets.length === 0 && data.halfDayMarkets.length === 0) {
          setActiveTab("open");
        } else {
          setActiveTab("closed");
        }
      }
    };
    syncMarkets();
    const timer = setInterval(syncMarkets, 30000);
    return () => clearInterval(timer);
  }, []);

  const closedAndHalfDay = useMemo(() => {
    if (!marketData) return [];
    return [...marketData.closedMarkets, ...marketData.halfDayMarkets];
  }, [marketData]);

  const openList = useMemo(() => {
    if (!marketData) return [];
    return marketData.openMarkets;
  }, [marketData]);

  const displayedMarkets = useMemo(() => {
    const list = activeTab === "closed" ? closedAndHalfDay : openList;
    if (!searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase().trim();
    return list.filter(
      (m) =>
        m.nameBn.toLowerCase().includes(q) ||
        m.nameEn.toLowerCase().includes(q) ||
        m.areaBn.toLowerCase().includes(q) ||
        (m.famousForBn && m.famousForBn.toLowerCase().includes(q))
    );
  }, [activeTab, closedAndHalfDay, openList, searchQuery]);

  if (!marketData || !dayInfo) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-purple-200 dark:border-purple-900/50 bg-gradient-to-b from-purple-50/40 via-white to-white dark:from-purple-950/20 dark:via-zinc-900 dark:to-zinc-900 p-5 sm:p-8 shadow-sm space-y-6">
        {/* Header & Day Highlights */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-purple-100 dark:border-purple-900/40 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-600" />
              </span>
              <span className="text-xs font-black uppercase tracking-wider text-purple-700 dark:text-purple-300">
                সাপ্তাহিক মার্কেট শিডিউল রাডার
              </span>
            </div>
            <h2 className="text-xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-1">
              🛍️ আজ কোন মার্কেট খোলা ও বন্ধ? ({dayInfo.dayBn})
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              সাপ্তাহিক ছুটির দিনে শপিংয়ে গিয়ে বিপাকে পড়ার হাত থেকে বাঁচুন। রিয়েল-টাইম পার্কিং ও রিকশা ভাড়ার তথ্য।
            </p>
          </div>

          {/* Quick link to full market list */}
          <Link
            href="/market-holidays"
            className="inline-flex items-center gap-2 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 text-xs font-bold shadow-sm transition-all self-start md:self-auto shrink-0"
          >
            <span>ঢাকার {toBnDigit(marketData.closedMarkets.length + marketData.halfDayMarkets.length + marketData.openMarkets.length)}টি মার্কেটের পূর্ণাঙ্গ শিডিউল</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Friday Jummah Break Alert */}
        {marketData.isJummahBreak && (
          <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 p-3.5 flex items-center gap-3 text-xs text-amber-900 dark:text-amber-200 animate-pulse">
            <span className="text-xl">🕌</span>
            <div>
              <p className="font-black">পবিত্র জুমার নামাজের বিরতি চলছে (১২:৩০ – ২:৩০)</p>
              <p className="text-[11px] text-amber-800/90 dark:text-amber-300">
                এই সময়ে ঢাকার অধিকাংশ শপিং মল ও মার্কেটের দোকান সাময়িকভাবে বন্ধ থাকে। নামাজ শেষে দুপুর ২:৩০-এর পর পুনরায় পূর্ণোদ্যমে চালু হবে।
              </p>
            </div>
          </div>
        )}

        {/* Segmented Tabs & Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Two Distinct Tabs */}
          <div className="flex items-center gap-2 p-1 rounded-2xl bg-zinc-100 dark:bg-zinc-800 shrink-0">
            <button
              onClick={() => setActiveTab("closed")}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeTab === "closed"
                  ? "bg-rose-600 text-white shadow-xs"
                  : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900"
              }`}
            >
              <span>🔴 আজ যেসব মার্কেট বন্ধ ও অর্ধদিবস ({toBnDigit(closedAndHalfDay.length)}টি)</span>
            </button>

            <button
              onClick={() => setActiveTab("open")}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeTab === "open"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900"
              }`}
            >
              <span>🟢 আজ যেসব মার্কেট পূর্ণদিবস খোলা ({toBnDigit(openList.length)}টি)</span>
            </button>
          </div>

          {/* Search box inside this section */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="মার্কেটের নাম দিয়ে খুঁজুন..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-hidden focus:border-purple-500"
            />
          </div>
        </div>

        {/* Markets Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedMarkets.slice(0, 9).map((m) => (
            <div
              key={m.nameBn}
              className={`rounded-2xl border p-4.5 flex flex-col justify-between space-y-3 transition-all hover:shadow-md ${
                m.isClosedToday
                  ? "bg-rose-50/30 dark:bg-rose-950/15 border-rose-200 dark:border-rose-900/60"
                  : m.isHalfDayToday
                  ? "bg-amber-50/30 dark:bg-amber-950/15 border-amber-200 dark:border-amber-900/60"
                  : "bg-white dark:bg-zinc-850 border-zinc-200 dark:border-zinc-800"
              }`}
            >
              <div className="space-y-2">
                {/* Top Badges */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-black border ${m.statusColor}`}
                  >
                    {m.statusBadge}
                  </span>
                  <span className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-400">
                    ছুটির দিন: {m.offDayBn}
                  </span>
                </div>

                {/* Market Title & Area */}
                <div>
                  <h3 className="font-black text-sm text-zinc-900 dark:text-white leading-snug">
                    {m.nameBn}
                  </h3>
                  <div className="flex items-center gap-1 text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                    <MapPin className="h-3 w-3 text-purple-600 shrink-0" />
                    <span>{m.areaBn}</span>
                  </div>
                </div>

                {/* Famous For & Timings */}
                {m.famousForBn && (
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-300 line-clamp-1">
                    <strong className="text-zinc-700 dark:text-zinc-200">বিখ্যাত:</strong> {m.famousForBn}
                  </p>
                )}

                {/* Parking & Rickshaw Fare Badges */}
                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 space-y-1 text-[11px]">
                  <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300">
                    <span className="font-semibold">{m.parkingInfoBn}</span>
                  </div>
                  <p className="text-zinc-500 dark:text-zinc-400 text-[10px]">
                    🚲 {m.rickshawFareBn}
                  </p>
                </div>

                {/* Smart Alternative Recommendation (When closed) */}
                {m.isClosedToday && (
                  <div className="rounded-xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/60 p-2 text-[10px] text-purple-900 dark:text-purple-200">
                    <p className="font-semibold">{m.smartAlternativeBn}</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-2 border-t border-zinc-100 dark:border-zinc-800">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    m.googleMapsQuery || m.nameBn + " Dhaka"
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 py-1.5 px-3 text-[11px] font-bold transition-colors"
                >
                  <MapPin className="h-3 w-3 text-purple-600" />
                  <span>গুগল ম্যাপ</span>
                </a>

                <Link
                  href="/market-holidays"
                  className="flex items-center justify-center gap-1 rounded-xl bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/50 dark:hover:bg-purple-900/60 text-purple-800 dark:text-purple-300 py-1.5 px-3 text-[11px] font-bold transition-colors"
                >
                  <span>বিস্তারিত</span>
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA for all markets */}
        <div className="text-center pt-2">
          <Link
            href="/market-holidays"
            className="inline-flex items-center gap-2 rounded-full border border-purple-300 dark:border-purple-800 bg-white dark:bg-zinc-800 px-5 py-2 text-xs font-bold text-purple-900 dark:text-purple-200 hover:bg-purple-50 dark:hover:bg-purple-900/40 transition-colors shadow-2xs"
          >
            <span>ঢাকার সকল {toBnDigit(marketData.closedMarkets.length + marketData.halfDayMarkets.length + marketData.openMarkets.length)}টি মার্কেটের সাপ্তাহিক ছুটির দিন ও সময়সূচি দেখুন</span>
            <ExternalLink className="h-3.5 w-3.5 text-purple-600" />
          </Link>
        </div>
      </div>
    </section>
  );
}
