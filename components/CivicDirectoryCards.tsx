// components/CivicDirectoryCards.tsx - Modern Civic & Transit Quick Hub
"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import {
  Plane,
  Train,
  Bus,
  Ship,
  Zap,
  Coins,
  ShoppingCart,
  FileText,
  ArrowRight,
  Sparkles,
  ChevronRight,
  Flame,
  Clock,
  Compass,
  Radio,
  Droplets
} from "lucide-react";

export function CivicDirectoryCards() {
  const { lang } = useLanguage();

  const DIRECTORY_SERVICES = [
    {
      id: "live-tracking",
      titleBn: "বাংলাদেশ লাইভ ট্র্যাকিং হাব",
      titleEn: "Central Live Tracking Hub",
      tagBn: "🔴 ৯টি লাইভ সার্ভিস",
      tagEn: "9 Live Trackers",
      descBn: "মেট্রোরেল, ট্রেন, ফ্লাইট, বাস, পাটুরিয়া ফেরিঘাট, পদ্মা সেতু টোল ও সিএনজি গ্যাস রেশনিংয়ের একক লাইভ ড্যাশবোর্ড।",
      descEn: "Live tracking command center for Dhaka Metro, Trains, Flights, Buses, Ferry queues & CNG rationing.",
      href: "/live-tracking",
      badgeColor: "bg-rose-500/10 text-rose-700 border-rose-300/60 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800",
      accentBg: "from-rose-500/15 via-teal-500/10 to-emerald-500/10",
      borderHover: "hover:border-rose-400 dark:hover:border-rose-600",
      iconBg: "bg-gradient-to-tr from-rose-600 to-teal-700 text-white shadow-md shadow-rose-600/20",
      icon: <Radio className="h-5 w-5 animate-pulse" />,
      actionTextBn: "লাইভ ট্র্যাকিং হাব খুলুন",
      actionTextEn: "Open Live Hub",
      isLive: true,
    },
    {
      id: "flights",
      titleBn: "ফ্লাইট শিডিউল ও টিকিট ভাড়া",
      titleEn: "Live Flight Schedules & Fares",
      tagBn: "লাইভ ৩টি বিমানবন্দর",
      tagEn: "Live 3 Airports",
      descBn: "ঢাকা (DAC), চট্টগ্রাম (CGP) ও সিলেট (ZYL) বিমানবন্দরের লাইভ FIDS স্ট্যাটাস ও বিমান টিকিট মূল্য।",
      descEn: "Live departure, arrival & air ticket prices for Dhaka, Chittagong & Sylhet airports.",
      href: "/flights",
      badgeColor: "bg-sky-500/10 text-sky-700 border-sky-300/60 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800",
      accentBg: "from-sky-500/10 to-indigo-500/5",
      borderHover: "hover:border-sky-400 dark:hover:border-sky-600",
      iconBg: "bg-gradient-to-tr from-sky-600 to-blue-600 text-white",
      icon: <Plane className="h-5 w-5" />,
      actionTextBn: "লাইভ ফ্লাইট দেখুন",
      actionTextEn: "View Live Flights",
      isLive: true,
    },
    {
      id: "metro",
      titleBn: "মেট্রোরেল (এমআরটি লাইন-৬)",
      titleEn: "Dhaka Metro Rail (MRT-6)",
      tagBn: "প্রতি ৬ মিনিটে ট্রেন",
      tagEn: "Every 6 Mins",
      descBn: "উত্তরা উত্তর থেকে মতিঝিল ১৬টি স্টেশন, ট্রেনের সময়সূচি, র‍্যাপিড পাস ও ভাড়া তালিকা (৳২০ - ৳১০০)।",
      descEn: "Uttara to Motijheel 16 stations, live departure intervals & official MRT fare calculator.",
      href: "/metro",
      badgeColor: "bg-teal-500/10 text-teal-700 border-teal-300/60 dark:bg-teal-950/50 dark:text-teal-300 dark:border-teal-800",
      accentBg: "from-teal-500/10 to-emerald-500/5",
      borderHover: "hover:border-teal-400 dark:hover:border-teal-600",
      iconBg: "bg-gradient-to-tr from-teal-600 to-emerald-600 text-white",
      icon: <Train className="h-5 w-5" />,
      actionTextBn: "স্টেশন ও ভাড়া হিসাব",
      actionTextEn: "Calculate Fare",
      isLive: true,
    },
    {
      id: "trains",
      titleBn: "রেলওয়ে লাইভ ট্রেন ট্র্যাকার",
      titleEn: "Live Train Tracker & Schedule",
      tagBn: "লাইভ স্টেশন ট্র্যাকার",
      tagEn: "Station Stepper",
      descBn: "সুবর্ণ, সোনার বাংলা, কক্সবাজার এক্সপ্রেসসহ আন্তঃনগর ট্রেনের লাইভ স্টেশন অবস্থান, গতি ও সময়সূচি।",
      descEn: "Live station progress, real-time delay & seat fares for Suborno, Cox's Bazar & intercity trains.",
      href: "/trains",
      badgeColor: "bg-amber-500/10 text-amber-700 border-amber-300/60 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800",
      accentBg: "from-amber-500/10 to-orange-500/5",
      borderHover: "hover:border-amber-400 dark:hover:border-amber-600",
      iconBg: "bg-gradient-to-tr from-amber-600 to-yellow-600 text-white",
      icon: <Train className="h-5 w-5" />,
      actionTextBn: "লাইভ ট্রেন ট্র্যাকার",
      actionTextEn: "Live Train Tracker",
      isLive: true,
    },
    {
      id: "buses",
      titleBn: "ঢাকা সিটি, দূরপাল্লার বাস ও টোল হাব",
      titleEn: "City, Highway Buses & Tolls Hub",
      tagBn: "বাস ও লাইভ টোল প্লাজা",
      tagEn: "Buses & Toll Plazas",
      descBn: "ঢাকার ২২টি বাস রুট, দূরপাল্লার এক্সপ্রেস কোচ এবং পদ্মা সেতু ও এলিভেটেড এক্সপ্রেসওয়ের লাইভ টোল কিউ ও চার্ট।",
      descEn: "Dhaka local routes, long-distance luxury coaches, and live bridge & expressway toll queues.",
      href: "/buses",
      badgeColor: "bg-blue-500/10 text-blue-700 border-blue-300/60 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800",
      accentBg: "from-blue-500/10 to-sky-500/5",
      borderHover: "hover:border-blue-400 dark:hover:border-blue-600",
      iconBg: "bg-gradient-to-tr from-blue-600 to-indigo-600 text-white",
      icon: <Bus className="h-5 w-5" />,
      actionTextBn: "বাস ও টোল হাব খুলুন",
      actionTextEn: "Open Buses & Tolls Hub",
      isLive: true,
    },
    {
      id: "launches",
      titleBn: "সদরঘাট লঞ্চ ও কেবিন ভাড়া",
      titleEn: "Sadarghat Launch & Cabin Fares",
      tagBn: "বরিশাল ও দক্ষিণাঞ্চল",
      tagEn: "Southern Waterways",
      descBn: "পাটুরিয়া-দৌলতদিয়া ফেরিঘাট লাইভ কিউ, নদীতে চলমান লঞ্চের অবস্থান এবং বরিশাল-চাঁদপুরের কেবিন ভাড়া।",
      descEn: "BIWTC ferry live queue, real-time launch positioning & Southern waterways cabin rates.",
      href: "/launches",
      badgeColor: "bg-cyan-500/10 text-cyan-700 border-cyan-300/60 dark:bg-cyan-950/50 dark:text-cyan-300 dark:border-cyan-800",
      accentBg: "from-cyan-500/10 to-blue-500/5",
      borderHover: "hover:border-cyan-400 dark:hover:border-cyan-600",
      iconBg: "bg-gradient-to-tr from-cyan-600 to-teal-600 text-white",
      icon: <Ship className="h-5 w-5" />,
      actionTextBn: "ফেরি কিউ ও লঞ্চ ট্র্যাকার",
      actionTextEn: "Live Ferry & Launch",
      isLive: true,
    },
    {
      id: "electricity",
      titleBn: "জাতীয় বিদ্যুৎ গ্রিড ও লোডশেডিং",
      titleEn: "Power Outages & Grid Schedule",
      tagBn: "ডেসকো ও ডিপিডিসি",
      tagEn: "DESCO & DPDC Live",
      descBn: "ডেসকো, ডিপিডিসি ও নেসকো ফিডারভিত্তিক শিডিউলড লোডশেডিং, গ্রিড রক্ষণাবেক্ষণ ও অভিযোগ হটলাইন।",
      descEn: "Area-wise scheduled power cuts, substation maintenance alerts & distributor complaint numbers.",
      href: "/electricity",
      badgeColor: "bg-yellow-500/10 text-yellow-800 border-yellow-300/60 dark:bg-yellow-950/50 dark:text-yellow-300 dark:border-yellow-800",
      accentBg: "from-yellow-500/10 to-amber-500/5",
      borderHover: "hover:border-yellow-400 dark:hover:border-yellow-600",
      iconBg: "bg-gradient-to-tr from-amber-500 to-yellow-600 text-white",
      icon: <Zap className="h-5 w-5" />,
      actionTextBn: "বিদ্যুৎ শিডিউল দেখুন",
      actionTextEn: "Check Power Outage",
      isLive: true,
    },
    {
      id: "gas-water",
      titleBn: "গ্যাস ও ওয়াসা পানি লাইভ আপডেট",
      titleEn: "Gas & WASA Water Live Status",
      tagBn: "তিতাস ও ওয়াসা বাউজার",
      tagEn: "Titas & Water Bowzer",
      descBn: "তিতাস গ্যাস পাইপলাইন প্রেশার ও এলপিজি সিলিন্ডার দর, এবং ঢাকা ও চট্টগ্রাম ওয়াসার পানি সরবরাহ ও পানির গাড়ি।",
      descEn: "Titas gas pipeline pressure, official LPG rates, and Dhaka WASA water supply with emergency water bowzers.",
      href: "/#city-live-hub",
      badgeColor: "bg-sky-500/10 text-sky-700 border-sky-300/60 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800",
      accentBg: "from-sky-500/10 to-teal-500/5",
      borderHover: "hover:border-sky-400 dark:hover:border-sky-600",
      iconBg: "bg-gradient-to-tr from-sky-600 to-teal-600 text-white",
      icon: <Droplets className="h-5 w-5" />,
      actionTextBn: "গ্যাস ও পানির লাইভ আপডেট",
      actionTextEn: "Live Gas & Water Update",
      isLive: true,
    },
    {
      id: "markets",
      titleBn: "মার্কেট ও সাপ্তাহিক বন্ধের দিন",
      titleEn: "Market Holidays & Hours",
      tagBn: "সাপ্তাহিক শিডিউল",
      tagEn: "Weekly Holidays",
      descBn: "নিউমার্কেট, বসুন্ধরা সিটি, যমুনা ফিউচার পার্ক ও মৌচাকসহ এলাকার কাঁচাবাজার ও শপিং মলের ছুটির তালিকা।",
      descEn: "Weekly half-day and full-day closing schedules for markets & shopping malls across Dhaka.",
      href: "/market-holidays",
      badgeColor: "bg-purple-500/10 text-purple-700 border-purple-300/60 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-800",
      accentBg: "from-purple-500/10 to-pink-500/5",
      borderHover: "hover:border-purple-400 dark:hover:border-purple-600",
      iconBg: "bg-gradient-to-tr from-purple-600 to-pink-600 text-white",
      icon: <ShoppingCart className="h-5 w-5" />,
      actionTextBn: "ছুটির দিন দেখুন",
      actionTextEn: "Check Market Days",
      isLive: false,
    },
    {
      id: "gov",
      titleBn: "ই-পাসপোর্ট ও সরকারি সেবা ফি",
      titleEn: "E-Passport & Govt Fees",
      tagBn: "সরকারি চালান রেট",
      tagEn: "Govt Challan Fees",
      descBn: "৪৮ ও ৬৪ পাতার ৫/১০ বছর মেয়াদি ই-পাসপোর্ট, এনআইডি সংশোধন ও ড্রাইভিং লাইসেন্স সরকারি চালান ফি।",
      descEn: "E-Passport fees (48/64 pages, 5/10 years), NID correction challan fees & BRTA driving licenses.",
      href: "/gov-services",
      badgeColor: "bg-emerald-500/10 text-emerald-700 border-emerald-300/60 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800",
      accentBg: "from-emerald-500/10 to-teal-500/5",
      borderHover: "hover:border-emerald-400 dark:hover:border-emerald-600",
      iconBg: "bg-gradient-to-tr from-emerald-600 to-teal-600 text-white",
      icon: <FileText className="h-5 w-5" />,
      actionTextBn: "সরকারি ফি দেখুন",
      actionTextEn: "Check Govt Fees",
      isLive: false,
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5 border-b border-zinc-200/80 pb-4 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
              <Compass className="h-4 w-4" />
            </span>
            <span className="text-xs font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              {lang === "bn" ? "জাতীয় ট্রানজিট ও নাগরিক সেবা হাব" : "National Transit & Civic Hub"}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight mt-1">
            {lang === "bn" ? "যাওয়ার আগে জেনে নিন — লাইভ রুট ও সরকারি সেবা" : "Smart Travel & Civic Information Before You Step Out"}
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            {lang === "bn"
              ? "ফ্লাইট, মেট্রোরেল, বাস, সদরঘাট লঞ্চ, জরুরি হাসপাতাল ও সরকারি ফি — সবকিছু ১ ক্লিকেই।"
              : "Flights, Metro, Buses, Launches, Emergency Care & Govt Fees — all in one unified portal."}
          </p>
        </div>

        <Link
          href="/flights"
          className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 px-3.5 py-1.5 text-xs font-black text-sky-800 dark:text-sky-300 hover:bg-sky-100 transition-colors shadow-2xs"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
          <span>লাইভ ফ্লাইট শিডিউল</span>
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      {/* Modern 8-Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {DIRECTORY_SERVICES.map((serv) => (
          <Link
            key={serv.id}
            href={serv.href}
            className={`group relative rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 flex flex-col justify-between shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${serv.borderHover} overflow-hidden`}
          >
            {/* Subtle Gradient Backdrop on Hover */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${serv.accentBg} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
            />

            <div className="relative z-10 space-y-3">
              {/* Header: Icon & Live/Tag Badge */}
              <div className="flex items-center justify-between gap-2">
                <div
                  className={`h-11 w-11 rounded-2xl ${serv.iconBg} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}
                >
                  {serv.icon}
                </div>

                <div className="flex items-center gap-1.5">
                  {serv.isLive && (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                  )}
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider backdrop-blur-xs ${serv.badgeColor}`}
                  >
                    {lang === "bn" ? serv.tagBn : serv.tagEn}
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-sm sm:text-base font-black text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                  {lang === "bn" ? serv.titleBn : serv.titleEn}
                </h3>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-2">
                  {lang === "bn" ? serv.descBn : serv.descEn}
                </p>
              </div>
            </div>

            {/* Bottom Action Footer */}
            <div className="relative z-10 mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-bold text-zinc-700 dark:text-zinc-300 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
              <span>{lang === "bn" ? serv.actionTextBn : serv.actionTextEn}</span>
              <div className="h-6 w-6 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 group-hover:translate-x-0.5">
                <ChevronRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
