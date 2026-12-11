"use client";

// components/TodayGlanceStrip.tsx — "আজ এক নজরে" (Today at a glance)
// Slim homepage strip summarising real data the site already has:
// next prayer (computed schedule), BAJUS gold (live API), Dhaka weather/AQI
// (live API), metro status (schedule-based, labelled as such) and the next
// government holiday. Every card links to its full page; nothing is invented
// and fallback values are labelled honestly.

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MoonStar, Coins, CloudSun, Train, CalendarDays, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { getLivePrayerTimes } from "@/lib/bangladeshPrayerTimes";
import {
  getDhakaDayInfo,
  getDhakaNow,
  getNextBangladeshHoliday,
  toBnDigit,
} from "@/lib/bangladeshDateHelper";
import { getMetroSystemStatus } from "@/lib/metroLiveTracking";

interface GoldState {
  bhoriTk: number;
  changeTk: number;
  isLive: boolean;
}

interface WeatherState {
  tempBn: string;
  conditionBn: string;
  aqiBn: string;
  aqiStatusBn: string;
  isLive: boolean;
}

export function TodayGlanceStrip() {
  const { lang } = useLanguage();
  const [now, setNow] = useState<Date | null>(null);
  const [gold, setGold] = useState<GoldState | null>(null);
  const [weather, setWeather] = useState<WeatherState | null>(null);

  // Tick every minute so the prayer countdown / metro status stay truthful.
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/forex", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (cancelled || !d || typeof d.gold22kBhoriTk !== "number") return;
        setGold({
          bhoriTk: d.gold22kBhoriTk,
          changeTk: typeof d.gold22kChangeTk === "number" ? d.gold22kChangeTk : 0,
          isLive: d.isLiveBajus === true,
        });
      })
      .catch(() => {});
    fetch("/api/weather-aqi", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (cancelled || !d || !Array.isArray(d.cities)) return;
        const dhaka = d.cities.find((c: { cityId?: string }) => c.cityId === "dhaka") || d.cities[0];
        if (!dhaka) return;
        setWeather({
          tempBn: dhaka.tempBn || `${toBnDigit(dhaka.tempC)}°C`,
          conditionBn: dhaka.conditionBn || "",
          aqiBn: dhaka.aqiBn || toBnDigit(dhaka.aqi ?? ""),
          aqiStatusBn: dhaka.aqiStatusBn || "",
          isLive: d.isLive !== false,
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  if (!now) return null;

  // Always compute in Asia/Dhaka time, whatever the visitor's device zone is.
  const prayer = getLivePrayerTimes("dhaka", getDhakaNow());
  const dayInfo = getDhakaDayInfo();
  const holiday = getNextBangladeshHoliday();
  const metro = getMetroSystemStatus();

  const bn = lang !== "en";
  const goldChangeBn =
    gold && gold.changeTk !== 0
      ? `${gold.changeTk > 0 ? "▲" : "▼"} ৳${toBnDigit(Math.abs(gold.changeTk).toLocaleString("en-IN"))}`
      : bn
        ? "অপরিবর্তিত"
        : "Unchanged";

  const cards = [
    {
      href: "/prayer-times",
      icon: MoonStar,
      accent:
        "text-emerald-600 bg-emerald-50 border-emerald-100 dark:text-emerald-300 dark:bg-emerald-500/10 dark:border-emerald-500/20",
      label:
        prayer.nextPrayer.id === "sunrise"
          ? bn
            ? "সূর্যোদয় (ঢাকা)"
            : "Sunrise (Dhaka)"
          : bn
            ? "পরবর্তী নামাজ (ঢাকা)"
            : "Next prayer (Dhaka)",
      value: bn
        ? `${prayer.nextPrayer.nameBn} ${prayer.nextPrayer.timeBn}`
        : `${prayer.nextPrayer.nameEn} ${prayer.nextPrayer.timeEn}`,
      sub: prayer.countdownBn,
    },
    {
      href: "/gold",
      icon: Coins,
      accent:
        "text-amber-600 bg-amber-50 border-amber-100 dark:text-amber-300 dark:bg-amber-500/10 dark:border-amber-500/20",
      label: bn ? "স্বর্ণ ২২ ক্যারেট (ভরি)" : "Gold 22K (bhori)",
      value: gold ? `৳${toBnDigit(gold.bhoriTk.toLocaleString("en-IN"))}` : "—",
      sub: gold
        ? `${goldChangeBn}${gold.isLive ? "" : bn ? " · সর্বশেষ পাওয়া দর" : " · last known"}`
        : bn
          ? "লোড হচ্ছে…"
          : "Loading…",
    },
    {
      href: "/weather-aqi",
      icon: CloudSun,
      accent:
        "text-sky-600 bg-sky-50 border-sky-100 dark:text-sky-300 dark:bg-sky-500/10 dark:border-sky-500/20",
      label: bn ? "ঢাকার আবহাওয়া ও বাতাস" : "Dhaka weather & air",
      value: weather ? `${weather.tempBn} · AQI ${weather.aqiBn}` : "—",
      sub: weather
        ? `${weather.conditionBn}${weather.isLive ? "" : bn ? " · সর্বশেষ পাওয়া তথ্য" : " · last known"}`
        : bn
          ? "লোড হচ্ছে…"
          : "Loading…",
    },
    {
      href: "/transit-metro",
      icon: Train,
      accent:
        "text-violet-600 bg-violet-50 border-violet-100 dark:text-violet-300 dark:bg-violet-500/10 dark:border-violet-500/20",
      label: bn ? "মেট্রোরেল MRT-6" : "Metro MRT-6",
      value: metro.isOpen
        ? bn
          ? "চলাচল চলছে"
          : "Running"
        : bn
          ? "এখন বন্ধ"
          : "Closed now",
      sub: bn ? "শিডিউল অনুযায়ী" : "Per schedule",
    },
    {
      href: "/holidays",
      icon: CalendarDays,
      accent:
        "text-rose-600 bg-rose-50 border-rose-100 dark:text-rose-300 dark:bg-rose-500/10 dark:border-rose-500/20",
      label: bn ? "পরবর্তী সরকারি ছুটি" : "Next public holiday",
      value: holiday ? holiday.nameBn : "—",
      sub: holiday ? holiday.statusTextBn : "",
    },
  ];

  return (
    <section
      aria-label={bn ? "আজ এক নজরে" : "Today at a glance"}
      className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="rounded-[1.75rem] border border-zinc-200/80 bg-white p-4 shadow-[0_10px_40px_-16px_rgba(0,0,0,0.12)] ring-1 ring-zinc-950/[0.02] dark:border-zinc-800 dark:bg-zinc-900 dark:ring-white/[0.03] sm:p-5">
        <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-sm font-bold tracking-wide text-zinc-900 dark:text-white sm:text-base">
            {bn ? "আজ এক নজরে" : "Today at a glance"}
          </h2>
          <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 sm:text-xs">
            {dayInfo.formattedDateBn} · {prayer.bengaliCalendar.fullTextBn}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group flex min-w-0 flex-col gap-2 rounded-2xl border border-zinc-200/70 bg-zinc-50/80 p-3.5 transition-colors hover:border-emerald-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-800/50 dark:hover:border-emerald-500/40 dark:hover:bg-zinc-800"
              >
                <span className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border ${card.accent}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-zinc-300 transition-all group-hover:translate-x-0.5 group-hover:text-emerald-600 dark:text-zinc-600" />
                </span>
                <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                  {card.label}
                </span>
                <span className="truncate text-sm font-bold leading-snug text-zinc-900 dark:text-white">
                  {card.value}
                </span>
                <span className="truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                  {card.sub}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
