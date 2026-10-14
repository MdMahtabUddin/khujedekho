// components/Navbar.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "./LanguageContext";
import { useAuth } from "./AuthContext";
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
  CheckCircle,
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
} from "lucide-react";

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const { user, logout } = useAuth();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-emerald-100 bg-white/95 backdrop-blur-md shadow-xs dark:border-zinc-800 dark:bg-zinc-950/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div className="flex items-center gap-6">
          <Link href="/" className="group flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <Store className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-emerald-950 dark:text-emerald-400 font-sans">
                {lang === "bn" ? "খুঁজে দেখো" : "KhujeDekho"}
              </span>
              <span className="text-[10px] -mt-1 font-medium text-emerald-600 dark:text-emerald-500">
                {lang === "bn" ? "সঠিক সময়ে সঠিক ঠিকানায়" : "Right Time, Right Place"}
              </span>
            </div>
          </Link>

          {/* Desktop Search input in Navbar */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex relative items-center w-72 lg:w-96"
          >
            <Search className="absolute left-3 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === "bn" ? "দোকান বা মার্কেট খুঁজুন..." : "Search shop, market, area..."}
              className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-1.5 pl-9 pr-4 text-xs font-medium placeholder-zinc-400 focus:border-emerald-500 focus:bg-white focus:outline-hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </form>
        </div>

        {/* Right side navigation items */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick 24/7 Night Pill */}
          <Link
            href="/search?openNow=true"
            className="hidden xl:inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 text-xs font-bold text-indigo-900 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:border-indigo-800 dark:text-indigo-300 transition-colors"
          >
            <span>🌙</span>
            <span>{lang === "bn" ? "রাত জাগা ঢাকা (২৪/৭)" : "Night Owl (24/7)"}</span>
          </Link>

          {/* Dhaka Airport Flights Pill */}
          <Link
            href="/flights"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-bold text-sky-900 hover:bg-sky-100 dark:bg-sky-950/50 dark:border-sky-800 dark:text-sky-300 transition-colors"
          >
            <Plane className="h-3.5 w-3.5 text-sky-600" />
            <span>{lang === "bn" ? "এয়ারপোর্ট ফ্লাইট" : "Airport Flights"}</span>
          </Link>

          {/* All 14 BD Airports & Fares Pill */}
          <Link
            href="/airports"
            className="hidden xl:inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-amber-900 hover:bg-amber-100 dark:bg-amber-950/50 dark:border-amber-800 dark:text-amber-300 transition-colors"
          >
            <Plane className="h-3.5 w-3.5 text-amber-600" />
            <span>{lang === "bn" ? "১৪ বিমানবন্দর ও ভাড়া" : "Airports & Fares"}</span>
          </Link>

          {/* Sports Live Pill */}
          <Link
            href="/sports"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-rose-50 border border-rose-200 px-3 py-1 text-xs font-bold text-rose-900 hover:bg-rose-100 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-300 transition-colors"
          >
            <Flame className="h-3.5 w-3.5 text-rose-600 animate-pulse" />
            <span>{lang === "bn" ? "খেলাধুলা লাইভ" : "Live Sports"}</span>
          </Link>

          {/* Metro Rail Guide Pill */}
          <Link
            href="/metro"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-bold text-teal-900 hover:bg-teal-100 dark:bg-teal-950/50 dark:border-teal-800 dark:text-teal-300 transition-colors"
          >
            <Train className="h-3.5 w-3.5 text-teal-600" />
            <span>{lang === "bn" ? "মেট্রোরেল" : "Metro Rail"}</span>
          </Link>

          {/* BD Live APIs Pill */}
          <Link
            href="/bd-apis"
            className="hidden xl:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-900 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-300 transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            <span>{lang === "bn" ? "লাইভ বিডি সেবা" : "Live BD APIs"}</span>
          </Link>

          {/* Bus Route Pill */}
          <Link
            href="/buses"
            className="hidden 2xl:inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-bold text-blue-900 hover:bg-blue-100 dark:bg-blue-950/50 dark:border-blue-800 dark:text-blue-300 transition-colors"
          >
            <Bus className="h-3.5 w-3.5 text-blue-600" />
            <span>{lang === "bn" ? "সিটি বাস" : "City Bus"}</span>
          </Link>

          {/* Launch Pill */}
          <Link
            href="/launches"
            className="hidden 2xl:inline-flex items-center gap-1.5 rounded-full bg-cyan-50 border border-cyan-200 px-3 py-1 text-xs font-bold text-cyan-900 hover:bg-cyan-100 dark:bg-cyan-950/50 dark:border-cyan-800 dark:text-cyan-300 transition-colors"
          >
            <Ship className="h-3.5 w-3.5 text-cyan-600" />
            <span>{lang === "bn" ? "লঞ্চ শিডিউল" : "Launches"}</span>
          </Link>

          {/* Hospitals Pill */}
          <Link
            href="/hospitals"
            className="hidden 2xl:inline-flex items-center gap-1.5 rounded-full bg-rose-50 border border-rose-200 px-3 py-1 text-xs font-bold text-rose-900 hover:bg-rose-100 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-300 transition-colors"
          >
            <Hospital className="h-3.5 w-3.5 text-rose-600" />
            <span>{lang === "bn" ? "হাসপাতাল ওপিডি" : "Hospitals"}</span>
          </Link>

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

              {/* Dropdown Menu */}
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
                    <Store className="h-4 w-4 text-amber-600" />
                    <span>{t.navOwner}</span>
                  </Link>
                )}

                <button
                  onClick={() => logout()}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                >
                  <LogOut className="h-4 w-4" />
                  <span>{t.logout}</span>
                </button>
              </div>
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-emerald-700 active:scale-95 transition-all"
            >
              <User className="h-3.5 w-3.5" />
              <span>{t.login}</span>
            </Link>
          )}

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden inline-flex p-1.5 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile expandable drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-100 bg-white px-4 py-4 dark:border-zinc-800 dark:bg-zinc-950 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === "bn" ? "দোকান বা মার্কেট খুঁজুন..." : "Search shop, market, area..."}
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-4 text-sm placeholder-zinc-400 dark:border-zinc-800 dark:bg-zinc-900"
            />
          </form>

          <div className="grid grid-cols-2 gap-2 pt-2 text-xs font-semibold">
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
            <Link
              href="/sports"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 py-2.5 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300 font-bold"
            >
              <Flame className="h-4 w-4 text-rose-600 animate-pulse" />
              <span>{lang === "bn" ? "🏏 খেলাধুলা লাইভ স্কোর (ক্রিকেট ও ফুটবল)" : "Live Sports Scores"}</span>
            </Link>
            <Link
              href="/metro"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 py-2.5 text-teal-900 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-300 font-bold"
            >
              <Train className="h-4 w-4 text-teal-600" />
              <span>{lang === "bn" ? "🚇 মেট্রোরেল" : "Metro Rail"}</span>
            </Link>
            <Link
              href="/bajaar"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 py-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-850 dark:text-zinc-200 font-bold"
            >
              <ShoppingCart className="h-4 w-4 text-teal-600" />
              <span>{lang === "bn" ? "🛒 কাঁচাবাজার" : "Bajaar Rates"}</span>
            </Link>
            <Link
              href="/buses"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 py-2.5 text-blue-900 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-300 font-bold"
            >
              <Bus className="h-4 w-4 text-blue-600" />
              <span>{lang === "bn" ? "🚌 সিটি বাস" : "City Bus"}</span>
            </Link>
            <Link
              href="/trains"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 py-2.5 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300 font-bold"
            >
              <Train className="h-4 w-4 text-amber-600" />
              <span>{lang === "bn" ? "🚆 ট্রেন শিডিউল" : "Train Schedules"}</span>
            </Link>
            <Link
              href="/market-holidays"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 py-2.5 text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300 font-bold"
            >
              <Store className="h-4 w-4 text-indigo-600" />
              <span>{lang === "bn" ? "🏪 আজ কোন মার্কেট বন্ধ? (ছুটির তালিকা)" : "Markets Weekly Off-Days"}</span>
            </Link>
            <Link
              href="/ambulance"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50/70 py-2.5 text-rose-800 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300 font-bold"
            >
              <Siren className="h-4 w-4 text-rose-600" />
              <span>{lang === "bn" ? "🚑 জরুরি অ্যাম্বুলেন্স ও আইসিইউ সার্ভিস" : "Emergency Ambulance & ICU"}</span>
            </Link>
            <Link
              href="/blood"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50/70 py-2.5 text-rose-800 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300 font-bold"
            >
              <Droplet className="h-4 w-4 text-rose-600" />
              <span>{lang === "bn" ? "🩸 জরুরি ব্লাড ব্যাংক ডিরেক্টরি" : "Emergency Blood Banks"}</span>
            </Link>
            <Link
              href="/flights"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 py-2.5 text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300"
            >
              <Plane className="h-4 w-4 text-sky-600" />
              <span>{lang === "bn" ? "✈️ ঢাকা এয়ারপোর্ট ফ্লাইট সময়সূচি" : "Dhaka Airport Flight Schedule"}</span>
            </Link>
            <Link
              href="/airports"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 py-2.5 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300 font-bold"
            >
              <Plane className="h-4 w-4 text-amber-600" />
              <span>{lang === "bn" ? "🛫 বাংলাদেশের ১৪টি বিমানবন্দর ও টিকিট ভাড়া গাইড" : "BD 14 Airports & Ticket Fares Guide"}</span>
            </Link>
            <Link
              href="/bd-apis"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 py-2.5 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
            >
              <Sparkles className="h-4 w-4 text-emerald-600" />
              <span>{lang === "bn" ? "🌐 বাংলাদেশ ওপেন এপিআই ও লাইভ সেবা" : "Bangladesh Open APIs & Live Services"}</span>
            </Link>
            <Link
              href="/launches"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-cyan-200 bg-cyan-50 py-2.5 text-cyan-900 dark:border-cyan-800 dark:bg-cyan-950/40 dark:text-cyan-300 font-bold"
            >
              <Ship className="h-4 w-4 text-cyan-600" />
              <span>{lang === "bn" ? "🚢 সদরঘাট লঞ্চ শিডিউল ও কেবিন ভাড়া" : "Launch Schedules & Cabin Fares"}</span>
            </Link>
            <Link
              href="/gov-services"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 py-2.5 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 font-bold"
            >
              <FileText className="h-4 w-4 text-emerald-600" />
              <span>{lang === "bn" ? "🛂 ই-পাসপোর্ট, এনআইডি ও বিআরটিএ সরকারি ফি" : "Passport, NID & BRTA Govt Fees"}</span>
            </Link>
            <Link
              href="/hospitals"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 py-2.5 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300 font-bold"
            >
              <Hospital className="h-4 w-4 text-rose-600" />
              <span>{lang === "bn" ? "🏥 বিশেষায়িত সরকারি হাসপাতাল ও ওপিডি গাইড" : "Govt Specialized Hospitals OPD"}</span>
            </Link>
            <Link
              href="/tolls"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 py-2.5 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300 font-bold"
            >
              <Coins className="h-4 w-4 text-amber-600" />
              <span>{lang === "bn" ? "🌉 পদ্মা সেতু, এক্সপ্রেসওয়ে ও টানেল টোল চার্ট" : "Bridges, Expressway & Tunnel Tolls"}</span>
            </Link>
            {user?.role === "ADMIN" && (
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg bg-rose-50 py-2.5 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>{t.navAdmin}</span>
              </Link>
            )}
            {(user?.role === "OWNER" || user?.role === "ADMIN") && (
              <Link
                href="/owner/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg bg-amber-50 py-2.5 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
              >
                <Store className="h-4 w-4" />
                <span>{t.navOwner}</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
