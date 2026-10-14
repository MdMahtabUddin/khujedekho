// app/buses/page.tsx - Dhaka City Local Bus Routes & Stop Finder
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  DHAKA_BUS_ROUTES,
  findMatchingBuses,
  LocalBus,
} from "@/lib/bangladeshTransitData";
import {
  ArrowLeft,
  Bus,
  Search,
  MapPin,
  ArrowRight,
  Sparkles,
  Info,
  Navigation,
} from "lucide-react";

export default function BusRoutesPage() {
  const { lang } = useLanguage();
  const [fromQuery, setFromQuery] = useState("");
  const [toQuery, setToQuery] = useState("");
  const [selectedBus, setSelectedBus] = useState<LocalBus | null>(null);

  const matchedBuses = findMatchingBuses(fromQuery, toQuery);

  const quickStops = ["মিরপুর ১০", "ফার্মগেট", "উত্তরা", "শাহবাগ", "মতিঝিল", "ধানমন্ডি", "গুলশান", "যাত্রাবাড়ী", "মোহাম্মদপুর", "বিমানবন্দর"];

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
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-xs">
              <Bus className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "ঢাকা সিটি লোকাল বাস রুট ফাইন্ডার" : "Dhaka City Local Bus Route Finder"}
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                কোন বাসে কোথায় যাওয়া যায় — স্টপেজ, রুট ম্যাপ ও সরকারি ভাড়ার তালিকা এক নজরে খুঁজুন।
              </p>
            </div>
          </div>

          {/* Interactive Route Finder Input Box */}
          <div className="mt-6 rounded-3xl border border-blue-200 bg-blue-50/50 p-4 sm:p-5 dark:border-blue-900 dark:bg-blue-950/20">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="relative">
                <MapPin className="absolute left-3.5 top-3 h-4 w-4 text-blue-600" />
                <input
                  type="text"
                  value={fromQuery}
                  onChange={(e) => setFromQuery(e.target.value)}
                  placeholder="কোথা থেকে উঠবেন? (উদা: মিরপুর ১০, উত্তরা)..."
                  className="w-full rounded-2xl border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="relative">
                <Navigation className="absolute left-3.5 top-3 h-4 w-4 text-emerald-600" />
                <input
                  type="text"
                  value={toQuery}
                  onChange={(e) => setToQuery(e.target.value)}
                  placeholder="কোথায় যাবেন? (উদা: মতিঝিল, ধানমন্ডি, বাড্ডা)..."
                  className="w-full rounded-2xl border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Quick Stop Suggestions */}
            <div className="mt-3 flex items-center gap-1.5 overflow-x-auto scrollbar-none text-[11px] font-bold">
              <span className="text-zinc-500 whitespace-nowrap">জনপ্রিয় স্টপেজ:</span>
              {quickStops.map((st) => (
                <button
                  key={st}
                  onClick={() => {
                    if (!fromQuery) setFromQuery(st);
                    else setToQuery(st);
                  }}
                  className="rounded-xl border border-zinc-200 bg-white px-2.5 py-1 text-zinc-700 hover:border-blue-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 whitespace-nowrap"
                >
                  {st}
                </button>
              ))}
              {(fromQuery || toQuery) && (
                <button
                  onClick={() => {
                    setFromQuery("");
                    setToQuery("");
                  }}
                  className="rounded-xl bg-zinc-200 px-2 py-1 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200 whitespace-nowrap"
                >
                  রিসেট ✕
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <span>পাওয়া গেছে {matchedBuses.length} টি বাসের রুট</span>
          </h2>
          <span className="text-xs text-zinc-500 font-bold">
            সিটিং ও লোকাল সার্ভিস
          </span>
        </div>

        {/* Bus Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {matchedBuses.map((bus) => (
            <div
              key={bus.id}
              className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 flex flex-col justify-between space-y-4 hover:border-blue-300 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                  <div className="flex items-center gap-2.5">
                    <span className={`rounded-xl px-2.5 py-1 text-xs font-black shadow-xs ${bus.colorClass}`}>
                      🚌 {bus.nameBn}
                    </span>
                    <span className="text-[11px] text-zinc-500 font-bold hidden sm:inline">
                      {bus.nameEn}
                    </span>
                  </div>
                  <span className="rounded-full bg-blue-50 text-blue-800 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-bold px-2 py-0.5">
                    {bus.serviceTypeBn}
                  </span>
                </div>

                {/* Route Overview */}
                <div className="mt-3 flex items-center justify-between text-xs font-black text-zinc-900 dark:text-white">
                  <span className="flex items-center gap-1 text-blue-700 dark:text-blue-300">
                    🟢 {bus.originBn}
                  </span>
                  <ArrowRight className="h-4 w-4 text-zinc-400" />
                  <span className="flex items-center gap-1 text-rose-700 dark:text-rose-300">
                    🔴 {bus.destinationBn}
                  </span>
                </div>

                {/* Detailed Route path */}
                <div className="mt-2.5 rounded-2xl bg-zinc-50 p-3 text-xs text-zinc-600 dark:bg-zinc-800/60 dark:text-zinc-300 leading-relaxed">
                  <strong>রুট:</strong> {bus.routeViaBn}
                </div>
              </div>

              {/* Fares & Major Stops pills */}
              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-zinc-400 block font-bold">আনুমানিক ভাড়া:</span>
                  <span className="text-sm font-black text-zinc-900 dark:text-white font-mono">
                    {bus.fareMinMaxBn}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-zinc-400 block font-bold">প্রধান স্টপেজ:</span>
                  <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                    {bus.stopsBn.length} টি স্টপ
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
