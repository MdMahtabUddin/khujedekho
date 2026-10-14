// app/launches/page.tsx - Sadarghat Launch Schedule, Cabin Fares and Riverine Transit Guide
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { launchRoutesData, sadarghatTerminalTips } from "@/lib/bangladeshWaterwaysData";
import {
  Ship,
  Anchor,
  Clock,
  ArrowLeft,
  Search,
  Phone,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
  ExternalLink,
  LifeBuoy
} from "lucide-react";

export default function LaunchSchedulePage() {
  const { lang } = useLanguage();
  const [selectedRouteId, setSelectedRouteId] = useState<string>("dhaka-barishal");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredRoutes = launchRoutesData.filter((route) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      route.nameBn.toLowerCase().includes(q) ||
      route.name.toLowerCase().includes(q) ||
      route.routeBn.toLowerCase().includes(q) ||
      route.destinationBn.toLowerCase().includes(q) ||
      route.vessels.some((v) => v.toLowerCase().includes(q))
    );
  });

  const activeRoute =
    filteredRoutes.find((r) => r.id === selectedRouteId) || filteredRoutes[0] || launchRoutesData[0];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Top Breadcrumb & Live Banner */}
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
        </Link>
        <div className="inline-flex items-center gap-2 rounded-full bg-cyan-100 dark:bg-cyan-950/80 px-3.5 py-1 text-xs font-bold text-cyan-800 dark:text-cyan-300">
          <Anchor className="h-3.5 w-3.5" />
          <span>বিআইডব্লিউটিএ সদরঘাট টার্মিনাল লাইভ সার্ভিস গাইড</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-cyan-900 via-teal-950 to-zinc-900 text-white p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-cyan-200 backdrop-blur-md">
            <Ship className="h-4 w-4" />
            <span>সদরঘাট নৌবন্দর ও বিলাসবহুল লঞ্চ ডিরেক্টরি</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            লঞ্চের সময়সূচি ও কেবিন ভাড়া তালিকা
          </h1>

          <p className="text-xs sm:text-sm text-cyan-100/90 leading-relaxed">
            ঢাকা সদরঘাট টার্মিনাল থেকে বরিশাল, চাঁদপুর, ভোলা, পটুয়াখালী ও হাতিয়াগামী সকল জনপ্রিয় লঞ্চের
            ছাড়ার সময়, ডেক ও ভিআইপি এসি কেবিন ভাড়া, যোগাযোগ নম্বর ও টার্মিনাল ঘাট নির্দেশিকা।
          </p>

          <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold text-cyan-200">
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ ডেক ও ভিআইপি এসি কেবিন রেট</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ নিয়মিত ছাড়ার সময়সূচি</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ লঞ্চের হেল্পলাইন নম্বর</span>
          </div>
        </div>
      </div>

      {/* Search & Route Selection Bar */}
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Quick Search */}
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="লঞ্চের নাম বা গন্তব্য খুঁজুন (যেমন: মানামী, চাঁদপুর)..."
              className="w-full rounded-2xl border border-zinc-200 bg-white py-2 pl-10 pr-4 text-xs font-medium focus:border-cyan-500 focus:outline-hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 shadow-xs"
            />
          </div>

          <div className="text-xs text-zinc-500 font-semibold self-end sm:self-auto">
            মোট {filteredRoutes.length}টি প্রধান নদীপথ প্রদর্শিত হচ্ছে
          </div>
        </div>

        {/* Route Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {filteredRoutes.map((route) => {
            const isSelected = activeRoute?.id === route.id;
            return (
              <button
                key={route.id}
                onClick={() => setSelectedRouteId(route.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-2xl text-xs font-bold transition-all shrink-0 ${
                  isSelected
                    ? "bg-cyan-700 text-white shadow-md shadow-cyan-700/20"
                    : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
                }`}
              >
                🚢 {route.routeBn}
              </button>
            );
          })}
        </div>

        {/* Active Route Details Card */}
        {activeRoute && (
          <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-8 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-5">
              <div>
                <span className="text-[11px] font-bold text-cyan-600 dark:text-cyan-400 tracking-wider uppercase">
                  নৌরুট ও টার্মিনাল
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100">
                  {activeRoute.nameBn}
                </h2>
                <div className="text-xs text-zinc-500 font-medium mt-1 flex flex-wrap gap-x-4 gap-y-1">
                  <span>📍 ছাড়ার ঘাট: {activeRoute.departurePointBn}</span>
                  <span>⚓ গন্তব্য ঘাট: {activeRoute.destinationBn}</span>
                  <span>⏱️ আনুমানিক সময়: {activeRoute.estimatedHours}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-800 px-4 py-2 text-right">
                  <div className="text-[10px] text-zinc-500 font-bold">ছাড়ার সময়সূচি</div>
                  <div className="text-xs font-black text-cyan-900 dark:text-cyan-200">
                    {activeRoute.departureTime}
                  </div>
                </div>
              </div>
            </div>

            {/* Cabin Fares Grid */}
            <div>
              <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 mb-3 flex items-center gap-2">
                <span>🎫 শ্রেণি অনুযায়ী কেবিন ও ডেক ভাড়া তালিকা</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                <div className="rounded-2xl border border-zinc-100 bg-zinc-50 dark:border-zinc-800/80 dark:bg-zinc-850 p-4 text-center">
                  <div className="text-[11px] font-bold text-zinc-500">সাধারণ ডেক</div>
                  <div className="text-lg font-black text-emerald-600 dark:text-emerald-400 mt-1">
                    ৳ {activeRoute.cabinFares.deck}
                  </div>
                  <div className="text-[10px] text-zinc-400 mt-0.5">প্রতি যাত্রী</div>
                </div>

                <div className="rounded-2xl border border-zinc-100 bg-zinc-50 dark:border-zinc-800/80 dark:bg-zinc-850 p-4 text-center">
                  <div className="text-[11px] font-bold text-zinc-500">সিঙ্গেল এসি কেবিন</div>
                  <div className="text-lg font-black text-cyan-600 dark:text-cyan-400 mt-1">
                    ৳ {activeRoute.cabinFares.singleAc.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-zinc-400 mt-0.5">১ জন যাত্রী</div>
                </div>

                <div className="rounded-2xl border border-zinc-100 bg-zinc-50 dark:border-zinc-800/80 dark:bg-zinc-850 p-4 text-center">
                  <div className="text-[11px] font-bold text-zinc-500">ডাবল এসি কেবিন</div>
                  <div className="text-lg font-black text-cyan-600 dark:text-cyan-400 mt-1">
                    ৳ {activeRoute.cabinFares.doubleAc.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-zinc-400 mt-0.5">২ জন যাত্রী</div>
                </div>

                {activeRoute.cabinFares.familyAc && (
                  <div className="rounded-2xl border border-zinc-100 bg-zinc-50 dark:border-zinc-800/80 dark:bg-zinc-850 p-4 text-center">
                    <div className="text-[11px] font-bold text-zinc-500">ফ্যামিলি কেবিন</div>
                    <div className="text-lg font-black text-indigo-600 dark:text-indigo-400 mt-1">
                      ৳ {activeRoute.cabinFares.familyAc.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-zinc-400 mt-0.5">৩-৪ জন যাত্রী</div>
                  </div>
                )}

                <div className="rounded-2xl border border-cyan-200 bg-cyan-50/50 dark:border-cyan-800 dark:bg-cyan-950/30 p-4 text-center">
                  <div className="text-[11px] font-bold text-cyan-700 dark:text-cyan-300">ভিআইপি ডিলাক্স কেবিন</div>
                  <div className="text-lg font-black text-cyan-800 dark:text-cyan-200 mt-1">
                    ৳ {activeRoute.cabinFares.vipAc.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-cyan-600/70 dark:text-cyan-400 mt-0.5">সর্বোচ্চ আরাম ও সোফা</div>
                </div>
              </div>
            </div>

            {/* Operating Vessels and Contact */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-zinc-500 tracking-wider">
                  নৌপথে চলাচলকারী প্রধান বিলাসবহুল লঞ্চসমূহ:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeRoute.vessels.map((vessel, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-800 px-3 py-1.5 text-xs font-bold text-zinc-800 dark:text-zinc-200"
                    >
                      ⚓ {vessel}
                    </span>
                  ))}
                </div>

                <div className="pt-2 text-xs text-zinc-500 space-y-1">
                  <p className="font-semibold text-zinc-700 dark:text-zinc-300">সুবিধাসমূহ:</p>
                  <ul className="list-disc list-inside space-y-1 text-zinc-600 dark:text-zinc-400">
                    {activeRoute.facilitiesBn.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-850/50 space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <h4 className="text-xs font-black uppercase text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                    <Phone className="h-4 w-4 text-cyan-600" />
                    <span>কেবিন বুকিং ও লঞ্চ ইনচার্জ হেল্পলাইন</span>
                  </h4>
                  <p className="text-xs text-zinc-500">
                    লঞ্চ ছাড়ার আগে কেবিন কনফার্ম বা রিজার্ভেশনের জন্য সরাসরি কল করতে পারেন:
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {activeRoute.contactNumbers.map((num, i) => (
                      <a
                        key={i}
                        href={`tel:${num}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-700 text-white px-3.5 py-1.5 text-xs font-bold hover:bg-cyan-800 shadow-xs transition-colors"
                      >
                        <Phone className="h-3 w-3" />
                        <span>{num}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {activeRoute.notice && (
                  <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-3 text-[11px] text-amber-900 dark:text-amber-300 font-semibold flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
                    <span>{activeRoute.notice}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Sadarghat Tips & Guidelines */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
          <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <LifeBuoy className="h-5 w-5 text-cyan-600" />
            <span>সদরঘাট লঞ্চ টার্মিনালে যাত্রীদের প্রয়োজনীয় দিকনির্দেশনা ও নিরাপত্তা</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {sadarghatTerminalTips.map((tip, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-zinc-100 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-850/60 space-y-1.5"
              >
                <div className="text-xs font-black text-cyan-800 dark:text-cyan-300">
                  {tip.titleBn}
                </div>
                <div className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {tip.descriptionBn}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
