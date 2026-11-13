// components/BajusGoldLiveBanner.tsx - International Standard BAJUS Gold & Silver Live Card
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Zap, Copy, Check, Share2, BarChart2, Calculator } from "lucide-react";
import { BAJUS_GOLD_SILVER_RATES, BajusMetalRate } from "@/lib/forexRatesData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

interface BajusGoldLiveBannerProps {
  onOpenCalculator?: () => void;
  onOpenHistory?: () => void;
  showNavigationButtons?: boolean;
}

export function BajusGoldLiveBanner({
  onOpenCalculator,
  onOpenHistory,
  showNavigationButtons = true,
}: BajusGoldLiveBannerProps) {
  const [rates, setRates] = useState<BajusMetalRate[]>(BAJUS_GOLD_SILVER_RATES);
  const [copied, setCopied] = useState<boolean>(false);
  const [liveTimeString, setLiveTimeString] = useState<string>("");

  // Live real-time BST time in Bengali
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Bangladesh is UTC+6
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Dhaka",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
        hour12: true,
      };

      const parts = new Intl.DateTimeFormat("bn-BD", options).formatToParts(now);
      const weekday = parts.find((p) => p.type === "weekday")?.value || "শুক্রবার";
      const day = parts.find((p) => p.type === "day")?.value || "১৩";
      const month = parts.find((p) => p.type === "month")?.value || "নভেম্বর";
      const year = parts.find((p) => p.type === "year")?.value || "২০২৬";
      const dayPeriod = parts.find((p) => p.type === "dayPeriod")?.value || "দুপুর";
      const hour = parts.find((p) => p.type === "hour")?.value || "১";
      const minute = parts.find((p) => p.type === "minute")?.value || "২০";
      const second = parts.find((p) => p.type === "second")?.value || "০০";

      setLiveTimeString(
        `আজ ${weekday} ${day} ${month} ${year}, ${dayPeriod} ${hour}:${minute}:${second}`
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Fetch latest rates from /api/forex if available
  useEffect(() => {
    let isMounted = true;
    fetch("/api/forex")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (isMounted && data?.success && Array.isArray(data.goldRates) && data.goldRates.length > 0) {
          setRates(data.goldRates);
        }
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, []);

  const gold22k = rates.find((r) => r.id === "gold-22k") || BAJUS_GOLD_SILVER_RATES[0];
  const silver22k = rates.find((r) => r.id === "silver-22k") || BAJUS_GOLD_SILVER_RATES[4];

  const goldPriceBn = gold22k.pricePerBhoriTk.toLocaleString("bn-BD");
  const silverPriceBn = silver22k.pricePerBhoriTk.toLocaleString("bn-BD");

  const handleCopyRate = () => {
    const textToCopy = `🥇 BAJUS গোল্ড রেট (আজকের বাংলাদেশ বাজারদর):\n• ২২ ক্যারেট সোনা: ৳${goldPriceBn} / ভরি\n• ২২ ক্যারেট রুপা: ৳${silverPriceBn} / ভরি\nলাইভ রেট ও ভরি-আনা-রতি ক্যালকুলেটর: https://khujedekho.vercel.app/gold`;
    navigator.clipboard?.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsAppShare = () => {
    const shareText = encodeURIComponent(
      `🥇 *BAJUS Gold Price in Bangladesh Today*\n` +
      `২২ ক্যারেট সোনা (প্রতি ভরি): ৳${goldPriceBn}\n` +
      `২২ ক্যারেট রুপা (প্রতি ভরি): ৳${silverPriceBn}\n` +
      `বাজুস অনুমোদিত লাইভ দর ও ক্যালকুলেটর দেখতে ভিজিট করুন:\nhttps://khujedekho.vercel.app/gold`
    );
    window.open(`https://api.whatsapp.com/send?text=${shareText}`, "_blank");
  };

  return (
    <div className="w-full rounded-2xl bg-[#121417] text-white shadow-2xl border border-amber-500/30 overflow-hidden font-sans my-4">
      {/* Top Header Banner */}
      <div className="px-4 sm:px-6 pt-5 pb-4 bg-gradient-to-b from-[#181a1f] to-[#121417] border-b border-zinc-800/80">
        <div className="flex items-center gap-2 mb-2.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-amber-400 text-zinc-950 font-black text-[11px] uppercase tracking-wider shadow-sm">
            <Zap className="h-3 w-3 fill-current text-zinc-950" />
            BAJUS LIVE
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-[#f3cf65] text-center sm:text-left drop-shadow-sm">
          BAJUS Gold Price in Bangladesh Today
        </h2>

        <p className="text-xs sm:text-sm text-zinc-300 mt-1 text-center sm:text-left font-medium">
          বাংলাদেশ জুয়েলার্স অ্যাসোসিয়েশন (BAJUS) নির্ধারিত লাইভ স্বর্ণের ভরি ও গ্রামের দাম
        </p>

        {/* Live Market Pulse */}
        <div className="mt-3 flex items-center justify-center sm:justify-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900/90 border border-zinc-700/60 text-[11px] sm:text-xs font-semibold text-zinc-300 shadow-inner">
            <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping" />
            <span className="text-rose-400 font-bold">লাইভ মার্কেট রেট</span>
            <span className="text-zinc-500">•</span>
            <span className="text-zinc-200">{liveTimeString || "আজকের লাইভ রেট"}</span>
          </div>
        </div>
      </div>

      {/* Main Rates Box (Yellow-bordered card matching exact visual mockup) */}
      <div className="p-4 sm:p-6 bg-[#0f1115]">
        <div className="rounded-2xl border-2 border-amber-400/90 bg-gradient-to-b from-white to-[#faf9f5] dark:from-[#1b1c20] dark:to-[#141519] p-5 sm:p-6 shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-amber-200/60 dark:divide-zinc-700/60 gap-4 sm:gap-6">
            
            {/* 22 Karat Gold Card */}
            <div className="text-center pb-4 md:pb-0 md:pr-4 flex flex-col items-center justify-center">
              <span className="text-xs sm:text-sm font-bold text-zinc-600 dark:text-zinc-300 tracking-wide block">
                ২২ ক্যারেট সোনা (প্রতি ভরি)
              </span>
              <div className="mt-1 text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-950 dark:text-white tracking-tight flex items-baseline justify-center gap-1">
                <span className="text-2xl sm:text-3xl text-zinc-800 dark:text-zinc-200 font-bold">৳</span>
                <span>{goldPriceBn}</span>
              </div>
              <div className="mt-2 flex items-center justify-center gap-1.5 text-[11px] sm:text-xs text-zinc-600 dark:text-zinc-400 font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                <span>বাজুস অনুমোদিত সর্বশেষ দাম</span>
              </div>

              {/* Animated Equalizer Wave (Gold) */}
              <div className="mt-3 flex items-end justify-center gap-1 h-3">
                <span className="w-1 bg-amber-400 h-2 rounded-full animate-pulse" />
                <span className="w-1 bg-amber-500 h-3 rounded-full animate-bounce" />
                <span className="w-1 bg-amber-400 h-2.5 rounded-full animate-pulse" />
                <span className="w-1 bg-amber-300 h-1.5 rounded-full" />
              </div>
            </div>

            {/* 22 Karat Silver Card */}
            <div className="text-center pt-4 md:pt-0 md:pl-4 flex flex-col items-center justify-center">
              <span className="text-xs sm:text-sm font-bold text-zinc-600 dark:text-zinc-300 tracking-wide block">
                ২২ ক্যারেট রুপা (প্রতি ভরি)
              </span>
              <div className="mt-1 text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-950 dark:text-white tracking-tight flex items-baseline justify-center gap-1">
                <span className="text-2xl sm:text-3xl text-zinc-800 dark:text-zinc-200 font-bold">৳</span>
                <span>{silverPriceBn}</span>
              </div>
              <div className="mt-2 flex items-center justify-center gap-1.5 text-[11px] sm:text-xs text-zinc-600 dark:text-zinc-400 font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                <span>বাজুস অনুমোদিত সর্বশেষ দাম</span>
              </div>

              {/* Animated Equalizer Wave (Silver) */}
              <div className="mt-3 flex items-end justify-center gap-1 h-3">
                <span className="w-1 bg-slate-400 h-1.5 rounded-full" />
                <span className="w-1 bg-slate-300 h-2.5 rounded-full animate-pulse" />
                <span className="w-1 bg-slate-400 h-3 rounded-full animate-bounce" />
                <span className="w-1 bg-slate-500 h-2 rounded-full" />
              </div>
            </div>

          </div>
        </div>

        {/* 4 Quick Action Buttons */}
        {showNavigationButtons && (
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            {/* Copy Button */}
            <button
              type="button"
              onClick={handleCopyRate}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900/90 hover:bg-zinc-800 text-zinc-100 px-3 py-2.5 text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-300">কপি হয়েছে!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-zinc-400" />
                  <span>আজকের রেট কপি</span>
                </>
              )}
            </button>

            {/* WhatsApp Share Button */}
            <button
              type="button"
              onClick={handleWhatsAppShare}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-600/80 bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-2.5 text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <Share2 className="h-3.5 w-3.5 text-white" />
              <span>হোয়াটসঅ্যাপ শেয়ার</span>
            </button>

            {/* Price History Link / Action */}
            <button
              type="button"
              onClick={() => {
                if (onOpenHistory) {
                  onOpenHistory();
                } else {
                  const el = document.getElementById("gold-history-section");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-800/80 bg-[#78350f] hover:bg-[#854d0e] text-amber-100 px-3 py-2.5 text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <BarChart2 className="h-3.5 w-3.5 text-amber-300" />
              <span>প্রাইস হিস্ট্রি চার্ট</span>
            </button>

            {/* Gold Calculator Link / Action */}
            <button
              type="button"
              onClick={() => {
                if (onOpenCalculator) {
                  onOpenCalculator();
                } else {
                  const el = document.getElementById("gold-calculator-section");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-600/80 bg-[#b45309] hover:bg-[#c2410c] text-white px-3 py-2.5 text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <Calculator className="h-3.5 w-3.5 text-amber-200" />
              <span>গোল্ড ক্যালকুলেটর</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}