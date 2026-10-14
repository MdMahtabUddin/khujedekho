// app/trains/page.tsx - Bangladesh Railway Intercity Trains Schedules from Dhaka
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { DHAKA_INTERCITY_TRAINS, IntercityTrain } from "@/lib/extraCivicData";
import {
  ArrowLeft,
  Train,
  Clock,
  MapPin,
  Calendar,
  ExternalLink,
  Search,
  PhoneCall,
  Sparkles,
} from "lucide-react";

export default function TrainsSchedulePage() {
  const { lang } = useLanguage();
  const [search, setSearch] = useState("");
  const [selectedDest, setSelectedDest] = useState("all");

  const destinations = ["all", "চট্টগ্রাম", "সিলেট", "রাজশাহী", "খুলনা", "দেওয়ানগঞ্জ বাজার (জামালপুর)", "বেনাপোল (ভারত সীমান্ত)"];

  const filteredTrains = DHAKA_INTERCITY_TRAINS.filter((t) => {
    if (selectedDest !== "all" && !t.destinationBn.includes(selectedDest)) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        t.nameBn.toLowerCase().includes(q) ||
        t.nameEn.toLowerCase().includes(q) ||
        t.destinationBn.toLowerCase().includes(q) ||
        t.trainNo.includes(q)
      );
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
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-600 text-white shadow-xs">
              <Train className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "বাংলাদেশ রেলওয়ে আন্তঃনগর ট্রেন সময়সূচি" : "Bangladesh Railway Intercity Train Schedules"}
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                কমলাপুর ও বিমানবন্দর রেলওয়ে স্টেশন থেকে দেশের সকল আন্তঃনগর ট্রেনের সময়, সাপ্তাহিক বন্ধ ও রুট।
              </p>
            </div>
          </div>

          {/* Search & Destination Filter */}
          <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ট্রেন বা গন্তব্যের নাম খুঁজুন..."
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full scrollbar-none pb-1">
              {destinations.map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDest(d)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                    selectedDest === d
                      ? "bg-amber-600 text-white shadow-xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {d === "all" ? "সকল গন্তব্য" : d}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Train Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTrains.map((tr) => (
            <div
              key={tr.trainNo}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 flex flex-col justify-between space-y-4 hover:border-amber-300 transition-all"
            >
              <div>
                <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
                  <div>
                    <span className="text-[10px] font-black text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 px-2 py-0.5 rounded-sm">
                      ট্রেন নং {tr.trainNo}
                    </span>
                    <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 mt-1">
                      {tr.nameBn}
                    </h3>
                  </div>

                  <span className="rounded-full bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300 text-[10px] font-bold px-2.5 py-0.5">
                    বন্ধ: {tr.offDayBn}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-zinc-500 font-bold">ঢাকা ছাড়ার সময়:</span>
                    <p className="text-base font-black text-emerald-800 dark:text-emerald-400 font-mono">
                      {tr.departureDhaka}
                    </p>
                    <span className="text-[10px] text-zinc-400">কমলাপুর ও বিমানবন্দর</span>
                  </div>

                  <div className="space-y-0.5 text-right">
                    <span className="text-[10px] text-zinc-500 font-bold">গন্তব্যে পৌঁছার সময়:</span>
                    <p className="text-base font-black text-zinc-900 dark:text-white font-mono">
                      {tr.arrivalDestination}
                    </p>
                    <span className="text-[10px] text-zinc-400 font-bold">{tr.destinationBn}</span>
                  </div>
                </div>

                <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400 rounded-xl bg-zinc-50 p-2.5 dark:bg-zinc-850">
                  📍 <strong>ভায়া রুট:</strong> {tr.routeViaBn}
                </p>
              </div>

              <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                <span className="text-zinc-500">অনলাইন ই-টিকিট ও কাউন্টার</span>
                <a
                  href="https://eticket.railway.gov.bd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-amber-700 hover:text-amber-800 dark:text-amber-400"
                >
                  <span>টিকিট বুকিং</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Railway Tips & Helpline Card */}
        <div className="rounded-3xl border border-amber-200 bg-amber-50/50 p-6 dark:border-amber-950 dark:bg-amber-950/20 space-y-3">
          <h4 className="text-sm font-black text-amber-950 dark:text-amber-200 flex items-center gap-2">
            <span>💡 বাংলাদেশ রেলওয়ে জরুরি তথ্য ও হটলাইন</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-zinc-700 dark:text-zinc-300">
            <p>• <strong>টিকিট বিক্রির সময়:</strong> প্রতিদিন সকাল ৮:০০ টায় পশ্চিমাঞ্চল ও দুপুর ২:০০ টায় পূর্বাঞ্চলের ট্রেনের টিকিট অনলাইন উন্মুক্ত হয়।</p>
            <p>• <strong>রেলওয়ে হেল্পলাইন:</strong> ১৩১ অথবা ১৬২২২ (যেকোনো অভিযোগ ও ট্রেনের লাইভ লোকেশন জানতে)।</p>
            <p>• <strong>কমলাপুর অনুসন্ধান ডেস্ক:</strong> +880 2-9358634 (২৪ ঘণ্টা ইনফরমেশন কাউন্টার)।</p>
          </div>
        </div>
      </main>
    </div>
  );
}
