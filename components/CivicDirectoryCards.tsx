// components/CivicDirectoryCards.tsx - Modern Civic & Transit Quick Hub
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
  Palmtree,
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
      titleBn: "ফ্লাইট শিডিউল ও টিকিট ভাড়া",
      titleEn: "Live Flight Schedules & Fares",
      tagBn: "লাইভ ৩টি বিমানবন্দর",
      tagEn: "Live 3 Airports",
      descBn: "ঢাকা (DAC), চট্টগ্রাম (CGP) ও সিলেট (ZYL) বিমানবন্দরের লাইভ FIDS স্ট্যাটাস ও বিমান টিকিট মূল্য।",
      descEn: "Live departure, arrival & air ticket prices for Dhaka, Chittagong & Sylhet airports.",
      href: "/transit-flights",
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
      href: "/transit-metro",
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
      href: "/transit-trains",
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
      href: "/transit-buses",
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
      href: "/transit-launches",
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
      id: "utilities",
      titleBn: "বিদ্যুৎ, গ্যাস ও ওয়াসা পানি লাইভ",
      titleEn: "Power, Gas & WASA Water Hub",
      tagBn: "ডেসকো, তিতাস ও ওয়াসা",
      tagEn: "DESCO, Titas & WASA",
      descBn: "ডেসকো-ডিপিডিসি লোডশেডিং শিডিউল, তিতাস গ্যাস পাইপলাইন প্রেশার ও এলপিজি দর, এবং ঢাকা-চট্টগ্রাম ওয়াসার পানি সরবরাহ ও বাউজার গাড়ি।",
      descEn: "DESCO/DPDC power outage schedule, Titas gas pressure & LPG rates, and WASA drinking water supply with emergency bowzers.",
      href: "/electricity",
      badgeColor: "bg-amber-500/10 text-amber-800 border-amber-300/60 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800",
      accentBg: "from-amber-500/10 via-sky-500/10 to-teal-500/5",
      borderHover: "hover:border-amber-400 dark:hover:border-amber-600",
      iconBg: "bg-gradient-to-tr from-amber-500 via-orange-500 to-sky-600 text-white",
      icon: <Zap className="h-5 w-5" />,
      actionTextBn: "বিদ্যুৎ, গ্যাস ও পানি হাব",
      actionTextEn: "Live Utilities Hub",
      isLive: true,
      quickPills: [
        { label: "⚡ বিদ্যুৎ", href: "/electricity" },
        { label: "🔥 গ্যাস ও 💧 পানি", href: "/gas-water" },
        { label: "⛽ জ্বালানি ও সিএনজি", href: "/fuel-cng" },
      ],
    },
    {
      id: "hospitals",
      titleBn: "জরুরি হাসপাতাল, আইসিইউ ও অ্যাম্বুলেন্স",
      titleEn: "Specialized Hospitals & Emergency ICU",
      tagBn: "২৪/৭ জরুরি স্বাস্থ্যসেবা",
      tagEn: "24/7 Emergency Care",
      descBn: "ঢাকা ও সারাদেশের সরকারি-বেসরকারি বিশেষায়িত হাসপাতালের জরুরি ওপিডি, আইসিইউ বেড এবং দ্রুত অ্যাম্বুলেন্স কল।",
      descEn: "Specialized hospital OPD hours, real-time emergency ICU bed availability & fast ambulance dispatch.",
      href: "/health_info",
      badgeColor: "bg-rose-500/10 text-rose-700 border-rose-300/60 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800",
      accentBg: "from-rose-500/10 to-red-500/5",
      borderHover: "hover:border-rose-400 dark:hover:border-rose-600",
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
      descBn: "৪৮ ও ৬৪ পাতার ৫/১০ বছর মেয়াদি ই-পাসপোর্ট, এনআইডি সংশোধন ও ড্রাইভিং লাইসেন্স সরকারি চালান ফি।",
      descEn: "E-Passport fees (48/64 pages, 5/10 years), NID correction challan fees & BRTA driving licenses.",
      href: "/gov-services-jobs",
      badgeColor: "bg-emerald-500/10 text-emerald-700 border-emerald-300/60 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800",
      accentBg: "from-emerald-500/10 to-teal-500/5",
      borderHover: "hover:border-emerald-400 dark:hover:border-emerald-600",
      iconBg: "bg-gradient-to-tr from-emerald-600 to-teal-600 text-white",
      icon: <FileText className="h-5 w-5" />,
      actionTextBn: "সরকারি ফি দেখুন",
      actionTextEn: "Check Govt Fees",
      isLive: false,
    },
    {
      id: "tourist-places",
      titleBn: "দর্শনীয় স্থান ও পর্যটন ডিরেক্টরি",
      titleEn: "Tourist Places & Sightseeing Guide",
      tagBn: "৪৩+ পর্যটন আকর্ষণ",
      tagEn: "43+ Scenic Spots",
      descBn: "সাজেক, কক্সবাজার, রাতারগুল ও লালবাগ কেল্লার সময়সূচি, টিকেট ফি, যাতায়াত রুট এবং ট্যুরিস্ট পুলিশ সাপোর্ট।",
      descEn: "Sajek, Cox's Bazar, Ratargul & Lalbagh Fort visiting hours, official entry fees, route guides & tourist police contacts.",
      href: "/tourist-places",
      badgeColor: "bg-teal-500/10 text-teal-700 border-teal-300/60 dark:bg-teal-950/50 dark:text-teal-300 dark:border-teal-800",
      accentBg: "from-teal-500/10 via-emerald-500/10 to-cyan-500/5",
      borderHover: "hover:border-teal-400 dark:hover:border-teal-600",
      iconBg: "bg-gradient-to-tr from-teal-600 to-emerald-600 text-white",
      icon: <Palmtree className="h-5 w-5" />,
      actionTextBn: "পর্যটন ডিরেক্টরি খুলুন",
      actionTextEn: "Explore Tourist Spots",
      isLive: true,
      quickPills: [
        { label: "⛰️ পাহাড় ও সাজেক", href: "/tourist-places#nature" },
        { label: "🏖️ সমুদ্র সৈকত", href: "/tourist-places#beach" },
        { label: "🏛️ দুর্গ ও কেল্লা", href: "/tourist-places#heritage" },
      ],
    },
  ];

  const FEATURED_MARKETS = [
    {
      id: "bashundhara",
      nameBn: "বসুন্ধরা সিটি শপিং মল",
      nameEn: "Bashundhara City Mall",
      areaBn: "পান্থপথ, ঢাকা",
      areaEn: "Panthapath, Dhaka",
      offDay: "বুধবার পূর্ণদিবস (বৃহস্পতি অর্ধদিবস)",
      famousForBn: "২৫০০+ দোকান, স্টার সিনেপ্লেক্স ও মোবাইল মার্কেট",
      famousForEn: "2500+ shops, Cineplex & gadgets",
      isOffToday: todayNameBn === "বুধবার",
      isHalfDayToday: todayNameBn === "বৃহস্পতিবার",
    },
    {
      id: "newmarket",
      nameBn: "নিউমার্কেট ও গাউছিয়া মার্কেট",
      nameEn: "New Market & Gawsia",
      areaBn: "আজিমপুর ও ধানমন্ডি",
      areaEn: "Azimpur & Dhanmondi",
      offDay: "মঙ্গলবার পূর্ণদিবস (বুধবার অর্ধদিবস)",
      famousForBn: "পোশাক, থান কাপড়, জুয়েলারি ও ঐতিহ্যবাহী শাড়ি",
      famousForEn: "Clothing, fabrics, jewelry & sarees",
      isOffToday: todayNameBn === "মঙ্গলবার",
      isHalfDayToday: todayNameBn === "বুধবার",
    },
    {
      id: "jamuna",
      nameBn: "যমুনা ফিউচার পার্ক",
      nameEn: "Jamuna Future Park",
      areaBn: "প্রগতি সরণি, কুড়িল",
      areaEn: "Progoti Sarani, Kuril",
      offDay: "বুধবার পূর্ণদিবস",
      famousForBn: "দেশের সর্ববৃহৎ মেগা শপিং ও থিম পার্ক",
      famousForEn: "Largest mega shopping & theme park",
      isOffToday: todayNameBn === "বুধবার",
      isHalfDayToday: false,
    },
    {
      id: "mouchak",
      nameBn: "মৌচাক ও ফরচুন শপিং মল",
      nameEn: "Mouchak & Fortune Mall",
      areaBn: "মালিবাগ ও সিদ্ধেশ্বরী",
      areaEn: "Malibagh & Siddheshwari",
      offDay: "বৃহস্পতিবার পূর্ণদিবস",
      famousForBn: "স্বর্ণালঙ্কার, বেনারসি শাড়ি ও কসমেটিকস",
      famousForEn: "Gold jewelry, sarees & cosmetics",
      isOffToday: todayNameBn === "বৃহস্পতিবার",
      isHalfDayToday: false,
    },
    {
      id: "eastern",
      nameBn: "ইস্টার্ন প্লাজা ও মোতালেব প্লাজা",
      nameEn: "Eastern & Motalib Plaza",
      areaBn: "হাতিরপুল, ঢাকা",
      areaEn: "Hatirpool, Dhaka",
      offDay: "বুধবার পূর্ণদিবস (বৃহস্পতি অর্ধদিবস)",
      famousForBn: "মোবাইল পাইকারি পার্টস ও লেডিস ফ্যাশন",
      famousForEn: "Wholesale mobile parts & fashion",
      isOffToday: todayNameBn === "বুধবার",
      isHalfDayToday: todayNameBn === "বৃহস্পতিবার",
    },
    {
      id: "baitul",
      nameBn: "বায়তুল মোকাররম ও স্টেডিয়াম মার্কেট",
      nameEn: "Baitul Mukarram & Stadium",
      areaBn: "পল্টন ও গুলিস্তান",
      areaEn: "Paltan & Gulistan",
      offDay: "শুক্রবার পূর্ণদিবস",
      famousForBn: "ঘড়ি, ইলেকট্রনিক্স, আতর ও খেলাধুলার সামগ্রী",
      famousForEn: "Watches, electronics & sports goods",
      isOffToday: todayNameBn === "শুক্রবার",
      isHalfDayToday: false,
    },
  ];

  const getMarketStatus = (m: (typeof FEATURED_MARKETS)[0]) => {
    if (m.isOffToday) {
      return {
        statusText: lang === "bn" ? "🔴 আজ পূর্ণদিবস বন্ধ" : "🔴 Closed Today",
        statusColor: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800",
      };
    }
    if (m.isHalfDayToday) {
      return {
        statusText: lang === "bn" ? "🟡 আজ অর্ধদিবস বন্ধ" : "🟡 Half-Day Today",
        statusColor: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
      };
    }
    return {
      statusText: lang === "bn" ? "🟢 আজ খোলা" : "🟢 Open Today",
      statusColor: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
    };
  };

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
          href="/transit-flights"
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
          <div
            key={serv.id}
            onClick={() => router.push(serv.href)}
            className={`group relative rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 flex flex-col justify-between shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${serv.borderHover} overflow-hidden cursor-pointer`}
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

              {/* Title & Description */}
              <div>
                <h3 className="text-sm sm:text-base font-black text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                  {lang === "bn" ? serv.titleBn : serv.titleEn}
                </h3>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-2">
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
            <div className="relative z-10 mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-bold text-zinc-700 dark:text-zinc-300 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
              <span>{lang === "bn" ? serv.actionTextBn : serv.actionTextEn}</span>
              <div className="h-6 w-6 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 group-hover:translate-x-0.5">
                <ChevronRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 2. DEDICATED PREMIER MARKET HOLIDAYS & WEEKLY OFF-DAY SHOWCASE */}
      <div className="mt-5 rounded-3xl border border-purple-200/90 dark:border-purple-900/60 bg-gradient-to-br from-purple-50/70 via-white to-pink-50/50 dark:from-zinc-900 dark:via-zinc-900 dark:to-purple-950/30 p-5 sm:p-7 shadow-xs relative overflow-hidden">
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
                      <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        {lang === "bn" ? m.nameBn : m.nameEn}
                      </h4>
                      <span className="text-[11px] text-zinc-400 block mt-0.5">
                        📍 {lang === "bn" ? m.areaBn : m.areaEn}
                      </span>
                    </div>
                    <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border whitespace-nowrap shrink-0 shadow-2xs ${status.statusColor}`}>
                      {status.statusText}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-1">
                    🛍️ {lang === "bn" ? m.famousForBn : m.famousForEn}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                  <span className="font-medium text-purple-700 dark:text-purple-300 text-[11px]">
                    ছুটি: <strong>{m.offDay}</strong>
                  </span>
                  <span className="text-[11px] font-bold text-zinc-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 flex items-center gap-0.5 transition-colors">
                    সময়সূচি <ChevronRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Quick Filter Pill Footer */}
        <div className="mt-4 pt-3.5 border-t border-purple-100/80 dark:border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs relative z-10">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-bold text-zinc-500 mr-1">বারভিত্তিক সরাসরি দেখুন:</span>
            {[
              { day: "মঙ্গলবার", label: "মঙ্গলবার (নিউমার্কেট)" },
              { day: "বুধবার", label: "বুধবার (বসুন্ধরা ও যমুনা)" },
              { day: "বৃহস্পতিবার", label: "বৃহস্পতিবার (মৌচাক)" },
              { day: "শুক্রবার", label: "শুক্রবার (বায়তুল মোকাররম)" },
              { day: "রবিবার", label: "রবিবার (স্টেডিয়াম মার্কেট)" },
            ].map((p, idx) => (
              <Link
                key={idx}
                href="/market-holidays"
                className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300 dark:hover:bg-purple-900 border border-purple-200/50 dark:border-purple-800 transition-colors"
              >
                {p.label}
              </Link>
            ))}
          </div>

          <Link
            href="/market-holidays"
            className="text-[11px] font-black text-purple-700 dark:text-purple-300 hover:underline flex items-center gap-1 shrink-0"
          >
            <span>৫০+ মার্কেটের পূর্ণাঙ্গ শিডিউল</span>
            <ChevronRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </section>
  );
}
