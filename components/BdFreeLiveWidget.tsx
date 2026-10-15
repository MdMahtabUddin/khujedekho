// components/BdFreeLiveWidget.tsx - Interactive Daily Civic Utilities Hub powered by Bangladesh Open APIs
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import {
  BdLiveInfoPayload,
  CityWeatherData,
  CurrencyRate,
  PublicHoliday,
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
  Fuel,
  RefreshCw,
  Droplets,
  Activity,
  ArrowUpRight,
  ChevronRight,
  Sparkles,
  Calculator,
  Compass,
  Coins,
  ShoppingCart,
  TrendingUp,
  Scale,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export function BdFreeLiveWidget() {
  const { lang } = useLanguage();
  const [data, setData] = useState<BdLiveInfoPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeSubTab, setActiveSubTab] = useState<
    "prayer" | "weather" | "forex" | "gold" | "kitchen" | "fuel" | "holidays"
  >("prayer");
  const [selectedCityId, setSelectedCityId] = useState<string>("dhaka");

  // Currency Converter State
  const [calcAmount, setCalcAmount] = useState<number>(100);
  const [calcCurrency, setCalcCurrency] = useState<string>("USD");
  const [includeIncentive, setIncludeIncentive] = useState<boolean>(true);

  // Gold Calculator State
  const [goldWeight, setGoldWeight] = useState<number>(1);
  const [goldUnit, setGoldUnit] = useState<"bhori" | "gram">("bhori");
  const [goldCarat, setGoldCarat] = useState<"22k" | "21k" | "18k" | "traditional" | "silver">("22k");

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
    const interval = setInterval(loadData, 5 * 60 * 1000); // 5 min auto refresh
    return () => clearInterval(interval);
  }, []);

  const selectedCityWeather: CityWeatherData | undefined =
    data?.weather.find((w) => w.cityId === selectedCityId) || data?.selectedCityWeather;

  const selectedForex: CurrencyRate | undefined =
    data?.currencies.find((c) => c.currencyCode === calcCurrency) || data?.currencies[0];

  const baseCalculatedBdt = selectedForex ? Math.round(calcAmount * selectedForex.rateInBdt) : 0;
  const incentiveBdt = includeIncentive ? Math.round(baseCalculatedBdt * 0.025) : 0;
  const totalCalculatedBdt = baseCalculatedBdt + incentiveBdt;

  // Gold rates per bhori (11.664 grams) determined by BAJUS (বাংলাদেশ জুয়েলার্স অ্যাসোসিয়েশন)
  const GOLD_RATES = {
    "22k": { perBhori: 138270, perGram: 11854, nameBn: "২২ ক্যারেট হলমার্ক সোনা", badge: "সর্বোচ্চ মান" },
    "21k": { perBhori: 131980, perGram: 11315, nameBn: "২১ ক্যারেট সোনা", badge: "জনপ্রিয়" },
    "18k": { perBhori: 113130, perGram: 9700, nameBn: "১৮ ক্যারেট সোনা", badge: "বাজেট ফ্রেন্ডলি" },
    "traditional": { perBhori: 92820, perGram: 7957, nameBn: "সনাতন পদ্ধতির সোনা", badge: "ঐতিহ্যবাহী" },
    "silver": { perBhori: 2100, perGram: 180, nameBn: "২২ ক্যারেট ক্যাডমিয়াম রূপা", badge: "রূপা" },
  };

  const calculatedGoldPrice = Math.round(
    goldUnit === "bhori"
      ? goldWeight * GOLD_RATES[goldCarat].perBhori
      : goldWeight * GOLD_RATES[goldCarat].perGram
  );

  // Daily Kitchen Market / TCB Subsidized Commodities
  const KITCHEN_COMMODITIES = [
    {
      nameBn: "সয়াবিন তেল (বোতলজাত)",
      unitBn: "লিটার",
      tcbPrice: 100,
      marketPrice: 170,
      savings: 70,
      tag: "টিসিবি ট্রাক",
    },
    {
      nameBn: "মসুর ডাল (আমদানিকৃত)",
      unitBn: "কেজি",
      tcbPrice: 60,
      marketPrice: 130,
      savings: 70,
      tag: "টিসিবি ট্রাক",
    },
    {
      nameBn: "চিনি (প্যাকেটজাত)",
      unitBn: "কেজি",
      tcbPrice: 70,
      marketPrice: 135,
      savings: 65,
      tag: "টিসিবি ট্রাক",
    },
    {
      nameBn: "চাল (ওএমএস / নাজিরশাইল)",
      unitBn: "কেজি",
      tcbPrice: 30,
      marketPrice: 70,
      savings: 40,
      tag: "ওএমএস / খাদ্যবান্ধব",
    },
    {
      nameBn: "পেঁয়াজ (দেশি / আমদানি)",
      unitBn: "কেজি",
      tcbPrice: 40,
      marketPrice: 85,
      savings: 45,
      tag: "টিসিবি ট্রাক",
    },
    {
      nameBn: "ফার্মের লাল ডিম",
      unitBn: "ডজন",
      tcbPrice: 130,
      marketPrice: 150,
      savings: 20,
      tag: "বাজার রেট",
    },
    {
      nameBn: "আলু (ডায়মন্ড / হল্যান্ড)",
      unitBn: "কেজি",
      tcbPrice: 35,
      marketPrice: 58,
      savings: 23,
      tag: "বাজার রেট",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
      <div className="overflow-hidden rounded-3xl border border-emerald-200/90 bg-gradient-to-b from-emerald-50/60 via-white to-white p-5 sm:p-7 shadow-xs dark:border-emerald-900/60 dark:from-emerald-950/20 dark:via-zinc-900 dark:bg-zinc-900 transition-all">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-emerald-100 pb-5 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-900/60 px-2.5 py-0.5 rounded-full">
                {lang === "bn" ? "বাংলাদেশ ওপেন এপিআই লাইভ ফিড" : "Bangladesh Open API Live Feed"}
              </span>
              <span className="text-[10px] text-zinc-500 font-bold hidden sm:inline">
                {lang === "bn" ? "সম্পূর্ণ ফ্রি ও রিয়েল-টাইম তথ্য" : "100% Free & Real-time Public APIs"}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-zinc-100 mt-1">
              {lang === "bn" ? "দৈনন্দিন নাগরিক ইউটিলিটি হাব" : "Daily Civic Utilities & Live Hub"}
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
              {lang === "bn"
                ? "নামাজের সময়সূচি, আবহাওয়া ও বায়ুমান (AQI), টাকার রেমিট্যান্স রেট, বাজুস সোনা ও রূপার দর, টিসিবি কাঁচাবাজার দর ও জ্বালানি তেল।"
                : "Real-time prayer times, weather & AQI, remittance forex, BAJUS gold prices, TCB groceries & fuel rates."}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              onClick={loadData}
              title="তথ্য রিফ্রেশ করুন"
              className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-300 transition-all shadow-2xs"
            >
              <RefreshCw className={`h-3 w-3 text-emerald-600 ${loading ? "animate-spin" : ""}`} />
              <span>{lang === "bn" ? "রিফ্রেশ" : "Refresh"}</span>
            </button>
            <Link
              href="/bd-apis"
              className="flex items-center gap-1 rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 transition-colors"
            >
              <span>{lang === "bn" ? "পূর্ণাঙ্গ ডেটা পোর্টাল" : "Full Data Portal"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Tab Selection Pill Bar (Clean 7 Daily Civic Utilities - ZERO Overlap) */}
        <div className="flex items-center gap-2 overflow-x-auto py-3.5 scrollbar-none border-b border-zinc-100 dark:border-zinc-800">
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
            onClick={() => setActiveSubTab("gold")}
            className={`flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-bold whitespace-nowrap transition-all ${
              activeSubTab === "gold"
                ? "bg-yellow-600 text-white shadow-md shadow-yellow-600/20"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            <Coins className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "🪙 সোনা ও রূপার দর (বাজুস)" : "🪙 Gold & Silver Rates"}</span>
          </button>

          <button
            onClick={() => setActiveSubTab("kitchen")}
            className={`flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-bold whitespace-nowrap transition-all ${
              activeSubTab === "kitchen"
                ? "bg-emerald-700 text-white shadow-md shadow-emerald-700/20"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "🥦 কাঁচাবাজার ও টিসিবি দর" : "🥦 Grocery & TCB"}</span>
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
            <span>{lang === "bn" ? "⛽ জ্বালানি তেল ও এলপিজি" : "⛽ Fuel & LPG Rates"}</span>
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
        </div>

        {/* ============================================================== */}
        {/* SUB-TAB 1: ISLAMIC PRAYER TIMES & HIJRI CALENDAR */}
        {/* ============================================================== */}
        {activeSubTab === "prayer" && data?.prayer && (
          <div className="pt-5 space-y-4 animate-fade-in">
            {/* Status Hero Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-emerald-900 to-teal-950 text-white p-4 sm:p-5 shadow-sm">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-800/80 border border-emerald-700 shadow-inner">
                  <Clock className="h-6 w-6 text-emerald-300" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-300">
                      {lang === "bn" ? "বর্তমান ওয়াক্ত:" : "Current Wakht:"} {data.prayer.currentWakhtBn}
                    </span>
                    <span className="rounded-full bg-emerald-500/25 px-2.5 py-0.5 text-[10px] font-bold text-emerald-200 border border-emerald-400/30">
                      ঢাকা সময়
                    </span>
                  </div>
                  <p className="text-sm font-black text-white mt-0.5">
                    {lang === "bn" ? "পরবর্তী ওয়াক্ত:" : "Next Wakht:"} {data.prayer.nextWakhtBn} (
                    {data.prayer.timeRemainingToNextWakht})
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right sm:border-l sm:border-emerald-800 sm:pl-5">
                <p className="text-xs text-emerald-300 font-bold">
                  {lang === "bn" ? "হিজরি ক্যালেন্ডার" : "Hijri Date"}
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">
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
                      <span className="mt-1 inline-block text-[9px] font-black text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900 px-2 py-0.5 rounded-full">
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
                  <strong>শুক্রবার জুমার নামাজ:</strong> দুপুর ১২:৪৫ থেকে ১:৪৫ পর্যন্ত ঢাকার অধিকাংশ মার্কেট, দোকান ও সরকারি কাউন্টার সাময়িক বিরতিতে থাকে।
                </span>
              </div>
              <span className="text-[10px] text-amber-700 dark:text-amber-300 font-bold shrink-0">
                উৎস: ইসলামিক ফাউন্ডেশন বাংলাদেশ ও Aladhan API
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
                  বাইরে বের হওয়ার আগে আবহাওয়া ও পানির বোতল সাথে রাখুন।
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

            {/* Quick Action Ribbon to Weather/AQI Portal */}
            <div className="flex items-center justify-between pt-1">
              <Link
                href="/weather-aqi"
                className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-700 dark:text-sky-400"
              >
                <span>৬৪ জেলার লাইভ বায়ুমান ও বৃষ্টির পূর্বাভাস ড্যাশবোর্ড দেখুন</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
              <p className="text-[10px] text-zinc-500">
                উৎস: Open-Meteo & European Air Quality Standard
              </p>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* SUB-TAB 3: FOREX CURRENCY EXCHANGE RATES & REMITTANCE */}
        {/* ============================================================== */}
        {activeSubTab === "forex" && data?.currencies && (
          <div className="pt-5 space-y-4 animate-fade-in">
            {/* Quick Currency Calculator Bar */}
            <div className="rounded-2xl bg-zinc-900 text-white p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
              <div className="space-y-1 text-center md:text-left">
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <Calculator className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-black uppercase tracking-wider text-emerald-400">
                    লাইভ কারেন্সি কনভার্টার ও রেমিট্যান্স হিসাব
                  </span>
                </div>
                <p className="text-xs text-zinc-300">
                  প্রবাসী আয় (রেমিট্যান্স) ও সরকারি ২.৫% প্রণোদনা সহ এক ক্লিকে হিসাব করুন
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 justify-center md:justify-end">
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
                <div className="rounded-xl bg-emerald-600/30 border border-emerald-500/40 px-3.5 py-1.5 text-sm font-black text-emerald-300 font-mono">
                  ৳ {totalCalculatedBdt.toLocaleString("bn-BD")} টাকা
                </div>

                <label className="flex items-center gap-1.5 text-[11px] text-zinc-400 cursor-pointer ml-1">
                  <input
                    type="checkbox"
                    checked={includeIncentive}
                    onChange={(e) => setIncludeIncentive(e.target.checked)}
                    className="rounded border-zinc-700 text-emerald-600 focus:ring-0"
                  />
                  <span>+২.৫% সরকারি বোনাস</span>
                </label>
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
                    <span className="text-[10px] font-black text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-md">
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

            <div className="flex items-center justify-between pt-1">
              <Link
                href="/forex"
                className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:text-amber-800 dark:text-amber-400"
              >
                <span>সব ব্যাংক ও খোলা বাজারের রেমিট্যান্স রেট দেখুন</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
              <p className="text-[10px] text-zinc-500">
                উৎস: বাংলাদেশ ব্যাংক ও ER-API (ইন্টারব্যাংক এক্সচেঞ্জ রেট)
              </p>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* SUB-TAB 4: BAJUS GOLD & SILVER LIVE RATES (NEW!) */}
        {/* ============================================================== */}
        {activeSubTab === "gold" && (
          <div className="pt-5 space-y-4 animate-fade-in">
            {/* Gold Calculator Bar */}
            <div className="rounded-2xl bg-gradient-to-r from-amber-950 via-yellow-950 to-zinc-900 text-white p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm border border-yellow-800/40">
              <div className="space-y-1 text-center md:text-left">
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <Coins className="h-4 w-4 text-yellow-400" />
                  <span className="text-xs font-black uppercase tracking-wider text-yellow-400">
                    বাজুস সোনা ও রূপা মূল্য ক্যালকুলেটর
                  </span>
                </div>
                <p className="text-xs text-zinc-300">
                  বাংলাদেশ জুয়েলার্স অ্যাসোসিয়েশন (বাজুস) নির্ধারিত সর্বশেষ ভ্যাট ও মজুরি সহ হিসাব
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 justify-center md:justify-end">
                <input
                  type="number"
                  min="0.1"
                  step="0.5"
                  value={goldWeight}
                  onChange={(e) => setGoldWeight(Math.max(0.1, Number(e.target.value) || 0.1))}
                  className="w-20 rounded-xl border border-yellow-700/60 bg-zinc-800 px-3 py-1.5 text-sm font-bold text-white text-center focus:outline-hidden"
                />
                <select
                  value={goldUnit}
                  onChange={(e) => setGoldUnit(e.target.value as any)}
                  className="rounded-xl border border-yellow-700/60 bg-zinc-800 px-2.5 py-1.5 text-xs font-bold text-white focus:outline-hidden"
                >
                  <option value="bhori">ভরি (১১.৬৬৪ গ্রাম)</option>
                  <option value="gram">গ্রাম</option>
                </select>
                <select
                  value={goldCarat}
                  onChange={(e) => setGoldCarat(e.target.value as any)}
                  className="rounded-xl border border-yellow-700/60 bg-zinc-800 px-2.5 py-1.5 text-xs font-bold text-white focus:outline-hidden"
                >
                  <option value="22k">২২ ক্যারেট (হলমার্ক)</option>
                  <option value="21k">২১ ক্যারেট</option>
                  <option value="18k">১৮ ক্যারেট</option>
                  <option value="traditional">সনাতন পদ্ধতি</option>
                  <option value="silver">২২ ক্যারেট রূপা</option>
                </select>
                <span className="text-yellow-400 font-bold">=</span>
                <div className="rounded-xl bg-yellow-500/20 border border-yellow-400/50 px-3.5 py-1.5 text-sm font-black text-yellow-300 font-mono">
                  ৳ {calculatedGoldPrice.toLocaleString("bn-BD")} টাকা
                </div>
              </div>
            </div>

            {/* Gold Rate Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {(Object.keys(GOLD_RATES) as Array<keyof typeof GOLD_RATES>).map((key) => {
                const item = GOLD_RATES[key];
                const isSelected = goldCarat === key;
                return (
                  <div
                    key={key}
                    onClick={() => setGoldCarat(key)}
                    className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                      isSelected
                        ? "border-yellow-500 bg-yellow-50/70 dark:bg-yellow-950/30 shadow-xs ring-2 ring-yellow-400/30"
                        : "border-zinc-200/90 bg-white dark:border-zinc-800 dark:bg-zinc-850 hover:border-yellow-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-zinc-900 dark:text-zinc-100">
                        {item.nameBn}
                      </span>
                      <span className="text-[10px] font-bold text-yellow-800 dark:text-yellow-300 bg-yellow-100/80 dark:bg-yellow-900/60 px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    </div>

                    <p className="text-xl font-black text-yellow-900 dark:text-yellow-200 mt-2 font-mono">
                      ৳ {item.perBhori.toLocaleString("bn-BD")}
                    </p>
                    <span className="text-[11px] text-zinc-500 block mt-0.5">
                      প্রতি ভরি (১১.৬৬৪ গ্রাম)
                    </span>

                    <div className="mt-2.5 pt-2 border-t border-zinc-100 dark:border-zinc-800 text-[10px] text-zinc-600 dark:text-zinc-400 flex justify-between">
                      <span>প্রতি গ্রাম:</span>
                      <span className="font-mono font-bold">৳ {item.perGram.toLocaleString("bn-BD")}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs text-yellow-800 dark:text-yellow-300 font-bold flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-yellow-600" />
                <span>হলমার্কযুক্ত স্বর্ণ ক্রয় করলে বিক্রয়ের সময় সর্বোচ্চ মূল্য ফেরত নিশ্চিত হয়।</span>
              </span>
              <p className="text-[10px] text-zinc-500">
                উৎস: বাংলাদেশ জুয়েলার্স অ্যাসোসিয়েশন (BAJUS) অফিসিয়াল প্রজ্ঞাপন
              </p>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* SUB-TAB 5: DAILY KITCHEN MARKET & TCB ESSENTIALS (NEW!) */}
        {/* ============================================================== */}
        {activeSubTab === "kitchen" && (
          <div className="pt-5 space-y-4 animate-fade-in">
            {/* TCB Truck Sale Banner */}
            <div className="rounded-2xl bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-emerald-500/30 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-emerald-200 border border-emerald-400/30">
                    টিসিবি ভর্তুকিমূল্য
                  </span>
                  <span className="text-xs text-emerald-200 font-bold">সারাদেশে ৫০+ পয়েন্ট</span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-white">
                  টিসিবির ন্যায্যমূল্যের পণ্য ও কাঁচাবাজারের দৈনিক দর
                </h3>
                <p className="text-xs text-emerald-100/90 leading-relaxed max-w-xl">
                  সাধারণ ভোক্তার সাশ্রয়ে ট্রেডিং কর্পোরেশন অব বাংলাদেশ (টিসিবি) ট্রাক সেল ও খোলা বাজারের নিত্যপণ্যের খুচরা দর।
                </p>
              </div>

              <Link
                href="/tcb-trucks"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-black text-emerald-950 shadow-md hover:bg-emerald-50 active:scale-95 transition-all"
              >
                <span>টিসিবির ট্রাক স্পট দেখুন</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Commodities Table Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {KITCHEN_COMMODITIES.map((c, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-zinc-200/90 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-850 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all flex flex-col justify-between space-y-2.5"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-xs font-black text-zinc-900 dark:text-zinc-100">
                        {c.nameBn}
                      </h4>
                      <span className="text-[10px] text-zinc-500 font-medium">প্রতি {c.unitBn}</span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md dark:text-emerald-300">
                      {c.tag}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 bg-zinc-50 dark:bg-zinc-800/60 p-2 rounded-xl text-center">
                    <div>
                      <span className="text-[9px] text-zinc-400 block font-bold">টিসিবি রেট</span>
                      <p className="text-sm font-black text-emerald-700 dark:text-emerald-400 font-mono">
                        ৳{c.tcbPrice}
                      </p>
                    </div>
                    <div className="border-l border-zinc-200 dark:border-zinc-700">
                      <span className="text-[9px] text-zinc-400 block font-bold">খুচরা বাজার</span>
                      <p className="text-sm font-black text-zinc-800 dark:text-zinc-200 font-mono">
                        ৳{c.marketPrice}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-1 border-t border-zinc-100 dark:border-zinc-800">
                    <span className="text-zinc-500">টিসিবিতে সাশ্রয়:</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                      ৳{c.savings} টাকা / {c.unitBn}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs text-zinc-600 dark:text-zinc-400">
                ডিলারের কাছে ফ্যামিলি কার্ড দেখালে নির্ধারিত কোটায় একবারে প্যাকেজ কেনা যায়।
              </span>
              <p className="text-[10px] text-zinc-500">
                উৎস: কৃষি বিপণন অধিদপ্তর ও টিসিবি তথ্য কোষ
              </p>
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
                  className="rounded-2xl border border-teal-200/80 bg-teal-50/40 p-4 dark:border-teal-900/50 dark:bg-teal-950/20 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-teal-900 dark:text-teal-200">
                        {fp.itemBn}
                      </span>
                      <span className="text-[10px] text-teal-700 dark:text-teal-300 font-bold bg-white dark:bg-zinc-800 px-2.5 py-0.5 rounded-full border border-teal-200 dark:border-teal-800">
                        {fp.unitBn}
                      </span>
                    </div>
                    <p className="text-2xl font-black text-zinc-950 dark:text-zinc-50 mt-2 font-mono">
                      {fp.price}
                    </p>
                  </div>
                  <div className="mt-3 text-[10px] text-zinc-500 space-y-0.5 border-t border-teal-100 dark:border-teal-900/40 pt-2">
                    <p>• {fp.effectiveFrom}</p>
                    <p>• কর্তৃপক্ষ: {fp.authorityBn}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CNG Rationing Alert Note */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 rounded-xl bg-teal-50 p-3 text-xs text-teal-950 dark:bg-teal-950/30 dark:text-teal-200 border border-teal-200/80 dark:border-teal-900/40">
              <div className="flex items-center gap-2">
                <span className="font-black text-sm">⏱️</span>
                <span>
                  <strong>সিএনজি গ্যাস রেশনিং নোটিশ:</strong> প্রতিদিন বিকেল ৫:০০ টা থেকে রাত ৯:০০ টা পর্যন্ত সিএনজি পাম্পে গ্যাস সরবরাহ বন্ধ থাকে।
                </span>
              </div>
              <Link
                href="/live-tracking"
                className="text-teal-700 hover:text-teal-800 dark:text-teal-300 font-bold text-[11px] underline shrink-0"
              >
                লাইভ সিএনজি প্রেশার ট্র্যাকার →
              </Link>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* SUB-TAB 7: PUBLIC HOLIDAYS CALENDAR */}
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
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300 text-sm font-bold">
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
                      <span className="rounded-full bg-indigo-600 text-white text-[10px] font-black px-2.5 py-0.5 whitespace-nowrap shadow-2xs">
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
      </div>
    </section>
  );
}
