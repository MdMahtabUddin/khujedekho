// app/forex/page.tsx - Modern International Standard Live Forex & Remittance Exchange Hub
"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { BANGLADESH_FOREX_RATES, CurrencyRate } from "@/lib/forexRatesData";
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
  ShieldCheck,
  Building,
  CheckCircle2,
  Sparkles,
  Award,
  CreditCard,
  Send,
  HelpCircle,
  Copy,
  Check,
} from "lucide-react";

export default function ForexRatesPage() {
  const { lang } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [calcAmount, setCalcAmount] = useState<number>(1000);
  const [selectedCurrencyCode, setSelectedCurrencyCode] = useState<string>("USD");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Dynamic live rates state (synced hourly + every 60s from /api/forex)
  const [currencies, setCurrencies] = useState<CurrencyRate[]>(BANGLADESH_FOREX_RATES);
  const [displayTime, setDisplayTime] = useState<string>("লাইভ সিঙ্ক হচ্ছে...");
  const [hourlySessionBn, setHourlySessionBn] = useState<string>("প্রতি ঘণ্টায় লাইভ অটো-আপডেট");
  const [nextHourlyUpdateBn, setNextHourlyUpdateBn] = useState<string>("");
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const fetchLiveRates = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch(`/api/forex?t=${Date.now()}`, { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          if (Array.isArray(json.currencies) && json.currencies.length > 0) {
            setCurrencies(json.currencies);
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
    const interval = setInterval(fetchLiveRates, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchLiveRates]);

  const selectedCurrency = useMemo(() => {
    return (
      currencies.find((c) => c.code === selectedCurrencyCode) ||
      currencies[0] ||
      BANGLADESH_FOREX_RATES[0]
    );
  }, [currencies, selectedCurrencyCode]);

  // Conversion calculations
  const incentiveRate = selectedCurrency.remittanceIncentiveRateTk || 0;
  const prevIncentiveRate = selectedCurrency.previousRemittanceRateTk || incentiveRate;
  const convertedTk = Math.round(calcAmount * incentiveRate);
  const convertedPrevTk = Math.round(calcAmount * prevIncentiveRate);
  const convertedDeltaTk = Math.abs(convertedTk - convertedPrevTk);
  const convertedCashTk = Math.round(calcAmount * (selectedCurrency.kerbMarketCashTk || 0));
  const convertedBankBuyTk = Math.round(calcAmount * (selectedCurrency.bankBuyingTk || 0));

  const filteredCurrencies = useMemo(() => {
    if (!searchQuery.trim()) return currencies;
    const q = searchQuery.toLowerCase().trim();
    return currencies.filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        c.nameBn.toLowerCase().includes(q) ||
        c.countryBn.toLowerCase().includes(q)
    );
  }, [currencies, searchQuery]);

  const popularCurrencies = useMemo(() => {
    return currencies.filter((c) => c.popularCountry);
  }, [currencies]);

  const handleCopyRate = (currency: CurrencyRate) => {
    const text = `${currency.flagEmoji} ${currency.code} (${currency.nameBn}):\nরেমিট্যান্স (+২.৫% প্রণোদনা): ৳${currency.remittanceIncentiveRateTk}\nখোলাবাজার ক্যাশ (আনুমানিক স্প্রেডভিত্তিক হিসাব): ৳${currency.kerbMarketCashTk}\nব্যাংক ক্রয় (আনুমানিক): ৳${currency.bankBuyingTk} | ব্যাংক বিক্রয় (আনুমানিক): ৳${currency.bankSellingTk}\nখুঁজে দেখুন বাংলাদেশ: https://khujedekho.xyz/forex`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedCode(currency.code);
      setTimeout(() => setCopiedCode(null), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50/70 dark:bg-zinc-950 pb-20 font-sans">
      {/* ========================================================================= */}
      {/* 1. TOP HEADER & TELEMETRY STRIP                                          */}
      {/* ========================================================================= */}
      <div className="border-b border-zinc-200/90 bg-white/95 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/95 sticky top-16 z-30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-600 hover:text-emerald-700 dark:text-zinc-400 dark:hover:text-emerald-400 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>মূল পাতায় ফিরুন</span>
              </Link>
              <span className="text-zinc-300 dark:text-zinc-700">|</span>
              <div className="flex items-center gap-1.5 text-xs font-black text-emerald-800 dark:text-emerald-300">
                <Globe className="h-4 w-4 text-emerald-600 animate-spin-slow" />
                <span>আন্তর্জাতিক বৈদেশিক মুদ্রা ও রেমিট্যান্স রেট</span>
              </div>
            </div>

            {/* Quick Switch to Dedicated Gold Page + Live Status */}
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/gold"
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 px-3.5 py-1.5 text-xs font-black dark:border-amber-700/80 dark:bg-amber-950/60 dark:text-amber-200 transition-all shadow-2xs hover:shadow-xs group"
                title="বাজুস অনুমোদিত লাইভ স্বর্ণ ও রূপার দর দেখুন"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-600 animate-pulse" />
                <span>স্বর্ণের লাইভ দর দেখতে চান? <strong>/gold পেজে যান</strong></span>
                <ArrowRight className="h-3.5 w-3.5 text-amber-600 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <button
                type="button"
                onClick={fetchLiveRates}
                disabled={isRefreshing}
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 text-xs font-black transition-all shadow-xs active:scale-95 cursor-pointer disabled:opacity-60"
              >
                <RefreshCw className={`h-3 w-3 ${isRefreshing ? "animate-spin" : ""}`} />
                <span>{isRefreshing ? "হালনাগাদ হচ্ছে..." : "রেট হালনাগাদ"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* ========================================================================= */}
        {/* 2. HERO COMMAND BANNER                                                    */}
        {/* ========================================================================= */}
        <div className="rounded-3xl border border-emerald-500/30 hover:border-emerald-500/50 bg-gradient-to-br from-emerald-950 via-teal-950 to-zinc-950 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden transition-all duration-500">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 via-teal-300 to-transparent animate-beam-shimmer pointer-events-none" />
          <div className="absolute top-0 right-0 -mt-10 -mr-10 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none animate-aurora-glow" />
          <div className="absolute bottom-0 left-1/4 -mb-10 h-64 w-64 rounded-full bg-teal-500/15 blur-3xl pointer-events-none animate-pulse-subtle" />
          
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-1 text-[11px] font-black text-emerald-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>EXCHANGE RATES</span>
                </span>
                <span className="rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-1 text-[11px] font-bold text-amber-200">
                  {hourlySessionBn}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-snug">
                বৈদেশিক মুদ্রা ও প্রবাসী রেমিট্যান্স রেট
              </h1>

              <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                প্রবাসী আয়ে সরকার কর্তৃক ঘোষিত <strong>+২.৫% নগদ প্রণোদনাযুক্ত</strong> রেমিট্যান্স রেটের হিসাব। ব্যাংক ক্রয়-বিক্রয় ও খোলাবাজার (কার্ব) রেট এখানে <strong>আনুমানিক স্প্রেডভিত্তিক হিসাব</strong> — কোনো ব্যাংক বা মানি এক্সচেঞ্জের প্রকৃত রিয়েল-টাইম রেট নয়; লেনদেনের আগে সংশ্লিষ্ট প্রতিষ্ঠানে যাচাই করুন।
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                <div className="flex items-center gap-1.5 text-emerald-200">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>মিড-রেট থেকে আনুমানিক স্প্রেডভিত্তিক হিসাব</span>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-200">
                  <Gift className="h-4 w-4 text-amber-300" />
                  <span>২.৫% ক্যাশ ইনসেনটিভ সরাসরি ব্যাংক অ্যাকাউন্টে</span>
                </div>
                {nextHourlyUpdateBn && (
                  <div className="text-[11px] font-mono text-zinc-300">
                    🕒 পরবর্তী সিঙ্ক: {nextHourlyUpdateBn}
                  </div>
                )}
              </div>
            </div>

            {/* Live Quick Hero Currency Ticker Highlight */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 shrink-0 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5">
              {["USD", "SAR", "AED", "MYR", "EUR", "GBP"].map((code) => {
                const c = currencies.find((item) => item.code === code) || currencies[0];
                if (!c) return null;
                const isUp = c.trend === "up";
                const isDown = c.trend === "down";
                const deltaSign = isDown ? "-" : isUp ? "+" : "";
                const deltaVal = toBnDigit((c.changeTk || 0).toFixed(2));
                return (
                  <div
                    key={c.code}
                    className="p-2.5 rounded-xl bg-black/20 border border-white/10 text-center space-y-0.5"
                  >
                    <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-zinc-300">
                      <span>{c.flagEmoji}</span>
                      <span>{c.code}</span>
                    </div>
                    <div className="text-base font-black font-mono text-white">
                      ৳{toBnDigit((c.remittanceIncentiveRateTk || 0).toFixed(2))}
                    </div>
                    <div
                      className={`text-[10px] font-black ${
                        isDown ? "text-rose-400" : isUp ? "text-emerald-400" : "text-zinc-300"
                      }`}
                    >
                      {isUp || isDown ? `${deltaSign}৳${deltaVal}` : "স্থিতিশীল"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. INTERACTIVE REMITTANCE CALCULATOR                                     */}
        {/* ========================================================================= */}
        <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Calculator className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white">
                  প্রবাসী রেমিট্যান্স ক্যালকুলেটর (প্রণোদনা + আনুমানিক ব্যাংক/কার্ব হিসাব)
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  বৈদেশিক মুদ্রার পরিমাণ লিখুন এবং ২.৫% সরকারি প্রণোদনা যুক্ত হলে কত টাকা পাবেন তা নিমেষেই হিসাব করুন।
                </p>
              </div>
            </div>

            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800 shrink-0">
              ✓ ২.৫% বোনাস স্বয়ংক্রিয় যুক্ত
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Input Controls (Left: 6 Cols) */}
            <div className="lg:col-span-6 space-y-4">
              <div>
                <label className="block text-xs font-black text-zinc-700 dark:text-zinc-300 mb-1.5">
                  বৈদেশিক মুদ্রার ধরন নির্বাচন করুন:
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {popularCurrencies.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => setSelectedCurrencyCode(c.code)}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        selectedCurrencyCode === c.code
                          ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                          : "bg-zinc-50 dark:bg-zinc-800/80 border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-emerald-500"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-black">
                        <span>{c.flagEmoji}</span>
                        <span>{c.code}</span>
                      </div>
                      <div
                        className={`text-[10px] truncate mt-0.5 ${
                          selectedCurrencyCode === c.code ? "text-emerald-100" : "text-zinc-500"
                        }`}
                      >
                        {c.nameBn}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-zinc-700 dark:text-zinc-300 mb-1.5">
                  মুদ্রার পরিমাণ লিখুন ({selectedCurrency.code}):
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min={1}
                    value={calcAmount}
                    onChange={(e) => setCalcAmount(Math.max(1, Number(e.target.value) || 0))}
                    className="w-full pl-4 pr-16 py-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-lg font-black font-mono text-zinc-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 font-mono font-black text-xs text-zinc-500">
                    {selectedCurrency.code}
                  </span>
                </div>
              </div>

              {/* Quick Amount Suggestion Pills */}
              <div className="flex items-center gap-2 flex-wrap text-xs">
                <span className="text-zinc-400 font-bold">দ্রুত হিসাব:</span>
                {[500, 1000, 2000, 5000, 10000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setCalcAmount(amt)}
                    className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-emerald-100 dark:hover:bg-emerald-950 font-mono font-bold text-zinc-700 dark:text-zinc-300 transition-colors"
                  >
                    {amt.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            {/* Calculated Output Card (Right: 6 Cols) */}
            <div className="lg:col-span-6 rounded-3xl bg-gradient-to-br from-emerald-50 via-teal-50 to-white dark:from-zinc-850 dark:via-zinc-850 dark:to-zinc-900 border-2 border-emerald-400/60 dark:border-emerald-700/60 p-6 space-y-5">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full">
                  রেমিট্যান্স প্রদেয় অর্থ (ব্যাংকিং চ্যানেল)
                </span>
                <div className="text-3xl sm:text-4xl font-black font-mono text-emerald-700 dark:text-emerald-400 mt-2">
                  ৳ {toBnDigit(convertedTk.toLocaleString("en-IN"))} <span className="text-sm font-bold text-zinc-500">টাকা</span>
                </div>
                <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 flex items-center gap-2 flex-wrap">
                  <span>প্রতি ১ {selectedCurrency.code} = ৳{toBnDigit(selectedCurrency.remittanceIncentiveRateTk)} টাকা</span>
                  {selectedCurrency.changeLabelBn && (
                    <span
                      className={`font-black px-2 py-0.2 rounded-md text-[10px] ${
                        selectedCurrency.trend === "up"
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                          : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                      }`}
                    >
                      {selectedCurrency.changeLabelBn}
                    </span>
                  )}
                </div>
              </div>

              {/* Comparison Breakdown Grid */}
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-emerald-200/60 dark:border-zinc-700 text-xs">
                <div className="p-3 rounded-2xl bg-white dark:bg-zinc-800 border border-emerald-100 dark:border-zinc-700 space-y-1">
                  <span className="text-zinc-500 font-bold block text-[11px]">খোলাবাজার (কার্ব) — আনুমানিক স্প্রেডভিত্তিক হিসাব:</span>
                  <div className="font-mono font-black text-sm text-zinc-900 dark:text-white">
                    ৳{toBnDigit(convertedCashTk.toLocaleString("en-IN"))}
                  </div>
                  <span className="text-[10px] text-zinc-400 block">
                    প্রতি ইউনিট ৳{selectedCurrency.kerbMarketCashTk}
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-white dark:bg-zinc-800 border border-emerald-100 dark:border-zinc-700 space-y-1">
                  <span className="text-zinc-500 font-bold block text-[11px]">ব্যাংক ক্রয় — আনুমানিক স্প্রেডভিত্তিক হিসাব:</span>
                  <div className="font-mono font-black text-sm text-zinc-900 dark:text-white">
                    ৳{toBnDigit(convertedBankBuyTk.toLocaleString("en-IN"))}
                  </div>
                  <span className="text-[10px] text-zinc-400 block">
                    প্রতি ইউনিট ৳{selectedCurrency.bankBuyingTk}
                  </span>
                </div>
              </div>

              <div className="text-[11px] text-zinc-500 dark:text-zinc-400 bg-white/70 dark:bg-zinc-800/50 p-2.5 rounded-xl border border-zinc-200/60 dark:border-zinc-700">
                💡 বৈধ ব্যাংকিং চ্যানেলে রেমিট্যান্স পাঠালে বাংলাদেশ ব্যাংক সরাসরি প্রতি ১০০ টাকায় <strong>২.৫০ টাকা নগদ প্রণোদনা</strong> প্রদান করে।
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. LIVE ALL CURRENCIES RATES GRID & TABLE                                 */}
        {/* ========================================================================= */}
        <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
                <Coins className="h-5 w-5 text-emerald-600" />
                <span>সকল প্রধান বৈদেশিক মুদ্রার বিনিময় হার</span>
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                ব্যাংক ক্রয়-বিক্রয় ও খোলাবাজারের সংখ্যাগুলো মিড-রেট থেকে আনুমানিক স্প্রেডভিত্তিক হিসাব; প্রকৃত রেট ব্যাংক/মানি এক্সচেঞ্জভেদে ভিন্ন হয়।
              </p>
            </div>

            {/* Currency Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="মুদ্রা বা দেশের নাম খুঁজুন..."
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:border-emerald-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-zinc-600"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Currency Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCurrencies.map((currency) => (
              <div
                key={currency.code}
                className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-850/50 p-4 sm:p-5 flex flex-col justify-between gap-3 hover:border-emerald-500/50 hover:shadow-md transition-all group"
              >
                <div className="space-y-3">
                  {/* Top: Flag + Code + Country + Copy */}
                  <div className="flex items-center justify-between gap-2 border-b border-zinc-200/60 dark:border-zinc-700/60 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">{currency.flagEmoji}</span>
                      <div>
                        <div className="font-black text-sm text-zinc-900 dark:text-white flex items-center gap-1.5">
                          <span>{currency.code}</span>
                          <span className="text-xs font-semibold text-zinc-500">• {currency.nameBn}</span>
                        </div>
                        <span className="text-[11px] text-zinc-400 font-medium">{currency.countryBn}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyRate(currency)}
                      title="রেট কপি করুন"
                      className="p-1.5 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-emerald-600 transition-colors cursor-pointer"
                    >
                      {copiedCode === currency.code ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Main Highlight: Remittance Rate with Incentive */}
                  <div className="p-3 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-900/60 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-black uppercase text-emerald-800 dark:text-emerald-300 block">
                        রেমিট্যান্স (+২.৫% প্রণোদনা)
                      </span>
                      <div className="text-xl font-black font-mono text-emerald-950 dark:text-emerald-100">
                        ৳{toBnDigit(currency.remittanceIncentiveRateTk)}
                      </div>
                    </div>

                    {currency.changeLabelBn && (
                      <span
                        className={`inline-flex items-center gap-0.5 px-2 py-1 rounded-md text-[10px] font-black ${
                          currency.trend === "up"
                            ? "bg-emerald-200/80 text-emerald-900 dark:bg-emerald-900 dark:text-emerald-200"
                            : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                        }`}
                      >
                        {currency.trend === "up" ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        <span>{currency.changeLabelBn}</span>
                      </span>
                    )}
                  </div>

                  {/* Bank Buying, Selling & Kerb Cash Grid */}
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="p-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/70 dark:border-zinc-700/70">
                      <span className="text-[10px] text-zinc-400 block font-bold">খোলাবাজার (আনুমানিক)</span>
                      <span className="font-mono font-black text-zinc-800 dark:text-zinc-200 text-xs">
                        ৳{toBnDigit(currency.kerbMarketCashTk)}
                      </span>
                    </div>

                    <div className="p-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/70 dark:border-zinc-700/70">
                      <span className="text-[10px] text-zinc-400 block font-bold">ব্যাংক ক্রয় (আনুমানিক)</span>
                      <span className="font-mono font-bold text-zinc-700 dark:text-zinc-300 text-xs">
                        ৳{toBnDigit(currency.bankBuyingTk)}
                      </span>
                    </div>

                    <div className="p-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/70 dark:border-zinc-700/70">
                      <span className="text-[10px] text-zinc-400 block font-bold">ব্যাংক বিক্রয় (আনুমানিক)</span>
                      <span className="font-mono font-bold text-zinc-700 dark:text-zinc-300 text-xs">
                        ৳{toBnDigit(currency.bankSellingTk)}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedCurrencyCode(currency.code);
                    window.scrollTo({ top: 380, behavior: "smooth" });
                  }}
                  className="w-full text-center py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-emerald-600 hover:text-white text-zinc-700 dark:text-zinc-300 font-bold text-xs transition-colors cursor-pointer"
                >
                  এই মুদ্রার রেমিট্যান্স হিসাব করুন ➔
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 5. REMITTANCE SENDING GUIDELINES & CIP BENEFITS                          */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 flex items-center justify-center font-black">
                ১
              </div>
              <h3 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white">
                বৈধ পথে রেমিট্যান্স প্রেরণে সরকারি ২.৫% প্রণোদনা পাওয়ার নিয়ম
              </h3>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
              অনুমোদিত ব্যাংকিং চ্যানেল, মানি এক্সচেঞ্জ বা মোবাইল ফিনান্সিয়াল সার্ভিসেস (MFS)-এর মাধ্যমে দেশে রেমিট্যান্স পাঠালে কোনো প্রকার বাড়তি আবেদন ছাড়াই তাৎক্ষণিকভাবে অ্যাকাউন্টে <strong>মূল টাকার সাথে ২.৫% অতিরিক্ত অর্থ</strong> জমা হয়। ৫ হাজার ডলারের বেশি একক রেমিট্যান্সে প্রেরকের পাসপোর্ট কপি ও ওয়ার্ক পারমিটের কপি ব্যাংকে জমা দিতে হতে পারে।
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 flex items-center justify-center font-black">
                ২
              </div>
              <h3 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white">
                প্রবাসী কল্যাণ সুবিধা ও বাণিজ্যিক গুরুত্বপূর্ণ ব্যক্তি (CIP) মর্যাদা
              </h3>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
              বৈধ পথে রেমিট্যান্স প্রেরণকারী শীর্ষ প্রবাসীদের সরকার প্রতি বছর <strong>বাণিজ্যিক গুরুত্বপূর্ণ ব্যক্তি (CIP)</strong> কার্ড প্রদান করে। এর মাধ্যমে সচিবালয়ে প্রবেশ পাস, বিমানবন্দর ভিআইপি লাউঞ্জ সুবিধা, দেশে বিনিয়োগে অগ্রাধিকার এবং বিশেষ প্রবাস বন্ধু সঞ্চয়পত্রে সর্বোচ্চ মুনাফা প্রাপ্তির সুবিধা পাওয়া যায়।
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
