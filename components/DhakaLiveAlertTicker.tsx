// components/DhakaLiveAlertTicker.tsx - Modern Animated Live Civic Alert Ticker
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { getDhakaMarketsToday, getDhakaDayInfo } from "@/lib/bangladeshDateHelper";
import { getMetroSystemStatus } from "@/lib/metroLiveTracking";

interface DhakaLiveAlertTickerProps {
  isNightMode?: boolean;
  onToggleNightMode?: (active: boolean) => void;
}

interface AlertItem {
  id: string;
  icon: string;
  tag: string;
  headline: string;
  actionText: string;
  actionLink: string;
}

export function DhakaLiveAlertTicker({
  isNightMode = false,
}: DhakaLiveAlertTickerProps) {
  const [telemetry, setTelemetry] = useState<{
    weatherText: string;
    prayerText: string;
  }>({
    weatherText: "ঢাকা: ২৯°C রৌদ্রোজ্জ্বল",
    prayerText: "আসর: ৩:৫০ PM • মাগরিব: ৫:২৪ PM",
  });

  const [marketStatus, setMarketStatus] = useState<ReturnType<typeof getDhakaMarketsToday> | null>(null);
  const [metroStatus, setMetroStatus] = useState<ReturnType<typeof getMetroSystemStatus> | null>(null);
  const [activeAlertIndex, setActiveAlertIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    // 1. Fetch live telemetry from Open-Meteo & Aladhan
    async function loadTelemetry() {
      try {
        const res = await fetch("/api/live-header-telemetry");
        if (res.ok) {
          const d = await res.json();
          if (d?.weather && d?.prayer) {
            setTelemetry({
              weatherText: `ঢাকা: ${d.weather.tempBn} ${d.weather.conditionBn}`,
              prayerText: d.prayer.displaySummaryBn,
            });
          }
        }
      } catch {
        // Fallback
      }
    }
    loadTelemetry();

    // 2. Load Dhaka Market status and Metro status
    queueMicrotask(() => {
      const mkt = getDhakaMarketsToday();
      setMarketStatus(mkt);

      const metro = getMetroSystemStatus();
      setMetroStatus(metro);
    });
  }, []);

  // Prepare dynamic ticker alert messages
  const closedCount = marketStatus?.closedMarkets?.length || 0;
  const halfDayCount = marketStatus?.halfDayMarkets?.length || 0;
  const closedSample = marketStatus?.closedMarkets?.slice(0, 3).map((m: { nameBn: string }) => m.nameBn).join(", ");
  const halfDaySample = marketStatus?.halfDayMarkets?.slice(0, 3).map((m: { nameBn: string }) => m.nameBn).join(", ");
  const dayInfo = getDhakaDayInfo();

  let marketAlertText = "আজ ঢাকার অধিকাংশ মার্কেট খোলা রয়েছে";
  if (closedCount > 0) {
    marketAlertText = `সাপ্তাহিক পূর্ণদিবস বন্ধ: ${closedSample}${closedCount > 3 ? ` ও আরও ${closedCount - 3}টি` : ""}`;
  } else if (halfDayCount > 0) {
    marketAlertText = `দুপুর ২টা পর্যন্ত অর্ধদিবস বন্ধ: ${halfDaySample}${halfDayCount > 3 ? ` ও আরও ${halfDayCount - 3}টি` : ""}`;
  }

  const alerts: AlertItem[] = [
    {
      id: "market",
      icon: "🛍️",
      tag: "মার্কেট বন্ধের নোটিশ",
      headline: `আজ ${dayInfo.dayBn} — ${marketAlertText}`,
      actionText: "মার্কেট সূচি",
      actionLink: "/market-holidays",
    },
    {
      id: "metro",
      icon: "🚇",
      tag: "মেট্রোরেল MRT-6",
      headline: metroStatus?.isOpen
        ? "উত্তরা-মতিঝিল ট্রেন চলাচল স্বাভাবিক (সর্বশেষ ট্রেন ছাড়বে রাত ৯:৪০ মিনিটে • উৎস: DMTCL)"
        : `এই মুহূর্তে মেট্রো বন্ধ • ${metroStatus?.statusMessageBn || "সকাল ৭:১০ এ সচল হবে"} (উৎস: DMTCL)`,
      actionText: "মেট্রো গাইড",
      actionLink: "/metro",
    },
    {
      id: "hospital",
      icon: "🚨",
      tag: "জরুরি সেবা",
      headline: "ঢাকা মেডিকেল, হৃদরোগ ইনস্টিটিউট, পঙ্গু হাসপাতাল ও জাতীয় হেল্পলাইন ৯৯৯ সার্বক্ষণিক সচল",
      actionText: "জরুরি হাসপাতাল",
      actionLink: "/hospitals",
    },
    {
      id: "loadshedding",
      icon: "⚡",
      tag: "বিদ্যুৎ ও গ্যাস",
      headline: "ডিপিডিসি ও ডেসকো ফিডার মনিটরিং সচল • লোড পরিস্থিতি দেখতে ভিজিট করুন",
      actionText: "লোডশেডিং ট্র্যাকার",
      actionLink: "/electricity",
    },
    {
      id: "weather",
      icon: "🌬️",
      tag: "লাইভ আবহাওয়া",
      headline: `${telemetry.weatherText} • লাইভ বায়ুমান (AQI) স্কোর পর্যবেক্ষণ সচল`,
      actionText: "বায়ুমান দেখুন",
      actionLink: "/weather-aqi",
    },
  ];

  // Auto-rotate alerts every 5 seconds (pause on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveAlertIndex((prev) => (prev + 1) % alerts.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [alerts.length, isPaused]);

  const handlePrev = () => {
    setActiveAlertIndex((prev) => (prev - 1 + alerts.length) % alerts.length);
  };

  const handleNext = () => {
    setActiveAlertIndex((prev) => (prev + 1) % alerts.length);
  };

  const currentAlert = alerts[activeAlertIndex] || alerts[0];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`w-full transition-all duration-300 relative overflow-hidden py-2 sm:py-2.5 shadow-xs select-none ${
        isNightMode
          ? "bg-zinc-950 border-b border-indigo-500/40 text-indigo-100 shadow-[0_0_20px_rgba(99,102,241,0.2)]"
          : "bg-gradient-to-r from-emerald-950 via-zinc-950 to-emerald-950 text-white border-b border-emerald-500/25"
      }`}
    >
      {/* Bottom Subtle Shimmer Line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-3 text-xs">
        {/* Left: Dynamic Broadcast Badge */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
          </span>
          <span className="rounded-md bg-gradient-to-r from-amber-400 to-amber-500 px-2 py-0.5 text-[10px] font-black uppercase text-zinc-950 shadow-2xs tracking-wider flex items-center gap-1">
            <span>📢</span>
            <span className="hidden xs:inline">লাইভ ঢাকা অ্যালার্ট</span>
            <span className="xs:hidden">অ্যালার্ট</span>
          </span>
        </div>

        {/* Center: Interactive Carousel Alert Content */}
        <div className="flex items-center gap-2 overflow-hidden flex-1 min-w-0">
          <span className="text-sm shrink-0 animate-bounce" style={{ animationDuration: "2s" }}>
            {currentAlert.icon}
          </span>
          <span className="hidden sm:inline-block text-[10px] font-bold px-1.5 py-0.2 rounded bg-white/10 text-emerald-200 border border-white/10 shrink-0">
            {currentAlert.tag}
          </span>
          <p className="truncate font-medium text-emerald-50 text-xs sm:text-[13px] leading-relaxed">
            {currentAlert.headline}
          </p>
          {currentAlert.actionLink && (
            <Link
              href={currentAlert.actionLink}
              className="hidden md:inline-flex items-center gap-0.5 text-[11px] font-bold text-amber-300 hover:text-amber-200 hover:underline shrink-0 ml-1 transition-colors"
            >
              <span>{currentAlert.actionText}</span>
              <ChevronRight className="h-3 w-3" />
            </Link>
          )}
        </div>

        {/* Right: Dot Indicators & Micro Navigation Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Indicator dots */}
          <div className="hidden sm:flex items-center gap-1 mr-1">
            {alerts.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveAlertIndex(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeAlertIndex
                    ? "w-4 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                    : "w-1.5 bg-white/30 hover:bg-white/50"
                }`}
                title={`অ্যালার্ট ${idx + 1}`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={handlePrev}
              className="p-1 rounded-md bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              title="পূর্ববর্তী অ্যালার্ট"
            >
              <ChevronLeft className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="p-1 rounded-md bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              title="পরবর্তী অ্যালার্ট"
            >
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
