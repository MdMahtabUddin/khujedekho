// components/Navbar.tsx - Clean, Responsive & Overflow-Free Navigation Bar
"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "./LanguageContext";
import { useAuth } from "./AuthContext";
import { Logo } from "./Logo";
import {
  Search,
  Bookmark,
  PlusCircle,
  ShieldCheck,
  Store,
  User,
  LogOut,
  Globe,
  Menu,
  X,
  Plane,
  Sparkles,
  Flame,
  Train,
  ShoppingCart,
  Droplet,
  Bus,
  Siren,
  Ship,
  FileText,
  Hospital,
  Coins,
  ChevronDown,
  Compass,
  Zap,
  Wind,
  Truck
} from "lucide-react";

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const { user, logout } = useAuth();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [civicMenuOpen, setCivicMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setCivicMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-emerald-100 bg-white/95 backdrop-blur-md shadow-xs dark:border-zinc-800 dark:bg-zinc-950/95 overflow-visible">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo & Desktop Search */}
        <div className="flex items-center gap-4 lg:gap-6 min-w-0">
          <Logo size="md" />

          {/* Desktop Search input in Navbar */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex relative items-center w-56 lg:w-80"
          >
            <Search className="absolute left-3.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === "bn" ? "দোকান, সেবা বা রুট খুঁজুন..." : "Search shop, transit or service..."}
              className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-1.5 pl-9 pr-4 text-xs font-medium placeholder-zinc-400 focus:border-emerald-500 focus:bg-white focus:outline-hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 transition-all"
            />
          </form>
        </div>

        {/* Right side navigation items - Compact & Clutter-Free */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Quick Central Live Tracking Hub Link */}
          <Link
            href="/live-tracking"
            className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 border border-rose-200 px-3 py-1 text-xs font-black text-rose-800 hover:bg-rose-100 dark:bg-rose-950/50 dark:border-rose-900 dark:text-rose-300 transition-colors shadow-2xs"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
            <span>{lang === "bn" ? "লাইভ ট্র্যাকিং হাব" : "Live Tracking Hub"}</span>
          </Link>

          {/* Quick 24/7 Night Spot Link */}
          <Link
            href="/search?openNow=true"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 text-xs font-bold text-indigo-900 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:border-indigo-800 dark:text-indigo-300 transition-colors"
          >
            <span>🌙</span>
            <span>{lang === "bn" ? "রাত জাগা ঢাকা" : "Night Owl"}</span>
          </Link>

          {/* Unified Civic & Transit Mega Dropdown */}
          <div className="relative hidden md:block" ref={dropdownRef}>
            <button
              onClick={() => setCivicMenuOpen(!civicMenuOpen)}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/90 px-3 py-1 text-xs font-black text-emerald-950 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-300 transition-all shadow-2xs"
            >
              <Compass className="h-3.5 w-3.5 text-emerald-600 animate-spin-slow" />
              <span>{lang === "bn" ? "নাগরিক সেবা ও ট্রানজিট" : "Civic & Transit"}</span>
              <ChevronDown className={`h-3 w-3 text-emerald-700 transition-transform ${civicMenuOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Mega Menu Dropdown */}
            {civicMenuOpen && (
              <div className="absolute right-0 mt-2 w-[520px] rounded-3xl border border-zinc-200 bg-white p-5 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900 z-50 space-y-4 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
                  <span className="text-xs font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                    <span>{lang === "bn" ? "বাংলাদেশ সিটি ও ট্রানজিট ডিরেক্টরি" : "Bangladesh Transit & Civic Directory"}</span>
                  </span>
                  <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                    {lang === "bn" ? "এক ক্লিকেই লাইভ সেবা" : "Instant Live Services"}
                  </span>
                </div>

                {/* Live Hub Featured Card */}
                <Link
                  href="/live-tracking"
                  onClick={() => setCivicMenuOpen(false)}
                  className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-700 to-cyan-800 p-3 text-white shadow-md hover:opacity-95 transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/20 text-white font-black text-sm">
                      🔴
                    </span>
                    <div>
                      <span className="font-black text-xs block">
                        {lang === "bn" ? "বাংলাদেশ লাইভ ট্র্যাকিং হাব (৯টি লাইভ সেবা)" : "Bangladesh Live Tracking Hub (9 Live Services)"}
                      </span>
                      <span className="text-[10px] text-emerald-100">
                        {lang === "bn" ? "মেট্রো, ট্রেন, ফ্লাইট, বাস, ফেরিঘাট ও টোল" : "Metro, Trains, Flights, Buses, Ferries & Tolls"}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] bg-white text-emerald-950 font-black px-2.5 py-1 rounded-full shrink-0">
                    OPEN →
                  </span>
                </Link>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  {/* Column 1: Transport & Transit */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-black uppercase text-sky-700 dark:text-sky-400 tracking-wider">
                      {lang === "bn" ? "🚗 যাতায়াত ও ট্রানজিট" : "🚗 Transit & Travel"}
                    </div>
                    <ul className="space-y-1">
                      <li>
                        <Link
                          href="/flights"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Plane className="h-4 w-4 text-sky-600" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "ঢাকা, চট্টগ্রাম ও সিলেট ফ্লাইট" : "Flights (Dhaka, Ctg & Sylhet)"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "লাইভ FIDS ও এয়ারলাইন লোগো" : "Live FIDS & Airline Logos"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/airports"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-amber-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-amber-700 transition-colors"
                        >
                          <Plane className="h-4 w-4 text-amber-600" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "১৪টি বিমানবন্দর ও ভাড়া" : "14 Airports & Fares"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "অভ্যন্তরীণ ও আন্তর্জাতিক এয়ারলাইন্স" : "Domestic & International"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/metro"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-teal-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-teal-700 transition-colors"
                        >
                          <Train className="h-4 w-4 text-teal-600" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "মেট্রোরেল MRT-6 গাইড" : "Metro Rail MRT-6 Guide"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "১৬ স্টেশন ভাড়া ক্যালকুলেটর" : "16 Stations Fare Calculator"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/buses"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-blue-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-blue-700 transition-colors"
                        >
                          <Bus className="h-4 w-4 text-blue-600" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "বাস ও এক্সপ্রেসওয়ে টোল হাব" : "Buses & Expressway Tolls Hub"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "সিটি, দূরপাল্লার বাস ও লাইভ টোল কিউ" : "City, Highway Buses & Tolls"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/trains"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-amber-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-amber-700 transition-colors"
                        >
                          <Train className="h-4 w-4 text-amber-600" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "রেলওয়ে লাইভ ট্রেন ট্র্যাকার" : "Railway Live Train Tracker"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "টিকিট প্রাপ্যতা ও বিলম্ব স্ট্যাটাস" : "Ticket Availability & Stoppages"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/launches"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-cyan-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-cyan-700 transition-colors"
                        >
                          <Ship className="h-4 w-4 text-cyan-600" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "নৌপথ লঞ্চ ও কেবিন ভাড়া" : "Launches & Cabin Fares"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "লাইভ নটিক্যাল ট্র্যাকার ও ফেরিঘাট" : "Live Nautical Tracker & Ferries"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/buses?tab=tolls"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-amber-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-amber-700 transition-colors"
                        >
                          <Coins className="h-4 w-4 text-amber-600" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "সেতু ও এক্সপ্রেসওয়ে টোল প্লাজা" : "Bridges & Expressways Toll"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "পদ্মা সেতু, এলিভেটেড ও টানেল" : "Padma Bridge, Elevated & Tunnel"}</span>
                          </div>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Column 2: Health, Civic & Live */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-black uppercase text-rose-700 dark:text-rose-400 tracking-wider">
                      {lang === "bn" ? "🏥 স্বাস্থ্য ও নাগরিক সেবা" : "🏥 Health & Civic Services"}
                    </div>
                    <ul className="space-y-1">
                      <li>
                        <Link
                          href="/hospitals"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-rose-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-rose-700 transition-colors"
                        >
                          <Hospital className="h-4 w-4 text-rose-600" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "বিশেষায়িত সরকারি হাসপাতাল" : "Specialized Govt Hospitals"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "১০-৩০ টাকায় ওপিডি টিকিট" : "OPD Ticket Fares & Timings"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/ambulance"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-rose-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-rose-700 transition-colors"
                        >
                          <Siren className="h-4 w-4 text-rose-600" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "জরুরি অ্যাম্বুলেন্স ও আইসিইউ" : "Emergency Ambulance & ICU"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "২৪/৭ হটলাইন ডিরেক্টরি" : "24/7 Hotline Directory"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/blood"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-rose-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-rose-700 transition-colors"
                        >
                          <Droplet className="h-4 w-4 text-rose-600" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "ব্লাড ব্যাংক ও ডোনার" : "Blood Banks & Donors"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "সন্ধানী, রেডক্রিসেন্ট ও কোয়ান্টাম" : "Sandhani, Red Crescent & Quantum"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gov-services"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-emerald-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 transition-colors"
                        >
                          <FileText className="h-4 w-4 text-emerald-600" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "পাসপোর্ট ও এনআইডি সরকারি ফি" : "Passport & NID Govt Fees"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "ভোক্তা অধিকার ১৬১২১ হেল্পলাইন" : "Consumer Rights Helpline"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/market-holidays"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-indigo-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-indigo-700 transition-colors"
                        >
                          <Store className="h-4 w-4 text-indigo-600" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "আজ কোন মার্কেট বন্ধ?" : "Which Market is Closed Today?"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "সাপ্তাহিক ছুটির ক্যালেন্ডার" : "Weekly Off-day Calendar"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/sports"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-rose-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-rose-700 transition-colors"
                        >
                          <Flame className="h-4 w-4 text-rose-600 animate-pulse" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "খেলাধুলা লাইভ স্কোর" : "Sports Live Scores"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "ক্রিকেট ও ফুটবল লাইভ ম্যাচ" : "Cricket & Football Matches"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/bajaar"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
                        >
                          <ShoppingCart className="h-4 w-4 text-teal-600" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "কাঁচাবাজারের দরদাম" : "Kitchen Market Prices"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "টিসিবি বাজার দর ও পাইকারি হাট" : "TCB Rates & Wholesale Market"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/electricity"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-amber-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-amber-700 transition-colors"
                        >
                          <Zap className="h-4 w-4 text-amber-500" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "বিদ্যুৎ ও লোডশেডিং নোটিস" : "Electricity & Outage Alerts"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "ডেসকো ও ডিপিডিসি এরিয়া শিডিউল" : "DESCO & DPDC Area Schedules"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/weather-aqi"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Wind className="h-4 w-4 text-sky-600" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "লাইভ বায়ুমান (AQI) ও আবহাওয়া" : "Live Air Quality (AQI) & Weather"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "স্বাস্থ্য পরামর্শ ও বৃষ্টি সতর্কতা" : "Health Tips & Weather Alerts"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/tcb-trucks"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-emerald-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 transition-colors"
                        >
                          <Truck className="h-4 w-4 text-emerald-600" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "টিসিবি ট্রাকসেল স্পট ও ওএমএস" : "TCB Truck-Sale & OMS Spots"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "ভর্তুকি মূল্যে তেল, ডাল ও চাল" : "Subsidized Essential Commodities"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/forex"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-teal-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-teal-700 transition-colors"
                        >
                          <Coins className="h-4 w-4 text-teal-600" />
                          <div>
                            <span className="font-bold block">{lang === "bn" ? "বৈদেশিক মুদ্রা ও রেমিট্যান্স" : "Foreign Exchange & Remittance"}</span>
                            <span className="text-[10px] text-zinc-400">{lang === "bn" ? "ডলার, রিয়াল ব্যাংক ও খোলা বাজার রেট" : "USD, SAR Bank & Open Market Rates"}</span>
                          </div>
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Language Switcher */}
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors"
            title="Switch Language / ভাষা পরিবর্তন করুন"
          >
            <Globe className="h-3.5 w-3.5 text-emerald-600" />
            <span>{lang === "bn" ? "বাং | EN" : "EN | বাং"}</span>
          </button>

          {/* Add Business Button */}
          <Link
            href="/add-business"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-600 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 transition-colors"
          >
            <PlusCircle className="h-3.5 w-3.5 text-emerald-600" />
            <span>{t.suggestBusiness}</span>
          </Link>

          {/* Favorites */}
          <Link
            href="/favorites"
            className="inline-flex items-center gap-1 rounded-full p-2 text-zinc-600 hover:bg-zinc-100 hover:text-emerald-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
            title={t.navFavorites}
          >
            <Bookmark className="h-4 w-4" />
          </Link>

          {/* User / Auth section */}
          {user ? (
            <div className="relative group">
              <button className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 pl-2 pr-3 py-1 text-xs font-semibold text-zinc-800 hover:border-emerald-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                <div className="h-5 w-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="max-w-[80px] sm:max-w-[110px] truncate">{user.name}</span>
                {user.role === "ADMIN" && (
                  <span className="rounded bg-rose-100 px-1 py-0.5 text-[9px] font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                    ADMIN
                  </span>
                )}
                {user.role === "OWNER" && (
                  <span className="rounded bg-amber-100 px-1 py-0.5 text-[9px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                    OWNER
                  </span>
                )}
              </button>

              {/* User Dropdown */}
              <div className="invisible group-hover:visible group-focus-within:visible opacity-0 group-hover:opacity-100 transition-all absolute right-0 mt-1 w-48 rounded-xl border border-zinc-200 bg-white py-1 shadow-lg dark:border-zinc-800 dark:bg-zinc-900 z-50">
                <div className="px-3 py-2 border-b border-zinc-100 dark:border-zinc-800">
                  <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">{user.name}</p>
                  <p className="text-[10px] text-zinc-500 truncate">{user.email}</p>
                  <p className="text-[10px] text-emerald-600 font-medium mt-0.5">
                    {lang === "bn" ? `অবদান: ${user.contributionCount} বার` : `${user.contributionCount} Contributions`}
                  </p>
                </div>

                {user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-emerald-50 hover:text-emerald-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <span>{t.navAdmin}</span>
                  </Link>
                )}

                {(user.role === "OWNER" || user.role === "ADMIN") && (
                  <Link
                    href="/owner/dashboard"
                    className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-emerald-50 hover:text-emerald-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <Store className="h-4 w-4 text-emerald-600" />
                    <span>{t.navOwner}</span>
                  </Link>
                )}

                <button
                  onClick={logout}
                  className="flex w-full items-center gap-2 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span>{t.logout}</span>
                </button>
              </div>
            </div>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-bold text-zinc-700 hover:border-emerald-600 hover:text-emerald-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 transition-colors"
            >
              <User className="h-3.5 w-3.5 text-zinc-400" />
              <span>{t.login}</span>
            </Link>
          )}

          {/* Mobile hamburger menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center rounded-xl p-2 text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile expandable drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-100 bg-white px-4 py-4 dark:border-zinc-800 dark:bg-zinc-950 space-y-3 max-h-[85vh] overflow-y-auto">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === "bn" ? "দোকান বা সেবা খুঁজুন..." : "Search shop or service..."}
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-4 text-sm placeholder-zinc-400 dark:border-zinc-800 dark:bg-zinc-900"
            />
          </form>

          <div className="grid grid-cols-2 gap-2 pt-2 text-xs font-semibold">
            {/* Live Tracking Hub */}
            <Link
              href="/live-tracking"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-between rounded-xl bg-gradient-to-r from-emerald-600 via-teal-700 to-cyan-800 p-2.5 text-white font-black shadow-md"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/20 text-xs">
                  🔴
                </span>
                <span>{lang === "bn" ? "বাংলাদেশ লাইভ ট্র্যাকিং হাব (৯টি সেবা)" : "Live Tracking Hub (9 Services)"}</span>
              </div>
              <span className="text-[10px] bg-white text-emerald-950 px-2 py-0.5 rounded-full font-bold">
                {lang === "bn" ? "লাইভ →" : "LIVE →"}
              </span>
            </Link>

            <Link
              href="/add-business"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 py-2.5 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
            >
              <PlusCircle className="h-4 w-4" />
              <span>{t.suggestBusiness}</span>
            </Link>
            <Link
              href="/favorites"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 py-2.5 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <Bookmark className="h-4 w-4 text-emerald-600" />
              <span>{t.navFavorites}</span>
            </Link>

            {/* Flights */}
            <Link
              href="/flights"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 py-2.5 text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300 font-bold"
            >
              <Plane className="h-4 w-4 text-sky-600" />
              <span>✈️ {lang === "bn" ? "ঢাকা, চট্টগ্রাম ও সিলেট ফ্লাইট শিডিউল" : "Flights (Dhaka, Ctg & Sylhet)"}</span>
            </Link>

            {/* 14 Airports */}
            <Link
              href="/airports"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 py-2.5 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300 font-bold"
            >
              <Plane className="h-4 w-4 text-amber-600" />
              <span>🛫 {lang === "bn" ? "১৪টি বিমানবন্দর ও টিকিট ভাড়া গাইড" : "14 Airports & Ticket Fares Guide"}</span>
            </Link>

            {/* Sports */}
            <Link
              href="/sports"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 py-2.5 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300 font-bold"
            >
              <Flame className="h-4 w-4 text-rose-600 animate-pulse" />
              <span>🏏 {lang === "bn" ? "খেলাধুলা লাইভ স্কোর (ক্রিকেট ও ফুটবল)" : "Live Sports Scores (Cricket & Football)"}</span>
            </Link>

            {/* Metro & Bajaar */}
            <Link
              href="/metro"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 py-2.5 text-teal-900 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-300 font-bold"
            >
              <Train className="h-4 w-4 text-teal-600" />
              <span>🚇 {lang === "bn" ? "মেট্রোরেল" : "Metro Rail"}</span>
            </Link>
            <Link
              href="/bajaar"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 py-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-850 dark:text-zinc-200 font-bold"
            >
              <ShoppingCart className="h-4 w-4 text-teal-600" />
              <span>🛒 {lang === "bn" ? "কাঁচাবাজার" : "Commodity Market"}</span>
            </Link>

            {/* Buses & Trains */}
            <Link
              href="/buses"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 py-2.5 text-blue-900 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-300 font-bold"
            >
              <Bus className="h-4 w-4 text-blue-600" />
              <span>🚌 {lang === "bn" ? "বাস ও টোল হাব" : "Buses & Tolls Hub"}</span>
            </Link>
            <Link
              href="/trains"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 py-2.5 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300 font-bold"
            >
              <Train className="h-4 w-4 text-amber-600" />
              <span>🚆 {lang === "bn" ? "ট্রেন ট্র্যাকার" : "Train Tracker"}</span>
            </Link>

            {/* Launches */}
            <Link
              href="/launches"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-cyan-200 bg-cyan-50 py-2.5 text-cyan-900 dark:border-cyan-800 dark:bg-cyan-950/40 dark:text-cyan-300 font-bold"
            >
              <Ship className="h-4 w-4 text-cyan-600" />
              <span>🚢 {lang === "bn" ? "সদরঘাট লঞ্চ ট্র্যাকার ও কেবিন ভাড়া" : "Launch Tracker & Cabin Fares"}</span>
            </Link>

            {/* Hospitals */}
            <Link
              href="/hospitals"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 py-2.5 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300 font-bold"
            >
              <Hospital className="h-4 w-4 text-rose-600" />
              <span>🏥 {lang === "bn" ? "বিশেষায়িত সরকারি হাসপাতাল ও ওপিডি গাইড" : "Specialized Govt Hospitals & OPD Guide"}</span>
            </Link>

            {/* Tolls */}
            <Link
              href="/buses?tab=tolls"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 py-2.5 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300 font-bold"
            >
              <Coins className="h-4 w-4 text-amber-600" />
              <span>🌉 {lang === "bn" ? "পদ্মা সেতু, এক্সপ্রেসওয়ে ও টোল প্লাজা" : "Bridges & Expressways Toll"}</span>
            </Link>

            {/* Gov Services */}
            <Link
              href="/gov-services"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 py-2.5 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 font-bold"
            >
              <FileText className="h-4 w-4 text-emerald-600" />
              <span>🛂 {lang === "bn" ? "ই-পাসপোর্ট, এনআইডি ও বিআরটিএ সরকারি ফি" : "Passport, NID & BRTA Govt Fees"}</span>
            </Link>

            {/* Markets Off Day */}
            <Link
              href="/market-holidays"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 py-2.5 text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300 font-bold"
            >
              <Store className="h-4 w-4 text-indigo-600" />
              <span>🏪 {lang === "bn" ? "আজ কোন মার্কেট বন্ধ? (ছুটির তালিকা)" : "Which Market is Closed Today?"}</span>
            </Link>

            {/* Ambulance & Blood */}
            <Link
              href="/ambulance"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50/70 py-2.5 text-rose-800 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300 font-bold"
            >
              <Siren className="h-4 w-4 text-rose-600" />
              <span>🚑 {lang === "bn" ? "অ্যাম্বুলেন্স" : "Ambulance"}</span>
            </Link>
            <Link
              href="/blood"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50/70 py-2.5 text-rose-800 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300 font-bold"
            >
              <Droplet className="h-4 w-4 text-rose-600" />
              <span>🩸 {lang === "bn" ? "ব্লাড ব্যাংক" : "Blood Bank"}</span>
            </Link>

            {/* BD APIs */}
            <Link
              href="/bd-apis"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 py-2.5 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
            >
              <Sparkles className="h-4 w-4 text-emerald-600" />
              <span>🌐 {lang === "bn" ? "বাংলাদেশ ওপেন এপিআই ও লাইভ সেবা" : "Bangladesh Open APIs & Services"}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
