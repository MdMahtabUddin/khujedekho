// app/transit/page.tsx - Dedicated All-in-One Bangladesh Transit & Commute Hub
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Train, Bus, Ship, Plane, Fuel, Receipt } from "lucide-react";
import { AnimatedBrandLink } from "@/components/AnimatedBrandLink";
import { TransitFourTabsHub } from "@/components/TransitFourTabsHub";
import { LiveTransitAlerts } from "@/components/LiveTransitAlerts";
import { useLanguage } from "@/components/LanguageContext";

export default function TransitPage() {
  const { lang } = useLanguage();

  return (
    <main className="py-6 sm:py-8 space-y-6">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Home" : "হোমপেজে ফিরে যান"}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {[
            { href: "/transit-metro", labelBn: "মেট্রোরেল", labelEn: "Metro", icon: Train },
            { href: "/transit-buses", labelBn: "বাস ডিরেক্টরি", labelEn: "Buses", icon: Bus },
            { href: "/transit-trains", labelBn: "ট্রেন", labelEn: "Trains", icon: Train },
            { href: "/transit-launches", labelBn: "লঞ্চ", labelEn: "Launches", icon: Ship },
            { href: "/transit-flights", labelBn: "ফ্লাইট", labelEn: "Flights", icon: Plane },
            { href: "/tolls", labelBn: "সেতু টোল", labelEn: "Tolls", icon: Receipt },
            { href: "/fuel-cng", labelBn: "জ্বালানি ও এলপিজি", labelEn: "Fuel & LPG", icon: Fuel },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-sky-400 text-zinc-700 dark:text-zinc-200 font-semibold transition-colors"
              >
                <Icon className="h-3 w-3 text-sky-600 dark:text-sky-400" />
                <span>{lang === "en" ? item.labelEn : item.labelBn}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <header className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white shadow-[0_18px_50px_-20px_rgba(0,0,0,0.18)] ring-1 ring-zinc-950/[0.02] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-400/[0.07] blur-3xl dark:bg-sky-500/[0.06]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-blue-400/[0.06] blur-3xl dark:bg-blue-500/[0.05]"
          />
          <div className="relative px-6 py-9 sm:px-10 sm:py-11">
            {/* Safarnama sub-brand lockup */}
            <div className="flex flex-wrap items-center gap-3">
              <Image
                src="/safarnama-icon.svg"
                alt="সফরনামা • Safarnama লোগো"
                width={1024}
                height={1024}
                preload
                className="h-14 w-14 shrink-0"
              />
              <div>
                <p className="text-xl font-black leading-tight tracking-tight text-zinc-900 dark:text-white sm:text-2xl">
                  সফরনামা <span className="text-sky-500">•</span>{" "}
                  <span className="text-sky-600 dark:text-sky-400">Safarnama</span>
                </p>
                <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
                  <AnimatedBrandLink />-এর যাতায়াত সাব-ব্র্যান্ড
                </p>
              </div>
              <span className="ml-auto inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-[11px] font-black text-sky-700 dark:border-sky-900 dark:bg-sky-950/60 dark:text-sky-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-500" />
                </span>
                মেট্রো • বাস • ট্রেন • লঞ্চ • ফ্লাইট — শিডিউলভিত্তিক তথ্য
              </span>
            </div>

            <h1 className="mt-6 text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-white">
              {lang === "en"
                ? "Bangladesh Live Transit & Commute Hub"
                : "বাংলাদেশ লাইভ ট্রানজিট ও যাতায়াত হাব"}
            </h1>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {lang === "en"
                ? "Dhaka Metro Rail (MRT-6), City & Intercity Bus Routes, Bangladesh Railway Trains, Sadarghat Launches, and Flight Schedules in one place."
                : "ঢাকা মেট্রোরেল (MRT-6), সিটি ও আন্তঃজেলা বাস রুট, বাংলাদেশ রেলওয়ে ট্রেন, সদরঘাট লঞ্চ ও বিমান ফ্লাইট সময়সূচি এক জায়গায়।"}
            </p>
          </div>
        </div>
      </header>

      {/* Live alert cards merged from the former /live-tracking hub */}
      <LiveTransitAlerts />

      <TransitFourTabsHub />
    </main>
  );
}
