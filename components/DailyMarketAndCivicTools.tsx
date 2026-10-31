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
    </div>
  );
}
