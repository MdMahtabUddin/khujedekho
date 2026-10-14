// app/bajaar/page.tsx - Daily Kitchen Market & Commodity Prices (ঢাকার কাঁচাবাজার দরদাম)
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { DAILY_KITCHEN_MARKET, KitchenMarketItem } from "@/lib/extraCivicData";
import {
  ArrowLeft,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Minus,
  Search,
  Sparkles,
  Calculator,
  Store,
} from "lucide-react";

export default function KitchenMarketPage() {
  const { lang } = useLanguage();
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("all");

  const categories = ["all", "চাল ও খাদ্যশস্য", "সবজি", "পোল্ট্রি ও ডিম", "মাংস ও পোল্ট্রি", "মাছ", "মসলা ও কন্দ", "ভোজ্যতেল", "ডাল"];

  const filteredItems = DAILY_KITCHEN_MARKET.filter((item) => {
    if (selectedCat !== "all" && item.categoryBn !== selectedCat) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const match =
        item.nameBn.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.categoryBn.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 dark:bg-zinc-950 font-sans">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 mb-2 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
          </Link>
          <div className="flex items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-xs">
              <ShoppingCart className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "ঢাকার নিত্যপ্রয়োজনীয় পণ্যের কাঁচাবাজার দরদাম" : "Dhaka Kitchen Market & Commodity Prices"}
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                কারওয়ান বাজার ও টিসিবির আজকের পাইকারি ও খুচরা দরদাম — বাজারে যাওয়ার আগে জেনে নিন সঠিক মূল্য।
              </p>
            </div>
          </div>

          {/* Search & Category Filter */}
          <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="চাল, পেঁয়াজ, ডিম, মুরগি খুঁজুন..."
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full scrollbar-none pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCat(cat)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                    selectedCat === cat
                      ? "bg-teal-600 text-white shadow-xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {cat === "all" ? "সব পণ্য" : cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Market Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 flex flex-col justify-between space-y-3 hover:border-teal-300 transition-all"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-teal-800 dark:text-teal-300 bg-teal-50 dark:bg-teal-950 px-2 py-0.5 rounded-full border border-teal-200 dark:border-teal-900">
                    {item.categoryBn}
                  </span>

                  {item.trend === "down" ? (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full">
                      <TrendingDown className="h-3 w-3" />
                      দাম কমেছে
                    </span>
                  ) : item.trend === "up" ? (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-rose-700 bg-rose-50 dark:bg-rose-950 px-2 py-0.5 rounded-full">
                      <TrendingUp className="h-3 w-3" />
                      দাম বেড়েছে
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-zinc-600 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-full">
                      <Minus className="h-3 w-3" />
                      অপরিবর্তিত
                    </span>
                  )}
                </div>

                <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 mt-2">
                  {item.nameBn}
                </h3>
                <span className="text-xs text-zinc-500 font-bold">একক: {item.unitBn}</span>

                {/* Prices */}
                <div className="mt-3 grid grid-cols-2 gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <div>
                    <span className="text-[10px] text-zinc-500 block">খুচরা বাজার দর:</span>
                    <span className="text-lg font-black text-zinc-900 dark:text-white font-mono">
                      {item.retailPrice}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-zinc-500 block">পাইকারি দর:</span>
                    <span className="text-sm font-bold text-zinc-600 dark:text-zinc-400 font-mono">
                      {item.wholesalePrice}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-zinc-50 p-2 text-[11px] text-zinc-600 dark:bg-zinc-800/60 dark:text-zinc-400">
                💡 {item.trendNoteBn}
              </div>
            </div>
          ))}
        </div>

        {/* Famous Wholesale Markets Info */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
          <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Store className="h-4 w-4 text-teal-600" />
            <span>ঢাকার প্রধান পাইকারি কাঁচাবাজার ও সময়সূচি</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-zinc-600 dark:text-zinc-300">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1">
              <h4 className="font-black text-zinc-900 dark:text-zinc-100 text-sm">১. কারওয়ান বাজার</h4>
              <p>• দেশের বৃহত্তম পাইকারি কাঁচাবাজার।</p>
              <p>• সবচেয়ে সুলভ সময়: রাত ১২:০০ টা থেকে ভোর ৬:০০ টা পর্যন্ত।</p>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1">
              <h4 className="font-black text-zinc-900 dark:text-zinc-100 text-sm">২. শ্যামবাজার (বুড়িগঙ্গা তীর)</h4>
              <p>• পেঁয়াজ, রসুন, আদা ও আলুর শীর্ষ পাইকারি আড়ত।</p>
              <p>• ভোর ৪:০০ টা থেকে সকাল ৯:০০ টা পর্যন্ত কেনাবেচা।</p>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1">
              <h4 className="font-black text-zinc-900 dark:text-zinc-100 text-sm">৩. কাপ্তান বাজার ও বাদামতলী</h4>
              <p>• কাপ্তান বাজার: ডিম ও মুরগির পাইকারি কেন্দ্র।</p>
              <p>• বাদামতলী: ফলমূল ও আপেল-কমলার প্রধান আড়ত।</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
