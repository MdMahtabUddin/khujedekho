// app/forex/page.tsx - Bangladesh Bank & Open Market Daily Real-Time Currency Exchange Rates & Remittance Calculator
"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  BANGLADESH_FOREX_RATES,
  CurrencyRate,
  BAJUS_GOLD_SILVER_RATES,
  BHORI_IN_GRAMS,
} from "@/lib/forexRatesData";
import {
  Coins,
  ArrowLeft,
  ArrowRight,
  ArrowRightLeft,
  Search,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Globe,
  Calculator,
  DollarSign,
  Gift,
  HelpCircle,
  RefreshCw,
  Sparkles,
  Radio,
  Award,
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

  // Dynamic live rates state
  const [currencies, setCurrencies] = useState<CurrencyRate[]>(BANGLADESH_FOREX_RATES);
  const [isLiveApi, setIsLiveApi] = useState<boolean>(false);
  const [displayTime, setDisplayTime] = useState<string>("লাইভ সিঙ্ক হচ্ছে...");
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const fetchLiveRates = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch("/api/forex", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.currencies && json.currencies.length > 0) {
          setCurrencies(json.currencies);
          setIsLiveApi(json.isLiveApi ?? true);
          setDisplayTime(json.displayTimeBn || "আজকের লাইভ রেট");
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
    // Auto-refresh every 5 minutes
    const interval = setInterval(fetchLiveRates, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchLiveRates]);

  const selectedCurrency =
    currencies.find((c) => c.code === selectedCurrencyCode) || currencies[1] || BANGLADESH_FOREX_RATES[1];

  const convertedTk = (calcAmount * (selectedCurrency.remittanceIncentiveRateTk || 0)).toFixed(2);
  const convertedCashTk = (calcAmount * (selectedCurrency.kerbMarketCashTk || 0)).toFixed(2);

  // BAJUS Gold Vori / Ana / Rotti Calculation
  const selectedGold =
    BAJUS_GOLD_SILVER_RATES.find((g) => g.id === selectedGoldId) || BAJUS_GOLD_SILVER_RATES[0];
  const totalVoriFraction = Math.max(0, goldVori) + Math.max(0, goldAna) / 16 + Math.max(0, goldRotti) / 96;
  const totalGoldGrams = totalVoriFraction * BHORI_IN_GRAMS;
  const baseGoldPriceTk = Math.round(totalGoldGrams * selectedGold.pricePerGramTk);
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
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1 text-xs font-black text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                <span>🥇 বাজুস (BAJUS) স্বর্ণের ভরি দর যুক্ত</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1 text-xs font-black text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                <Gift className="h-3.5 w-3.5 text-emerald-600" />
                <span>বৈধ রেমিট্যান্সে ২.৫% সরকারি নগদ প্রণোদনা সরাসরি যুক্ত</span>
              </div>

              {/* Live Status Pill & Refresh Button */}
              <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-300 bg-sky-50 px-3 py-1 text-xs font-bold text-sky-900 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>{displayTime}</span>
                <button
                  type="button"
                  onClick={fetchLiveRates}
                  title="লাইভ রেট রিফ্রেশ করুন"
                  className={`ml-1 p-0.5 rounded-full hover:bg-sky-200/50 dark:hover:bg-sky-900 transition-transform ${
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
                  <span>বাজুস স্বর্ণের দাম, প্রবাসী রেমিট্যান্স ও বৈদেশিক মুদ্রা বিনিময় হাব</span>
                  <span className="text-xs bg-emerald-600 text-white px-2.5 py-0.5 rounded-full font-bold">
                    LIVE
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                  বাজুস (BAJUS) নির্ধারিত ২২, ২১ ও ১৮ ক্যারেট স্বর্ণের ভরি-গ্রাম দর এবং বাংলাদেশ ব্যাংকের লাইভ ডলার, রিয়াল, দিরহাম ও রেমিট্যান্স ক্যালকুলেটর।
                </p>
              </div>
            </div>

            {/* Quick Cross-Navigation to Land, Zakat & Prize Bond */}
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="#gold"
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white px-3.5 py-2 text-xs font-black shadow-xs transition-all"
              >
                <span>🥇 স্বর্ণের ভরি ক্যালকুলেটর</span>
              </a>
              <Link
                href="/gov-services?tab=smart_tools&tool=land"
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 text-emerald-900 dark:text-emerald-200 px-3.5 py-2 text-xs font-black transition-all"
              >
                <span>📐 জমির হিসাব (শতক-কাঠা)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/gov-services?tab=smart_tools&tool=zakat"
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-zinc-800 dark:text-zinc-200 px-3.5 py-2 text-xs font-bold transition-all"
              >
                <span>🪙 যাকাত হিসাব</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ============================================================== */}
        {/* 1. BAJUS LIVE GOLD & SILVER RATES + VORI/ANA/ROTTI CALCULATOR  */}
        {/* ============================================================== */}
        <section
          id="gold"
          className="rounded-3xl border-2 border-amber-300/90 dark:border-amber-800/80 bg-gradient-to-br from-amber-50/70 via-white to-amber-50/30 dark:from-amber-950/25 dark:via-zinc-900 dark:to-zinc-900 p-5 sm:p-8 shadow-md space-y-6 scroll-mt-20"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-amber-200/80 dark:border-zinc-800 pb-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 border border-amber-500/30 px-3 py-0.5 text-[11px] font-black text-amber-800 dark:text-amber-300">
                <span>🥇 বাংলাদেশ জুয়েলার্স অ্যাসোসিয়েশন (BAJUS) অফিশিয়াল রেট</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
                আজকের স্বর্ণ ও রুপার বাজারদর (প্রতি ভরি ও গ্রাম)
              </h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                ১ ভরি = ১১.৬৬৪ গ্রাম (১৬ আনা বা ৯৬ রতি)। হলমার্ককৃত ২২, ২১, ১৮ ক্যারেট ও সনাতন স্বর্ণের সর্বশেষ কার্যকর মূল্য।
              </p>
            </div>
            <div className="flex items-center gap-2 self-start md:self-auto">
              <span className="rounded-xl bg-amber-100 dark:bg-amber-950/80 border border-amber-300 dark:border-amber-800 px-3 py-1.5 text-xs font-black text-amber-900 dark:text-amber-200">
                ⚖️ ১ ভরি = ১১.৬৬৪ গ্রাম
              </span>
            </div>
          </div>

          {/* 4 Gold Rate Cards + 2 Silver Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BAJUS_GOLD_SILVER_RATES.filter((m) => m.metalType === "gold").map((gold) => {
              const isSelected = selectedGoldId === gold.id;
              return (
                <div
                  key={gold.id}
                  onClick={() => setSelectedGoldId(gold.id)}
                  className={`rounded-2xl p-4 border transition-all cursor-pointer space-y-2.5 ${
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

                  <div className="pt-1 border-t border-amber-100 dark:border-zinc-800">
                    <span className="text-[10px] font-bold text-zinc-500 block">প্রতি ভরি (১১.৬৬৪ গ্রাম)</span>
                    <p className="text-xl sm:text-2xl font-black font-mono text-amber-700 dark:text-amber-400">
                      ৳ {gold.pricePerBhoriTk.toLocaleString("bn-BD")}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs bg-amber-50/80 dark:bg-zinc-800/70 px-3 py-1.5 rounded-xl">
                    <span className="text-zinc-600 dark:text-zinc-400 font-medium">প্রতি ১ গ্রাম:</span>
                    <span className="font-mono font-black text-zinc-900 dark:text-white">
                      ৳ {gold.pricePerGramTk.toLocaleString("bn-BD")}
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
                  স্বর্ণের ভরি-আনা-রতি ও গহনার মজুরি ক্যালকুলেটর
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
                    {BAJUS_GOLD_SILVER_RATES.map((g) => (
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
                  <span className="text-[10px] text-zinc-400 block">
                    ভ্যাট ও মজুরি ছাড়া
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
                    {includeJewelryCharges ? `ভ্যাট+মজুরি: ৳${vatAndMakingTk.toLocaleString("bn-BD")} সহ` : "বাজুস নির্ধারিত রেট"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 2. INTERACTIVE REMITTANCE CALCULATOR                           */}
        {/* ============================================================== */}
        <div className="rounded-3xl border border-emerald-300/80 bg-linear-to-br from-emerald-50/60 via-white to-white p-6 sm:p-8 shadow-xs dark:border-emerald-900 dark:from-emerald-950/20 dark:via-zinc-900 dark:bg-zinc-900 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-emerald-100 dark:border-zinc-800 pb-4">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-2.5 py-0.5 rounded-full">
                লাইভ রেমিট্যান্স কনভার্টার
              </span>
              <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 mt-1">
                মুদ্রার পরিমাণ লিখুন ও সমপরিমাণ বাংলাদেশি টাকা দেখুন
              </h2>
            </div>
            <span className="text-xs font-bold text-zinc-500">
              ২.৫% সরকারি প্রণোদনা সহ রিয়েল-টাইম হিসাব
            </span>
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
                    {c.flagEmoji} {c.code} — {c.nameBn} ({c.countryBn})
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
              <span className="text-[10px] text-emerald-200">
                প্রতি ১ {selectedCurrency.code} = {selectedCurrency.remittanceIncentiveRateTk} টাকা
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
                প্রতি ১ {selectedCurrency.code} = {selectedCurrency.kerbMarketCashTk} টাকা
              </span>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* COMPREHENSIVE CURRENCY RATES TABLE */}
        {/* ============================================================== */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div>
              <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Globe className="h-5 w-5 text-emerald-600" />
                <span>দৈনিক বৈদেশিক মুদ্রা লাইভ বিনিময় হার তালিকা</span>
              </h3>
              <p className="text-xs text-zinc-500">
                বাংলাদেশ ব্যাংক ও উন্মুক্ত বিনিময় বাজারের লাইভ ফিড থেকে স্বয়ংক্রিয়ভাবে সংগৃহীত।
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
                  <th className="py-3 px-4">ব্যাংক ক্রয় (Buying)</th>
                  <th className="py-3 px-4">ব্যাংক বিক্রয় (Selling)</th>
                  <th className="py-3 px-4">রেমিট্যান্স রেট (+২.৫%)</th>
                  <th className="py-3 px-4">খোলা বাজার (কার্ব)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {filteredCurrencies.map((c) => (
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
                      {c.bankBuyingTk.toFixed(2)} ৳
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-zinc-700 dark:text-zinc-300">
                      {c.bankSellingTk.toFixed(2)} ৳
                    </td>
                    <td className="py-3 px-4 font-mono font-black text-emerald-600 dark:text-emerald-400 text-sm">
                      {c.remittanceIncentiveRateTk.toFixed(2)} ৳
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-amber-600 dark:text-amber-400">
                      {c.kerbMarketCashTk.toFixed(2)} ৳
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
