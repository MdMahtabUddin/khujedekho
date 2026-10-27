// components/Navbar.tsx - Clean, Responsive & Redesigned Civic Navigation Bar
"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "./LanguageContext";
import { useAuth } from "./AuthContext";
import { useTheme } from "./ThemeContext";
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
  Truck,
  HeartPulse,
  Moon,
  Sun,
  Type,
  ArrowRight,
  ShieldAlert,
  Briefcase,
  GraduationCap,
  Syringe,
  Receipt,
  TrendingUp,
  Award,
  Calculator,
  Palmtree,
  Home,
  CalendarDays,
} from "lucide-react";

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const { user, logout } = useAuth();
  const { isDark, toggleTheme, fontSize, cycleFontSize } = useTheme();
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
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200/80 bg-white/95 backdrop-blur-md shadow-xs dark:border-zinc-800 dark:bg-zinc-950/95 overflow-visible">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo & Desktop Search */}
        <div className="flex items-center gap-3 lg:gap-5 min-w-0">
          <Logo size="md" />

          {/* Desktop Search input in Navbar */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex relative items-center w-44 lg:w-64 xl:w-72 transition-all duration-300 focus-within:w-56 lg:focus-within:w-80"
          >
            <Search className="absolute left-3.5 h-3.5 w-3.5 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === "bn" ? "দোকান, সেবা বা রুট খুঁজুন..." : "Search shop, transit or service..."}
              className="w-full rounded-full border border-zinc-200/90 bg-zinc-50/90 py-1.5 pl-9 pr-3 text-xs font-semibold placeholder:text-zinc-400 text-zinc-800 focus:border-emerald-500 focus:bg-white focus:outline-hidden dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-100 transition-all shadow-2xs"
            />
          </form>
        </div>

        {/* Right side navigation items */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Quick 24/7 Night Spot Link */}
          <Link
            href="/search?openNow=true"
            className="hidden xl:inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 px-3 py-1.5 text-xs font-bold text-indigo-900 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:border-indigo-800 dark:text-indigo-300 transition-colors"
          >
            <Moon className="h-3.5 w-3.5 text-indigo-600" />
            <span>{lang === "bn" ? "রাত জাগা ঢাকা" : "Night Owl"}</span>
          </Link>

          {/* Unified Civic & Transit Mega Dropdown */}
          <div className="relative hidden md:block" ref={dropdownRef}>
            <button
              onClick={() => setCivicMenuOpen(!civicMenuOpen)}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 text-xs font-black transition-all shadow-xs shadow-emerald-600/20 active:scale-95"
            >
              <Compass className="h-3.5 w-3.5 text-emerald-200 animate-spin-slow" />
              <span>{lang === "bn" ? "নাগরিক সেবা ও ট্রানজিট" : "Civic & Transit Hub"}</span>
              <span className="hidden lg:inline-block px-1.5 py-0.2 rounded-full bg-emerald-800/80 text-[9px] font-bold text-emerald-100">
                ২৪+
              </span>
              <ChevronDown className={`h-3 w-3 text-emerald-200 transition-transform duration-200 ${civicMenuOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Mega Menu Dropdown (Structured 3-Column Layout) */}
            {civicMenuOpen && (
              <div className="absolute right-0 mt-2 w-[700px] rounded-3xl border border-zinc-200 bg-white p-5 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900 z-50 space-y-4 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
                  <span className="text-xs font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                    <span>{lang === "bn" ? "বাংলাদেশ ট্রানজিট ও নাগরিক ডিরেক্টরি" : "Bangladesh Transit & Civic Directory"}</span>
                  </span>
                  <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                    {lang === "bn" ? "সব সেবা লাইভ" : "All Services Live"}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 text-xs">
                  {/* Column 1: যাতায়াত ও ট্রানজিট */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-black uppercase text-sky-700 dark:text-sky-400 tracking-wider flex items-center gap-1">
                      <Bus className="h-3.5 w-3.5 text-sky-600" />
                      <span>{lang === "bn" ? "যাতায়াত ও ট্রানজিট" : "Transit & Travel"}</span>
                    </div>
                    <ul className="space-y-1">
                      <li>
                        <Link
                          href="/metro"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Train className="h-4 w-4 text-teal-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "মেট্রোরেল MRT-6" : "Metro Rail MRT-6"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "১৬ স্টেশন, ভাড়া ও সময়" : "16 Stations, Fares & Times"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/buses"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Bus className="h-4 w-4 text-blue-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "বাস ও রুট হাব" : "Buses & Route Hub"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "সিটি, দূরপাল্লা ও লাইভ টোল" : "City & Highway Buses, Tolls"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/trains"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Train className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "রেলওয়ে ট্রেন ট্র্যাকার" : "Railway Live Trains"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "টিকিট শিডিউল ও স্টপেজ" : "Tickets, Schedule & Stoppages"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/flights"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Plane className="h-4 w-4 text-sky-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "বিমানবন্দর ও ফ্লাইট" : "Flights & Airports"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "লাইভ FIDS ও ১৪ বিমানবন্দর" : "Live FIDS & 14 Airports"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/launches"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Ship className="h-4 w-4 text-cyan-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "সদরঘাট লঞ্চ ও কেবিন" : "Launches & Cabins"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "নৌপথ লঞ্চ ও ফেরিঘাট কিউ" : "Nautical Tracker & Ferries"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/buses?tab=tolls"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Coins className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "সেতু ও এক্সপ্রেসওয়ে টোল" : "Bridge & Tolls Hub"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "পদ্মা সেতু, এলিভেটেড ও টানেল" : "Padma Bridge, Elevated & Tunnel"}</span>
                          </div>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Column 2: জরুরি ও স্বাস্থ্য */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-black uppercase text-rose-700 dark:text-rose-400 tracking-wider flex items-center gap-1">
                      <Hospital className="h-3.5 w-3.5 text-rose-600" />
                      <span>{lang === "bn" ? "জরুরি ও স্বাস্থ্যসেবা" : "Emergency & Health"}</span>
                    </div>
                    <ul className="space-y-1">
                      <li>
                        <Link
                          href="/emergency"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 bg-rose-50/80 dark:bg-rose-950/40 hover:bg-rose-100 text-rose-800 dark:text-rose-300 font-bold transition-colors border border-rose-200/80 dark:border-rose-900/60"
                        >
                          <ShieldAlert className="h-4 w-4 text-rose-600 mt-0.5 shrink-0 animate-pulse" />
                          <div>
                            <span className="font-black block text-rose-900 dark:text-rose-200">{lang === "bn" ? "🚨 জরুরি মোড (৯৯৯ ও হাসপাতাল)" : "Emergency Mode (999 & Hospitals)"}</span>
                            <span className="text-[10px] text-rose-700 dark:text-rose-400">{lang === "bn" ? "অফলাইন সহায়তা ও দ্রুত ডায়াল" : "Offline assistance & rapid dial"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/hospitals"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-rose-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-rose-700 transition-colors"
                        >
                          <Hospital className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "সরকারি হাসপাতাল" : "Govt Hospitals"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "বিশেষায়িত ওপিডি ও টিকিট" : "Specialized OPD & Fares"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/blood"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-rose-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-rose-700 transition-colors"
                        >
                          <HeartPulse className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "রক্তদাতা ও আইসিইউ" : "Blood Donors & ICU"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "ভেরিফাইড ডোনার ও বেড" : "Verified Donors & Beds"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/ambulance"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-rose-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-rose-700 transition-colors"
                        >
                          <Siren className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "জরুরি অ্যাম্বুলেন্স" : "Emergency Ambulance"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "২৪/৭ জেলাভিত্তিক হটলাইন" : "24/7 District Hotline"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gov-services?tab=jobs"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-emerald-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 transition-colors"
                        >
                          <Briefcase className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "সরকারি চাকরি ও ডেডলাইন" : "Govt Jobs & Deadlines"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "বিসিএস, শিক্ষক ও ব্যাংক কাউন্টডাউন" : "BCS, Primary & Bank Jobs"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gov-services?tab=health_vaccine"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-rose-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-rose-700 transition-colors"
                        >
                          <Syringe className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "ইপিআই টিকাদান ও স্বাস্থ্য" : "EPI Vaccines & Health"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "শিশু টিকা শিডিউল ও এইচপিভি কার্ড" : "Vaccination Schedule & HPV"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gov-services?tab=education"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <GraduationCap className="h-4 w-4 text-sky-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "এসএসসি ও এইচএসসি রেজাল্ট" : "SSC & HSC Exam Updates"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "বোর্ড রুটিন ও SMS রেজাল্ট নিয়ম" : "Board Routine & SMS Results"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gov-services?tab=citizen_fees"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-emerald-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 transition-colors"
                        >
                          <FileText className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "পাসপোর্ট ও সরকারি ফি" : "Passport & Govt Fees"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "ই-পাসপোর্ট, এনআইডি ও বিআরটিএ" : "Passport, NID & BRTA Fees"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/search?category=police"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-rose-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-rose-700 transition-colors"
                        >
                          <ShieldAlert className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "থানা ও ফায়ার সার্ভিস" : "Police & Fire Service"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "জরুরি হেল্পলাইন ও লোকেশন" : "Emergency Helplines & Locations"}</span>
                          </div>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Column 3: নাগরিক ইউটিলিটি ও বাজার */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-black uppercase text-amber-700 dark:text-amber-400 tracking-wider flex items-center gap-1">
                      <Zap className="h-3.5 w-3.5 text-amber-600" />
                      <span>{lang === "bn" ? "ইউটিলিটি ও বাজার দর" : "Utilities & Market"}</span>
                    </div>
                    <ul className="space-y-1">
                      <li>
                        <Link
                          href="/electricity"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-amber-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-amber-700 transition-colors"
                        >
                          <Zap className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "বিদ্যুৎ ও লোডশেডিং" : "Electricity & Outages"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "ডেসকো ও ডিপিডিসি ৩-ইন-১" : "DESCO & DPDC 3-in-1 Radar"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gas-water"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Droplet className="h-4 w-4 text-sky-500 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "গ্যাস ও ওয়াসা পানি" : "Gas & WASA Water"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "তিতাস প্রেশার ও বাউজার" : "Titas Pressure & Bowzer"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/tcb-trucks"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-emerald-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 transition-colors"
                        >
                          <Truck className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "টিসিবি ট্রাক সেল" : "TCB Truck Sales"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "সাশ্রয়ী নিত্যপণ্য স্পট" : "Subsidized Food Trucks"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/forex"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-teal-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-teal-700 transition-colors"
                        >
                          <Coins className="h-4 w-4 text-teal-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "ডলার ও রেমিট্যান্স" : "Forex & Remittance"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "ব্যাংক ও খোলা বাজার রেট" : "Bank & Open Market Rates"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/bajaar"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
                        >
                          <ShoppingCart className="h-4 w-4 text-teal-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "কাঁচাবাজারের দরদাম" : "Kitchen Market Prices"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "টিসিবি ও পাইকারি বাজার দর" : "Wholesale & Daily Rates"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/market-holidays"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-indigo-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-indigo-700 transition-colors"
                        >
                          <Store className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "আজ কোন মার্কেট বন্ধ?" : "Which Market is Closed?"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "সাপ্তাহিক ছুটির দিনক্ষণ" : "Weekly Off-day Schedule"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/house-rent"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-emerald-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 transition-colors"
                        >
                          <Home className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "বাসা ভাড়া ও মেস নির্দেশিকা" : "House Rent & Flats"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "১০ এলাকার ভাড়া, মেস ও খরচ" : "Dhaka Flat & Bachelor Mess"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/holidays"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-amber-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-amber-700 transition-colors"
                        >
                          <CalendarDays className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "সরকারি ছুটির ক্যালেন্ডার" : "Govt Holidays 2026"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "গেজেট ছুটি ও লং উইকেন্ড" : "Public Holidays & Long Weekends"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/tourist-places"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-teal-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-teal-700 transition-colors"
                        >
                          <Palmtree className="h-4 w-4 text-teal-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "দর্শনীয় স্থান ও পর্যটন" : "Tourist Places & Sights"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "সাজেক, রাতারগুল ও কক্সবাজার" : "Sajek, Ratargul & Cox's Bazar"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/weather-aqi"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Wind className="h-4 w-4 text-sky-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "বায়ুমান ও আবহাওয়া" : "Air Quality (AQI)"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "লাইভ AQI ও বৃষ্টির সতর্কতা" : "Live AQI & Weather Alerts"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gov-services?tab=share_market"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-emerald-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 transition-colors"
                        >
                          <TrendingUp className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "ডিএসই শেয়ার বাজার লাইভ" : "DSE Share Market Live"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "DSEX ইনডেক্স, লেনদেন ও গেইনার" : "DSEX Index & Market Telemetry"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gov-services?tab=tax_bills"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-amber-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-amber-700 transition-colors"
                        >
                          <Receipt className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "আয়কর ও সরকারি বিল গাইড" : "Income Tax & Utility Bills"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "e-Return দাখিল ও প্রিপেইড কার্ড" : "e-Return, DPDC & Titas Gas"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gov-services?tab=prizebond"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-yellow-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-yellow-700 transition-colors"
                        >
                          <Award className="h-4 w-4 text-yellow-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "১০০ টাকা প্রাইজবন্ড চেকার" : "100 Tk Prize Bond Checker"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "ড্র ফলাফল ও ইনস্ট্যান্ট যাচাই" : "Draw Results & Instant Match"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gov-services?tab=smart_tools"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-emerald-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 transition-colors"
                        >
                          <Calculator className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "স্মার্ট নাগরিক ক্যালকুলেটর" : "Smart Civic Calculators"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "বিদ্যুৎ বিল, জমির মাপ ও যাকাত" : "Electricity, Land & Zakat"}</span>
                          </div>
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Dropdown Footer Strip */}
                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                  <span>💡 {lang === "bn" ? "সঠিক সময়ে সঠিক ঠিকানায় — যাওয়ার আগে দেখে নিন।" : "Know before you go — right time, right place."}</span>
                  <Link
                    href="/search"
                    onClick={() => setCivicMenuOpen(false)}
                    className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-0.5"
                  >
                    <span>{lang === "bn" ? "সব প্রতিষ্ঠান খুঁজুন" : "Explore All"}</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Font Size Accessibility Toggle */}
          <button
            onClick={cycleFontSize}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full border border-zinc-200/90 bg-zinc-50/90 hover:bg-zinc-100 px-2 py-1 text-xs font-black text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors shadow-2xs cursor-pointer"
            title="ফন্টের আকার বড়/ছোট করুন"
            aria-label="Font size toggle"
          >
            <span className="font-bold tracking-tight">
              {fontSize === "normal" ? "অ" : fontSize === "large" ? "অ+" : "অ++"}
            </span>
          </button>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full border border-zinc-200/90 bg-zinc-50/90 hover:bg-zinc-100 p-2 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors shadow-2xs cursor-pointer"
            title={isDark ? "লাইট মোডে ফিরুন" : "ডার্ক মোড চালু করুন"}
            aria-label="Theme toggle"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-zinc-600" />
            )}
          </button>

          {/* Language Switcher */}
          <button
            onClick={toggleLang}
            className="min-h-[44px] flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-zinc-50/90 hover:bg-zinc-100 px-2.5 py-1.5 text-xs font-bold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors shadow-2xs cursor-pointer"
            title="Switch Language / ভাষা পরিবর্তন করুন"
          >
            <Globe className="h-3.5 w-3.5 text-emerald-600" />
            <span>{lang === "bn" ? "বাং | EN" : "EN | বাং"}</span>
          </button>

          {/* Add Business Button */}
          <Link
            href="/add-business"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-600/80 bg-emerald-50/80 px-3 py-1.5 text-xs font-bold text-emerald-900 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:border-emerald-700 dark:text-emerald-300 transition-colors"
          >
            <PlusCircle className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{t.suggestBusiness}</span>
          </Link>

          {/* Favorites */}
          <Link
            href="/favorites"
            className="inline-flex items-center justify-center h-8 w-8 rounded-full text-zinc-600 hover:bg-zinc-100 hover:text-emerald-700 dark:text-zinc-400 dark:hover:bg-zinc-800 transition-colors"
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

      {/* Mobile expandable drawer (Clean Categorized View) */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-100 bg-white px-4 py-4 dark:border-zinc-800 dark:bg-zinc-950 space-y-4 max-h-[85vh] overflow-y-auto">
          {/* Search Box in Mobile Menu */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === "bn" ? "দোকান, সেবা বা রুট খুঁজুন..." : "Search shop or service..."}
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-4 text-sm placeholder-zinc-400 dark:border-zinc-800 dark:bg-zinc-900"
            />
          </form>

          {/* Mobile Utility Strip: Theme, Font Size & Language */}
          <div className="flex items-center justify-between gap-2 p-1.5 rounded-2xl bg-zinc-100/80 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
            <button
              type="button"
              onClick={cycleFontSize}
              className="flex-1 min-h-[44px] flex items-center justify-center gap-1 rounded-xl bg-white dark:bg-zinc-800 text-xs font-bold text-zinc-800 dark:text-zinc-200 shadow-2xs border border-zinc-200 dark:border-zinc-700 cursor-pointer"
            >
              <Type className="h-3.5 w-3.5 text-zinc-500" />
              <span>{fontSize === "normal" ? "ফন্ট: স্বাভাবিক" : fontSize === "large" ? "ফন্ট: বড়" : "ফন্ট: বড়+"}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex-1 min-h-[44px] flex items-center justify-center gap-1 rounded-xl bg-white dark:bg-zinc-800 text-xs font-bold text-zinc-800 dark:text-zinc-200 shadow-2xs border border-zinc-200 dark:border-zinc-700 cursor-pointer"
            >
              {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-zinc-600" />}
              <span>{isDark ? "লাইট" : "ডার্ক"}</span>
            </button>

            <button
              type="button"
              onClick={toggleLang}
              className="min-h-[44px] px-3.5 flex items-center justify-center gap-1 rounded-xl bg-white dark:bg-zinc-800 text-xs font-bold text-zinc-800 dark:text-zinc-200 shadow-2xs border border-zinc-200 dark:border-zinc-700 cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-emerald-600" />
              <span>{lang === "bn" ? "বাং" : "EN"}</span>
            </button>
          </div>

          {/* Quick Shortcuts */}
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <Link
              href="/search?openNow=true"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 py-2.5 text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300 font-bold"
            >
              <Moon className="h-4 w-4 text-indigo-600" />
              <span>{lang === "bn" ? "🌙 রাত জাগা ঢাকা" : "🌙 Night Owl"}</span>
            </Link>

            <Link
              href="/add-business"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 py-2.5 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 font-bold"
            >
              <PlusCircle className="h-4 w-4 text-emerald-600" />
              <span>{t.suggestBusiness}</span>
            </Link>
          </div>

          {/* Category Group 1: 🚗 যাতায়াত ও ট্রানজিট */}
          <div className="space-y-1.5 pt-1">
            <p className="text-[11px] font-black uppercase text-sky-700 dark:text-sky-400 tracking-wider">
              {lang === "bn" ? "🚗 যাতায়াত ও ট্রানজিট" : "🚗 Transit & Travel"}
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <Link
                href="/metro"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Train className="h-4 w-4 text-teal-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "মেট্রোরেল MRT-6" : "Metro Rail"}</span>
              </Link>
              <Link
                href="/buses"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Bus className="h-4 w-4 text-blue-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "বাস ও রুট হাব" : "Buses & Routes"}</span>
              </Link>
              <Link
                href="/trains"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Train className="h-4 w-4 text-amber-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "ট্রেন ট্র্যাকার" : "Trains Tracker"}</span>
              </Link>
              <Link
                href="/flights"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Plane className="h-4 w-4 text-sky-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "ফ্লাইট শিডিউল" : "Flights FIDS"}</span>
              </Link>
              <Link
                href="/launches"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Ship className="h-4 w-4 text-cyan-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "সদরঘাট লঞ্চ" : "Launches"}</span>
              </Link>
              <Link
                href="/buses?tab=tolls"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Coins className="h-4 w-4 text-amber-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "সেতু ও টোল প্লাজা" : "Bridge & Tolls"}</span>
              </Link>
            </div>
          </div>

          {/* Category Group 2: 🏥 জরুরি ও স্বাস্থ্যসেবা */}
          <div className="space-y-1.5 pt-1">
            <p className="text-[11px] font-black uppercase text-rose-700 dark:text-rose-400 tracking-wider">
              {lang === "bn" ? "🏥 জরুরি ও স্বাস্থ্যসেবা" : "🏥 Emergency & Healthcare"}
            </p>
            <Link
              href="/emergency"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-xl border border-rose-300 bg-rose-600 p-2.5 text-white font-black text-xs shadow-xs"
            >
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 animate-bounce" />
                <span>{lang === "bn" ? "🚨 জরুরি মোড (৯৯৯ ও হাসপাতাল)" : "Emergency Mode (999)"}</span>
              </div>
              <span className="text-[10px] bg-rose-700 px-2 py-0.5 rounded-full font-bold">এক ট্যাপ</span>
            </Link>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <Link
                href="/hospitals"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50/50 p-2.5 text-rose-950 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200"
              >
                <Hospital className="h-4 w-4 text-rose-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "সরকারি হাসপাতাল" : "Govt Hospitals"}</span>
              </Link>
              <Link
                href="/blood"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50/50 p-2.5 text-rose-950 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200"
              >
                <HeartPulse className="h-4 w-4 text-rose-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "রক্তদাতা ও আইসিইউ" : "Blood & ICU"}</span>
              </Link>
              <Link
                href="/ambulance"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50/50 p-2.5 text-rose-950 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200"
              >
                <Siren className="h-4 w-4 text-rose-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "জরুরি অ্যাম্বুলেন্স" : "Ambulance"}</span>
              </Link>
              <Link
                href="/gov-services"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/50 p-2.5 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200"
              >
                <FileText className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "পাসপোর্ট ও এনআইডি ফি" : "Govt Fees"}</span>
              </Link>
            </div>
          </div>

          {/* Category Group 3: ⚡ নাগরিক ইউটিলিটি ও বাজার */}
          <div className="space-y-1.5 pt-1">
            <p className="text-[11px] font-black uppercase text-amber-700 dark:text-amber-400 tracking-wider">
              {lang === "bn" ? "⚡ ইউটিলিটি ও বাজার দর" : "⚡ Utilities & Living"}
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <Link
                href="/electricity"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Zap className="h-4 w-4 text-amber-500 shrink-0" />
                <span className="truncate">{lang === "bn" ? "বিদ্যুৎ ও লোডশেডিং" : "Electricity"}</span>
              </Link>
              <Link
                href="/gas-water"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Droplet className="h-4 w-4 text-sky-500 shrink-0" />
                <span className="truncate">{lang === "bn" ? "গ্যাস ও ওয়াসা পানি" : "Gas & Water"}</span>
              </Link>
              <Link
                href="/tcb-trucks"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Truck className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "টিসিবি ট্রাক সেল" : "TCB Trucks"}</span>
              </Link>
              <Link
                href="/forex"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Coins className="h-4 w-4 text-teal-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "ডলার ও রেমিট্যান্স" : "Forex Rate"}</span>
              </Link>
              <Link
                href="/bajaar"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <ShoppingCart className="h-4 w-4 text-teal-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "কাঁচাবাজারের দর" : "Kitchen Market"}</span>
              </Link>
              <Link
                href="/market-holidays"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Store className="h-4 w-4 text-indigo-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "আজ কোন মার্কেট বন্ধ?" : "Market Off-Days"}</span>
              </Link>
              <Link
                href="/house-rent"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Home className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "ঢাকা বাসা ভাড়া গাইড" : "House Rent"}</span>
              </Link>
              <Link
                href="/holidays"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <CalendarDays className="h-4 w-4 text-amber-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "সরকারি ছুটির ক্যালেন্ডার" : "Govt Holidays"}</span>
              </Link>
              <Link
                href="/tourist-places"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Palmtree className="h-4 w-4 text-teal-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "দর্শনীয় স্থান ও ভ্রমণ" : "Tourist Places"}</span>
              </Link>
              <Link
                href="/weather-aqi"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400 col-span-2"
              >
                <Wind className="h-4 w-4 text-sky-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "লাইভ বায়ুমান (AQI) ও আবহাওয়া সতর্কতা" : "Live AQI & Weather Alerts"}</span>
              </Link>
            </div>
          </div>

          {/* Category Group 4: 🏛️ ক্যারিয়ার, স্বাস্থ্য ও শেয়ার বাজার */}
          <div className="space-y-1.5 pt-1">
            <p className="text-[11px] font-black uppercase text-emerald-700 dark:text-emerald-400 tracking-wider">
              {lang === "bn" ? "🏛️ ক্যারিয়ার, স্বাস্থ্য ও শেয়ার বাজার" : "🏛️ Career, Health & Market"}
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <Link
                href="/gov-services?tab=jobs"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/50 p-2.5 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200"
              >
                <Briefcase className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "সরকারি চাকরি সার্কুলার" : "Govt Jobs Live"}</span>
              </Link>
              <Link
                href="/gov-services?tab=share_market"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/50 p-2.5 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200"
              >
                <TrendingUp className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "ডিএসই শেয়ার বাজার" : "DSE Stocks Live"}</span>
              </Link>
              <Link
                href="/gov-services?tab=health_vaccine"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50/50 p-2.5 text-rose-950 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200"
              >
                <Syringe className="h-4 w-4 text-rose-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "ইপিআই ও এইচপিভি টিকা" : "Vaccination Schedule"}</span>
              </Link>
              <Link
                href="/gov-services?tab=education"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-sky-200 bg-sky-50/50 p-2.5 text-sky-950 dark:border-sky-900 dark:bg-sky-950/30 dark:text-sky-200"
              >
                <GraduationCap className="h-4 w-4 text-sky-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "এসএসসি ও এইচএসসি" : "SSC & HSC Results"}</span>
              </Link>
              <Link
                href="/gov-services?tab=tax_bills"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50/50 p-2.5 text-amber-950 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200"
              >
                <Receipt className="h-4 w-4 text-amber-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "আয়কর ও ইউটিলিটি বিল" : "Income Tax & Bills"}</span>
              </Link>
              <Link
                href="/gov-services?tab=citizen_fees"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <FileText className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "পাসপোর্ট ও অধিকার" : "Passport & Rights"}</span>
              </Link>
              <Link
                href="/gov-services?tab=prizebond"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-yellow-200 bg-yellow-50/50 p-2.5 text-amber-950 dark:border-yellow-900 dark:bg-yellow-950/30 dark:text-amber-200"
              >
                <Award className="h-4 w-4 text-yellow-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "১০০ টাকা প্রাইজবন্ড" : "Prize Bond"}</span>
              </Link>
              <Link
                href="/gov-services?tab=smart_tools"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/50 p-2.5 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200 col-span-2"
              >
                <Calculator className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "স্মার্ট ক্যালকুলেটর (বিদ্যুৎ, জমি ও যাকাত)" : "Smart Civic Calculators"}</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
