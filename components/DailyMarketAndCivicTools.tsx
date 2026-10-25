// components/DailyMarketAndCivicTools.tsx - Fair Market Prices, Public Facilities & Compact Smart Tools Accordion
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  TrendingDown,
  TrendingUp,
  MapPin,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Calculator,
  Award,
  Sparkles,
  Zap,
  Scale,
  CreditCard,
  Building,
  CheckCircle2,
} from "lucide-react";
import {
  FAIR_KITCHEN_MARKET_DATA,
  PUBLIC_FACILITIES_DATA,
} from "@/lib/healthcarePricingData";

export function DailyMarketAndCivicTools() {
  const [facilitiesTab, setFacilitiesTab] = useState<"all" | "toilet" | "prayer" | "atm">("all");
  const [toolsAccordionOpen, setToolsAccordionOpen] = useState(false);

  // Filter facilities
  const filteredFacilities = PUBLIC_FACILITIES_DATA.filter((f) =>
    facilitiesTab === "all" ? true : f.category === facilitiesTab
  );

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
      {/* 1. Fair Market Prices & Public Facilities Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: আজকের ন্যায্য কাঁচাবাজার দর */}
        <div className="rounded-3xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400">
                🛒
              </span>
              <div>
                <h3 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white">
                  আজকের ন্যায্য কাঁচাবাজার দর
                </h3>
                <p className="text-[11px] text-zinc-500">টিসিবি ও কৃষি বিপণন অধিদপ্তর ন্যায্যমূল্য গাইড</p>
              </div>
            </div>

            <Link
              href="/bajaar"
              className="text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1"
            >
              <span>সকল দরদাম</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            {FAIR_KITCHEN_MARKET_DATA.map((item) => (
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
                <p className="text-[11px] text-zinc-500">ঢাকা শহরের আধুনিক পাবলিক ফ্যাসিলিটি ফাইন্ডার</p>
              </div>
            </div>

            {/* Category tabs */}
            <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl text-[11px] font-bold self-start sm:self-auto">
              <button
                onClick={() => setFacilitiesTab("all")}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  facilitiesTab === "all" ? "bg-sky-600 text-white" : "text-zinc-600 dark:text-zinc-300"
                }`}
              >
                সব
              </button>
              <button
                onClick={() => setFacilitiesTab("toilet")}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  facilitiesTab === "toilet" ? "bg-sky-600 text-white" : "text-zinc-600 dark:text-zinc-300"
                }`}
              >
                🚻 টয়লেট
              </button>
              <button
                onClick={() => setFacilitiesTab("prayer")}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  facilitiesTab === "prayer" ? "bg-sky-600 text-white" : "text-zinc-600 dark:text-zinc-300"
                }`}
              >
                🕌 নামাজ
              </button>
              <button
                onClick={() => setFacilitiesTab("atm")}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  facilitiesTab === "atm" ? "bg-sky-600 text-white" : "text-zinc-600 dark:text-zinc-300"
                }`}
              >
                🏧 এটিএম
              </button>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            {filteredFacilities.map((f) => (
              <div
                key={f.id}
                className="p-3 rounded-2xl bg-zinc-50/70 dark:bg-zinc-800/50 border border-zinc-200/70 dark:border-zinc-700/60 flex items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <h4 className="font-black text-xs text-zinc-900 dark:text-white">{f.titleBn}</h4>
                  <p className="text-[11px] text-zinc-500 flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-sky-600 shrink-0" />
                    <span>{f.locationBn}</span>
                  </p>
                  <p className="text-[10px] text-zinc-600 dark:text-zinc-300 leading-snug">
                    {f.featuresBn}
                  </p>
                  <span className="text-[10px] font-bold text-sky-700 dark:text-sky-300">
                    🕒 {f.timingsBn}
                  </span>
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    f.googleMapsQuery
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white dark:bg-zinc-700 border border-zinc-200 dark:border-zinc-600 hover:bg-sky-50 dark:hover:bg-zinc-600 text-sky-700 dark:text-sky-300 transition-colors shrink-0"
                  title="গুগল ম্যাপে লোকেশন দেখুন"
                >
                  <MapPin className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Compact Collapsible Accordion for Secondary Smart Civic Tools */}
      <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 transition-all">
        <button
          onClick={() => setToolsAccordionOpen(!toolsAccordionOpen)}
          className="w-full flex items-center justify-between gap-3 text-left font-black text-xs sm:text-sm text-zinc-900 dark:text-white cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>স্মার্ট নাগরিক টুলস ড্রয়ার (প্রাইজবন্ড চেকার, বিদ্যুৎ বিল ও ভূমি পরিমাপ ক্যালকুলেটর)</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-zinc-500">
            <span>{toolsAccordionOpen ? "সংকুচিত করুন" : "টুলস খুলুন"}</span>
            {toolsAccordionOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </div>
        </button>

        {toolsAccordionOpen && (
          <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs animate-in fade-in duration-150">
            {/* Tool 1: Prize Bond Checker */}
            <Link
              href="/gov-services?tab=prizebond"
              className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700 hover:border-emerald-400 transition-all space-y-1 block group"
            >
              <div className="flex items-center justify-between">
                <span className="font-black text-zinc-900 dark:text-white flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-amber-500" />
                  <span>১০০৳ প্রাইজবন্ড ড্র</span>
                </span>
                <span className="text-[10px] text-emerald-600 font-bold group-hover:underline">যাচাই ➔</span>
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                ১১৮তম ড্র রেজাল্ট ও ৬ লাখ টাকার প্রথম পুরস্কার মেলানোর লাইভ নম্বর সার্চ চেকার।
              </p>
            </Link>

            {/* Tool 2: Electricity Bill Calculator */}
            <Link
              href="/gov-services?tab=smart_tools"
              className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700 hover:border-emerald-400 transition-all space-y-1 block group"
            >
              <div className="flex items-center justify-between">
                <span className="font-black text-zinc-900 dark:text-white flex items-center gap-1.5">
                  <Zap className="h-4 w-4 text-amber-500" />
                  <span>বিদ্যুৎ বিল ক্যালকুলেটর</span>
                </span>
                <span className="text-[10px] text-emerald-600 font-bold group-hover:underline">হিসাব ➔</span>
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                ডেসকো/ডিপিডিসি ও পল্লী বিদ্যুতের ইউনিট অনুযায়ী স্ল্যাবভিত্তিক বিদ্যুৎ বিল পরিমাপ করুন।
              </p>
            </Link>

            {/* Tool 3: Land Area Converter */}
            <Link
              href="/gov-services?tab=smart_tools"
              className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700 hover:border-emerald-400 transition-all space-y-1 block group"
            >
              <div className="flex items-center justify-between">
                <span className="font-black text-zinc-900 dark:text-white flex items-center gap-1.5">
                  <Scale className="h-4 w-4 text-emerald-600" />
                  <span>জমির পরিমাপ ও রূপান্তর</span>
                </span>
                <span className="text-[10px] text-emerald-600 font-bold group-hover:underline">হিসাব ➔</span>
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                শতক, কাঠা, বিঘা, একর, ছটাক ও বর্গফুটে তাৎক্ষণিক সঠিক রূপান্তর নির্দেশিকা।
              </p>
            </Link>

            {/* Tool 4: Zakat Calculator */}
            <Link
              href="/gov-services?tab=smart_tools"
              className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700 hover:border-emerald-400 transition-all space-y-1 block group"
            >
              <div className="flex items-center justify-between">
                <span className="font-black text-zinc-900 dark:text-white flex items-center gap-1.5">
                  <CreditCard className="h-4 w-4 text-purple-600" />
                  <span>যাকাত ক্যালকুলেটর</span>
                </span>
                <span className="text-[10px] text-emerald-600 font-bold group-hover:underline">হিসাব ➔</span>
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                ক্যাশ, স্বর্ণ, রুপা, শেয়ার মার্কেট ও ঋণের বিপরীতে নিসাব অনুযায়ী ২.৫% যাকাত গণনা।
              </p>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
