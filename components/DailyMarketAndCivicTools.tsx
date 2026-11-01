// components/DailyMarketAndCivicTools.tsx - Fair Market Prices, Public Facilities & Compact Smart Tools Accordion
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  ExternalLink,
  MapPin,
  ChevronDown,
  ChevronUp,
  CreditCard,
  Building,
  Heart,
  CheckCircle2,
  AlertTriangle,
  Flame,
  ArrowRight,
  TrendingDown,
  TrendingUp,
  RefreshCw,
} from "lucide-react";
import {
  FAIR_KITCHEN_MARKET_DATA,
  PUBLIC_FACILITIES_DATA,
} from "@/lib/healthcarePricingData";
import {
  BAJUS_GOLD_SILVER_RATES,
  BANGLADESH_FOREX_RATES,
} from "@/lib/forexRatesData";

export function DailyMarketAndCivicTools() {
  const [activeCivicFilter, setActiveCivicFilter] = useState<string>("all");
  const [bajaarItems, setBajaarItems] = useState<any[]>(FAIR_KITCHEN_MARKET_DATA);
  const [bajaarDateBn, setBajaarDateBn] = useState<string>("");
  const [isLiveBajaar, setIsLiveBajaar] = useState<boolean>(false);

  // Fetch real-time market API so prices auto-update live
  useEffect(() => {
    async function loadLiveBajaar() {
      try {
        const res = await fetch("/api/bajaar");
        if (res.ok) {
          const data = await res.json();
          if (data.items && data.items.length > 0) {
            // Take top 6 staple items for preview
            const previewItems = data.items.slice(0, 6).map((item: any) => ({
              id: item.id,
              nameBn: item.nameBn,
              unitBn: item.unitBn,
              fairPriceBn: item.tcbPrice ? `৳${item.tcbPrice}` : item.todayPriceBn,
              generalMarketPriceBn: item.prevPriceBn || `৳${item.maxPrice}`,
              tcbSavingBn: item.tcbPrice ? `সাশ্রয় ৳${item.maxPrice - item.tcbPrice}` : item.trend === "down" ? "দাম কমেছে" : "বাজারদর",
              trend: item.trend,
            }));
            setBajaarItems(previewItems);
            setBajaarDateBn(data.displayDateBn);
            setIsLiveBajaar(true);
          }
        }
      } catch (err) {
        console.warn("Failed to load real-time bajaar preview:", err);
      }
    }
    loadLiveBajaar();
    const timer = setInterval(loadLiveBajaar, 5 * 60 * 1000); // Auto-sync every 5 mins
    return () => clearInterval(timer);
  }, []);

  const filteredFacilities =
    activeCivicFilter === "all"
      ? PUBLIC_FACILITIES_DATA
      : PUBLIC_FACILITIES_DATA.filter((f) => f.category === activeCivicFilter);

  return (
    <div className="space-y-6">
      {/* 1. Fair Market Prices & Public Facilities Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: নিত্যপ্রয়োজনীয় সাশ্রয়ী বাজারদর */}
        <div className="rounded-3xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400">
                <ShoppingBag className="h-5 w-5" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white">
                    নিত্যপ্রয়োজনীয় সাশ্রয়ী বাজারদর
                  </h3>
                  {isLiveBajaar && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white font-black text-[9px] animate-pulse">
                      LIVE
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-zinc-500">
                  {bajaarDateBn ? `${bajaarDateBn} • ` : ""}কারওয়ান বাজার ও টিসিবি দৈনিক সাশ্রয়ী তালিকা
                </p>
              </div>
            </div>
            <Link
              href="/bajaar"
              className="text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1 shrink-0"
            >
              <span>সকল কাঁচাবাজার ও টিসিবি</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            {bajaarItems.map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-2xl bg-zinc-50/70 dark:bg-zinc-800/50 border border-zinc-200/70 dark:border-zinc-700/60 flex items-center justify-between"
              >
                <div>
                  <p className="font-black text-zinc-800 dark:text-zinc-200">{item.nameBn}</p>
                  <p className="text-[10px] text-zinc-500">{item.unitBn}</p>
                  <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100/70 dark:bg-emerald-950/50 px-1.5 py-0.2 rounded-md">
                    {item.tcbSavingBn}
                  </span>
                </div>
                <div className="text-right">
                  <p className="font-black text-sm text-amber-700 dark:text-amber-400 font-mono">
                    {item.fairPriceBn}
                  </p>
                  <p className="text-[10px] text-zinc-400 line-through">
                    সাধারণ: {item.generalMarketPriceBn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: পাবলিক টয়লেট, নামাজের স্থান ও এটিএম বুথ ট্র্যাকার */}
        <div className="rounded-3xl border border-sky-200 dark:border-sky-900/50 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-400">
                🚻
              </span>
              <div>
                <h3 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white">
                  টয়লেট, নামাজের স্থান ও এটিএম বুথ
                </h3>
                <p className="text-[11px] text-zinc-500">
                  জরুরি প্রয়োজনে আশপাশের পাবলিক সুবিধা ও লোকেশন
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[11px]">
              {[
                { id: "all", label: "সব" },
                { id: "toilet", label: "টয়লেট" },
                { id: "prayer", label: "নামাজ" },
                { id: "atm", label: "বুথ" },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveCivicFilter(f.id)}
                  className={`px-2.5 py-1 rounded-xl font-bold cursor-pointer transition-all ${
                    activeCivicFilter === f.id
                      ? "bg-sky-600 text-white"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 text-xs max-h-[260px] overflow-y-auto pr-1">
            {filteredFacilities.slice(0, 5).map((fac) => (
              <div
                key={fac.id}
                className="p-3 rounded-2xl bg-zinc-50/70 dark:bg-zinc-800/50 border border-zinc-200/70 dark:border-zinc-700/60 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-black text-zinc-800 dark:text-zinc-200 truncate">
                      {fac.titleBn}
                    </span>
                    <span className="text-[9px] px-1.5 py-0.2 rounded-full font-bold bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                      {fac.category === "toilet" ? "পাবলিক টয়লেট" : fac.category === "prayer" ? "নামাজের স্থান" : "ATM বুথ"}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-500 truncate flex items-center gap-1 mt-0.5">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span>{fac.locationBn}</span>
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 block">
                    {fac.featuresBn}
                  </span>
                  <span className="text-[9px] text-zinc-400">
                    {fac.timingsBn}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: বাজুস স্বর্ণের দাম, প্রবাসী রেমিট্যান্স ও জমির হিসাব / স্মার্ট ক্যালকুলেটর হাব */}
      <div className="rounded-3xl border border-amber-300/80 dark:border-amber-900/60 bg-gradient-to-br from-amber-50/60 via-white to-emerald-50/40 dark:from-amber-950/20 dark:via-zinc-900 dark:to-emerald-950/15 p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-200/70 dark:border-zinc-800 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="p-2.5 rounded-2xl bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 text-lg">
              🥇
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white">
                  স্বর্ণের বাজারদর (BAJUS), প্রবাসী রেমিট্যান্স ও জমির হিসাব হাব
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 px-2.5 py-0.5 text-[10px] font-black text-emerald-700 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span>লাইভ রেট</span>
                </span>
              </div>
              <p className="text-[11px] text-zinc-500">
                ২২ ও ২১ ক্যারেট সোনার ভরি দর, ২.৫% প্রণোদনাসহ ডলার/রিয়াল রেট এবং শতক-কাঠা জমির মাপ ক্যালকুলেটর
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/forex"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white px-3.5 py-2 text-xs font-black shadow-xs transition-all"
            >
              <span>🥇 স্বর্ণ ও রেমিট্যান্স পেজ</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/gov-services?tab=smart_tools&tool=land"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-2 text-xs font-black shadow-xs transition-all"
            >
              <span>📐 জমির হিসাব ক্যালকুলেটর</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: BAJUS Gold Rates */}
          <div className="rounded-2xl border border-amber-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                <span>🥇 আজকের স্বর্ণের ভরি দর (BAJUS)</span>
              </span>
              <Link
                href="/forex#gold"
                className="text-[11px] font-bold text-amber-600 hover:underline"
              >
                ভরি ক্যালকুলেটর →
              </Link>
            </div>
            <div className="space-y-2 text-xs">
              {BAJUS_GOLD_SILVER_RATES.slice(0, 3).map((g) => (
                <div
                  key={g.id}
                  className="flex items-center justify-between rounded-xl bg-amber-50/60 dark:bg-zinc-800/60 px-3 py-2 border border-amber-100 dark:border-zinc-700/60"
                >
                  <div>
                    <span className="font-bold text-zinc-900 dark:text-zinc-100 block">
                      {g.caratBn}
                    </span>
                    <span className="text-[10px] text-zinc-500">
                      প্রতি গ্রাম: ৳{g.pricePerGramTk.toLocaleString("bn-BD")}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-black font-mono text-sm text-amber-700 dark:text-amber-400">
                      ৳{g.pricePerBhoriTk.toLocaleString("bn-BD")}
                    </span>
                    <span className="text-[9px] text-zinc-400 block">প্রতি ভরি</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Remittance & Forex Rates */}
          <div className="rounded-2xl border border-emerald-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                <span>💱 প্রবাসী রেমিট্যান্স (+২.৫% প্রণোদনা)</span>
              </span>
              <Link
                href="/forex"
                className="text-[11px] font-bold text-emerald-600 hover:underline"
              >
                সব মুদ্রা দেখুন →
              </Link>
            </div>
            <div className="space-y-2 text-xs">
              {BANGLADESH_FOREX_RATES.slice(0, 3).map((c) => (
                <div
                  key={c.code}
                  className="flex items-center justify-between rounded-xl bg-emerald-50/60 dark:bg-zinc-800/60 px-3 py-2 border border-emerald-100 dark:border-zinc-700/60"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base">{c.flagEmoji}</span>
                    <div>
                      <span className="font-bold text-zinc-900 dark:text-zinc-100 block">
                        {c.nameBn} ({c.code})
                      </span>
                      <span className="text-[10px] text-zinc-500">
                        ব্যাংক ক্রয়: ৳{c.bankBuyingTk.toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-black font-mono text-sm text-emerald-700 dark:text-emerald-400">
                      ৳{c.remittanceIncentiveRateTk.toFixed(2)}
                    </span>
                    <span className="text-[9px] text-emerald-600 dark:text-emerald-400 block">
                      প্রণোদনাসহ
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3: Direct Civic Calculators (Land, Electricity, Zakat, Prize Bond) */}
          <div className="rounded-2xl border border-sky-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-sky-800 dark:text-sky-300">
                🧮 জরুরি নাগরিক হিসাব ও চেকার
              </span>
              <Link
                href="/gov-services?tab=smart_tools"
                className="text-[11px] font-bold text-sky-600 hover:underline"
              >
                সব টুলস →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-2 text-xs">
              <Link
                href="/gov-services?tab=smart_tools&tool=land"
                className="flex items-center justify-between rounded-xl bg-sky-50/70 dark:bg-zinc-800/70 hover:bg-sky-100/80 px-3 py-2.5 border border-sky-200/70 dark:border-zinc-700 transition-colors"
              >
                <div>
                  <span className="font-black text-zinc-900 dark:text-white block">
                    📐 জমির হিসাব ও মাপ কনভার্টার
                  </span>
                  <span className="text-[10px] text-zinc-500">
                    শতক, কাঠা, বিঘা, একর ও বর্গফুট রূপান্তর
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 text-sky-600 shrink-0" />
              </Link>

              <Link
                href="/gov-services?tab=smart_tools&tool=electricity"
                className="flex items-center justify-between rounded-xl bg-amber-50/70 dark:bg-zinc-800/70 hover:bg-amber-100/80 px-3 py-2.5 border border-amber-200/70 dark:border-zinc-700 transition-colors"
              >
                <div>
                  <span className="font-black text-zinc-900 dark:text-white block">
                    ⚡ বিদ্যুৎ বিল ও যাকাত ক্যালকুলেটর
                  </span>
                  <span className="text-[10px] text-zinc-500">
                    বিইআরসি স্ল্যাব বিল ও নিসাব যাকাত হিসাব
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 text-amber-600 shrink-0" />
              </Link>

              <Link
                href="/gov-services?tab=prizebond"
                className="flex items-center justify-between rounded-xl bg-purple-50/70 dark:bg-zinc-800/70 hover:bg-purple-100/80 px-3 py-2.5 border border-purple-200/70 dark:border-zinc-700 transition-colors"
              >
                <div>
                  <span className="font-black text-zinc-900 dark:text-white block">
                    🏆 প্রাইজবন্ড ড্র ফলাফল চেকার
                  </span>
                  <span className="text-[10px] text-zinc-500">
                    ১০০ টাকার প্রাইজবন্ড নম্বর এক ক্লিকে যাচাই
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 text-purple-600 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
