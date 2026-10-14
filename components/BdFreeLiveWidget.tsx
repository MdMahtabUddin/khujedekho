// components/BdFreeLiveWidget.tsx - Interactive Live Widget powered by Bangladesh Free APIs
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import {
  BdLiveInfoPayload,
  CityWeatherData,
  CurrencyRate,
  PublicHoliday,
  EmergencyHelpline,
  FuelAndCommodityPrice,
} from "@/lib/bdFreeApis";
import {
  Sun,
  Moon,
  CloudRain,
  Wind,
  Clock,
  DollarSign,
  Calendar,
  PhoneCall,
  Fuel,
  RefreshCw,
  Droplets,
  Activity,
  ArrowUpRight,
  ShieldAlert,
  ChevronRight,
  Sparkles,
} from "lucide-react";

export function BdFreeLiveWidget() {
  const { lang } = useLanguage();
  const [data, setData] = useState<BdLiveInfoPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeSubTab, setActiveSubTab] = useState<
    "prayer" | "weather" | "forex" | "holidays" | "helplines" | "fuel"
  >("prayer");
  const [selectedCityId, setSelectedCityId] = useState<string>("dhaka");
  const [calcAmount, setCalcAmount] = useState<number>(100);
  const [calcCurrency, setCalcCurrency] = useState<string>("USD");

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/bd-apis?type=all");
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data);
      }
    } catch (err) {
      console.warn("Failed to fetch /api/bd-apis:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5 * 60 * 1000); // 5 min refresh
    return () => clearInterval(interval);
  }, []);

  const selectedCityWeather: CityWeatherData | undefined =
    data?.weather.find((w) => w.cityId === selectedCityId) || data?.selectedCityWeather;

  const selectedForex: CurrencyRate | undefined =
    data?.currencies.find((c) => c.currencyCode === calcCurrency) || data?.currencies[0];

  const calculatedBdt = selectedForex ? Math.round(calcAmount * selectedForex.rateInBdt) : 0;

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
      <div className="overflow-hidden rounded-3xl border border-emerald-200/80 bg-linear-to-b from-emerald-50/50 via-white to-white p-5 sm:p-7 shadow-xs dark:border-emerald-900/50 dark:from-emerald-950/20 dark:via-zinc-900 dark:bg-zinc-900">
        {/* Header & Sub-tab navigation */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-emerald-100 pb-5 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-100/70 dark:bg-emerald-900/60 px-2.5 py-0.5 rounded-full">
                {lang === "bn" ? "বাংলাদেশ ওপেন এপিআই লাইভ ফিড" : "Bangladesh Open API Live Feed"}
              </span>
              <span className="text-[10px] text-zinc-500 font-bold hidden sm:inline">
                {lang === "bn" ? "সম্পূর্ণ ফ্রি ও রিয়েল-টাইম তথ্য" : "100% Free & Real-time Public APIs"}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-zinc-100 mt-1">
              {lang === "bn" ? "দৈনন্দিন নাগরিক সেবা ও তথ্য হাব" : "Daily Civic Utilities & Live Hub"}
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              {lang === "bn"
                ? "নামাজের সময়সূচি, আবহাওয়া ও ঢাকার বায়ুমান (AQI), টাকার রেট, সরকারি ছুটি এবং জরুরি হেল্পলাইন এক নজরে।"
                : "Live prayer times, weather & air quality, forex rates, upcoming public holidays & helplines."}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              onClick={loadData}
              title="তথ্য রিফ্রেশ করুন"
              className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-300"
            >
              <RefreshCw className={`h-3 w-3 text-emerald-600 ${loading ? "animate-spin" : ""}`} />
              <span>{lang === "bn" ? "রিফ্রেশ" : "Refresh"}</span>
            </button>
            <Link
              href="/bd-apis"
              className="flex items-center gap-1 rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 transition-colors"
            >
              <span>{lang === "bn" ? "বিস্তারিত ডেটা পোর্টাল" : "Full Data Portal"}</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        {/* Tab Selection Pill Bar */}
        <div className="flex items-center gap-2 overflow-x-auto py-4 scrollbar-none border-b border-zinc-100 dark:border-zinc-800">
          <button
            onClick={() => setActiveSubTab("prayer")}
            className={`flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-bold whitespace-nowrap transition-all ${
              activeSubTab === "prayer"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "🕌 নামাজের সময়সূচি" : "🕌 Prayer Times"}</span>
          </button>

          <button
            onClick={() => setActiveSubTab("weather")}
            className={`flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-bold whitespace-nowrap transition-all ${
              activeSubTab === "weather"
                ? "bg-sky-600 text-white shadow-md shadow-sky-600/20"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            <Sun className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "🌦️ আবহাওয়া ও বায়ুমান (AQI)" : "🌦️ Weather & AQI"}</span>
          </button>

          <button
            onClick={() => setActiveSubTab("forex")}
            className={`flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-bold whitespace-nowrap transition-all ${
              activeSubTab === "forex"
                ? "bg-amber-600 text-white shadow-md shadow-amber-600/20"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            <DollarSign className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "💱 মুদ্রা বিনিময় হার (টাকা)" : "💱 Currency Rates"}</span>
          </button>

          <button
            onClick={() => setActiveSubTab("holidays")}
            className={`flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-bold whitespace-nowrap transition-all ${
              activeSubTab === "holidays"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "📅 সরকারি ছুটি ক্যালেন্ডার" : "📅 Public Holidays"}</span>
          </button>

          <button
            onClick={() => setActiveSubTab("helplines")}
            className={`flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-bold whitespace-nowrap transition-all ${
              activeSubTab === "helplines"
                ? "bg-rose-600 text-white shadow-md shadow-rose-600/20"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "🚨 জরুরি হেল্পলাইন ৯৯৯/৩ss" : "🚨 Emergency Helplines"}</span>
          </button>

          <button
            onClick={() => setActiveSubTab("fuel")}
            className={`flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-bold whitespace-nowrap transition-all ${
              activeSubTab === "fuel"
                ? "bg-teal-600 text-white shadow-md shadow-teal-600/20"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            <Fuel className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "⛽ জ্বালানি ও এলপিজি দর" : "⛽ Fuel & LPG Prices"}</span>
          </button>
        </div>

        {/* ============================================================== */}
        {/* SUB-TAB 1: ISLAMIC PRAYER TIMES & HIJRI CALENDAR */}
        {/* ============================================================== */}
        {activeSubTab === "prayer" && data?.prayer && (
          <div className="pt-5 space-y-4 animate-fade-in">
            {/* Status Hero Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-emerald-900 text-white p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-800/80 border border-emerald-700">
                  <Clock className="h-6 w-6 text-emerald-300" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-300">
                      {lang === "bn" ? "বর্তমান ওয়াক্ত:" : "Current Wakht:"} {data.prayer.currentWakhtBn}
                    </span>
                    <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-200 border border-emerald-500/30">
                      ঢাকা সময়
                    </span>
                  </div>
                  <p className="text-sm font-black text-white">
                    {lang === "bn" ? "পরবর্তী ওয়াক্ত:" : "Next Wakht:"} {data.prayer.nextWakhtBn} (
                    {data.prayer.timeRemainingToNextWakht})
                  </p>
                </div>
              </div>

              <div className="text-right sm:border-l sm:border-emerald-800 sm:pl-4">
                <p className="text-xs text-emerald-300 font-bold">
                  {lang === "bn" ? "হিজরি ক্যালেন্ডার" : "Hijri Date"}
                </p>
                <p className="text-xs font-semibold text-white">
                  {data.prayer.hijriDate.day} {data.prayer.hijriDate.monthBn} {data.prayer.hijriDate.year} হিজরি
                </p>
              </div>
            </div>

            {/* Wakht Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {[
                { nameBn: "ফজর", nameEn: "Fajr", time: data.prayer.fajr, tag: "সেহরি শেষ" },
                { nameBn: "সূর্যোদয়", nameEn: "Sunrise", time: data.prayer.sunrise, tag: "মাকরূহ শেষ" },
                { nameBn: "জোহর", nameEn: "Dhuhr", time: data.prayer.dhuhr, tag: "দুপুর" },
                { nameBn: "আসর", nameEn: "Asr", time: data.prayer.asr, tag: "বিকেল" },
                { nameBn: "মাগরিব", nameEn: "Maghrib", time: data.prayer.maghrib, tag: "ইফতার" },
                { nameBn: "ইশা", nameEn: "Isha", time: data.prayer.isha, tag: "তারাবিহ/রাত" },
                { nameBn: "তাহাজ্জুদ", nameEn: "Tahajjud", time: data.prayer.midnight, tag: "শেষ রাত" },
              ].map((w, idx) => {
                const isCurrent =
                  (w.nameEn === "Dhuhr" && data.prayer.currentWakht === "Dhuhr") ||
                  (w.nameEn === "Asr" && data.prayer.currentWakht === "Asr") ||
                  (w.nameEn === "Maghrib" && data.prayer.currentWakht === "Maghrib") ||
                  (w.nameEn === "Isha" && data.prayer.currentWakht === "Isha") ||
                  (w.nameEn === "Fajr" && data.prayer.currentWakht === "Fajr");

                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border p-3 text-center transition-all ${
                      isCurrent
                        ? "border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 shadow-xs ring-2 ring-emerald-500/20"
                        : "border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-850"
                    }`}
                  >
                    <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 block">
                      {w.tag}
                    </span>
                    <p className="text-xs font-black text-zinc-900 dark:text-zinc-100 mt-0.5">
                      {lang === "bn" ? w.nameBn : w.nameEn}
                    </p>
                    <p className="text-base font-black text-emerald-800 dark:text-emerald-400 mt-1 font-mono">
                      {w.time}
                    </p>
                    {isCurrent && (
                      <span className="mt-1 inline-block text-[9px] font-black text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900 px-1.5 py-0.5 rounded-md">
                        চলমান
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Note & Friday Jummah Alert */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-900 dark:bg-amber-950/30 dark:text-amber-200 border border-amber-200/60 dark:border-amber-900/40">
              <div className="flex items-center gap-2">
                <span className="font-black text-sm">💡</span>
                <span>
                  <strong>শুক্রবার জুমার নামাজ:</strong> দুপুর ১২:৪৫ থেকে ১:৪৫ পর্যন্ত ঢাকার অধিকাংশ মার্কেট ও দোকান সাময়িক বিরতি থাকে।
                </span>
              </div>
              <span className="text-[10px] text-amber-700 dark:text-amber-300 font-bold">
                উৎস: ইসলামিক ফাউন্ডেশন ও Aladhan API
              </span>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* SUB-TAB 2: WEATHER & AIR QUALITY (AQI) */}
        {/* ============================================================== */}
        {activeSubTab === "weather" && data && selectedCityWeather && (
          <div className="pt-5 space-y-4 animate-fade-in">
            {/* Division Selector */}
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-2">
              <span className="text-xs font-bold text-zinc-500 whitespace-nowrap mr-1">বিভাগ বাছাই:</span>
              {data.weather.map((city) => (
                <button
                  key={city.cityId}
                  onClick={() => setSelectedCityId(city.cityId)}
                  className={`rounded-xl px-3 py-1 text-xs font-bold whitespace-nowrap transition-colors ${
                    selectedCityId === city.cityId
                      ? "bg-sky-600 text-white shadow-xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {city.nameBn} ({city.temp}°C)
                </button>
              ))}
            </div>

            {/* Selected City Weather Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Temp & Condition */}
              <div className="rounded-2xl border border-sky-200 bg-linear-to-br from-sky-50 to-blue-50/50 p-4 dark:border-sky-900 dark:from-sky-950/30 dark:to-zinc-900 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-black uppercase text-sky-800 dark:text-sky-300 tracking-wider">
                      {selectedCityWeather.nameBn} বিভাগ
                    </span>
                    <h3 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 font-mono">
                      {selectedCityWeather.temp}°C
                    </h3>
                  </div>
                  <div className="h-12 w-12 rounded-2xl bg-sky-200/60 dark:bg-sky-900/60 flex items-center justify-center text-sky-700 dark:text-sky-300">
                    <Sun className="h-7 w-7" />
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-bold text-sky-900 dark:text-sky-200">
                    {selectedCityWeather.conditionBn}
                  </p>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                    অনুভূত তাপমাত্রা: <strong>{selectedCityWeather.feelsLike}°C</strong>
                  </p>
                </div>
              </div>

              {/* Humidity & Wind */}
              <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-850 flex flex-col justify-between">
                <span className="text-[10px] font-black uppercase text-zinc-500 tracking-wider">
                  বাতাস ও আর্দ্রতা
                </span>

                <div className="grid grid-cols-2 gap-3 my-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-zinc-500 text-xs">
                      <Droplets className="h-3.5 w-3.5 text-blue-500" />
                      <span>আর্দ্রতা</span>
                    </div>
                    <p className="text-lg font-black text-zinc-900 dark:text-zinc-100 font-mono">
                      {selectedCityWeather.humidity}%
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-zinc-500 text-xs">
                      <Wind className="h-3.5 w-3.5 text-teal-500" />
                      <span>বাতাসের গতি</span>
                    </div>
                    <p className="text-lg font-black text-zinc-900 dark:text-zinc-100 font-mono">
                      {selectedCityWeather.windSpeed} কিমি/ঘ
                    </p>
                  </div>
                </div>

                <p className="text-[10px] text-zinc-500">
                  বাইরে বের হওয়ার আগে ছাতা বা পানির বোতল সাথে রাখুন।
                </p>
              </div>

              {/* Air Quality Index (AQI) & PM2.5 */}
              <div className="rounded-2xl border border-amber-200 bg-linear-to-br from-amber-50 to-orange-50/40 p-4 dark:border-amber-900 dark:from-amber-950/30 dark:to-zinc-900 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-amber-800 dark:text-amber-300 tracking-wider">
                      বায়ুমান সূচক (AQI)
                    </span>
                    <span className="text-[10px] font-mono bg-white dark:bg-zinc-800 px-2 py-0.5 rounded-full border border-amber-300 dark:border-amber-800 font-bold">
                      PM2.5: {selectedCityWeather.pm25} µg/m³
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2 mt-2">
                    <h4 className="text-2xl font-black text-amber-900 dark:text-amber-200 font-mono">
                      {selectedCityWeather.aqi}
                    </h4>
                    <span className="text-xs font-bold text-amber-800 dark:text-amber-300">
                      (ইউরোপীয় মান)
                    </span>
                  </div>
                </div>

                <div className={`mt-2 rounded-xl border p-2 text-xs font-bold ${selectedCityWeather.airQualityStatusColor}`}>
                  🛡️ {selectedCityWeather.airQualityStatusBn}
                </div>
              </div>
            </div>

            {/* Note */}
            <p className="text-[10px] text-zinc-500 text-right">
              উৎস: Open-Meteo Weather & Global Atmospheric Air Quality API (ফ্রি ও ওপেন সোর্স)
            </p>
          </div>
        )}

        {/* ============================================================== */}
        {/* SUB-TAB 3: FOREX CURRENCY EXCHANGE RATES */}
        {/* ============================================================== */}
        {activeSubTab === "forex" && data?.currencies && (
          <div className="pt-5 space-y-4 animate-fade-in">
            {/* Quick Currency Calculator Bar */}
            <div className="rounded-2xl bg-zinc-900 text-white p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400">
                  লাইভ কারেন্সি কনভার্টার
                </span>
                <p className="text-xs text-zinc-300">
                  প্রবাসী আয় (রেমিট্যান্স) ও ব্যাংক দর এক ক্লিকে হিসাব করুন
                </p>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="number"
                  min="1"
                  value={calcAmount}
                  onChange={(e) => setCalcAmount(Math.max(1, Number(e.target.value) || 1))}
                  className="w-24 rounded-xl border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-sm font-bold text-white text-center focus:outline-hidden"
                />
                <select
                  value={calcCurrency}
                  onChange={(e) => setCalcCurrency(e.target.value)}
                  className="rounded-xl border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-bold text-white focus:outline-hidden"
                >
                  {data.currencies.map((c) => (
                    <option key={c.currencyCode} value={c.currencyCode}>
                      {c.flag} {c.currencyCode} ({c.nameBn})
                    </option>
                  ))}
                </select>
                <span className="text-emerald-400 font-bold">=</span>
                <div className="rounded-xl bg-emerald-600/30 border border-emerald-500/40 px-3 py-1.5 text-sm font-black text-emerald-300 font-mono">
                  ৳ {calculatedBdt.toLocaleString("bn-BD")} টাকা
                </div>
              </div>
            </div>

            {/* Currency Rates Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {data.currencies.map((curr) => (
                <div
                  key={curr.currencyCode}
                  className="rounded-2xl border border-zinc-200/80 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-850 hover:border-emerald-300 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xl">{curr.flag}</span>
                    <span className="text-[10px] font-black text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-1.5 py-0.5 rounded-sm">
                      {curr.currencyCode}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 mt-2">
                    {curr.nameBn}
                  </h4>
                  <p className="text-base font-black text-zinc-900 dark:text-white mt-0.5 font-mono">
                    ৳ {curr.rateInBdt.toFixed(2)}
                  </p>
                  <span className="text-[10px] text-zinc-500 block mt-1">
                    ১ {curr.currencyCode} = {curr.rateInBdt} টাকা
                  </span>
                </div>
              ))}
            </div>

            <p className="text-[10px] text-zinc-500 text-right">
              উৎস: Open Exchange Rates / ER-API (রিয়েল-টাইম ইন্টারব্যাংক এক্সচেঞ্জ রেট)
            </p>
          </div>
        )}

        {/* ============================================================== */}
        {/* SUB-TAB 4: PUBLIC HOLIDAYS CALENDAR */}
        {/* ============================================================== */}
        {activeSubTab === "holidays" && data?.holidays && (
          <div className="pt-5 space-y-4 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {data.holidays.map((h, i) => (
                <div
                  key={i}
                  className={`rounded-2xl border p-4 transition-all ${
                    h.isUpcoming
                      ? "border-indigo-300 bg-indigo-50/50 dark:border-indigo-900 dark:bg-indigo-950/20 shadow-xs"
                      : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-850 opacity-70"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300 text-xs font-bold">
                        📅
                      </span>
                      <div>
                        <h4 className="text-xs font-black text-zinc-900 dark:text-zinc-100">
                          {h.nameBn}
                        </h4>
                        <span className="text-[11px] font-mono text-zinc-500 font-semibold">
                          {h.date}
                        </span>
                      </div>
                    </div>

                    {h.daysRemaining !== undefined && h.isUpcoming && (
                      <span className="rounded-full bg-indigo-600 text-white text-[10px] font-black px-2.5 py-0.5 whitespace-nowrap">
                        {h.daysRemaining === 0 ? "আজকে ছুটি!" : `${h.daysRemaining} দিন বাকি`}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
                    🚨 <strong>প্রভাব:</strong> {h.affectedServices}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-[10px] text-zinc-500 text-right">
              উৎস: জনপ্রশাসন মন্ত্রণালয় বাংলাদেশ ও Nager.Date পাবলিক হলিডেজ API
            </p>
          </div>
        )}

        {/* ============================================================== */}
        {/* SUB-TAB 5: EMERGENCY HELPLINES */}
        {/* ============================================================== */}
        {activeSubTab === "helplines" && data?.helplines && (
          <div className="pt-5 space-y-4 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {data.helplines.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-850 flex flex-col justify-between space-y-3 hover:border-rose-300 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-black text-rose-600 dark:text-rose-400 font-mono">
                        📞 {item.number}
                      </span>
                      {item.isTollFree && (
                        <span className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-bold px-2 py-0.5">
                          টোল-ফ্রি (বিনামূল্যে)
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs font-black text-zinc-900 dark:text-zinc-100 mt-2">
                      {item.titleBn}
                    </h4>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-1">
                      {item.descBn}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-800">
                    <span className="text-[10px] text-zinc-500">{item.availableHours}</span>
                    <a
                      href={`tel:${item.number}`}
                      className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-3 py-1 text-xs font-bold text-white hover:bg-rose-700 transition-colors shadow-xs"
                    >
                      <PhoneCall className="h-3 w-3" />
                      <span>কল করুন</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* SUB-TAB 6: FUEL & LPG PRICES */}
        {/* ============================================================== */}
        {activeSubTab === "fuel" && data?.fuelPrices && (
          <div className="pt-5 space-y-4 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {data.fuelPrices.map((fp, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-teal-200/80 bg-teal-50/40 p-4 dark:border-teal-900/50 dark:bg-teal-950/20"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-teal-900 dark:text-teal-200">
                      {fp.itemBn}
                    </span>
                    <span className="text-[10px] text-teal-700 dark:text-teal-300 font-bold bg-white dark:bg-zinc-800 px-2 py-0.5 rounded-full border border-teal-200 dark:border-teal-800">
                      {fp.unitBn}
                    </span>
                  </div>
                  <p className="text-2xl font-black text-zinc-950 dark:text-zinc-50 mt-2 font-mono">
                    {fp.price}
                  </p>
                  <div className="mt-2 text-[10px] text-zinc-500 space-y-0.5">
                    <p>• {fp.effectiveFrom}</p>
                    <p>• কর্তৃপক্ষ: {fp.authorityBn}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
