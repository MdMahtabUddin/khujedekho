// components/SectionUpgradeNotice.tsx - Clean "upgrade in progress" panel
// Shown instead of section content when admin turns a section off.
// The tab/card itself stays visible; clicking it reveals this message.
"use client";

import React from "react";
import Link from "next/link";
import { Wrench, ArrowRight, Home } from "lucide-react";

export interface UpgradeNoticeLink {
  labelBn: string;
  labelEn?: string;
  href?: string;
  onClick?: () => void;
}

export function SectionUpgradeNotice({
  titleBn,
  titleEn,
  icon: Icon = Wrench,
  links = [],
}: {
  titleBn: string;
  titleEn?: string;
  icon?: typeof Wrench;
  links?: UpgradeNoticeLink[];
}) {
  return (
    <div className="animate-in fade-in duration-200 rounded-3xl border border-sky-200/80 dark:border-sky-900/70 bg-gradient-to-b from-sky-50/80 to-white dark:from-sky-950/40 dark:to-zinc-900 px-5 py-10 sm:py-12 text-center space-y-4">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-sky-600 text-white shadow-lg shadow-sky-600/25">
        <Icon className="h-8 w-8" />
      </div>

      <div className="space-y-1.5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/80 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/60 px-3 py-1 text-[11px] font-black text-amber-800 dark:text-amber-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
          </span>
          আপগ্রেডের কাজ চলছে
        </span>
        <h3 className="text-lg sm:text-xl font-black tracking-tight text-zinc-900 dark:text-white">
          {titleBn} সেকশনে আপগ্রেডের কাজ চলছে
        </h3>
        <p className="mx-auto max-w-md text-xs sm:text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          আরও ভালো সেবা দেওয়ার জন্য এই অংশটি নতুন করে সাজানো হচ্ছে। কাজ শেষ
          হলেই আবার চালু হবে — সাময়িক অসুবিধার জন্য দুঃখিত।
          {titleEn && (
            <span className="mt-1 block text-[11px] text-zinc-400 dark:text-zinc-500">
              {titleEn} is being upgraded and will be back soon.
            </span>
          )}
        </p>
      </div>

      {links.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {links.map((link) =>
            link.href ? (
              <Link
                key={link.labelBn}
                href={link.href}
                className="inline-flex items-center gap-1.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 text-xs font-bold shadow-xs transition-all active:scale-95"
              >
                <span>{link.labelBn}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <button
                key={link.labelBn}
                type="button"
                onClick={link.onClick}
                className="inline-flex items-center gap-1.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 text-xs font-bold shadow-xs transition-all active:scale-95 cursor-pointer"
              >
                <span>{link.labelBn}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )
          )}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-sky-400 text-zinc-700 dark:text-zinc-200 px-4 py-2 text-xs font-bold transition-colors"
          >
            <Home className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            <span>হোমপেজ</span>
          </Link>
        </div>
      )}
    </div>
  );
}
