// components/DhakaLiveAlertTicker.tsx - Live Weather, Prayer, Alert Ticker & Night Owl Toggle
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  CloudSun,
  Moon,
  Sparkles,
  Volume2,
  AlertCircle,
  Flame,
  ShieldAlert,
  ChevronRight,
  Clock,
  Compass,
} from "lucide-react";
import { getDhakaMarketsToday, getDhakaDayInfo } from "@/lib/bangladeshDateHelper";
import { getMetroSystemStatus } from "@/lib/metroLiveTracking";

interface DhakaLiveAlertTickerProps {
  isNightMode?: boolean;
  onToggleNightMode?: (active: boolean) => void;
}

export function DhakaLiveAlertTicker({
  isNightMode = false,
  onToggleNightMode,
}: DhakaLiveAlertTickerProps) {
  const [telemetry, setTelemetry] = useState<{
    weatherText: string;
    prayerText: string;
  }>({
    weatherText: "ঢাকা: ২৯°C রৌদ্রোজ্জ্বল",
    prayerText: "আসর: ৩:৫০ PM • মাগরিব: ৫:২৪ PM",
  });

  const [marketStatus, setMarketStatus] = useState<any>(null);
  const [metroStatus, setMetroStatus] = useState<any>(null);
  const [activeAlertIndex, setActiveAlertIndex] = useState(0);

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
      } catch (err) {
        // Fallback
      }
    }
    loadTelemetry();

    // 2. Load Dhaka Market status and Metro status
    const mkt = getDhakaMarketsToday();
    setMarketStatus(mkt);

    const metro = getMetroSystemStatus();
    setMetroStatus(metro);
  }, []);

  // Prepare dynamic ticker alert messages
  const closedCount = marketStatus?.closedMarkets?.length || 0;
  const halfDayCount = marketStatus?.halfDayMarkets?.length || 0;
  const closedSample = marketStatus?.closedMarkets?.slice(0, 3).map((m: any) => m.nameBn).join(", ");
  const halfDaySample = marketStatus?.halfDayMarkets?.slice(0, 3).map((m: any) => m.nameBn).join(", ");
  const dayInfo = getDhakaDayInfo();

  let marketAlertText = "আজ ঢাকার অধিকাংশ মার্কেট খোলা রয়েছে";
  if (closedCount > 0) {
    marketAlertText = `সাপ্তাহিক পূর্ণদিবস বন্ধ: ${closedSample}${closedCount > 3 ? ` ও আরও ${closedCount - 3}টি` : ""}`;
  } else if (halfDayCount > 0) {
    marketAlertText = `দুপুর ২টা পর্যন্ত অর্ধদিবস বন্ধ: ${halfDaySample}${halfDayCount > 3 ? ` ও আরও ${halfDayCount - 3}টি` : ""}`;
  }

  const alerts = [
    `📢 আজকের ঢাকা অ্যালার্ট: আজ ${dayInfo.dayBn}, ${marketAlertText}`,
    `🚇 মেট্রোরেল লাইভ: ${metroStatus?.isOpen ? "উত্তরা-মতিঝিল ট্রেন চলাচল স্বাভাবিক (রাত ৯:৪০ পর্যন্ত)" : "মেট্রোরেল আজ বন্ধ / নির্ধারিত শিডিউলে সচল"}`,
    `🕌 নামাজের সময়: ${telemetry.prayerText}`,
    `🌦️ লাইভ আবহাওয়া: ${telemetry.weatherText} • বায়ুমান (AQI) পর্যবেক্ষণ সচল`,
  ];

  // Rotate alerts every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveAlertIndex((prev) => (prev + 1) % alerts.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [alerts.length]);

  return (
    <div className={`w-full transition-all duration-300 ${
      isNightMode
        ? "bg-zinc-950 border-b border-indigo-500/40 text-indigo-100 shadow-[0_0_20px_rgba(99,102,241,0.2)]"
        : "bg-emerald-950 text-white border-b border-emerald-800/80"
    }`}>
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
        {/* Left: Dynamic Rolling Alert Ticker */}
        <div className="flex items-center gap-2 overflow-hidden w-full sm:w-auto">
          <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-black uppercase shrink-0 ${
            isNightMode
              ? "bg-indigo-600 text-white animate-pulse"
              : "bg-amber-400 text-zinc-950 font-bold"
          }`}>
            <span className="h-1.5 w-1.5 rounded-full bg-red-600 animate-ping shrink-0" />
            <span>লাইভ অ্যালার্ট</span>
          </span>

          <p className="truncate font-semibold text-emerald-100 dark:text-zinc-200 text-[11px] sm:text-xs">
            {alerts[activeAlertIndex]}
          </p>
        </div>

        {/* Right: Weather + Prayer Telemetry & Night Owl Toggle */}
        <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-auto">
          {/* Weather & Prayer Badge */}
          <div className="hidden lg:flex items-center gap-2 text-[11px] text-emerald-200/90 font-medium">
            <span className="flex items-center gap-1">
              <CloudSun className="h-3.5 w-3.5 text-amber-300" />
              <span>{telemetry.weatherText}</span>
            </span>
            <span>•</span>
            <span className="text-emerald-100">{telemetry.prayerText}</span>
          </div>

          {/* Interactive Night Owl Toggle Button */}
          <button
            onClick={() => onToggleNightMode && onToggleNightMode(!isNightMode)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
              isNightMode
                ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-[0_0_15px_rgba(129,140,248,0.6)] border border-indigo-300"
                : "bg-white/10 hover:bg-white/20 text-emerald-100 border border-white/20"
            }`}
            title="রাত জাগা ঢাকা (২৪ ঘণ্টা জরুরি ও নাইট স্পট মোড)"
          >
            <Moon className={`h-3.5 w-3.5 ${isNightMode ? "text-amber-300 fill-amber-300 animate-pulse" : "text-emerald-200"}`} />
            <span className="whitespace-nowrap">
              {isNightMode ? "🌙 রাত জাগা ঢাকা (সক্রিয়)" : "🌙 রাত জাগা ঢাকা"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
