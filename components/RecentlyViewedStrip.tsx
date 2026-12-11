"use client";

// components/RecentlyViewedStrip.tsx — homepage "সম্প্রতি দেখা" strip.
// Renders only when this device has recently viewed businesses
// (localStorage); otherwise renders nothing at all.

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { History, MapPin, Trash2 } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import {
  getRecentlyViewed,
  clearRecentlyViewed,
  type RecentlyViewedItem,
} from "@/lib/recentlyViewed";

export function RecentlyViewedStrip() {
  const { lang } = useLanguage();
  const [items, setItems] = useState<RecentlyViewedItem[]>([]);

  useEffect(() => {
    setItems(getRecentlyViewed());
  }, []);

  if (items.length === 0) return null;
  const bn = lang !== "en";

  return (
    <section
      aria-label={bn ? "সম্প্রতি দেখা" : "Recently viewed"}
      className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="rounded-[1.75rem] border border-zinc-200/80 bg-white p-4 shadow-[0_10px_40px_-16px_rgba(0,0,0,0.12)] ring-1 ring-zinc-950/[0.02] dark:border-zinc-800 dark:bg-zinc-900 dark:ring-white/[0.03] sm:p-5">
        <div className="mb-3.5 flex items-center justify-between gap-2">
          <h2 className="inline-flex items-center gap-2 text-sm font-bold tracking-wide text-zinc-900 dark:text-white sm:text-base">
            <History className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            {bn ? "সম্প্রতি দেখা" : "Recently viewed"}
          </h2>
          <button
            type="button"
            onClick={() => {
              clearRecentlyViewed();
              setItems([]);
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-zinc-200 px-2.5 py-1 text-[11px] font-semibold text-zinc-500 transition-colors hover:border-rose-300 hover:text-rose-600 dark:border-zinc-700 dark:text-zinc-400"
          >
            <Trash2 className="h-3 w-3" />
            {bn ? "মুছে ফেলুন" : "Clear"}
          </button>
        </div>
        <div className="flex gap-2.5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item) => (
            <Link
              key={item.slug}
              href={`/business/${item.slug}`}
              className="w-56 shrink-0 rounded-2xl border border-zinc-200/70 bg-zinc-50/80 p-3.5 transition-colors hover:border-emerald-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-800/50 dark:hover:border-emerald-500/40 dark:hover:bg-zinc-800"
            >
              <span className="block truncate text-sm font-bold text-zinc-900 dark:text-white">
                {bn ? item.banglaName || item.name : item.name}
              </span>
              {item.categoryBn && (
                <span className="mt-1 inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                  {item.categoryBn}
                </span>
              )}
              {item.addressBn && (
                <span className="mt-1.5 flex items-start gap-1 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
                  <MapPin className="mt-0.5 h-3 w-3 shrink-0" />
                  <span className="line-clamp-2">{item.addressBn}</span>
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
