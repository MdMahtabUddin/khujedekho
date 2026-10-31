// components/Footer.tsx - Modern International Standard Footer for KhujeDekho
"use client";

import React from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { useCivicTheme } from "./CivicThemeContext";
import {
  ShieldCheck,
  ShieldAlert,
  PhoneCall,
  Train,
  Bus,
  Plane,
  Ship,
  Coins,
  Hospital,
  HeartPulse,
  Siren,
  FileText,
  Moon,
  Pill,
  Zap,
  Droplet,
  Truck,
  ShoppingCart,
  Store,
  Home,
  CalendarDays,
  Wind,
  PlusCircle,
  ExternalLink,
  Sparkles,
  MapPin,
  CheckCircle2,
  Share2,
  Fuel,
  Car,
  Mail,
} from "lucide-react";

export function Footer() {
  const { theme } = useCivicTheme();
  return (
    <footer className="relative bg-[#090d0b] text-zinc-400 border-t border-zinc-800/80 overflow-hidden pb-24 md:pb-8">
      {/* Top Aurora Glow Accent Line */}
      <div className={`h-[2px] w-full bg-gradient-to-r ${theme.beamGradient} transition-all duration-1000`} />

      {/* Subtle Ambient Background Gradients */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-teal-500/15 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ========================================================================= */}
        {/* 1. TOP INTERACTIVE CIVIC PULSE STRIP                                      */}
        {/* ========================================================================= */}
        <div className="py-6 border-b border-zinc-800/70 flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Left: Live Pulse Status */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 px-3 py-1 text-emerald-300 font-bold backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>লাইভ নাগরিক টেলিমেট্রি</span>
            </span>

            <span className="text-zinc-500 hidden sm:inline">•</span>
            <span className="text-zinc-300 font-semibold flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" />
              <span>৩ বিভাগ ও ২৮ জেলা কভারেজ</span>
            </span>

            <span className="text-zinc-500 hidden sm:inline">•</span>
            <span className="text-zinc-400 text-[11px]">
              সঠিক সময়ে সঠিক ঠিকানায় — যাওয়ার আগে দেখে নিন
            </span>
          </div>

          {/* Right: Quick Emergency Call & Add Listing CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap justify-center">
            <a
              href="tel:999"
              className="inline-flex items-center gap-1.5 rounded-full bg-rose-600/90 hover:bg-rose-500 text-white px-3.5 py-1.5 text-xs font-black shadow-md shadow-rose-900/40 transition-all active:scale-95 animate-pulse"
              title="জরুরি পুলিশ, অ্যাম্বুলেন্স ও ফায়ার সার্ভিস ৯৯৯"
            >
              <Siren className="h-3.5 w-3.5" />
              <span>জরুরি ৯৯৯</span>
            </a>

            <a
              href="tel:16263"
              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-800/80 hover:bg-zinc-700/80 border border-zinc-700/60 text-zinc-200 px-3 py-1.5 text-xs font-bold transition-all"
              title="স্বাস্থ্য বাতায়ন ১৬২৬৩"
            >
              <PhoneCall className="h-3 w-3 text-emerald-400" />
              <span>স্বাস্থ্য ১৬২৬৩</span>
            </a>

            <Link
              href="/add-business"
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-1.5 text-xs font-black shadow-md shadow-emerald-900/30 transition-all active:scale-95"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>দোকান বা সেবা যোগ করুন</span>
            </Link>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. MAIN 5-COLUMN DIRECTORY GRID (CLEAN & EXPANSIVE)                      */}
        {/* ========================================================================= */}
        <div className="py-10 sm:py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-6">
          {/* Col 1 & 2: Brand Identity Card (Takes 2 Columns on LG) */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="lg" variant="dark" />

            <p className="text-xs text-zinc-400 leading-relaxed pr-2">
              বাংলাদেশের মানুষের প্রতিদিনের অযথা সময় ও বিভ্রান্তি বাঁচাতে গণপরিবহন, জরুরি স্বাস্থ্য, সরকারি সেবা, কাঁচাবাজার দর ও স্থানীয় প্রতিষ্ঠানের রিয়েল-টাইম তথ্য এক ছাতার নিচে।
            </p>

            <div className="p-3.5 rounded-2xl bg-zinc-900/70 border border-zinc-800/80 space-y-2">
              <div className="flex items-center gap-2 text-xs font-black text-emerald-300">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>যাচাইকৃত উন্মুক্ত নাগরিক ইনিশিয়েটিভ</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-normal">
                কোনো বিভ্রান্তিকর তথ্য নয়। বিআরটিএ, রেলওয়ে, তিতাস, ডেসকো ও স্থানীয় প্রশাসনের অফিসিয়াল উৎস থেকে ডাটা সংগৃহীত।
              </p>
            </div>

            {/* Social & Community Connect Buttons */}
            <div className="pt-1 flex items-center gap-2 flex-wrap">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-bold transition-all"
              >
                <span>📘 ফেসবুক পেজ</span>
                <ExternalLink className="h-3 w-3 text-zinc-500" />
              </a>

              <Link
                href="/brand"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-800/40 text-emerald-300 text-xs font-bold transition-all"
              >
                <Sparkles className="h-3 w-3 text-amber-300" />
                <span>ব্র্যান্ড কিট ও লোগো</span>
              </Link>
            </div>
          </div>

          {/* Col 3: ৮টি বিভাগীয় শহর */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-zinc-200 tracking-wider flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              <span>বিভাগীয় শহরসমূহ</span>
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { name: "ঢাকা (Dhaka)", id: "dist-dhaka", badge: "১৩ জেলা" },
                { name: "চট্টগ্রাম (Chattogram)", id: "dist-chattogram", badge: "১১ জেলা" },
                { name: "সিলেট (Sylhet)", id: "dist-sylhet", badge: "৪ জেলা" },
                { name: "রাজশাহী (Rajshahi)", id: "dist-rajshahi", badge: "শিঘ্রই" },
                { name: "খুলনা (Khulna)", id: "dist-khulna", badge: "শিঘ্রই" },
                { name: "বরিশাল (Barishal)", id: "dist-barishal", badge: "শিঘ্রই" },
                { name: "রংপুর (Rangpur)", id: "dist-rangpur", badge: "শিঘ্রই" },
                { name: "ময়মনসিংহ (Mymensingh)", id: "dist-mymensingh", badge: "শিঘ্রই" },
              ].map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/search?district=${item.id}`}
                    className="group flex items-center justify-between text-zinc-400 hover:text-emerald-300 transition-colors py-0.5"
                  >
                    <span className="group-hover:translate-x-0.5 transition-transform">
                      {item.name}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400 group-hover:border-emerald-700/50 group-hover:text-emerald-300">
                      {item.badge}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: যাতায়াত ও ট্রানজিট */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-sky-400 tracking-wider flex items-center gap-1.5">
              <Bus className="h-3.5 w-3.5 text-sky-400" />
              <span>যাতায়াত ও ট্রানজিট</span>
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { label: "মেট্রোরেল MRT-6 গাইড", href: "/metro", icon: Train, badge: "১৬ স্টেশন" },
                { label: "বাস রুট ও স্টপেজ ভাড়া", href: "/buses", icon: Bus, badge: "লাইভ" },
                { label: "বাংলাদেশ রেলওয়ে ট্র্যাকার", href: "/trains", icon: Train },
                { label: "ফ্লাইট শিডিউল ও FIDS", href: "/flights", icon: Plane },
                { label: "১৪টি বিমানবন্দর গাইড", href: "/airports", icon: Plane },
                { label: "সদরঘাট লঞ্চ ও কেবিন", href: "/launches", icon: Ship },
                { label: "সেতু ও এক্সপ্রেসওয়ে টোল", href: "/buses?tab=tolls", icon: Coins },
        { label: "জ্বালানি তেল ও সিএনজি", href: "/fuel-cng", icon: Fuel, badge: "লাইভ" },
        { label: "বিআরটিএ ও ড্রাইভিং লাইসেন্স", href: "/brta-guide", icon: Car },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between text-zinc-400 hover:text-sky-300 transition-colors py-0.5"
                    >
                      <span className="flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform">
                        <Icon className="h-3 w-3 text-sky-500/80 group-hover:text-sky-400" />
                        <span>{item.label}</span>
                      </span>
                      {item.badge && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-sky-950/60 border border-sky-800/40 text-sky-300 font-bold">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Col 5: জরুরি ও স্বাস্থ্যসেবা */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-rose-400 tracking-wider flex items-center gap-1.5">
              <Hospital className="h-3.5 w-3.5 text-rose-400" />
              <span>জরুরি ও স্বাস্থ্যসেবা</span>
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { label: "সরকারি বিশেষায়িত হাসপাতাল", href: "/hospitals", icon: Hospital },
                { label: "রক্তদাতা ও আইসিইউ বেড", href: "/blood", icon: HeartPulse, badge: "জরুরি" },
                { label: "২৪/৭ অ্যাম্বুলেন্স ডিরেক্টরি", href: "/ambulance", icon: Siren },
                { label: "পাসপোর্ট ও সরকারি ফি তালিকা", href: "/gov-services", icon: FileText },
                { label: "অনলাইন জিডি ও পুলিশ সেবা", href: "/police-services", icon: ShieldAlert, badge: "নতুন" },
                { label: "রাত জাগা ঢাকা (২৪ ঘণ্টা)", href: "/search?openNow=true", icon: Moon },
                { label: "২৪ ঘণ্টা খোলা মডেল ফার্মেসি", href: "/search?category=pharmacy", icon: Pill },
                { label: "জাতীয় হেল্পলাইন ৯৯৯", href: "tel:999", icon: Siren, isCall: true },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`group flex items-center justify-between transition-colors py-0.5 ${
                        item.isCall
                          ? "text-rose-400 hover:text-rose-300 font-black"
                          : "text-zinc-400 hover:text-rose-300"
                      }`}
                    >
                      <span className="flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform">
                        <Icon className="h-3 w-3 text-rose-500/80 group-hover:text-rose-400" />
                        <span>{item.label}</span>
                      </span>
                      {item.badge && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-rose-950/60 border border-rose-800/40 text-rose-300 font-bold animate-pulse">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Col 6: ইউটিলিটি ও দৈনন্দিন দর */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-amber-400 tracking-wider flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-amber-400" />
              <span>ইউটিলিটি ও বাজার</span>
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { label: "বিদ্যুৎ ও লোডশেডিং ৩-ইন-১", href: "/electricity", icon: Zap, badge: "লাইভ" },
                { label: "তিতাস গ্যাস ও ওয়াসা পানি", href: "/gas-water", icon: Droplet },
                { label: "টিসিবি সাশ্রয়ী ট্রাক সেল", href: "/tcb-trucks", icon: Truck },
                { label: "ডলার ও প্রবাসী রেমিট্যান্স", href: "/forex", icon: Coins, badge: "লাইভ" },
                { label: "আজকের কাঁচাবাজার দরদাম", href: "/bajaar", icon: ShoppingCart },
                { label: "আজ কোন মার্কেট বন্ধ?", href: "/market-holidays", icon: Store },
                { label: "ঢাকা বাসা ভাড়া ও মেস গাইড", href: "/house-rent", icon: Home },
        { label: "বাংলাদেশ পোস্ট কোড ডিরেক্টরি", href: "/post-codes", icon: Mail },
                { label: "সরকারি ছুটির ক্যালেন্ডার", href: "/holidays", icon: CalendarDays },
                { label: "লাইভ বায়ুমান (AQI) স্কোর", href: "/weather-aqi", icon: Wind },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between text-zinc-400 hover:text-amber-300 transition-colors py-0.5"
                    >
                      <span className="flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform">
                        <Icon className="h-3 w-3 text-amber-500/80 group-hover:text-amber-400" />
                        <span>{item.label}</span>
                      </span>
                      {item.badge && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-950/60 border border-amber-800/40 text-amber-300 font-bold">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. ELEVATED LEGAL DISCLAIMER CARD (INTERNATIONAL STANDARD)                */}
        {/* ========================================================================= */}
        <div className="mt-2 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 p-4 sm:p-5 backdrop-blur-md">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="space-y-1 text-xs leading-relaxed text-zinc-400">
              <p>
                <strong className="text-zinc-200">নাগরিক সতর্কতা ও তথ্য বিষয়ক দায়মুক্তি (Legal Disclaimer):</strong>{" "}
                KhujeDekho (খুঁজে দেখো) একটি উন্মুক্ত নাগরিক সেবা ও তথ্য নির্দেশিকা প্ল্যাটফর্ম। এখানে প্রদর্শিত জরুরি ফোন নম্বর, হাসপাতাল ও আইসিইউ বেড সংক্রান্ত তথ্য, ডাক্তার তালিকা, বিদ্যুৎ লোডশেডিং শিডিউল, গণপরিবহনের ভাড়া ও সরকারি ফি বিভিন্ন সরকারি গেজেট, ওপেন ডাটা ও কমিউনিটি সূত্রে সংগৃহীত। অত্যন্ত জরুরি বা জীবনরক্ষাকারী পরিস্থিতিতে সংশ্লিষ্ট হাসপাতাল, থানা বা <strong className="text-rose-400">জাতীয় জরুরি হেল্পলাইন ৯৯৯ (999)</strong>-এ সরাসরি ফোন করে যাচাই করার জন্য বিশেষভাবে অনুরোধ করা হচ্ছে।
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. SUB-FOOTER BAR (COPYRIGHT, STATUS BEACON, NAVIGATION)                   */}
        {/* ========================================================================= */}
        <div className="mt-8 border-t border-zinc-800/70 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          {/* Left: Copyright & Mission */}
          <div className="flex items-center gap-2 text-center md:text-left">
            <span>© 2026 KhujeDekho (খুঁজে দেখো) • Made with</span>
            <span className="text-rose-500 animate-pulse">❤️</span>
            <span>for Bangladesh.</span>
          </div>

          {/* Center: System Status Beacon */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/80 border border-zinc-800 text-[11px] text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>সবগুলো ডাটা ফিড লাইভ ও সক্রিয়</span>
          </div>

          {/* Right: Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-zinc-400 text-xs">
            <Link href="/add-business" className="hover:text-emerald-400 transition-colors">
              দোকান যোগ করুন
            </Link>
            <Link href="/owner/dashboard" className="hover:text-emerald-400 transition-colors">
              মালিক পোর্টাল
            </Link>
            <Link href="/bd-apis" className="hover:text-emerald-400 transition-colors">
              ওপেন এপিআই
            </Link>
            <Link href="/brand" className="hover:text-emerald-400 transition-colors font-bold text-emerald-400">
              ব্র্যান্ড কিট 🎨
            </Link>
            <Link href="/sitemap.xml" className="hover:text-emerald-400 transition-colors text-zinc-500">
              সাইটম্যাপ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
