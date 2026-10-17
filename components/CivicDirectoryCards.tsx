// components/CivicDirectoryCards.tsx - Ultra-Premium National Transit & Civic Hub
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
  Droplets,
  Store,
  Hospital,
  Activity,
  CheckCircle2,
  MapPin,
  ShieldAlert,
} from "lucide-react";

export function CivicDirectoryCards() {
  const { lang } = useLanguage();
  const router = useRouter();
  const [todayNameBn, setTodayNameBn] = useState<string>("মঙ্গলবার");
  const [todayNameEn, setTodayNameEn] = useState<string>("Tuesday");

  useEffect(() => {
    const daysBn = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
    const daysEn = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const dayIdx = new Date().getDay();
    setTodayNameBn(daysBn[dayIdx]);
    setTodayNameEn(daysEn[dayIdx]);
  }, []);

  const DIRECTORY_SERVICES = [
    {
      id: "flights",
      titleBn: "ফ্লাইট শিডিউল ও বিমান ভাড়া",
      titleEn: "Live Flight Schedules & Fares",
      tagBn: "লাইভ ৩টি বিমানবন্দর",
      tagEn: "Live 3 Airports",
      telemetryBn: "FIDS • ঢাকা, চট্টগ্রাম ও সিলেট",
      telemetryEn: "FIDS • DAC, CGP & ZYL",
      descBn: "শাহজালাল (DAC), আমানত (CGP) ও ওসমানী (ZYL) বিমানবন্দরের লাইভ ডিপার্চার, অ্যারাইভাল ও এয়ার টিকিট মূল্য।",
      descEn: "Live departure, arrival & domestic air ticket prices for Dhaka, Chittagong & Sylhet airports.",
      href: "/flights",
      badgeColor: "bg-sky-500/10 text-sky-700 border-sky-300/60 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800",
      accentBg: "from-sky-500/10 via-indigo-500/5 to-transparent",
      borderHover: "hover:border-sky-400 dark:hover:border-sky-600 hover:shadow-sky-500/10",
      iconBg: "bg-gradient-to-tr from-sky-600 to-blue-600 text-white",
      icon: <Plane className="h-5 w-5" />,
      actionTextBn: "ফ্লাইট বোর্ড খুলুন",
      actionTextEn: "Open Flight Board",
      isLive: true,
    },
    {
      id: "metro",
      titleBn: "মেট্রোরেল (এমআরটি লাইন-৬)",
      titleEn: "Dhaka Metro Rail (MRT-6)",
      tagBn: "প্রতি ৬ মিনিটে ট্রেন",
      tagEn: "Every 6 Mins",
      telemetryBn: "১৬ স্টেশন • র‍্যাপিড পাস",
      telemetryEn: "16 Stations • Rapid Pass",
      descBn: "উত্তরা উত্তর থেকে মতিঝিল ১৬টি স্টেশন, ট্রেনের রিয়েল-টাইম সময়সূচি, র‍্যাপিড পাস রিচার্জ ও ভাড়া (৳২০ - ৳১০০)।",
      descEn: "Uttara North to Motijheel 16 stations, live departure intervals & official MRT fare calculator.",
      href: "/metro",
      badgeColor: "bg-teal-500/10 text-teal-700 border-teal-300/60 dark:bg-teal-950/50 dark:text-teal-300 dark:border-teal-800",
      accentBg: "from-teal-500/10 via-emerald-500/5 to-transparent",
      borderHover: "hover:border-teal-400 dark:hover:border-teal-600 hover:shadow-teal-500/10",
      iconBg: "bg-gradient-to-tr from-teal-600 to-emerald-600 text-white",
      icon: <Train className="h-5 w-5" />,
      actionTextBn: "মেট্রো রুট ও ভাড়া",
      actionTextEn: "Metro Fare & Route",
      isLive: true,
    },
    {
      id: "trains",
      titleBn: "রেলওয়ে লাইভ ট্রেন ট্র্যাকার",
      titleEn: "Live Train Tracker & Schedule",
      tagBn: "লাইভ স্টেশন ট্র্যাকার",
      tagEn: "Live GPS Stepper",
      telemetryBn: "সুবর্ণ • কক্সবাজার এক্সপ্রেস",
      telemetryEn: "Intercity Trains • Seat Fares",
      descBn: "সুবর্ণ, সোনার বাংলা ও কক্সবাজার এক্সপ্রেসসহ আন্তঃনগর ট্রেনের লাইভ স্টেশন অবস্থান, ডিলে ও সময়সূচি।",
      descEn: "Live station progress, real-time delay & seat fares for Suborno, Cox's Bazar & intercity trains.",
      href: "/trains",
      badgeColor: "bg-amber-500/10 text-amber-700 border-amber-300/60 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800",
      accentBg: "from-amber-500/10 via-orange-500/5 to-transparent",
      borderHover: "hover:border-amber-400 dark:hover:border-amber-600 hover:shadow-amber-500/10",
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
      telemetryBn: "২২ সিটি রুট • পদ্মা ও এক্সপ্রেসওয়ে",
      telemetryEn: "22 City Routes • Toll Queue",
      descBn: "ঢাকার ২২টি বাস রুট, দূরপাল্লার এসি কোচ এবং পদ্মা সেতু ও ঢাকা এলিভেটেড এক্সপ্রেসওয়ের লাইভ টোল কিউ।",
      descEn: "Dhaka local routes, long-distance luxury coaches, and live bridge & expressway toll queues.",
      href: "/buses",
      badgeColor: "bg-blue-500/10 text-blue-700 border-blue-300/60 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800",
      accentBg: "from-blue-500/10 via-sky-500/5 to-transparent",
      borderHover: "hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-blue-500/10",
      iconBg: "bg-gradient-to-tr from-blue-600 to-indigo-600 text-white",
      icon: <Bus className="h-5 w-5" />,
      actionTextBn: "বাস ও টোল হাব",
      actionTextEn: "Buses & Tolls Hub",
      isLive: true,
    },
    {
      id: "launches",
      titleBn: "সদরঘাট লঞ্চ ও নৌপথ ফেরি ঘাট",
      titleEn: "Sadarghat Launch & Cabin Fares",
      tagBn: "বরিশাল ও দক্ষিণাঞ্চল",
      tagEn: "Southern Waterways",
      telemetryBn: "পাটুরিয়া ফেরি • কেবিন ভাড়া",
      telemetryEn: "Paturia Ferry • Cabins",
      descBn: "পাটুরিয়া-দৌলতদিয়া ফেরিঘাট লাইভ কিউ, নদীতে চলমান লঞ্চের অবস্থান এবং বরিশাল-চাঁদপুরের কেবিন ভাড়া।",
      descEn: "BIWTC ferry live queue, real-time launch positioning & Southern waterways cabin rates.",
      href: "/launches",
      badgeColor: "bg-cyan-500/10 text-cyan-700 border-cyan-300/60 dark:bg-cyan-950/50 dark:text-cyan-300 dark:border-cyan-800",
      accentBg: "from-cyan-500/10 via-teal-500/5 to-transparent",
      borderHover: "hover:border-cyan-400 dark:hover:border-cyan-600 hover:shadow-cyan-500/10",
      iconBg: "bg-gradient-to-tr from-cyan-600 to-teal-600 text-white",
      icon: <Ship className="h-5 w-5" />,
      actionTextBn: "লঞ্চ ও ফেরি ট্র্যাকার",
      actionTextEn: "Live Launch Tracker",
      isLive: true,
    },
    {
      id: "utilities",
      titleBn: "বিদ্যুৎ, গ্যাস ও ওয়াসা পানি লাইভ",
      titleEn: "Power, Gas & WASA Water Hub",
      tagBn: "ডেসকো, তিতাস ও ওয়াসা",
      tagEn: "DESCO, Titas & WASA",
      telemetryBn: "৩-ইন-১ লাইভ রাডার সক্রিয়",
      telemetryEn: "3-in-1 Live Radar Active",
      descBn: "ডেসকো-ডিপিডিসি লোডশেডিং শিডিউল, তিতাস গ্যাস পাইপলাইন প্রেশার ও এলপিজি দর, এবং ঢাকা ওয়াসার পানি ও বাউজার গাড়ি।",
      descEn: "DESCO/DPDC power outage schedule, Titas gas pressure & LPG rates, and WASA drinking water supply with emergency bowzers.",
      href: "/electricity",
      badgeColor: "bg-amber-500/10 text-amber-800 border-amber-300/60 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800",
      accentBg: "from-amber-500/10 via-orange-500/5 to-cyan-500/5",
      borderHover: "hover:border-amber-400 dark:hover:border-amber-600 hover:shadow-amber-500/10",
      iconBg: "bg-gradient-to-tr from-amber-500 via-orange-500 to-cyan-600 text-white",
      icon: <Zap className="h-5 w-5" />,
      actionTextBn: "৩-ইন-১ ইউটিলিটি রাডার",
      actionTextEn: "3-in-1 Utilities Radar",
      isLive: true,
      quickPills: [
        { label: "⚡ বিদ্যুৎ", href: "/electricity?tab=electricity" },
        { label: "🔥 গ্যাস", href: "/electricity?tab=gas" },
        { label: "💧 পানি", href: "/electricity?tab=water" },
      ],
    },
    {
      id: "hospitals",
      titleBn: "জরুরি হাসপাতাল, আইসিইউ ও অ্যাম্বুলেন্স",
      titleEn: "Specialized Hospitals & Emergency ICU",
      tagBn: "২৪/৭ জরুরি স্বাস্থ্যসেবা",
      tagEn: "24/7 Emergency Care",
      telemetryBn: "আইসিইউ বেড • জরুরি ওপিডি",
      telemetryEn: "ICU Beds • Emergency OPD",
      descBn: "ঢাকা ও সারাদেশের সরকারি-বেসরকারি বিশেষায়িত হাসপাতালের জরুরি ওপিডি, আইসিইউ বেড এবং দ্রুত অ্যাম্বুলেন্স কল।",
      descEn: "Specialized hospital OPD hours, real-time emergency ICU bed availability & fast ambulance dispatch.",
      href: "/hospitals",
      badgeColor: "bg-rose-500/10 text-rose-700 border-rose-300/60 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800",
      accentBg: "from-rose-500/10 via-red-500/5 to-transparent",
      borderHover: "hover:border-rose-400 dark:hover:border-rose-600 hover:shadow-rose-500/10",
      iconBg: "bg-gradient-to-tr from-rose-600 to-red-600 text-white",
      icon: <Hospital className="h-5 w-5" />,
      actionTextBn: "জরুরি হাসপাতাল গাইড",
      actionTextEn: "Hospital Directory",
      isLive: true,
    },
    {
      id: "gov",
      titleBn: "ই-পাসপোর্ট ও সরকারি সেবা ফি",
      titleEn: "E-Passport & Govt Fees",
      tagBn: "সরকারি চালান রেট",
      tagEn: "Govt Challan Fees",
      telemetryBn: "পাসপোর্ট • এনআইডি • বিআরটিএ",
      telemetryEn: "Passport • NID • BRTA",
      descBn: "৪৮ ও ৬৪ পাতার ৫/১০ বছর মেয়াদি ই-পাসপোর্ট, এনআইডি সংশোধন ও ড্রাইভিং লাইসেন্স সরকারি চালান ফি।",
      descEn: "E-Passport fees (48/64 pages, 5/10 years), NID correction challan fees & BRTA driving licenses.",
      href: "/gov-services",
      badgeColor: "bg-emerald-500/10 text-emerald-700 border-emerald-300/60 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800",
      accentBg: "from-emerald-500/10 via-teal-500/5 to-transparent",
      borderHover: "hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-emerald-500/10",
      iconBg: "bg-gradient-to-tr from-emerald-600 to-teal-600 text-white",
      icon: <FileText className="h-5 w-5" />,
      actionTextBn: "সরকারি ফি দেখুন",
      actionTextEn: "Check Govt Fees",
      isLive: false,
    },
  ];

  const FEATURED_MARKETS = [
    {
      id: "bashundhara",
      nameBn: "বসুন্ধরা সিটি শপিং মল",
      nameEn: "Bashundhara City Mall",
      areaBn: "পান্থপথ, ঢাকা",
      areaEn: "Panthapath, Dhaka",
      closedDaysBn: "মঙ্গলবার পূর্ণ দিবস বন্ধ • বুধবার দুপুর ২টা পর্যন্ত অর্ধদিবস",
      closedDaysEn: "Full Closed Tuesday • Half Closed Wednesday till 2:00 PM",
      isClosedToday: todayNameBn === "মঙ্গলবার",
      openHoursBn: "সকাল ১০:০০ - রাত ৮:৩০",
      iconColor: "from-amber-500 to-orange-600",
    },
    {
      id: "jamuna",
      nameBn: "যমুনা ফিউচার পার্ক",
      nameEn: "Jamuna Future Park",
      areaBn: "কুড়িল, বারিধারা, ঢাকা",
      areaEn: "Kuril, Baridhara, Dhaka",
      closedDaysBn: "বুধবার পূর্ণ দিবস বন্ধ • বৃহস্পতিবার দুপুর ২টা পর্যন্ত অর্ধদিবস",
      closedDaysEn: "Full Closed Wednesday • Half Closed Thursday till 2:00 PM",
      isClosedToday: todayNameBn === "বুধবার",
      openHoursBn: "সকাল ১১:০০ - রাত ৯:০০",
      iconColor: "from-blue-600 to-indigo-600",
    },
    {
      id: "newmarket",
      nameBn: "ঢাকা নিউ মার্কেট ও গাউছিয়া",
      nameEn: "Dhaka New Market & Gawsia",
      areaBn: "মিরপুর রোড, ঢাকা",
      areaEn: "Mirpur Road, Dhaka",
      closedDaysBn: "মঙ্গলবার পূর্ণ দিবস বন্ধ • সোমবার দুপুর ২টা পর্যন্ত অর্ধদিবস",
      closedDaysEn: "Full Closed Tuesday • Half Closed Monday till 2:00 PM",
      isClosedToday: todayNameBn === "মঙ্গলবার",
      openHoursBn: "সকাল ৯:৩০ - রাত ৮:৩০",
      iconColor: "from-emerald-600 to-teal-600",
    },
    {
      id: "eastern-plaza",
      nameBn: "ইস্টার্ন প্লাজা ও মোতালিব প্লাজা",
      nameEn: "Eastern Plaza & Motalib Plaza",
      areaBn: "হাতিরপুল, ঢাকা",
      areaEn: "Hatirpool, Dhaka",
      closedDaysBn: "মঙ্গলবার পূর্ণ দিবস বন্ধ • মোবাইল ও গ্যাজেট হাব",
      closedDaysEn: "Full Closed Tuesday • Mobile & Gadget Hub",
      isClosedToday: todayNameBn === "মঙ্গলবার",
      openHoursBn: "সকাল ১০:০০ - রাত ৯:০০",
      iconColor: "from-purple-600 to-pink-600",
    },
    {
      id: "shimanto",
      nameBn: "সীমান্ত সম্ভার শপিং কমপ্লেক্স",
      nameEn: "Shimanto Shambhar Mall",
      areaBn: "ঝিগাতলা, ধানমন্ডি, ঢাকা",
      areaEn: "Jhigatola, Dhanmondi, Dhaka",
      closedDaysBn: "মঙ্গলবার পূর্ণ দিবস বন্ধ • স্টার সিনেপ্লেক্স ও ফুডকোর্ট",
      closedDaysEn: "Full Closed Tuesday • Star Cineplex & Food Court",
      isClosedToday: todayNameBn === "মঙ্গলবার",
      openHoursBn: "সকাল ১০:৩০ - রাত ৯:৩০",
      iconColor: "from-cyan-600 to-blue-600",
    },
    {
      id: "police-plaza",
      nameBn: "পুলিশ প্লাজা কনকর্ড",
      nameEn: "Police Plaza Concord",
      areaBn: "গুলশান-১ লেকভিউ, ঢাকা",
      areaEn: "Gulshan-1 Lakeview, Dhaka",
      closedDaysBn: "রবিবার পূর্ণ দিবস বন্ধ • সোমবার দুপুর ২টা পর্যন্ত অর্ধদিবস",
      closedDaysEn: "Full Closed Sunday • Half Closed Monday till 2:00 PM",
      isClosedToday: todayNameBn === "রবিবার",
      openHoursBn: "সকাল ১০:০০ - রাত ৮:৩০",
      iconColor: "from-rose-600 to-red-600",
    },
  ];

  const getMarketStatus = (m: (typeof FEATURED_MARKETS)[0]) => {
    if (m.isClosedToday) {
      return {
        statusText: lang === "bn" ? "🔴 আজ সাপ্তাহিক বন্ধ" : "🔴 Closed Today",
        statusColor: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800",
      };
    }
    return {
      statusText: lang === "bn" ? "🟢 আজ খোলা" : "🟢 Open Today",
      statusColor: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
    };
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2">
      {/* ========================================================= */}
      {/* 1. PROFESSIONAL COMMAND CENTER HEADER                     */}
      {/* ========================================================= */}
      <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-linear-to-b from-white via-zinc-50/50 to-white dark:from-zinc-900 dark:via-zinc-900/90 dark:to-zinc-900 p-5 sm:p-7 shadow-xs mb-6 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-1/4 -mt-16 w-80 h-80 bg-emerald-500/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 -mb-16 w-80 h-80 bg-sky-500/8 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-200/70 dark:border-zinc-800 pb-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-emerald-800 bg-emerald-500/10 px-3 py-0.5 rounded-full border border-emerald-500/20 dark:text-emerald-300 dark:bg-emerald-950/60">
                <Compass className="h-3.5 w-3.5 text-emerald-600" />
                <span>{lang === "bn" ? "জাতীয় ট্রানজিট ও নাগরিক সেবা হাব" : "National Transit & Civic Command Hub"}</span>
              </span>
              <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-bold px-2 py-0.5 rounded-md font-mono">
                LIVE 24/7 RADAR
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight">
              {lang === "bn"
                ? "যাওয়ার আগে জেনে নিন — লাইভ রুট, গণপরিবহন ও সরকারি সেবা"
                : "Smart Transit & Civic Telemetry Before You Step Out"}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
              {lang === "bn"
                ? "বিমানবন্দর FIDS, মেট্রোরেল এমআরটি-৬, আন্তঃনগর ট্রেন, বাস রুট ও এক্সপ্রেসওয়ে টোল, সদরঘাট লঞ্চ, ইউটিলিটি গ্রিড ও সরকারি চালান — সবকিছু এক ঠিকানায়।"
                : "Real-time FIDS airport flights, MRT-6 metro, intercity trains, expressway tolls, launch queues, power-gas-water grid & government challan fees."}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start lg:self-auto shrink-0">
            <Link
              href="/flights"
              className="inline-flex items-center gap-2 rounded-2xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-4 py-2.5 text-xs font-black hover:bg-zinc-800 dark:hover:bg-zinc-100 shadow-md transition-all active:scale-95"
            >
              <Plane className="h-4 w-4 text-sky-400 dark:text-sky-600" />
              <span>{lang === "bn" ? "লাইভ ফ্লাইট বোর্ড" : "Live Flights"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Live National Transit Telemetry Ticker Strip */}
        <div className="relative z-10 pt-4 flex items-center gap-2 overflow-x-auto scrollbar-none text-[11px] font-bold text-zinc-600 dark:text-zinc-400">
          <span className="text-zinc-400 shrink-0 font-mono text-[10px] uppercase tracking-wider flex items-center gap-1">
            <Activity className="h-3 w-3 text-emerald-500" />
            <span>লাইভ স্ট্যাটাস:</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 whitespace-nowrap shadow-2xs">
            ✈️ ৩টি আন্তর্জাতিক বিমানবন্দর সচল
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 whitespace-nowrap shadow-2xs">
            🚇 মেট্রোরেল লাইন-৬ প্রতি ৬ মিনিট
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 whitespace-nowrap shadow-2xs">
            🚆 আন্তঃনগর ট্রেন লাইভ ট্র্যাকিং
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 whitespace-nowrap shadow-2xs">
            🚌 ২২টি সিটি বাস ও পদ্মা সেতু টোল
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 whitespace-nowrap shadow-2xs">
            🚢 সদরঘাট ও পাটুরিয়া ফেরিঘাট সচল
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 whitespace-nowrap shadow-2xs">
            ⚡ বিদ্যুৎ, গ্যাস ও পানি ৩-ইন-১
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 whitespace-nowrap shadow-2xs">
            🏥 ২৪/৭ জরুরি আইসিইউ ও অ্যাম্বুলেন্স
          </span>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 2. MODERN 8-CARD EXECUTIVE CIVIC GRID                     */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {DIRECTORY_SERVICES.map((serv) => (
          <div
            key={serv.id}
            onClick={() => router.push(serv.href)}
            className={`group relative rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 flex flex-col justify-between shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 ${serv.borderHover} overflow-hidden cursor-pointer`}
          >
            {/* Subtle Gradient Backdrop on Hover */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${serv.accentBg} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
            />

            <div className="relative z-10 space-y-3.5">
              {/* Header: Icon & Live/Tag Badge */}
              <div className="flex items-center justify-between gap-2">
                <div
                  className={`h-12 w-12 rounded-2xl ${serv.iconBg} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300`}
                >
                  {serv.icon}
                </div>

                <div className="flex items-center gap-1.5 flex-wrap justify-end">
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

              {/* Title & Telemetry chip */}
              <div>
                <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                  {lang === "bn" ? serv.titleBn : serv.titleEn}
                </h3>
                <span className="inline-block mt-1 text-[10px] font-bold font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/80 px-2 py-0.5 rounded-md">
                  {lang === "bn" ? serv.telemetryBn : serv.telemetryEn}
                </span>
                <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-2">
                  {lang === "bn" ? serv.descBn : serv.descEn}
                </p>
              </div>

              {/* Direct Quick Pills for Merged Utilities */}
              {serv.quickPills && (
                <div className="flex items-center gap-1.5 pt-1 flex-wrap">
                  {serv.quickPills.map((qp, idx) => (
                    <button
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(qp.href);
                      }}
                      className="inline-flex items-center gap-1 text-[10px] font-black px-2.5 py-1 rounded-xl bg-zinc-100 hover:bg-amber-100 hover:text-amber-900 dark:bg-zinc-800 dark:hover:bg-amber-950 dark:hover:text-amber-200 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-zinc-700 transition-colors cursor-pointer"
                    >
                      <span>{qp.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Action Footer */}
            <div className="relative z-10 mt-5 pt-3.5 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs font-bold text-zinc-700 dark:text-zinc-300 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
              <span>{lang === "bn" ? serv.actionTextBn : serv.actionTextEn}</span>
              <div className="h-7 w-7 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 group-hover:translate-x-0.5 shadow-2xs">
                <ChevronRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ========================================================= */}
      {/* 3. DEDICATED PREMIER MARKET HOLIDAYS SHOWCASE             */}
      {/* ========================================================= */}
      <div className="mt-6 rounded-3xl border border-purple-200/90 dark:border-purple-900/60 bg-linear-to-br from-purple-50/70 via-white to-pink-50/50 dark:from-zinc-900 dark:via-zinc-900 dark:to-purple-950/30 p-5 sm:p-7 shadow-xs relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-purple-100 dark:border-zinc-800 relative z-10">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-purple-600/20">
              <Store className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-purple-700 bg-purple-100 dark:bg-purple-950 dark:text-purple-300 px-2.5 py-0.5 rounded-full border border-purple-200/60 dark:border-purple-800">
                  {lang === "bn" ? "সাপ্তাহিক বন্ধের দিন" : "Weekly Off-Days"}
                </span>
                <span className="flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400">
                  <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
                  {lang === "bn" ? `আজ ${todayNameBn}` : `Today is ${todayNameEn}`}
                </span>
              </div>
              <h3 className="text-base sm:text-xl font-black text-zinc-900 dark:text-zinc-100 mt-1">
                {lang === "bn" ? "ঢাকার মার্কেট ও শপিং মলের সাপ্তাহিক ছুটির লাইভ গাইড" : "Dhaka Markets & Shopping Malls Weekly Holiday Guide"}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                {lang === "bn"
                  ? "কেনাকাটা করতে বের হওয়ার আগে দেখে নিন আজ এবং সপ্তাহের কোন দিন কোন মার্কেট খোলা বা বন্ধ থাকে।"
                  : "Check today's real-time open/closed status and weekly schedules before shopping."}
              </p>
            </div>
          </div>

          <Link
            href="/market-holidays"
            className="self-start md:self-auto inline-flex items-center gap-1.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white px-4 py-2.5 text-xs font-black transition-all shadow-xs shrink-0"
          >
            <span>{lang === "bn" ? "সকল মার্কেট ছুটির তালিকা" : "Full Market Directory"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 6 Featured Top Markets Status Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-5 relative z-10">
          {FEATURED_MARKETS.map((m) => {
            const status = getMarketStatus(m);
            return (
              <Link
                key={m.id}
                href="/market-holidays"
                className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-855 p-4 hover:border-purple-300 dark:hover:border-purple-700 hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        {lang === "bn" ? m.nameBn : m.nameEn}
                      </h4>
                      <span className="text-[11px] text-zinc-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="h-3 w-3" />
                        {lang === "bn" ? m.areaBn : m.areaEn}
                      </span>
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-black border shrink-0 ${status.statusColor}`}
                    >
                      {status.statusText}
                    </span>
                  </div>

                  <div className="text-[11px] bg-zinc-50 dark:bg-zinc-800/60 p-2.5 rounded-xl border border-zinc-150 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300">
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 block mb-0.5">
                      {lang === "bn" ? "ছুটির শিডিউল:" : "Weekly Schedule:"}
                    </span>
                    <span>{lang === "bn" ? m.closedDaysBn : m.closedDaysEn}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] pt-3 mt-2 border-t border-zinc-100 dark:border-zinc-800 text-zinc-400">
                  <span>সময়: {m.openHoursBn}</span>
                  <span className="font-bold text-purple-600 dark:text-purple-400 group-hover:translate-x-0.5 transition-transform flex items-center">
                    বিস্তারিত →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
