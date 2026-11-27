// app/gold/page.tsx - Modern International Standard BAJUS Live Gold & Silver Hub
"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  BAJUS_GOLD_SILVER_RATES,
  BajusMetalRate,
  BHORI_IN_GRAMS,
} from "@/lib/forexRatesData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import {
  Coins,
  TrendingUp,
  TrendingDown,
  Calculator,
  RefreshCw,
  Clock,
  ShieldCheck,
  Award,
  Sparkles,
  Info,
  Scale,
  CheckCircle2,
  DollarSign,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Receipt,
  FileCheck,
} from "lucide-react";

export default function GoldRatesPage() {
  const { lang } = useLanguage();

  // Dynamic live rates state (synced hourly + every 60s from /api/forex)
  const [goldRates, setGoldRates] = useState<BajusMetalRate[]>(BAJUS_GOLD_SILVER_RATES);
  const [goldSpotUsd, setGoldSpotUsd] = useState<number>(2748.5);
  const [goldSpotChangeUsd, setGoldSpotChangeUsd] = useState<number>(0);
  const [goldSpotChangePct, setGoldSpotChangePct] = useState<number>(0);
  const [isLiveBajus, setIsLiveBajus] = useState<boolean>(false);
  const [metalTab, setMetalTab] = useState<"gold" | "silver">("gold");
  const [displayTime, setDisplayTime] = useState<string>("লাইভ সিঙ্ক হচ্ছে...");
  const [hourlySessionBn, setHourlySessionBn] = useState<string>("প্রতি ৬০ সেকেন্ডে লাইভ অটো-আপডেট");
  const [nextHourlyUpdateBn, setNextHourlyUpdateBn] = useState<string>("");
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  // BAJUS Gold Vori / Ana / Rotti Calculator State
  const [calcMode, setCalcMode] = useState<"vori" | "gram">("vori");
  const [selectedGoldId, setSelectedGoldId] = useState<string>("gold-22k");
  const [goldVori, setGoldVori] = useState<number>(1);
  const [goldAna, setGoldAna] = useState<number>(0); // 16 Ana = 1 Vori
  const [goldRotti, setGoldRotti] = useState<number>(0); // 96 Rotti = 1 Vori (6 Rotti = 1 Ana)
  const [goldGramInput, setGoldGramInput] = useState<number>(11.664);
  const [includeJewelryCharges, setIncludeJewelryCharges] = useState<boolean>(true); // 5% VAT + 6% Making Charge

  const fetchLiveRates = useCallback(async () => {
    try {
      setIsSyncing(true);
      const res = await fetch("/api/forex?_t=" + Date.now(), { cache: "no-store" });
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
          if (json.hourlySessionBn) setHourlySessionBn(json.hourlySessionBn);
          if (json.nextHourlyUpdateBn) setNextHourlyUpdateBn(json.nextHourlyUpdateBn);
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
    const interval = setInterval(fetchLiveRates, 60 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchLiveRates]);

  // Selected Metal
  const selectedGold = useMemo(() => {
    return goldRates.find((g) => g.id === selectedGoldId) || goldRates[0] || BAJUS_GOLD_SILVER_RATES[0];
  }, [goldRates, selectedGoldId]);

  // Total Gold Grams
  const totalGoldGrams = useMemo(() => {
    if (calcMode === "gram") {
      return Math.max(0, goldGramInput || 0);
    }
    const totalVoriFraction = Math.max(0, goldVori) + Math.max(0, goldAna) / 16 + Math.max(0, goldRotti) / 96;
    return totalVoriFraction * BHORI_IN_GRAMS;
  }, [calcMode, goldGramInput, goldVori, goldAna, goldRotti]);

  const totalVoriDisplay = (totalGoldGrams / BHORI_IN_GRAMS).toFixed(3);

  // Calculations
  const baseGoldPriceTk = Math.round(totalGoldGrams * selectedGold.pricePerGramTk);
  const prevBaseGoldPriceTk = Math.round(
    totalGoldGrams * (selectedGold.previousPricePerGramTk || selectedGold.pricePerGramTk)
  );
  const goldDeltaTk = Math.abs(baseGoldPriceTk - prevBaseGoldPriceTk);

  const vatTk = includeJewelryCharges ? Math.round(baseGoldPriceTk * 0.05) : 0;
  const makingChargeTk = includeJewelryCharges ? Math.round(baseGoldPriceTk * 0.06) : 0;
  const finalJewelryTotalTk = baseGoldPriceTk + vatTk + makingChargeTk;

  const goldItems = goldRates.filter((g) => g.metalType === "gold");
  const silverItems = goldRates.filter((g) => g.metalType === "silver");

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors">
      {/* ========================================================================= */}
      {/* 1. TOP HEADER & BREADCRUMB                                                */}
      {/* ========================================================================= */}
      <section className="border-b border-amber-200/70 dark:border-amber-950/70 bg-gradient-to-b from-amber-500/10 via-amber-500/5 to-transparent pt-6 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              <Link href="/" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                হোম
              </Link>
              <span>/</span>
              <span className="text-amber-700 dark:text-amber-300 font-bold">আজকের স্বর্ণের দাম</span>
            </div>

            {/* Quick Link Pill to Forex */}
            <Link
              href="/forex"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 px-3 py-1 text-xs font-bold transition-all shadow-2xs"
            >
              <span>💵 প্রবাসী রেমিট্যান্স ও বৈদেশিক মুদ্রা এক্সচেঞ্জ রেট</span>
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="p-2.5 rounded-2xl bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xl border border-amber-500/20">
                  🥇
                </span>
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-950 dark:text-white">
                  আজকের স্বর্ণের লাইভ বাজারদর ও ভরি ক্যালকুলেটর
                </h1>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300/80 dark:border-emerald-800 px-3 py-1 text-xs font-black text-emerald-800 dark:text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                  <span>{hourlySessionBn}</span>
                </span>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
                বাংলাদেশ জুয়েলার্স অ্যাসোসিয়েশন (<strong>BAJUS</strong>) অনুমোদিত আজকের ২২, ২১, ১৮ ক্যারেট ও সনাতন পদ্ধতির স্বর্ণের ভরি ও গ্রাম প্রতি লাইভ রেট, আন্তর্জাতিক স্পট গোল্ড ও পূর্ণাঙ্গ গহনা ভ্যাট-মজুরি ক্যালকুলেটর।
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 px-3.5 py-2 text-right">
                <span className="text-[10px] font-bold text-zinc-400 block">হালনাগাদ সময়</span>
                <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1 justify-end">
                  <Clock className="h-3 w-3 text-amber-600" />
                  <span>{displayTime}</span>
                </span>
              </div>

              <button
                type="button"
                onClick={fetchLiveRates}
                disabled={isSyncing}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-500 hover:bg-amber-600 text-amber-950 px-4 py-2.5 text-xs font-black transition-all shadow-sm active:scale-95 cursor-pointer disabled:opacity-70"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? "animate-spin" : ""}`} />
                <span>{isSyncing ? "সিঙ্ক হচ্ছে..." : "লাইভ রিফ্রেশ"}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. SPOT GOLD TICKER & NOTIFICATION BAR                                    */}
      {/* ========================================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-3 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-2xl border border-amber-300/80 dark:border-amber-900/60 bg-gradient-to-r from-amber-500/15 via-white to-amber-50/50 dark:from-amber-950/40 dark:via-zinc-900 dark:to-amber-950/20 p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200">
                <Award className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[11px] font-black text-amber-900 dark:text-amber-300 block">
                  আন্তর্জাতিক স্পট গোল্ড
                </span>
                <span className="font-mono text-sm font-black text-zinc-900 dark:text-white">
                  ${goldSpotUsd.toLocaleString("en-US", { minimumFractionDigits: 2 })} / আউন্স
                </span>
              </div>
            </div>
            <span
              className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                goldSpotChangePct > 0
                  ? "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 border-emerald-200 dark:border-emerald-800"
                  : goldSpotChangePct < 0
                  ? "text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/70 border-rose-200 dark:border-rose-800"
                  : "text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700"
              }`}
            >
              {goldSpotChangePct > 0
                ? `▲ +$${goldSpotChangeUsd.toFixed(2)} (+${goldSpotChangePct.toFixed(2)}%)`
                : goldSpotChangePct < 0
                ? `▼ -$${Math.abs(goldSpotChangeUsd).toFixed(2)} (${goldSpotChangePct.toFixed(2)}%)`
                : "লাইভ XAU/USD"}
            </span>
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200">
                <Scale className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[11px] font-black text-zinc-900 dark:text-white block">
                  ১ ভরি = ১১.৬৬৪ গ্রাম
                </span>
                <span className="text-[11px] text-zinc-500 block">
                  ১৬ আনা • ৯৬ রতি • ৩ তোরা
                </span>
              </div>
            </div>
            <span className="text-[10px] font-bold text-zinc-500">BAJUS স্ট্যান্ডার্ড</span>
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[11px] font-black text-zinc-900 dark:text-white block">
                  হলমার্ক ক্যাডমিয়াম সিল
                </span>
                <span className="text-[11px] text-zinc-500 block">
                  ২২ ক্যারেট: ৯১৬ • ২১: ৮৭৫ • ১৮: ৭৫০
                </span>
              </div>
            </div>
            <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">নিরাপদ অলংকার</span>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. MAIN DASHBOARD: LIVE KARAT CARDS + INTERACTIVE CALCULATOR             */}
      {/* ========================================================================= */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT 7 COLS: Live Karat Pricing Cards */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-black text-zinc-900 dark:text-white flex items-center gap-2">
                  <span>আজকের বাজুস নির্ধারিত স্বর্ণ ও রূপার দর</span>
                  {isLiveBajus && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      BAJUS লাইভ
                    </span>
                  )}
                </h2>
                <p className="text-xs text-zinc-500">
                  ভরি ও গ্রাম প্রতি আজকের দর এবং আগের দরের সাথে বাড়া-কমার হিসাব (ক্লিক করে ক্যালকুলেটরে সেট করুন)
                </p>
              </div>

              <div className="inline-flex rounded-xl bg-zinc-100 dark:bg-zinc-800 p-1 border border-zinc-200 dark:border-zinc-700 text-xs font-bold shrink-0 self-start">
                <button
                  type="button"
                  onClick={() => setMetalTab("gold")}
                  className={`px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    metalTab === "gold"
                      ? "bg-white dark:bg-zinc-900 text-amber-700 dark:text-amber-300 shadow-2xs"
                      : "text-zinc-500 hover:text-zinc-800"
                  }`}
                >
                  🥇 স্বর্ণ ({toBnDigit(goldItems.length)})
                </button>
                <button
                  type="button"
                  onClick={() => setMetalTab("silver")}
                  className={`px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    metalTab === "silver"
                      ? "bg-white dark:bg-zinc-900 text-sky-700 dark:text-sky-300 shadow-2xs"
                      : "text-zinc-500 hover:text-zinc-800"
                  }`}
                >
                  🥈 রূপা ({toBnDigit(silverItems.length)})
                </button>
              </div>
            </div>

            {/* Gold or Silver Cards Grid */}
            {metalTab === "gold" && (
            <div className="space-y-3">
              {goldItems.map((rate) => {
                const isDown = rate.trend === "down";
                const isUp = rate.trend === "up";
                const isSelected = selectedGoldId === rate.id;
                const deltaBhori = Math.abs(rate.changeTkPerBhori || 0);
                const prevBhori =
                  rate.previousPricePerBhoriTk ||
                  rate.pricePerBhoriTk - (isDown ? -deltaBhori : deltaBhori);

                return (
                  <div
                    key={rate.id}
                    onClick={() => setSelectedGoldId(rate.id)}
                    className={`rounded-2xl border p-4 sm:p-5 transition-all cursor-pointer relative ${
                      isSelected
                        ? "border-amber-500 bg-amber-50/70 dark:bg-amber-950/30 shadow-md ring-2 ring-amber-500/20"
                        : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-amber-300 dark:hover:border-amber-800"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-base font-black text-zinc-950 dark:text-white">
                            {rate.caratBn}
                          </span>
                          <span className="rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 px-2.5 py-0.5 text-[10px] font-black border border-amber-300/60 dark:border-amber-800">
                            {rate.purityBadgeBn}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                          {rate.descriptionBn}
                        </p>
                      </div>

                      {/* Live Delta Badge */}
                      <div className="shrink-0">
                        {deltaBhori > 0 && (isUp || isDown) ? (
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-black px-2.5 py-1 rounded-xl ${
                              isDown
                                ? "bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300 border border-rose-200 dark:border-rose-800"
                                : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                            }`}
                          >
                            {isDown ? <TrendingDown className="h-3.5 w-3.5" /> : <TrendingUp className="h-3.5 w-3.5" />}
                            <span>
                              {isDown ? "-" : "+"}৳{deltaBhori.toLocaleString("bn-BD")} {isDown ? "কমলো" : "বাড়লো"}
                            </span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-xl bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
                            অপরিবর্তিত (আজকের দর)
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div className="p-2.5 rounded-xl bg-amber-500/10 dark:bg-zinc-800 border border-amber-500/20 dark:border-zinc-700">
                        <span className="text-[10px] font-bold text-amber-900 dark:text-amber-300 block">
                          প্রতি ভরি দর (১১.৬৬৪ গ্রাম)
                        </span>
                        <span className="font-mono text-base sm:text-lg font-black text-amber-950 dark:text-amber-100">
                          ৳{rate.pricePerBhoriTk.toLocaleString("bn-BD")}
                        </span>
                        <span className="text-[10px] text-zinc-400 block mt-0.5">
                          আগের দর: ৳{prevBhori.toLocaleString("bn-BD")}
                        </span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60">
                        <span className="text-[10px] font-bold text-zinc-500 block">
                          প্রতি গ্রাম দর
                        </span>
                        <span className="font-mono text-sm sm:text-base font-black text-zinc-900 dark:text-white">
                          ৳{rate.pricePerGramTk.toLocaleString("bn-BD")}
                        </span>
                        <span className="text-[10px] text-zinc-400 block mt-0.5">
                          পার্থক্য: ৳{toBnDigit(rate.changeTkPerGram)}/গ্রাম
                        </span>
                      </div>

                      <div className="col-span-2 sm:col-span-1 p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 flex items-center justify-between sm:flex-col sm:items-start sm:justify-center">
                        <span className="text-[10px] font-bold text-zinc-500">
                          ১ আনা দর (~০.৭২৯ গ্রাম)
                        </span>
                        <span className="font-mono text-sm font-black text-zinc-800 dark:text-zinc-200">
                          ৳{Math.round(rate.pricePerBhoriTk / 16).toLocaleString("bn-BD")}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            )}

            {/* Silver Section */}
            {metalTab === "silver" && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {silverItems.map((rate) => {
                  const isSelected = selectedGoldId === rate.id;
                  const isDown = rate.trend === "down";
                  const isUp = rate.trend === "up";
                  const deltaBhori = Math.abs(rate.changeTkPerBhori || 0);
                  return (
                    <div
                      key={rate.id}
                      onClick={() => setSelectedGoldId(rate.id)}
                      className={`rounded-2xl border p-4 transition-all cursor-pointer ${
                        isSelected
                          ? "border-sky-500 bg-sky-50/70 dark:bg-sky-950/30 ring-2 ring-sky-500/20"
                          : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-sky-300"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-black text-sm text-zinc-900 dark:text-white">
                          {rate.caratBn}
                        </span>
                        {deltaBhori > 0 && (isUp || isDown) ? (
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              isDown
                                ? "text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950"
                                : "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950"
                            }`}
                          >
                            {isDown ? "-" : "+"}৳{deltaBhori.toLocaleString("bn-BD")} {isDown ? "কমলো" : "বাড়লো"}
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-full">
                            অপরিবর্তিত
                          </span>
                        )}
                      </div>
                      <div className="mt-3 flex items-baseline justify-between">
                        <div>
                          <span className="text-[10px] text-zinc-400 block">প্রতি ভরি</span>
                          <span className="font-mono text-base font-black text-zinc-900 dark:text-white">
                            ৳{rate.pricePerBhoriTk.toLocaleString("bn-BD")}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-zinc-400 block">প্রতি গ্রাম</span>
                          <span className="font-mono text-xs font-bold text-zinc-600 dark:text-zinc-300">
                            ৳{rate.pricePerGramTk.toLocaleString("bn-BD")}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            )}
          </div>

          {/* RIGHT 5 COLS: Interactive Full Jewelry & Bhori Calculator */}
          <div id="gold-calculator-section" className="lg:col-span-5 scroll-mt-24">
            <div className="sticky top-20 rounded-3xl border border-amber-300 dark:border-amber-900/60 bg-gradient-to-b from-amber-500/10 via-white to-amber-500/5 dark:from-amber-950/40 dark:via-zinc-900 dark:to-zinc-900 p-5 sm:p-6 shadow-lg shadow-amber-500/5 space-y-5">
              <div className="flex items-center justify-between border-b border-amber-200 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-amber-500 text-white">
                    <Calculator className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-black text-base text-zinc-900 dark:text-white">
                      ভরি ও গহনা ক্যালকুলেটর
                    </h3>
                    <span className="text-[11px] text-zinc-500 block">
                      ৫% সরকারি ভ্যাট ও ৬% মজুরিসহ মোট দাম
                    </span>
                  </div>
                </div>

                {/* Calc Mode Toggle */}
                <div className="inline-flex rounded-xl bg-zinc-100 dark:bg-zinc-800 p-0.5 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setCalcMode("vori")}
                    className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                      calcMode === "vori"
                        ? "bg-amber-500 text-amber-950 font-black shadow-xs"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900"
                    }`}
                  >
                    ভরি / আনা
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcMode("gram")}
                    className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                      calcMode === "gram"
                        ? "bg-amber-500 text-amber-950 font-black shadow-xs"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900"
                    }`}
                  >
                    গ্রাম
                  </button>
                </div>
              </div>

              {/* Karat Selector Pills */}
              <div className="space-y-1.5">
                <label className="text-xs font-black text-zinc-700 dark:text-zinc-300 block">
                  স্বর্ণের ক্যারেট নির্বাচন করুন:
                </label>
                <div className="grid grid-cols-2 gap-1.5 text-xs">
                  {goldRates.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setSelectedGoldId(g.id)}
                      className={`px-3 py-2 rounded-xl font-bold text-left transition-all cursor-pointer ${
                        selectedGoldId === g.id
                          ? "bg-amber-500 text-amber-950 font-black ring-2 ring-amber-400"
                          : "bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-amber-50 dark:hover:bg-zinc-700"
                      }`}
                    >
                      <span className="block truncate">{g.caratBn}</span>
                      <span className="text-[10px] opacity-80 block font-mono">
                        ৳{g.pricePerGramTk.toLocaleString("bn-BD")}/গ্রাম
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Weights */}
              {calcMode === "vori" ? (
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400 block mb-1">
                      ভরি
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={goldVori}
                      onChange={(e) => setGoldVori(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm font-black text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400 block mb-1">
                      আনা (০-১৫)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="15"
                      step="1"
                      value={goldAna}
                      onChange={(e) => setGoldAna(Math.min(15, Math.max(0, Number(e.target.value) || 0)))}
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm font-black text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400 block mb-1">
                      রতি (০-৫)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="5"
                      step="1"
                      value={goldRotti}
                      onChange={(e) => setGoldRotti(Math.min(5, Math.max(0, Number(e.target.value) || 0)))}
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm font-black text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="text-xs font-black text-zinc-700 dark:text-zinc-300 block mb-1">
                    মোট ওজন (গ্রাম হিসেবে):
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min="0.1"
                      step="0.01"
                      value={goldGramInput}
                      onChange={(e) => setGoldGramInput(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 pl-3 pr-16 py-2.5 text-base font-black text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-black text-zinc-500">
                      গ্রাম
                    </span>
                  </div>
                </div>
              )}

              {/* Weight Breakdown Badge */}
              <div className="rounded-xl bg-zinc-100 dark:bg-zinc-800/80 p-2.5 text-xs flex items-center justify-between">
                <span className="text-zinc-500">মোট হিসাবকৃত ওজন:</span>
                <span className="font-mono font-black text-zinc-900 dark:text-white">
                  {toBnDigit(totalGoldGrams.toFixed(3))} গ্রাম • {toBnDigit(totalVoriDisplay)} ভরি
                </span>
              </div>

              {/* VAT & Making Charge Toggle */}
              <label className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeJewelryCharges}
                  onChange={(e) => setIncludeJewelryCharges(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded text-amber-600 focus:ring-amber-500"
                />
                <div className="text-xs">
                  <span className="font-black text-amber-950 dark:text-amber-200 block">
                    ৫% সরকারি ভ্যাট ও ৬% মজুরি চার্জ যুক্ত করুন
                  </span>
                  <span className="text-[11px] text-zinc-600 dark:text-zinc-400">
                    দোকান থেকে অলংকার কেনার সময় সরকার নির্ধারিত ভ্যাট ও মজুরি প্রযোজ্য হয়
                  </span>
                </div>
              </label>

              {/* Price Calculation Summary Breakdown */}
              <div className="space-y-2 pt-2 border-t border-amber-200 dark:border-zinc-800 text-xs">
                <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-400">
                  <span>মূল স্বর্ণের বাজারদর:</span>
                  <span className="font-mono font-bold text-zinc-900 dark:text-white">
                    ৳{baseGoldPriceTk.toLocaleString("bn-BD")}
                  </span>
                </div>

                {includeJewelryCharges && (
                  <>
                    <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-400">
                      <span>সরকারি ভ্যাট (৫%):</span>
                      <span className="font-mono font-bold text-zinc-800 dark:text-zinc-200">
                        +৳{vatTk.toLocaleString("bn-BD")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-400">
                      <span>মজুরি ও গড়ন খরচ (৬% আনুমানিক):</span>
                      <span className="font-mono font-bold text-zinc-800 dark:text-zinc-200">
                        +৳{makingChargeTk.toLocaleString("bn-BD")}
                      </span>
                    </div>
                  </>
                )}

                {/* Final Total Box */}
                <div className="p-3.5 rounded-2xl bg-amber-500 text-amber-950 mt-3">
                  <span className="text-[11px] font-bold block uppercase tracking-wider">
                    {includeJewelryCharges ? "গহনা ক্রয়ে আনুমানিক সর্বমোট মূল্য" : "খাঁটি স্বর্ণের ভিত্তি মূল্য"}
                  </span>
                  <div className="flex items-baseline justify-between mt-1">
                    <span className="font-mono text-2xl font-black">
                      ৳{finalJewelryTotalTk.toLocaleString("bn-BD")}
                    </span>
                    <span className="text-xs font-bold bg-amber-600/30 px-2 py-0.5 rounded-md">
                      {selectedGold.caratBn}
                    </span>
                  </div>
                </div>

                {/* Delta compare with previous session */}
                <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 flex items-center justify-between text-[11px]">
                  <span className="text-zinc-500">গত অধিবেশনের তুলনায় পার্থক্য:</span>
                  <span
                    className={`font-black font-mono flex items-center gap-0.5 ${
                      selectedGold.trend === "down" ? "text-rose-600" : "text-emerald-600"
                    }`}
                  >
                    {selectedGold.trend === "down" ? "▼ -" : "▲ +"}৳{goldDeltaTk.toLocaleString("bn-BD")}{" "}
                    {selectedGold.trend === "down" ? "কমেছে" : "বেড়েছে"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3.5. BAJUS GOLD PRICE HISTORY & HISTORICAL TREND                          */}
        {/* ========================================================================= */}
        <section id="gold-history-section" className="scroll-mt-24 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-zinc-950 dark:text-white">
                  স্বর্ণের প্রাইস হিস্ট্রি ও মূল্যের ইতিহাস (BAJUS Historical Trend)
                </h3>
                <p className="text-xs text-zinc-500">
                  বিগত মাস ও বছরগুলোতে ২২ ক্যারেট স্বর্ণের রেকর্ড ওঠানামার বিবরণ
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 text-xs font-bold text-amber-800 dark:text-amber-300 self-start sm:self-auto">
              সর্বকালের সর্বোচ্চ রেকর্ড
            </span>
          </div>

          {/* Timeline Historical Records */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl border-2 border-amber-500/60 bg-amber-500/5 space-y-1">
              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 block">১৩ নভেম্বর ২০২৬ (বর্তমান)</span>
              <div className="text-xl font-black text-zinc-900 dark:text-white">৳ ২,১৯,৮০৯ / ভরি</div>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">▲ +৳২,৮৫৯ বৃদ্ধি (সর্বোচ্চ রেকর্ড)</span>
            </div>
            <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-800/40 space-y-1">
              <span className="text-[11px] font-bold text-zinc-500 block">০৫ নভেম্বর ২০২৬</span>
              <div className="text-xl font-black text-zinc-900 dark:text-white">৳ ২,১৬,৯৫০ / ভরি</div>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">▲ +৳২,৮৬০ বৃদ্ধি</span>
            </div>
            <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-800/40 space-y-1">
              <span className="text-[11px] font-bold text-zinc-500 block">২৩ অক্টোবর ২০২৬</span>
              <div className="text-xl font-black text-zinc-900 dark:text-white">৳ ২,১৪,০৯০ / ভরি</div>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">▲ +৳৫,৭৪০ বৃদ্ধি</span>
            </div>
            <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-800/40 space-y-1">
              <span className="text-[11px] font-bold text-zinc-500 block">০১ সেপ্টেম্বর ২০২৬</span>
              <div className="text-xl font-black text-zinc-900 dark:text-white">৳ ১,৯৯,২০০ / ভরি</div>
              <span className="text-[11px] text-zinc-500 font-bold">২ লাখের মাইলফলক ছোঁয়ার পূর্বে</span>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. HALLMARK & JEWELRY BUYING GUIDE                                       */}
        {/* ========================================================================= */}
        <section className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-zinc-950 dark:text-white">
                স্বর্ণ কেনার সময় যে ৪টি বিষয় অবশ্যই যাচাই করবেন (BAJUS নির্দেশিকা)
              </h3>
              <p className="text-xs text-zinc-500">
                প্রতারণা এড়াতে ও বিক্রির সময় শতভাগ মূল্য নিশ্চিত করতে নিচের বিষয়গুলো লক্ষ্য রাখুন
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-700/70 space-y-2">
              <div className="h-8 w-8 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black text-sm">
                ১
              </div>
              <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                হলমার্ক সিল নম্বর যাচাই
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                ২২ ক্যারেট স্বর্ণে <strong>৯১৬ (916)</strong>, ২১ ক্যারেটে <strong>৮৭৫ (875)</strong> এবং ১৮ ক্যারেটে <strong>৭৫০ (750)</strong> লেজার সিল খোদাই করা থাকে। ম্যাগনিফাইং গ্লাস দিয়ে সিল দেখে নিন।
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-700/70 space-y-2">
              <div className="h-8 w-8 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black text-sm">
                ২
              </div>
              <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                ক্যাশ মেমো ও ভ্যাট চালান
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                স্বর্ণের নির্দিষ্ট ওজন (গ্রাম ও ভরি), ক্যারেট মান, প্রতি গ্রামের রেট এবং ৫% সরকারি ভ্যাটের স্পষ্ট চালান বা রসিদ সংগ্রহ করুন। বিক্রির সময় মূল রসিদ থাকা বাধ্যতামূলক।
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-700/70 space-y-2">
              <div className="h-8 w-8 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black text-sm">
                ৩
              </div>
              <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                বাজুস বাইব্যাক ও এক্সচেঞ্জ পলিসি
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                বাজুস নির্ধারিত নিয়ম অনুযায়ী পুরাতন হলমার্ক স্বর্ণ ক্যাশে বিক্রি করলে সর্বোচ্চ <strong>১০%</strong> এবং এক্সচেঞ্জ বা নতুন গহনা পরিবর্তনের ক্ষেত্রে <strong>২০%</strong> কর্তন করা হয়।
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-700/70 space-y-2">
              <div className="h-8 w-8 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black text-sm">
                ৪
              </div>
              <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                ডিজিটাল স্কেল ও পাথর বাদে নিট ওজন
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                গহনায় যদি পাথর, কুন্দন বা মুক্তা থাকে তবে তার ওজন বাদ দিয়ে শুধুমাত্র স্বর্ণের নিট ওজনের মূল্য পরিশোধ করুন। কেনার সময় পাথরের ওজন মেমোতে আলাদা উল্লেখ করিয়ে নিন।
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. GOLD FREQUENTLY ASKED QUESTIONS (FAQ)                                 */}
        {/* ========================================================================= */}
        <section className="space-y-4">
          <h3 className="text-base font-black text-zinc-900 dark:text-white">
            স্বর্ণের বাজারদর ও ভরি সম্পর্কিত সাধারণ জিজ্ঞাসা
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-2">
              <h4 className="font-black text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                <span>১ ভরি স্বর্ণে কত গ্রাম ও আনা হয়?</span>
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                বাংলাদেশে আন্তর্জাতিক মেট্রিক নিয়ম অনুযায়ী <strong>১ ভরি = ১১.৬৬৪ গ্রাম</strong>। প্রচলিত দেশীয় হিসাবে ১ ভরিতে ১৬ আনা এবং ৯৬ রতি হয় (অর্থাৎ ১ আনা = ৬ রতি = ০.৭২৯ গ্রাম)।
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-2">
              <h4 className="font-black text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                <span>২২ ক্যারেট এবং ২১ ক্যারেট স্বর্ণের মধ্যে পার্থক্য কী?</span>
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                ২২ ক্যারেট স্বর্ণে ৯১.৬% খাঁটি স্বর্ণ থাকে, যা উজ্জ্বল ও বেশি দামি। ২১ ক্যারেট স্বর্ণে ৮৭.৫% খাঁটি স্বর্ণ থাকে এবং বাকি অংশ তামা বা রূপা মিশ্রিত থাকায় এটি বেশি মজবুত এবং পাথর খোদাই করা গহনায় ব্যবহৃত হয়।
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-2">
              <h4 className="font-black text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                <span>স্বর্ণের গহনা বিক্রির সময় কত টাকা কাটা হয়?</span>
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                বাজুস অনুমোদিত যেকোনো জুয়েলার্স থেকে কেনা হলমার্কযুক্ত স্বর্ণ ওই দোকানে বা অন্য দোকানে বিক্রি করতে গেলে তৎকালীন বাজারদর থেকে ১০% কর্তন করা হয়। যদি গহনা বদলে নতুন গহনা নেন, তবে ২০% বাদ দিয়ে বাকি টাকার হিসাব করা হয়।
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-2">
              <h4 className="font-black text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                <span>আন্তর্জাতিক স্পট গোল্ড ও দেশীয় বাজুস দরের সম্পর্ক কী?</span>
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                লন্ডন বুলিয়ন মার্কেট (LBMA) বা বৈশ্বিক স্পট গোল্ডের ডলার প্রতি ট্রয় আউন্স ($/oz) রেট এবং স্থানীয় ব্যাংকিং ডলারের দামের উপর ভিত্তি করে বাজুসের স্থায়ী কমিটি বাংলাদেশের জন্য স্বর্ণের মূল্য সমন্বয় করে।
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
