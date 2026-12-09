// app/gold/page.tsx - Clean Modern International Standard BAJUS Live Gold & Silver Hub
"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BAJUS_GOLD_SILVER_RATES,
  BajusMetalRate,
  BHORI_IN_GRAMS,
} from "@/lib/forexRatesData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import { AnimatedBrandLink } from "@/components/AnimatedBrandLink";
import {
  TrendingUp,
  TrendingDown,
  Calculator,
  RefreshCw,
  Clock,
  ShieldCheck,
  Scale,
  ArrowUpRight,
  ChevronDown,
  Globe,
  Check,
} from "lucide-react";

const SHORT_KARAT_LABELS: Record<string, string> = {
  "gold-22k": "২২ ক্যারেট",
  "gold-21k": "২১ ক্যারেট",
  "gold-18k": "১৮ ক্যারেট",
  "gold-traditional": "সনাতন",
  "silver-22k": "২২ ক্যারেট",
  "silver-21k": "২১ ক্যারেট",
  "silver-18k": "১৮ ক্যারেট",
  "silver-traditional": "সনাতন",
};

const PURITY_CODES: Record<string, string> = {
  "gold-22k": "916 • ৯১.৬%",
  "gold-21k": "875 • ৮৭.৫%",
  "gold-18k": "750 • ৭৫.০%",
  "gold-traditional": "Traditional",
  "silver-22k": "916 • ৯১.৬%",
  "silver-21k": "875 • ৮৭.৫%",
  "silver-18k": "750 • ৭৫.০%",
  "silver-traditional": "Traditional",
};

const FAQS = [
  {
    q: "১ ভরি স্বর্ণে কত গ্রাম, আনা ও রতি হয়?",
    a: "আন্তর্জাতিক মেট্রিক নিয়ম অনুযায়ী বাংলাদেশে ১ ভরি = ১১.৬৬৪ গ্রাম। প্রচলিত হিসাবে ১ ভরিতে ১৬ আনা এবং ৯৬ রতি হয় (১ আনা = ৬ রতি = ০.৭২৯ গ্রাম)।",
  },
  {
    q: "২২ ক্যারেট ও ২১ ক্যারেট স্বর্ণের মূল পার্থক্য কী?",
    a: "২২ ক্যারেট স্বর্ণে ৯১.৬% খাঁটি স্বর্ণ থাকে, যা সবচেয়ে উজ্জ্বল ও জনপ্রিয় অলংকার মান। ২১ ক্যারেটে ৮৭.৫% খাঁটি স্বর্ণ থাকে এবং বাকি অংশ সংকর ধাতু মেশানো থাকায় এটি তুলনামূলক মজবুত ও পাথর বসানো গহনায় উপযোগী।",
  },
  {
    q: "পুরাতন স্বর্ণ বিক্রি বা পরিবর্তনের নিয়ম কী?",
    a: "বাজুস (BAJUS) নীতিমালা অনুযায়ী হলমার্কযুক্ত স্বর্ণের অলংকার নগদ অর্থে বিক্রি করলে তৎকালীন বাজারমূল্য থেকে সর্বোচ্চ ১০% এবং পুরাতন গহনা বদলে নতুন গহনা নিলে ২০% বাদ দিয়ে মূল্য নির্ধারণ করা হয়।",
  },
  {
    q: "আন্তর্জাতিক স্পট গোল্ড ও বাজুস রেটের সম্পর্ক কী?",
    a: "বৈশ্বিক বুলিয়ন মার্কেটে প্রতি ট্রয় আউন্স (XAU/USD) স্পট রেট এবং স্থানীয় বৈদেশিক মুদ্রার বিনিময় হারের ওপর ভিত্তি করে বাজুসের মূল্য নির্ধারণ কমিটি দেশের বাজারে স্বর্ণ ও রূপার দর সমন্বয় করে।",
  },
];

export default function GoldRatesPage() {
  const [goldRates, setGoldRates] = useState<BajusMetalRate[]>(BAJUS_GOLD_SILVER_RATES);
  const [goldSpotUsd, setGoldSpotUsd] = useState<number>(2748.5);
  const [goldSpotChangeUsd, setGoldSpotChangeUsd] = useState<number>(0);
  const [goldSpotChangePct, setGoldSpotChangePct] = useState<number>(0);
  const [isLiveBajus, setIsLiveBajus] = useState<boolean>(false);
  const [metalTab, setMetalTab] = useState<"gold" | "silver">("gold");
  const [displayTime, setDisplayTime] = useState<string>("লাইভ সিঙ্ক হচ্ছে...");
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Calculator state
  const [calcMode, setCalcMode] = useState<"vori" | "gram">("vori");
  const [selectedGoldId, setSelectedGoldId] = useState<string>("gold-22k");
  const [goldVori, setGoldVori] = useState<number>(1);
  const [goldAna, setGoldAna] = useState<number>(0);
  const [goldRotti, setGoldRotti] = useState<number>(0);
  const [goldGramInput, setGoldGramInput] = useState<number>(11.664);
  const [includeJewelryCharges, setIncludeJewelryCharges] = useState<boolean>(true);

  const fetchLiveRates = useCallback(async () => {
    try {
      setIsSyncing(true);
      const res = await fetch(`/api/forex?t=${Date.now()}`, { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          if (Array.isArray(json.goldRates) && json.goldRates.length > 0) {
            setGoldRates(json.goldRates);
          }
          if (json.goldSpotUsdPerOz) {
            setGoldSpotUsd(json.goldSpotUsdPerOz);
          }
          if (typeof json.goldSpotChangeUsd === "number") {
            setGoldSpotChangeUsd(json.goldSpotChangeUsd);
          }
          if (typeof json.goldSpotChangePct === "number") {
            setGoldSpotChangePct(json.goldSpotChangePct);
          }
          setIsLiveBajus(Boolean(json.isLiveBajus));
          setDisplayTime(json.displayTimeBn || "আজকের লাইভ রেট");
        }
      }
    } catch (e) {
      console.warn("Could not fetch live gold rates, using cached baseline:", e);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveRates();
    const interval = setInterval(fetchLiveRates, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchLiveRates]);

  const goldItems = useMemo(
    () => goldRates.filter((g) => g.metalType === "gold"),
    [goldRates]
  );
  const silverItems = useMemo(
    () => goldRates.filter((g) => g.metalType === "silver"),
    [goldRates]
  );

  const activeItems = metalTab === "gold" ? goldItems : silverItems;

  const handleTabSwitch = (tab: "gold" | "silver") => {
    setMetalTab(tab);
    const suffix = selectedGoldId.replace(/^(gold|silver)-/, "");
    const nextId = `${tab}-${suffix}`;
    if (goldRates.some((r) => r.id === nextId)) {
      setSelectedGoldId(nextId);
    } else {
      setSelectedGoldId(tab === "gold" ? "gold-22k" : "silver-22k");
    }
  };

  const selectedGold = useMemo(() => {
    return (
      goldRates.find((g) => g.id === selectedGoldId) ||
      goldRates[0] ||
      BAJUS_GOLD_SILVER_RATES[0]
    );
  }, [goldRates, selectedGoldId]);

  const calcOptions = useMemo(() => {
    return selectedGold.metalType === "silver" ? silverItems : goldItems;
  }, [selectedGold.metalType, silverItems, goldItems]);

  const totalGoldGrams = useMemo(() => {
    if (calcMode === "gram") {
      return Math.max(0, goldGramInput || 0);
    }
    const totalVoriFraction =
      Math.max(0, goldVori) +
      Math.max(0, goldAna) / 16 +
      Math.max(0, goldRotti) / 96;
    return totalVoriFraction * BHORI_IN_GRAMS;
  }, [calcMode, goldGramInput, goldVori, goldAna, goldRotti]);

  const totalVoriDisplay = (totalGoldGrams / BHORI_IN_GRAMS).toFixed(3);

  const baseGoldPriceTk = Math.round(totalGoldGrams * selectedGold.pricePerGramTk);
  const prevBaseGoldPriceTk = Math.round(
    totalGoldGrams * (selectedGold.previousPricePerGramTk || selectedGold.pricePerGramTk)
  );
  const goldDeltaTk = Math.abs(baseGoldPriceTk - prevBaseGoldPriceTk);

  const vatTk = includeJewelryCharges ? Math.round(baseGoldPriceTk * 0.05) : 0;
  const makingChargeTk = includeJewelryCharges ? Math.round(baseGoldPriceTk * 0.06) : 0;
  const finalJewelryTotalTk = baseGoldPriceTk + vatTk + makingChargeTk;

  return (
    <div className="min-h-screen bg-[#FAF9F7] dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      {/* ===================================================================== */}
      {/* 1. CLEAN INTERNATIONAL HEADER                                         */}
      {/* ===================================================================== */}
      <div className="px-3 pt-6 sm:px-6 sm:pt-10 lg:px-8">
        <header className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white shadow-[0_18px_50px_-20px_rgba(0,0,0,0.18)] ring-1 ring-zinc-950/[0.02] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-400/[0.07] blur-3xl dark:bg-amber-500/[0.06]"
          />
          <div className="relative px-6 py-9 space-y-5 sm:px-10 sm:py-11">
          {/* Top Cross-link */}
          <div className="flex items-center justify-end gap-3 text-xs">
            <Link
              href="/forex"
              className="inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white font-medium transition-colors"
            >
              <span>বৈদেশিক মুদ্রা ও রেমিট্যান্স রেট</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mohor sub-brand lockup */}
          <div className="flex flex-wrap items-center gap-3">
            <Image
              src="/mohor-icon.svg"
              alt="মোহর • Mohor লোগো"
              width={1024}
              height={1024}
              preload
              className="h-14 w-14 shrink-0"
            />
            <div>
              <p className="text-xl font-black leading-tight tracking-tight text-zinc-900 dark:text-white sm:text-2xl">
                মোহর <span className="text-amber-500">•</span>{" "}
                <span className="text-amber-600 dark:text-amber-400">Mohor</span>
              </p>
              <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
                <AnimatedBrandLink />-এর সোনার দামের সাব-ব্র্যান্ড
              </p>
            </div>
            <span className="ml-auto inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-black text-amber-700 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
              </span>
              BAJUS নির্ধারিত আজকের দাম
            </span>
          </div>

          {/* Title & Live Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-2xl sm:text-[2rem] sm:leading-tight font-bold tracking-tight text-zinc-950 dark:text-white">
                  আজকের স্বর্ণ ও রূপার বাজারদর
                </h1>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>{isLiveBajus ? "BAJUS অফিশিয়াল লাইভ" : "BAJUS নির্ধারিত রেট"}</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 max-w-2xl">
                বাংলাদেশ জুয়েলার্স অ্যাসোসিয়েশন (BAJUS) অনুমোদিত ক্যারেটভিত্তিক প্রতি ভরি ও গ্রাম স্বর্ণের মূল্য এবং ভ্যাট-মজুরি ক্যালকুলেটর।
              </p>
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
              <div className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 text-xs text-zinc-600 dark:text-zinc-300">
                <Clock className="h-3.5 w-3.5 text-zinc-400" />
                <span>{displayTime}</span>
              </div>

              <button
                type="button"
                onClick={fetchLiveRates}
                disabled={isSyncing}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? "animate-spin" : ""}`} />
                <span>{isSyncing ? "আপডেট হচ্ছে" : "রিফ্রেশ"}</span>
              </button>
            </div>
          </div>

          {/* Compact Market Strip */}
          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-y-2 gap-x-6 text-xs">
            <div className="flex items-center gap-2">
              <Globe className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              <span className="text-zinc-500 dark:text-zinc-400">আন্তর্জাতিক স্পট গোল্ড (XAU/USD):</span>
              <span className="font-semibold tabular-nums text-zinc-900 dark:text-white">
                ${goldSpotUsd.toLocaleString("en-US", { minimumFractionDigits: 2 })}/oz
              </span>
              {goldSpotChangePct !== 0 && (
                <span
                  className={`font-medium tabular-nums ${
                    goldSpotChangePct > 0
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {goldSpotChangePct > 0 ? "+" : ""}
                  {goldSpotChangeUsd.toFixed(2)} ({goldSpotChangePct > 0 ? "+" : ""}
                  {goldSpotChangePct.toFixed(2)}%)
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <Scale className="h-3.5 w-3.5 text-zinc-400" />
                <span>১ ভরি = ১১.৬৬৪ গ্রাম (১৬ আনা • ৯৬ রতি)</span>
              </span>
              <span className="hidden sm:inline text-zinc-300 dark:text-zinc-700">|</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>হলমার্ক মান: ২২K (916) • ২১K (875) • ১৮K (750)</span>
              </span>
            </div>
          </div>
          </div>
        </header>
      </div>

      {/* ===================================================================== */}
      {/* 2. MAIN WORKSPACE: LIVE RATES + CALCULATOR                            */}
      {/* ===================================================================== */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12 space-y-10 sm:space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT 7 COLS: Premium Rate Table Card */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white shadow-[0_18px_50px_-24px_rgba(0,0,0,0.18)] ring-1 ring-zinc-950/[0.02] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40">
            {/* Card Header */}
            <div className="flex flex-wrap items-end justify-between gap-3 px-6 pt-7 pb-6 sm:px-8">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Bajus Official Rates
                </p>
                <h2 className="mt-1.5 text-lg sm:text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  বাজুস নির্ধারিত মূল্য তালিকা
                </h2>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  যেকোনো ক্যারেটে ক্লিক করে ক্যালকুলেটরে হিসাব দেখুন
                </p>
              </div>

              {/* Clean Segmented Metal Switcher */}
              <div className="inline-flex rounded-xl bg-zinc-200/70 dark:bg-zinc-800 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => handleTabSwitch("gold")}
                  className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                    metalTab === "gold"
                      ? "bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white shadow-2xs"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  স্বর্ণ ({toBnDigit(goldItems.length)})
                </button>
                <button
                  type="button"
                  onClick={() => handleTabSwitch("silver")}
                  className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                    metalTab === "silver"
                      ? "bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white shadow-2xs"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  রূপা ({toBnDigit(silverItems.length)})
                </button>
              </div>
            </div>

            {/* Elegant Price Table Rows */}
            <div className="divide-y divide-zinc-100 border-t border-zinc-100 dark:divide-zinc-800/80 dark:border-zinc-800">
              {activeItems.map((rate) => {
                const isSelected = selectedGoldId === rate.id;
                const isDown = rate.trend === "down";
                const isUp = rate.trend === "up";
                const deltaBhori = Math.abs(rate.changeTkPerBhori || 0);
                const prevBhori =
                  rate.previousPricePerBhoriTk ||
                  rate.pricePerBhoriTk - (isDown ? -deltaBhori : deltaBhori);
                const anaPrice = Math.round(rate.pricePerBhoriTk / 16);

                return (
                  <div
                    key={rate.id}
                    onClick={() => setSelectedGoldId(rate.id)}
                    className={`group px-6 py-6 transition-colors cursor-pointer sm:px-8 sm:py-7 ${
                      isSelected
                        ? "bg-amber-50/70 shadow-[inset_3px_0_0_0_#D97706] dark:bg-amber-950/25 dark:shadow-[inset_3px_0_0_0_#F59E0B]"
                        : "hover:bg-zinc-50/80 dark:hover:bg-zinc-800/30"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-base sm:text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                            {rate.caratBn}
                          </h3>
                          <span className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:text-zinc-300">
                            {PURITY_CODES[rate.id] || rate.purityBadgeBn}
                          </span>
                          {isSelected && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 dark:text-amber-400">
                              <Check className="h-3 w-3" />
                              <span>নির্বাচিত</span>
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1">
                          {rate.purityBadgeBn}
                        </p>
                      </div>

                      {/* Change Pill */}
                      <div className="shrink-0">
                        {deltaBhori > 0 && (isUp || isDown) ? (
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                              isDown
                                ? "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                                : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                            }`}
                          >
                            {isDown ? (
                              <TrendingDown className="h-3 w-3" />
                            ) : (
                              <TrendingUp className="h-3 w-3" />
                            )}
                            <span>
                              {isDown ? "-" : "+"}৳{deltaBhori.toLocaleString("bn-BD")}
                            </span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-full bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                            অপরিবর্তিত
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Price Metrics — bhori leads, gram & ana support */}
                    <div className="mt-5 grid grid-cols-3 items-end gap-3">
                      <div>
                        <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 block">
                          প্রতি ভরি (১১.৬৬৪ গ্রাম)
                        </span>
                        <span className="mt-1 block text-2xl sm:text-[1.75rem] leading-none font-extrabold tracking-tight tabular-nums text-zinc-950 dark:text-white">
                          ৳{rate.pricePerBhoriTk.toLocaleString("bn-BD")}
                        </span>
                        {deltaBhori > 0 && (
                          <span className="text-[11px] text-zinc-400 dark:text-zinc-500 tabular-nums block">
                            আগে: ৳{prevBhori.toLocaleString("bn-BD")}
                          </span>
                        )}
                      </div>

                      <div>
                        <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 block">
                          প্রতি গ্রাম
                        </span>
                        <span className="mt-1 block text-sm sm:text-base font-semibold tabular-nums text-zinc-800 dark:text-zinc-200">
                          ৳{rate.pricePerGramTk.toLocaleString("bn-BD")}
                        </span>
                        {rate.changeTkPerGram > 0 && (
                          <span className="text-[11px] text-zinc-400 dark:text-zinc-500 tabular-nums block">
                            {isDown ? "-" : "+"}৳{toBnDigit(rate.changeTkPerGram)}/গ্রাম
                          </span>
                        )}
                      </div>

                      <div>
                        <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 block">
                          প্রতি আনা
                        </span>
                        <span className="mt-1 block text-sm sm:text-base font-semibold tabular-nums text-zinc-800 dark:text-zinc-200">
                          ৳{anaPrice.toLocaleString("bn-BD")}
                        </span>
                        <span className="text-[11px] text-zinc-400 dark:text-zinc-500 block">
                          ০.৭২৯ গ্রাম
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            </div>
          </div>

          {/* RIGHT 5 COLS: Clean Modern Calculator */}
          <div id="gold-calculator-section" className="lg:col-span-5 scroll-mt-24">
            <div className="sticky top-20 rounded-[2rem] border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 space-y-6 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.18)] ring-1 ring-zinc-950/[0.02] dark:shadow-black/40">
              {/* Calculator Header */}
              <div className="flex items-center justify-between gap-2 pb-5 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-zinc-950 dark:bg-amber-400 text-amber-400 dark:text-zinc-950 flex items-center justify-center shrink-0">
                    <Calculator className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                      Calculator
                    </p>
                    <h3 className="text-sm sm:text-base font-bold tracking-tight text-zinc-950 dark:text-white">
                      ভরি ও গহনা ক্যালকুলেটর
                    </h3>
                    <span className="text-[11px] text-zinc-500 dark:text-zinc-400 block">
                      {selectedGold.metalType === "silver" ? "রূপার হিসাব" : "স্বর্ণের নিখুঁত হিসাব"}
                    </span>
                  </div>
                </div>

                {/* Unit Mode Switcher */}
                <div className="inline-flex rounded-xl bg-zinc-100 dark:bg-zinc-800 p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setCalcMode("vori")}
                    className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                      calcMode === "vori"
                        ? "bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white shadow-2xs"
                        : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                    }`}
                  >
                    ভরি/আনা
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcMode("gram")}
                    className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                      calcMode === "gram"
                        ? "bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white shadow-2xs"
                        : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                    }`}
                  >
                    গ্রাম
                  </button>
                </div>
              </div>

              {/* Compact 4-Pill Karat Selector */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-zinc-600 dark:text-zinc-400">
                    ক্যারেট মান
                  </span>
                  <span className="tabular-nums text-zinc-500 dark:text-zinc-400">
                    ৳{selectedGold.pricePerGramTk.toLocaleString("bn-BD")}/গ্রাম
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {calcOptions.map((g) => {
                    const active = selectedGoldId === g.id;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setSelectedGoldId(g.id)}
                        className={`h-9 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer truncate ${
                          active
                            ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                            : "bg-zinc-50 dark:bg-zinc-800/70 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-zinc-700/70 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        }`}
                      >
                        {SHORT_KARAT_LABELS[g.id] || g.caratBn}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Weight Inputs */}
              {calcMode === "vori" ? (
                <div className="grid grid-cols-3 gap-2.5">
                  <div>
                    <label className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 block mb-1">
                      ভরি
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={goldVori}
                      onChange={(e) => setGoldVori(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full h-10 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/50 dark:bg-zinc-800/60 px-3 text-sm font-semibold tabular-nums text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 block mb-1">
                      আনা (০–১৫)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="15"
                      step="1"
                      value={goldAna}
                      onChange={(e) =>
                        setGoldAna(Math.min(15, Math.max(0, Number(e.target.value) || 0)))
                      }
                      className="w-full h-10 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/50 dark:bg-zinc-800/60 px-3 text-sm font-semibold tabular-nums text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 block mb-1">
                      রতি (০–৫)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="5"
                      step="1"
                      value={goldRotti}
                      onChange={(e) =>
                        setGoldRotti(Math.min(5, Math.max(0, Number(e.target.value) || 0)))
                      }
                      className="w-full h-10 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/50 dark:bg-zinc-800/60 px-3 text-sm font-semibold tabular-nums text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 block mb-1">
                    মোট ওজন (গ্রাম)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min="0.1"
                      step="0.01"
                      value={goldGramInput}
                      onChange={(e) => setGoldGramInput(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full h-10 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/50 dark:bg-zinc-800/60 pl-3 pr-14 text-sm font-semibold tabular-nums text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400">
                      গ্রাম
                    </span>
                  </div>
                </div>
              )}

              {/* VAT & Making Charge Clean Toggle */}
              <label className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 px-3.5 py-2.5 cursor-pointer">
                <div className="text-xs">
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200 block">
                    গহনার ভ্যাট (৫%) ও মজুরি (৬%) যুক্ত করুন
                  </span>
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    জুয়েলার্স থেকে নতুন অলংকার কেনার ক্ষেত্রে প্রযোজ্য
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={includeJewelryCharges}
                  onChange={(e) => setIncludeJewelryCharges(e.target.checked)}
                  className="h-4 w-4 rounded accent-zinc-900 dark:accent-amber-500 shrink-0"
                />
              </label>

              {/* Invoice-Style Premium Dark Summary */}
              <div className="rounded-2xl bg-zinc-950 dark:bg-zinc-900 border border-zinc-800 p-5 space-y-3 text-xs text-zinc-100 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.5)]">
                <div className="flex items-center justify-between text-zinc-400">
                  <span>হিসাবকৃত নিট ওজন</span>
                  <span className="font-medium tabular-nums text-zinc-200">
                    {toBnDigit(totalGoldGrams.toFixed(3))} গ্রাম ({toBnDigit(totalVoriDisplay)} ভরি)
                  </span>
                </div>

                <div className="flex items-center justify-between text-zinc-400">
                  <span>স্বর্ণের মূল বাজারদর</span>
                  <span className="font-semibold tabular-nums text-white">
                    ৳{baseGoldPriceTk.toLocaleString("bn-BD")}
                  </span>
                </div>

                {includeJewelryCharges && (
                  <>
                    <div className="flex items-center justify-between text-zinc-400">
                      <span>সরকারি ভ্যাট (৫%)</span>
                      <span className="tabular-nums text-zinc-300">
                        +৳{vatTk.toLocaleString("bn-BD")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-zinc-400">
                      <span>আনুমানিক মজুরি (৬%)</span>
                      <span className="tabular-nums text-zinc-300">
                        +৳{makingChargeTk.toLocaleString("bn-BD")}
                      </span>
                    </div>
                  </>
                )}

                <div className="pt-4 mt-1 border-t border-zinc-800 flex items-baseline justify-between gap-2">
                  <div>
                    <span className="font-semibold text-white block">
                      {includeJewelryCharges ? "আনুমানিক সর্বমোট মূল্য" : "মোট ভিত্তি মূল্য"}
                    </span>
                    {goldDeltaTk > 0 && (
                      <span
                        className={`text-[11px] tabular-nums ${
                          selectedGold.trend === "down"
                            ? "text-rose-400"
                            : "text-emerald-400"
                        }`}
                      >
                        আগের দরের চেয়ে {selectedGold.trend === "down" ? "-" : "+"}৳
                        {goldDeltaTk.toLocaleString("bn-BD")}
                      </span>
                    )}
                  </div>
                  <span className="text-2xl sm:text-[1.7rem] leading-none font-extrabold tracking-tight tabular-nums text-amber-400">
                    ৳{finalJewelryTotalTk.toLocaleString("bn-BD")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* 3. LIVE WEIGHT MATRIX & BUYBACK REFERENCE TABLE                       */}
        {/* ===================================================================== */}
        <section
          id="gold-history-section"
          className="scroll-mt-24 rounded-[2rem] border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-[0_18px_50px_-24px_rgba(0,0,0,0.18)] ring-1 ring-zinc-950/[0.02] dark:shadow-black/40"
        >
          <div className="px-6 sm:px-8 py-6 sm:py-7 border-b border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Weight Matrix
              </p>
              <h2 className="mt-1.5 text-lg sm:text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                ওজন ভেদে আজকের স্বর্ণের একনজরে মূল্য তালিকা
              </h2>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                ভ্যাট ও মজুরি ছাড়া আজকের অফিশিয়াল খাঁটি স্বর্ণের ভিত্তি মূল্য ও নগদ বিক্রয়মূল্য (১০% কর্তন বাদে)
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-800/40 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                  <th className="py-3.5 px-6 sm:px-8">ক্যারেট মান</th>
                  <th className="py-3.5 px-4 text-right">১ গ্রাম</th>
                  <th className="py-3.5 px-4 text-right">১ আনা</th>
                  <th className="py-3.5 px-4 text-right">আধা ভরি (৮ আনা)</th>
                  <th className="py-3.5 px-4 text-right">১ ভরি (১১.৬৬৪g)</th>
                  <th className="py-3.5 px-6 sm:px-8 text-right">ক্যাশ রিসেল (~৯০%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80 tabular-nums">
                {goldItems.map((item) => {
                  const oneAna = Math.round(item.pricePerBhoriTk / 16);
                  const halfBhori = Math.round(item.pricePerBhoriTk / 2);
                  const resaleBhori = Math.round(item.pricePerBhoriTk * 0.9);
                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-zinc-50/70 dark:hover:bg-zinc-800/30 transition-colors"
                    >
                      <td className="py-4 px-6 sm:px-8 font-semibold text-zinc-900 dark:text-white">
                        {item.caratBn}
                      </td>
                      <td className="py-4 px-4 text-right text-zinc-700 dark:text-zinc-300">
                        ৳{item.pricePerGramTk.toLocaleString("bn-BD")}
                      </td>
                      <td className="py-4 px-4 text-right text-zinc-700 dark:text-zinc-300">
                        ৳{oneAna.toLocaleString("bn-BD")}
                      </td>
                      <td className="py-4 px-4 text-right text-zinc-700 dark:text-zinc-300">
                        ৳{halfBhori.toLocaleString("bn-BD")}
                      </td>
                      <td className="py-4 px-4 text-right font-bold text-zinc-950 dark:text-white">
                        ৳{item.pricePerBhoriTk.toLocaleString("bn-BD")}
                      </td>
                      <td className="py-4 px-6 sm:px-8 text-right text-emerald-700 dark:text-emerald-400 font-medium">
                        ৳{resaleBhori.toLocaleString("bn-BD")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 4. COMPACT BUYING VERIFICATION CHECKLIST & FAQ                        */}
        {/* ===================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Buying Checklist (5 cols) */}
          <section className="lg:col-span-5 rounded-[2rem] border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 space-y-5 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.18)] ring-1 ring-zinc-950/[0.02] dark:shadow-black/40">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                Buying Guide
              </p>
              <h2 className="mt-1.5 text-lg sm:text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                স্বর্ণ কেনার পূর্বে করণীয় (BAJUS নির্দেশিকা)
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                সঠিক মান ও পুনঃবিক্রয় মূল্য নিশ্চিত করতে ৪টি ধাপ অনুসরণ করুন
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <span className="h-7 w-7 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200/80 dark:border-amber-800/60 text-amber-700 dark:text-amber-300 text-xs font-bold flex items-center justify-center shrink-0">
                  ১
                </span>
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-white">
                    লেজার হলমার্ক যাচাই
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed mt-0.5">
                    গহনার গায়ে ২২ ক্যারেটে 916, ২১ ক্যারেটে 875 এবং ১৮ ক্যারেটে 750 লেজার সিল দেখে নিন।
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="h-7 w-7 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200/80 dark:border-amber-800/60 text-amber-700 dark:text-amber-300 text-xs font-bold flex items-center justify-center shrink-0">
                  ২
                </span>
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-white">
                    পাকা ক্যাশ মেমো ও ভ্যাট চালান
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed mt-0.5">
                    নিট ওজন, ক্যারেট, প্রতি গ্রামের দর ও ৫% ভ্যাট চালানসহ রসিদ সংরক্ষণ করুন।
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="h-7 w-7 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200/80 dark:border-amber-800/60 text-amber-700 dark:text-amber-300 text-xs font-bold flex items-center justify-center shrink-0">
                  ৩
                </span>
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-white">
                    পাথর বাদে নিট স্বর্ণের ওজন
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed mt-0.5">
                    পাথর বা পুঁতি থাকলে তার ওজন মেমোতে আলাদা লিখিয়ে শুধু খাঁটি স্বর্ণের দাম পরিশোধ করুন।
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="h-7 w-7 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200/80 dark:border-amber-800/60 text-amber-700 dark:text-amber-300 text-xs font-bold flex items-center justify-center shrink-0">
                  ৪
                </span>
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-white">
                    বিক্রয় ও এক্সচেঞ্জ শর্তাবলী
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed mt-0.5">
                    ক্যাশে বিক্রয়ে ১০% এবং গহনা পরিবর্তনে ২০% কর্তন নীতিমালা মেমোতে উল্লেখ আছে কি না দেখুন।
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Clean Accordion FAQ (7 cols) */}
          <section className="lg:col-span-7 rounded-[2rem] border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 space-y-4 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.18)] ring-1 ring-zinc-950/[0.02] dark:shadow-black/40">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                FAQ
              </p>
              <h2 className="mt-1.5 text-lg sm:text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                সাধারণ জিজ্ঞাসা (FAQ)
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                স্বর্ণের ওজন, ক্যারেট ও বাজুস নীতিমালা সম্পর্কিত জরুরি প্রশ্নোত্তর
              </p>
            </div>

            <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={idx} className="py-4 first:pt-1 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-zinc-400 shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pr-6">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
