// app/metro/page.tsx - Dedicated Dhaka Metro Rail MRT-6 Smart Transit Guide & Fare Calculator
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  METRO_STATIONS,
  calculateMetroFare,
  MetroStation,
} from "@/lib/extraCivicData";
import {
  ArrowLeft,
  Train,
  Clock,
  CreditCard,
  MapPin,
  ShieldCheck,
  PhoneCall,
  Sparkles,
  ArrowRight,
  Info,
} from "lucide-react";

export default function MetroPage() {
  const { lang } = useLanguage();
  const [fromStationId, setFromStationId] = useState<string>("uttara-north");
  const [toStationId, setToStationId] = useState<string>("motijheel");

  const fareResult = calculateMetroFare(fromStationId, toStationId);

  const swapStations = () => {
    const temp = fromStationId;
    setFromStationId(toStationId);
    setToStationId(temp);
  };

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
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-xs">
              <Train className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "ঢাকা মেট্রোরেল (MRT Line-6) স্মার্ট গাইড ও ভাড়া" : "Dhaka Metro Rail MRT-6 Guide & Fare"}
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                উত্তরা উত্তর (দিয়াবাড়ী) ⇋ মতিঝিল ১৬টি স্টেশনের রিয়েল-টাইম ভাড়া, সময়সূচি ও এমআরটি পাস ডিসকাউন্ট।
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* INTERACTIVE FARE CALCULATOR */}
        <div className="rounded-3xl border border-emerald-300/80 bg-linear-to-br from-emerald-50/60 via-white to-white p-6 sm:p-8 shadow-xs dark:border-emerald-900 dark:from-emerald-950/20 dark:via-zinc-900 dark:bg-zinc-900 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-emerald-100 pb-4 dark:border-zinc-800">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-2.5 py-0.5 rounded-full">
                স্মার্ট ক্যালকুলেটর
              </span>
              <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 mt-1">
                স্টেশন নির্বাচন করুন ও ভাড়া দেখুন
              </h2>
            </div>
            <span className="text-xs font-bold text-zinc-500">
              সর্বনিম্ন ভাড়া ২০ ৳ • র‍্যাপিড পাসে ১০% ছাড়
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-center">
            {/* From Station */}
            <div className="md:col-span-3 space-y-1.5">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
                কোথা থেকে উঠবেন (প্রস্থান স্টেশন):
              </label>
              <select
                value={fromStationId}
                onChange={(e) => setFromStationId(e.target.value)}
                className="w-full rounded-2xl border border-zinc-300 bg-white p-3 text-sm font-bold text-zinc-900 shadow-xs dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
              >
                {METRO_STATIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.order}. {s.nameBn} ({s.areaBn})
                  </option>
                ))}
              </select>
            </div>

            {/* Swap Button */}
            <div className="md:col-span-1 flex justify-center pt-3 md:pt-4">
              <button
                onClick={swapStations}
                title="স্টেশন অদল-বদল করুন"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-900 dark:text-emerald-200 transition-transform active:rotate-180"
              >
                ⇄
              </button>
            </div>

            {/* To Station */}
            <div className="md:col-span-3 space-y-1.5">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
                কোথায় যাবেন (গন্তব্য স্টেশন):
              </label>
              <select
                value={toStationId}
                onChange={(e) => setToStationId(e.target.value)}
                className="w-full rounded-2xl border border-zinc-300 bg-white p-3 text-sm font-bold text-zinc-900 shadow-xs dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
              >
                {METRO_STATIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.order}. {s.nameBn} ({s.areaBn})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Result Card */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-emerald-100 dark:border-zinc-800">
            <div className="rounded-2xl border border-emerald-200 bg-white p-5 text-center dark:border-zinc-800 dark:bg-zinc-850 space-y-1">
              <span className="text-[11px] font-bold text-zinc-500 block">সিঙ্গেল জার্নি টিকিট ভাড়া</span>
              <p className="text-3xl font-black text-emerald-800 dark:text-emerald-400 font-mono">
                {fareResult.singleFare} ৳
              </p>
              <span className="text-[10px] text-zinc-400">কাউন্টার বা ভেন্ডিং মেশিন টিকিট</span>
            </div>

            <div className="rounded-2xl border border-emerald-400 bg-emerald-600 text-white p-5 text-center shadow-md shadow-emerald-600/20 space-y-1">
              <span className="text-[11px] font-bold text-emerald-100 block">MRT / র‍্যাপিড পাস ভাড়া (১০% ছাড়)</span>
              <p className="text-3xl font-black text-white font-mono">
                {fareResult.rapidPassFare} ৳
              </p>
              <span className="text-[10px] text-emerald-200">সরাসরি কার্ড সুইপে ১০% ডিসকাউন্ট</span>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5 text-center dark:border-zinc-800 dark:bg-zinc-850 space-y-1">
              <span className="text-[11px] font-bold text-zinc-500 block">আনুমানিক সময় ও দূরত্ব</span>
              <p className="text-3xl font-black text-zinc-900 dark:text-zinc-100 font-mono">
                ~{fareResult.approxMinutes} মিনিট
              </p>
              <span className="text-[10px] text-zinc-500">{fareResult.stationCount} টি স্টেশন দূরত্ব</span>
            </div>
          </div>
        </div>

        {/* METRO OPERATING TIMINGS & RAPID PASS RULES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-3">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-black text-base">
              <Clock className="h-5 w-5" />
              <h3>মেট্রোরেল সময়সূচি ও ট্রেনের ব্যবধান</h3>
            </div>
            <div className="space-y-2 text-xs text-zinc-600 dark:text-zinc-300">
              <p>
                • <strong>শনিবার থেকে বৃহস্পতিবার:</strong> সকাল ৭:১০ থেকে রাত ৯:৪০ পর্যন্ত নিয়মিত ট্রেন চলে।
              </p>
              <p>
                • <strong>শুক্রবার বিশেষ সময়:</strong> দুপুর ৩:০০ থেকে রাত ৯:৪০ পর্যন্ত ট্রেন চলাচল করে (সকালে বন্ধ থাকে)।
              </p>
              <p>
                • <strong>পিক আওয়ার (সকাল ৮:০০ – ১১:০০ ও বিকাল ৪:০০ – রাত ৮:০০):</strong> প্রতি ৮ মিনিট পরপর ট্রেন ছাড়ে।
              </p>
              <p>
                • <strong>অফ-পিক আওয়ার:</strong> প্রতি ১০ থেকে ১২ মিনিট পরপর ট্রেন চলাচল করে।
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-3">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-black text-base">
              <CreditCard className="h-5 w-5" />
              <h3>এমআরটি ও র‍্যাপিড পাস নেওয়ার নিয়ম</h3>
            </div>
            <div className="space-y-2 text-xs text-zinc-600 dark:text-zinc-300">
              <p>
                • <strong>পাস কেনা:</strong> যেকোনো মেট্রো স্টেশনের টিকিট কাউন্টারে ৫০০ টাকা দিয়ে কার্ড সংগ্রহ করা যায় (২০০ টাকা জামানত + ৩০০ টাকা ব্যালেন্স)।
              </p>
              <p>
                • <strong>১০% ছাড়:</strong> প্রতিটি ট্রিপে স্বয়ংক্রিয়ভাবে মূল ভাড়ার উপর ১০% ছাড় প্রযোজ্য।
              </p>
              <p>
                • <strong>রিচার্জ:</strong> ভেন্ডিং মেশিন বা কাউন্টার থেকে সর্বনিম্ন ১০০ টাকা থেকে সর্বোচ্চ ১০,০০০ টাকা রিচার্জ সম্ভব।
              </p>
              <p>
                • <strong>হেল্পলাইন:</strong> ১৬১২২ (মেট্রোরেল ও যাত্রী সহায়তার হটলাইন)।
              </p>
            </div>
          </div>
        </div>

        {/* 16 STATIONS FULL ROUTE MAP */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
          <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <MapPin className="h-4 w-4 text-emerald-600" />
            <span>উত্তরা থেকে মতিঝিল ১৬টি স্টেশনের পূর্ণাঙ্গ রুট</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {METRO_STATIONS.map((st) => (
              <div
                key={st.id}
                className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-850 flex items-center gap-3"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white text-xs font-black">
                  {st.order}
                </div>
                <div>
                  <h4 className="text-xs font-black text-zinc-900 dark:text-zinc-100">{st.nameBn}</h4>
                  <span className="text-[11px] text-zinc-500">{st.areaBn}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
