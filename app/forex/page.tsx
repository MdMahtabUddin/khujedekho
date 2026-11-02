// app/forex/page.tsx - Bangladesh Bank, Open Market & BAJUS Hourly Live Gold, Silver & Remittance Hub
"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  BANGLADESH_FOREX_RATES,
  CurrencyRate,
  BAJUS_GOLD_SILVER_RATES,
  BajusMetalRate,
  BHORI_IN_GRAMS,
} from "@/lib/forexRatesData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import {
  Coins,
  ArrowLeft,
  ArrowRight,
  Search,
  TrendingUp,
  TrendingDown,
  Globe,
  Calculator,
  Gift,
  RefreshCw,
  Clock,
  Activity,
} from "lucide-react";

export default function ForexRatesPage() {
  const { lang } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [calcAmount, setCalcAmount] = useState<number>(1000);
  const [selectedCurrencyCode, setSelectedCurrencyCode] = useState<string>("SAR");

  // BAJUS Gold Vori / Ana / Rotti Calculator State
  const [selectedGoldId, setSelectedGoldId] = useState<string>("gold-22k");
  const [goldVori, setGoldVori] = useState<number>(1);
  const [goldAna, setGoldAna] = useState<number>(0); // 16 Ana = 1 Vori
  const [goldRotti, setGoldRotti] = useState<number>(0); // 96 Rotti = 1 Vori (6 Rotti = 1 Ana)
  const [includeJewelryCharges, setIncludeJewelryCharges] = useState<boolean>(true); // 5% VAT + 6% Making Charge

  // Dynamic live rates state (synced hourly + every 60s from /api/forex)
  const [currencies, setCurrencies] = useState<CurrencyRate[]>(BANGLADESH_FOREX_RATES);
  const [goldRates, setGoldRates] = useState<BajusMetalRate[]>(BAJUS_GOLD_SILVER_RATES);
  const [goldSpotUsd, setGoldSpotUsd] = useState<number>(2748.5);
  const [displayTime, setDisplayTime] = useState<string>("লাইভ সিঙ্ক হচ্ছে...");
  const [hourlySessionBn, setHourlySessionBn] = useState<string>("প্রতি ঘণ্টায় লাইভ অটো-আপডেট");
  const [nextHourlyUpdateBn, setNextHourlyUpdateBn] = useState<string>("");
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const fetchLiveRates = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch("/api/forex", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          if (Array.isArray(json.currencies) && json.currencies.length > 0) {
            setCurrencies(json.currencies);
          }
          if (Array.isArray(json.goldRates) && json.goldRates.length > 0) {
            setGoldRates(json.goldRates);
          }
          if (json.goldSpotUsdPerOz) {
            setGoldSpotUsd(json.goldSpotUsdPerOz);
          }
          setDisplayTime(json.displayTimeBn || "আজকের লাইভ রেট");
          if (json.hourlySessionBn) setHourlySessionBn(json.hourlySessionBn);
          if (json.nextHourlyUpdateBn) setNextHourlyUpdateBn(json.nextHourlyUpdateBn);
        }
      }
    } catch (err) {
      console.warn("Failed to load /api/forex:", err);
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveRates();
    // Auto-refresh every 60 seconds so hourly & sub-hourly shifts reflect immediately
    const interval = setInterval(fetchLiveRates, 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchLiveRates]);

  const selectedCurrency =
    currencies.find((c) => c.code === selectedCurrencyCode) || currencies[1] || BANGLADESH_FOREX_RATES[1];

  const convertedTk = (calcAmount * (selectedCurrency.remittanceIncentiveRateTk || 0)).toFixed(2);
  const convertedPrevTk = (
    calcAmount * (selectedCurrency.previousRemittanceRateTk || selectedCurrency.remittanceIncentiveRateTk || 0)
  ).toFixed(2);
  const convertedDeltaTk = Math.abs(Number(convertedTk) - Number(convertedPrevTk)).toFixed(2);
  const convertedCashTk = (calcAmount * (selectedCurrency.kerbMarketCashTk || 0)).toFixed(2);

  // BAJUS Gold Vori / Ana / Rotti Calculation
  const selectedGold =
    goldRates.find((g) => g.id === selectedGoldId) || goldRates[0] || BAJUS_GOLD_SILVER_RATES[0];
  const totalVoriFraction = Math.max(0, goldVori) + Math.max(0, goldAna) / 16 + Math.max(0, goldRotti) / 96;
  const totalGoldGrams = totalVoriFraction * BHORI_IN_GRAMS;
  const baseGoldPriceTk = Math.round(totalGoldGrams * selectedGold.pricePerGramTk);
  const prevBaseGoldPriceTk = Math.round(
    totalGoldGrams * (selectedGold.previousPricePerGramTk || selectedGold.pricePerGramTk)
  );
  const calcGoldDeltaTk = Math.abs(baseGoldPriceTk - prevBaseGoldPriceTk);
  const vatAndMakingTk = includeJewelryCharges ? Math.round(baseGoldPriceTk * 0.11) : 0; // 5% VAT + 6% Min Making Charge
  const finalGoldJewelryPriceTk = baseGoldPriceTk + vatAndMakingTk;

  const filteredCurrencies = currencies.filter((c) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      c.code.toLowerCase().includes(q) ||
      c.nameBn.toLowerCase().includes(q) ||
      c.countryBn.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-20 font-sans">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                <Clock className="h-3.5 w-3.5 text-amber-600" />
                <span>{hourlySessionBn}</span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                <Gift className="h-3.5 w-3.5 text-emerald-600" />
                <span>রেমিট্যান্সে +২.৫% সরকারি প্রণোদনা যুক্ত</span>
              </div>

              {/* Live Status Pill & Refresh Button */}
              <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-300 bg-sky-50 px-3 py-1 text-xs font-bold text-sky-900 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>{displayTime}</span>
                {nextHourlyUpdateBn && (
                  <span className="hidden md:inline text-[10px] text-sky-700 dark:text-sky-400">
                    • {nextHourlyUpdateBn}
                  </span>
                )}
                <button
                  type="button"
                  onClick={fetchLiveRates}
                  title="লাইভ রেট এখনই রিফ্রেশ করুন"
                  className={`ml-1 p-0.5 rounded-full hover:bg-sky-200/50 dark:hover:bg-sky-900 transition-transform cursor-pointer ${
                    isRefreshing ? "animate-spin" : ""
                  }`}
                >
                  <RefreshCw className="h-3 w-3 text-sky-700 dark:text-sky-300" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 via-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-600/20 shrink-0">
                <Coins className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2 flex-wrap">
                  <span>বাজুস স্বর্ণের লাইভ দাম ও প্রবাসী রেমিট্যান্স বিনিময় হাব</span>
                  <span className="text-xs bg-emerald-600 text-white px-2.5 py-0.5 rounded-full font-bold animate-pulse">
                    প্রতি ঘণ্টায় LIVE
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                  স্বর্ণ ও রেমিট্যান্সের আজকের লাইভ দর, আগের দর এবং কত টাকা বাড়লো বা কমলো তার ঘণ্টাভিত্তিক রিয়েল-টাইম আপডেট।
                </p>
              </div>
            </div>

            {/* Quick Cross-Navigation to Land, Zakat & Prize Bond */}
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="#gold"
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white px-3.5 py-2 text-xs font-black shadow-xs transition-all"
              >
                <span>🥇 স্বর্ণের লাইভ দর ও ক্যালকুলেটর</span>
              </a>
              <a
                href="#remittance"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 text-xs font-black shadow-xs transition-all"
              >
                <span>💱 প্রবাসী রেমিট্যান্স রেট</span>
              </a>
              <Link
                href="/gov-services?tab=smart_tools&tool=land"
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 text-emerald-900 dark:text-emerald-200 px-3.5 py-2 text-xs font-black transition-all"
              >
                <span>📐 জমির হিসাব</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ============================================================== */}
        {/* 1. BAJUS LIVE GOLD & SILVER RATES + EXACT PRICE CHANGE DELTA   */}
        {/* ============================================================== */}
        <section
          id="gold"
          className="rounded-3xl border-2 border-amber-300/90 dark:border-amber-800/80 bg-gradient-to-br from-amber-50/70 via-white to-amber-50/30 dark:from-amber-950/25 dark:via-zinc-900 dark:to-zinc-900 p-5 sm:p-8 shadow-md space-y-6 scroll-mt-20"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-amber-200/80 dark:border-zinc-800 pb-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 px-3 py-0.5 text-[11px] font-black text-amber-800 dark:text-amber-300">
                  <span>🥇 বাংলাদেশ জুয়েলার্স অ্যাসোসিয়েশন (BAJUS) ও আন্তর্জাতিক স্পট গোল্ড লাইভ</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-black text-emerald-800 dark:text-emerald-300">
                  <Activity className="h-3 w-3" />
                  <span>বিশ্ববাজারে স্পট গোল্ড: ${toBnDigit(goldSpotUsd.toFixed(2))}/আউন্স</span>
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
                আজকের স্বর্ণ ও রুপার লাইভ বাজারদর (কত টাকা বাড়লো / কমলো সহ)
              </h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                ১ ভরি = ১১.৬৬৪ গ্রাম (১৬ আনা বা ৯৬ রতি)। প্রতি ঘণ্টায় আন্তর্জাতিক বাজার ও বাজুস সমন্বয় অনুযায়ী স্বয়ংক্রিয় হালনাগাদ।
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
              <span className="rounded-xl bg-amber-100 dark:bg-amber-950/80 border border-amber-300 dark:border-amber-800 px-3 py-1.5 text-xs font-black text-amber-900 dark:text-amber-200">
                ⚖️ ১ ভরি = ১১.৬৬৪ গ্রাম
              </span>
              <button
                type="button"
                onClick={fetchLiveRates}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white px-3 py-1.5 text-xs font-black shadow-xs transition-all cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
                <span>লাইভ দর সিঙ্ক</span>
              </button>
            </div>
          </div>

          {/* 4 Gold Rate Cards with Exact Price Change (কত টাকা বাড়লো / কমলো) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {goldRates
              .filter((m) => m.metalType === "gold")
              .map((gold) => {
                const isSelected = selectedGoldId === gold.id;
                const isUp = gold.trend !== "down";
                const prevBhori =
                  gold.previousPricePerBhoriTk ||
                  gold.pricePerBhoriTk - (isUp ? gold.changeTkPerBhori : -gold.changeTkPerBhori);
                const changeBhori = Math.abs(gold.changeTkPerBhori || 0);
                const changeGram =
                  gold.changeTkPerGram || Math.max(1, Math.round(changeBhori / BHORI_IN_GRAMS));

                return (
                  <div
                    key={gold.id}
                    onClick={() => setSelectedGoldId(gold.id)}
                    className={`rounded-2xl p-4 border transition-all cursor-pointer space-y-3 ${
                      isSelected
                        ? "border-amber-500 bg-gradient-to-b from-amber-500/15 to-white dark:from-amber-950/60 dark:to-zinc-900 ring-2 ring-amber-500/40 shadow-md"
                        : "border-amber-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 hover:border-amber-400"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                          {gold.purityBadgeBn}
                        </span>
                        <h3 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white mt-1.5">
                          {gold.caratBn}
                        </h3>
                      </div>
                      <span className="text-lg">🥇</span>
                    </div>

                    {/* Current Live Price per Bhori */}
                    <div className="pt-1.5 border-t border-amber-100 dark:border-zinc-800">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-zinc-500">আজকের লাইভ দর (প্রতি ভরি)</span>
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                          ● LIVE
                        </span>
                      </div>
                      <p className="text-xl sm:text-2xl font-black font-mono text-amber-700 dark:text-amber-400 mt-0.5">
                        ৳ {gold.pricePerBhoriTk.toLocaleString("bn-BD")}
                      </p>
                    </div>

                    {/* Exact Price Change Badge: কত টাকা বাড়লো / কত টাকা কমলো */}
                    <div
                      className={`rounded-xl px-3 py-2 border flex items-center justify-between ${
                        isUp
                          ? "bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/70 text-emerald-800 dark:text-emerald-300"
                          : "bg-rose-50/90 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/70 text-rose-800 dark:text-rose-300"
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        {isUp ? (
                          <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0" />
                        )}
                        <div>
                          <span className="text-[11px] font-black block">
                            {isUp
                              ? `+৳ ${changeBhori.toLocaleString("bn-BD")} বাড়লো (ভরিতে)`
                              : `-৳ ${changeBhori.toLocaleString("bn-BD")} কমলো (ভরিতে)`}
                          </span>
                          <span className="text-[10px] opacity-85 block font-bold">
                            আগের দর ছিল: ৳ {prevBhori.toLocaleString("bn-BD")}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Per Gram Live Rate + Gram Delta */}
                    <div className="flex items-center justify-between text-xs bg-amber-50/80 dark:bg-zinc-800/70 px-3 py-1.5 rounded-xl">
                      <span className="text-zinc-600 dark:text-zinc-400 font-bold">প্রতি ১ গ্রাম:</span>
                      <div className="text-right">
                        <span className="font-mono font-black text-zinc-900 dark:text-white">
                          ৳ {gold.pricePerGramTk.toLocaleString("bn-BD")}
                        </span>
                        <span
                          className={`ml-1.5 text-[10px] font-black ${
                            isUp ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
                          }`}
                        >
                          ({isUp ? "+" : "-"}৳{changeGram.toLocaleString("bn-BD")})
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>

          {/* 2 Silver Rate Cards with Exact Price Change */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {goldRates
              .filter((m) => m.metalType === "silver")
              .map((silver) => {
                const isUp = silver.trend !== "down";
                const changeBhori = Math.abs(silver.changeTkPerBhori || 0);
                const prevBhori =
                  silver.previousPricePerBhoriTk ||
                  silver.pricePerBhoriTk - (isUp ? changeBhori : -changeBhori);
                return (
                  <div
                    key={silver.id}
                    onClick={() => setSelectedGoldId(silver.id)}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer hover:border-amber-400 transition-all"
                  >
                    <div>
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                        🥈 {silver.purityBadgeBn}
                      </span>
                      <h4 className="text-sm font-black text-zinc-900 dark:text-white mt-1">
                        {silver.caratBn}
                      </h4>
                      <p className="text-[11px] text-zinc-500">
                        প্রতি গ্রাম: ৳ {silver.pricePerGramTk.toLocaleString("bn-BD")} • আগের ভরি দর: ৳{" "}
                        {prevBhori.toLocaleString("bn-BD")}
                      </p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-lg font-black font-mono text-zinc-900 dark:text-white">
                        ৳ {silver.pricePerBhoriTk.toLocaleString("bn-BD")}{" "}
                        <span className="text-xs font-normal text-zinc-500">/ ভরি</span>
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-black px-2 py-0.5 rounded-md ${
                          changeBhori === 0
                            ? "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                            : isUp
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                            : "bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                        }`}
                      >
                        {changeBhori === 0
                          ? "অপরিবর্তিত"
                          : isUp
                          ? `▲ +৳ ${changeBhori.toLocaleString("bn-BD")} বাড়লো`
                          : `▼ -৳ ${changeBhori.toLocaleString("bn-BD")} কমলো`}
                      </span>
                    </div>
                  </div>
                );
              })}
          </div>

          {/* Interactive Vori - Ana - Rotti Gold & Jewelry Calculator */}
          <div className="rounded-2xl border border-amber-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-amber-600" />
                <h3 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white">
                  স্বর্ণের ভরি-আনা-রতি ও গহনার মজুরি লাইভ ক্যালকুলেটর
                </h3>
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-bold text-zinc-700 dark:text-zinc-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeJewelryCharges}
                  onChange={(e) => setIncludeJewelryCharges(e.target.checked)}
                  className="rounded border-amber-400 text-amber-600 focus:ring-amber-500 h-4 w-4"
                />
                <span>গহনার ৫% ভ্যাট ও ৬% ন্যূনতম মজুরি যুক্ত করুন</span>
              </label>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="col-span-2 sm:col-span-1 space-y-1">
                  <label className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400 block">
                    স্বর্ণের মান (ক্যারেট)
                  </label>
                  <select
                    value={selectedGoldId}
                    onChange={(e) => setSelectedGoldId(e.target.value)}
                    className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-2.5 text-xs font-bold text-zinc-900 dark:text-white"
                  >
                    {goldRates.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.caratBn}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400 block">
                    ভরি (Vori)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={goldVori}
                    onChange={(e) => setGoldVori(Math.max(0, Number(e.target.value)))}
                    className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-2.5 text-sm font-black font-mono text-zinc-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400 block">
                    আনা (০-১৫ আনা)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={15}
                    value={goldAna}
                    onChange={(e) => setGoldAna(Math.min(15, Math.max(0, Number(e.target.value))))}
                    className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-2.5 text-sm font-black font-mono text-zinc-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400 block">
                    রতি (০-৫ রতি)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={5}
                    value={goldRotti}
                    onChange={(e) => setGoldRotti(Math.min(5, Math.max(0, Number(e.target.value))))}
                    className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-2.5 text-sm font-black font-mono text-zinc-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 p-3.5 text-center space-y-0.5">
                  <span className="text-[10px] font-bold text-zinc-500 block">
                    খাঁটি স্বর্ণের মূল দাম ({totalGoldGrams.toFixed(2)} গ্রাম)
                  </span>
                  <p className="text-lg sm:text-xl font-black font-mono text-zinc-900 dark:text-white">
                    ৳ {baseGoldPriceTk.toLocaleString("bn-BD")}
                  </p>
                  <span
                    className={`text-[10px] font-bold block ${
                      selectedGold.trend !== "down" ? "text-emerald-600" : "text-rose-600"
                    }`}
                  >
                    আগের চেয়ে {selectedGold.trend !== "down" ? "+" : "-"}৳
                    {calcGoldDeltaTk.toLocaleString("bn-BD")}{" "}
                    {selectedGold.trend !== "down" ? "বেড়েছে" : "কমেছে"}
                  </span>
                </div>

                <div className="rounded-2xl bg-gradient-to-r from-amber-600 to-yellow-600 text-white p-3.5 text-center shadow-md shadow-amber-600/20 space-y-0.5">
                  <span className="text-[10px] font-bold text-amber-100 block">
                    {includeJewelryCharges ? "গহনার মোট আনুমানিক মূল্য" : "মোট স্বর্ণের মূল্য"}
                  </span>
                  <p className="text-xl sm:text-2xl font-black font-mono text-white">
                    ৳ {finalGoldJewelryPriceTk.toLocaleString("bn-BD")}
                  </p>
                  <span className="text-[10px] text-amber-100 block">
                    {includeJewelryCharges
                      ? `ভ্যাট+মজুরি: ৳${vatAndMakingTk.toLocaleString("bn-BD")} সহ`
                      : "বাজুস নির্ধারিত রেট"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 2. LIVE REMITTANCE HIGHLIGHT CARDS & INTERACTIVE CALCULATOR    */}
        {/* ============================================================== */}
        <section
          id="remittance"
          className="rounded-3xl border border-emerald-300/80 bg-linear-to-br from-emerald-50/60 via-white to-white p-6 sm:p-8 shadow-xs dark:border-emerald-900 dark:from-emerald-950/20 dark:via-zinc-900 dark:bg-zinc-900 space-y-6 scroll-mt-20"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-emerald-100 dark:border-zinc-800 pb-4">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-2.5 py-0.5 rounded-full">
                প্রতি ঘণ্টায় লাইভ রেমিট্যান্স রেট ও কনভার্টার
              </span>
              <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 mt-1">
                প্রবাসী রেমিট্যান্সের আজকের লাইভ দর (কত টাকা বাড়লো / কমলো সহ)
              </h2>
            </div>
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
              {hourlySessionBn} • +২.৫% সরকারি প্রণোদনা সহ
            </span>
          </div>

          {/* Top 4 Remittance Country Live Rate + Price Change Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {currencies.slice(0, 4).map((c) => {
              const isUp = c.trend === "up";
              const isDown = c.trend === "down";
              const delta = Math.abs(c.changeTk || 0);
              const prev =
                c.previousRemittanceRateTk ||
                Number((c.remittanceIncentiveRateTk - (isDown ? -delta : delta)).toFixed(2));
              return (
                <div
                  key={c.code}
                  onClick={() => setSelectedCurrencyCode(c.code)}
                  className={`rounded-2xl border p-4 cursor-pointer transition-all space-y-2 ${
                    selectedCurrencyCode === c.code
                      ? "border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 ring-2 ring-emerald-500/30"
                      : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-emerald-400"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-zinc-800 dark:text-zinc-100 flex items-center gap-1.5">
                      <span className="text-lg">{c.flagEmoji}</span>
                      <span>{c.nameBn} ({c.code})</span>
                    </span>
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                      +২.৫% সহ
                    </span>
                  </div>
                  <p className="text-2xl font-black font-mono text-emerald-700 dark:text-emerald-400">
                    ৳ {toBnDigit(c.remittanceIncentiveRateTk.toFixed(2))}
                  </p>
                  <div className="flex items-center justify-between text-[11px] pt-1 border-t border-zinc-100 dark:border-zinc-800">
                    <span
                      className={`font-black inline-flex items-center gap-1 ${
                        isDown
                          ? "text-rose-600 dark:text-rose-400"
                          : "text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      {isDown
                        ? `▼ -৳${toBnDigit(delta.toFixed(2))} কমলো`
                        : `▲ +৳${toBnDigit(delta.toFixed(2))} বাড়লো`}
                    </span>
                    <span className="text-zinc-500 font-medium">
                      আগের দর: ৳{toBnDigit(prev.toFixed(2))}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-center">
            {/* Amount input */}
            <div className="md:col-span-3 space-y-1.5">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
                বৈদেশিক মুদ্রার পরিমাণ:
              </label>
              <input
                type="number"
                value={calcAmount}
                onChange={(e) => setCalcAmount(Math.max(1, Number(e.target.value)))}
                className="w-full rounded-2xl border border-zinc-300 bg-white p-3 text-lg font-black text-zinc-900 shadow-xs dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 font-mono"
              />
            </div>

            {/* Currency selector */}
            <div className="md:col-span-4 space-y-1.5">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
                মুদ্রা নির্বাচন করুন:
              </label>
              <select
                value={selectedCurrencyCode}
                onChange={(e) => setSelectedCurrencyCode(e.target.value)}
                className="w-full rounded-2xl border border-zinc-300 bg-white p-3 text-sm font-bold text-zinc-900 shadow-xs dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
              >
                {currencies.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flagEmoji} {c.code} — {c.nameBn} ({c.countryBn}) • ৳{c.remittanceIncentiveRateTk.toFixed(2)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Result Big Display */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-emerald-100 dark:border-zinc-800">
            <div className="rounded-2xl border border-emerald-300 bg-emerald-600 text-white p-5 text-center shadow-md shadow-emerald-600/20 space-y-1">
              <span className="text-[11px] font-bold text-emerald-100 block">
                ব্যাংকিং চ্যানেলে রেমিট্যান্স (২.৫% প্রণোদনা সহ)
              </span>
              <p className="text-3xl font-black text-white font-mono">
                {Number(convertedTk).toLocaleString("en-IN")} ৳
              </p>
              <span className="text-xs font-black text-amber-200 block">
                প্রতি ১ {selectedCurrency.code} = ৳{selectedCurrency.remittanceIncentiveRateTk.toFixed(2)} (
                {selectedCurrency.trend === "down" ? "▼ কমলো" : "▲ বাড়লো"} ৳{convertedDeltaTk} মোট পার্থক্য)
              </span>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5 text-center dark:border-zinc-800 dark:bg-zinc-850 space-y-1">
              <span className="text-[11px] font-bold text-zinc-500 block">
                খোলা বাজার / কার্ব মার্কেট নগদ ক্যাশ দর
              </span>
              <p className="text-3xl font-black text-zinc-900 dark:text-zinc-100 font-mono">
                {Number(convertedCashTk).toLocaleString("en-IN")} ৳
              </p>
              <span className="text-[10px] text-zinc-400">
                প্রতি ১ {selectedCurrency.code} = {selectedCurrency.kerbMarketCashTk.toFixed(2)} টাকা
              </span>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 3. COMPREHENSIVE CURRENCY RATES TABLE WITH EXACT DELTA         */}
        {/* ============================================================== */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div>
              <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Globe className="h-5 w-5 text-emerald-600" />
                <span>বৈদেশিক মুদ্রা ও রেমিট্যান্সের ঘণ্টাভিত্তিক লাইভ বিনিময় হার তালিকা</span>
              </h3>
              <p className="text-xs text-zinc-500">
                প্রতিটি মুদ্রার আজকের রেমিট্যান্স রেট, আগের রেট এবং কত টাকা বাড়লো বা কমলো তা সরাসরি দেখুন।
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="মুদ্রা বা দেশ খুঁজুন..."
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-1.5 pl-8 pr-3 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden"
              />
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-50 dark:bg-zinc-800/60 font-black text-zinc-700 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800">
                <tr>
                  <th className="py-3 px-4">মুদ্রা ও দেশ</th>
                  <th className="py-3 px-4">ব্যাংক ক্রয় / বিক্রয়</th>
                  <th className="py-3 px-4">রেমিট্যান্স লাইভ রেট (+২.৫%)</th>
                  <th className="py-3 px-4">আগের দর</th>
                  <th className="py-3 px-4">কত বাড়লো / কমলো</th>
                  <th className="py-3 px-4">খোলা বাজার (কার্ব)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {filteredCurrencies.map((c) => {
                  const isDown = c.trend === "down";
                  const delta = Math.abs(c.changeTk || 0);
                  const prevRate =
                    c.previousRemittanceRateTk ||
                    Number((c.remittanceIncentiveRateTk - (isDown ? -delta : delta)).toFixed(2));
                  return (
                    <tr key={c.code} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30">
                      <td className="py-3 px-4 font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                        <span className="text-lg">{c.flagEmoji}</span>
                        <div>
                          <span>{c.code}</span>
                          <span className="text-[10px] text-zinc-400 block font-normal">
                            {c.nameBn} ({c.countryBn})
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-zinc-700 dark:text-zinc-300">
                        {c.bankBuyingTk.toFixed(2)} / {c.bankSellingTk.toFixed(2)} ৳
                      </td>
                      <td className="py-3 px-4 font-mono font-black text-emerald-600 dark:text-emerald-400 text-sm">
                        {c.remittanceIncentiveRateTk.toFixed(2)} ৳
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-zinc-500 dark:text-zinc-400">
                        {prevRate.toFixed(2)} ৳
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-black font-mono ${
                            isDown
                              ? "bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800"
                              : "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800"
                          }`}
                        >
                          {isDown
                            ? `▼ -৳${toBnDigit(delta.toFixed(2))} কমলো`
                            : `▲ +৳${toBnDigit(delta.toFixed(2))} বাড়লো`}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-amber-600 dark:text-amber-400">
                        {c.kerbMarketCashTk.toFixed(2)} ৳
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
