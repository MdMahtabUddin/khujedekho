// components/Footer.tsx - Modern Compact International Standard Footer for KhujeDekho
"use client";

import React from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { useCivicTheme } from "./CivicThemeContext";
import {
  ShieldCheck,
  PhoneCall,
  Train,
  Bus,
  Plane,
  Hospital,
  HeartPulse,
  Siren,
  Pill,
  Zap,
  Droplet,
  Truck,
  ShoppingCart,
  CalendarDays,
  PlusCircle,
  Fuel,
  Car,
  Mail,
  ShieldAlert,
  Sparkles,
  Trophy,
  Newspaper,
  Coins,
  Calculator,
  Briefcase,
} from "lucide-react";

export function Footer() {
  const { theme } = useCivicTheme();

  return (
    <footer className="relative bg-[#090d0b] text-zinc-400 border-t border-zinc-800/80 overflow-hidden pb-20 md:pb-6">
      {/* Top Beam Accent Line */}
      <div className={`h-[2px] w-full bg-gradient-to-r ${theme.beamGradient} transition-all duration-1000`} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ========================================================================= */}
        {/* 1. COMPACT TOP ROW: LOGO + MISSION + EMERGENCY QUICK SHORTCUTS            */}
        {/* ========================================================================= */}
        <div className="py-5 border-b border-zinc-800/70 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <Logo size="md" variant="dark" />
            <span className="hidden sm:inline text-zinc-700">|</span>
            <p className="text-xs text-zinc-400 font-medium">
              বাংলাদেশের নাগরিক তথ্য, লাইভ ট্রানজিট ও জরুরি সেবার সুপার-অ্যাপ
            </p>
          </div>

          {/* Quick Helplines & Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap justify-center text-xs">
            <a
              href="tel:999"
              className="inline-flex items-center gap-1.5 rounded-full bg-rose-600/90 hover:bg-rose-500 text-white px-3 py-1 font-black shadow-xs transition-transform active:scale-95"
              title="জরুরি পুলিশ, অ্যাম্বুলেন্স ও ফায়ার সার্ভিস ৯৯৯"
            >
              <Siren className="h-3 w-3" />
              <span>জরুরি ৯৯৯</span>
            </a>

            <a
              href="tel:16263"
              className="inline-flex items-center gap-1 rounded-full bg-zinc-800/90 hover:bg-zinc-700 border border-zinc-700/60 text-zinc-200 px-3 py-1 font-bold transition-colors"
              title="স্বাস্থ্য বাতায়ন ১৬২৬৩"
            >
              <PhoneCall className="h-3 w-3 text-emerald-400" />
              <span>স্বাস্থ্য ১৬২৬৩</span>
            </a>

            <Link
              href="/add-business"
              className="inline-flex items-center gap-1 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1 font-bold transition-all shadow-xs active:scale-95"
            >
              <PlusCircle className="h-3 w-3" />
              <span>প্রতিষ্ঠান যুক্ত করুন</span>
            </Link>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. STREAMLINED 4-COLUMN DIRECTORY GRID                                   */}
        {/* ========================================================================= */}
        <div className="py-6 sm:py-8 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {/* Col 1: গণপরিবহন ও ট্রানজিট */}
          <div className="space-y-2.5">
            <h4 className="text-[11px] font-black uppercase text-sky-400 tracking-wider flex items-center gap-1.5">
              <Bus className="h-3.5 w-3.5 text-sky-400" />
              <span>যাতায়াত ও ট্রানজিট</span>
            </h4>
            <ul className="space-y-1.5 text-xs">
              {[
                { label: "মেট্রোরেল MRT-6 গাইড", href: "/metro", icon: Train },
                { label: "ঢাকা বাসের রুট ও ভাড়া", href: "/buses", icon: Bus },
                { label: "বাংলাদেশ রেলওয়ে ট্র্যাকার", href: "/trains", icon: Train },
                { label: "বিমানবন্দর ও ফ্লাইট শিডিউল", href: "/airports", icon: Plane },
                { label: "জ্বালানি তেল ও সিএনজি", href: "/fuel-cng", icon: Fuel },
                { label: "ড্রাইভিং লাইসেন্স ও BRTA", href: "/brta-guide", icon: Car },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-1.5 text-zinc-400 hover:text-sky-300 transition-colors py-0.5"
                    >
                      <Icon className="h-3 w-3 text-sky-500/70 group-hover:text-sky-400 shrink-0" />
                      <span className="truncate group-hover:translate-x-0.5 transition-transform">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Col 2: জরুরি ও স্বাস্থ্যসেবা */}
          <div className="space-y-2.5">
            <h4 className="text-[11px] font-black uppercase text-rose-400 tracking-wider flex items-center gap-1.5">
              <Hospital className="h-3.5 w-3.5 text-rose-400" />
              <span>জরুরি ও স্বাস্থ্যসেবা</span>
            </h4>
            <ul className="space-y-1.5 text-xs">
              {[
                { label: "জরুরি হাসপাতাল ডিরেক্টরি", href: "/hospitals", icon: Hospital },
                { label: "২৪/৭ অ্যাম্বুলেন্স ডিসপ্যাচ", href: "/ambulance", icon: Siren },
                { label: "রক্তদাতা ও ব্লাড ব্যাংক", href: "/blood", icon: HeartPulse },
                { label: "২৪ ঘণ্টা মডেল ফার্মেসি", href: "/search?category=pharmacy", icon: Pill },
                { label: "লাইভ ট্র্যাকিং ও টেলিমেট্রি", href: "/live-tracking", icon: HeartPulse },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-1.5 text-zinc-400 hover:text-rose-300 transition-colors py-0.5"
                    >
                      <Icon className="h-3 w-3 text-rose-500/70 group-hover:text-rose-400 shrink-0" />
                      <span className="truncate group-hover:translate-x-0.5 transition-transform">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Col 3: বিদ্যুৎ, ইউটিলিটি ও বাজার */}
          <div className="space-y-2.5">
            <h4 className="text-[11px] font-black uppercase text-amber-400 tracking-wider flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-amber-400" />
              <span>ইউটিলিটি ও বাজার</span>
            </h4>
            <ul className="space-y-1.5 text-xs">
              {[
                { label: "বাজুস স্বর্ণের দাম ও রেমিট্যান্স", href: "/forex", icon: Coins },
                { label: "আজকের কাঁচাবাজার দর", href: "/bajaar", icon: ShoppingCart },
                { label: "বিদ্যুৎ ও লোডশেডিং ট্র্যাকার", href: "/electricity", icon: Zap },
                { label: "টিসিবি সাশ্রয়ী ট্রাক সেল", href: "/tcb-trucks", icon: Truck },
                { label: "আজ কোন মার্কেট বন্ধ?", href: "/market-holidays", icon: CalendarDays },
                { label: "তিতাস গ্যাস ও ওয়াসা পানি", href: "/gas-water", icon: Droplet },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-1.5 text-zinc-400 hover:text-amber-300 transition-colors py-0.5"
                    >
                      <Icon className="h-3 w-3 text-amber-500/70 group-hover:text-amber-400 shrink-0" />
                      <span className="truncate group-hover:translate-x-0.5 transition-transform">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Col 4: নাগরিক ও আইনি সহায়তা */}
          <div className="space-y-2.5">
            <h4 className="text-[11px] font-black uppercase text-emerald-400 tracking-wider flex items-center gap-1.5">
              <ShieldAlert className="h-3.5 w-3.5 text-emerald-400" />
              <span>নাগরিক টুলস, শিরোনাম ও সেবা</span>
            </h4>
            <ul className="space-y-1.5 text-xs">
              {[
                { label: "মেট্রোরেল ও ট্রানজিট শিডিউল", href: "/metro", icon: Train },
                { label: "পাবলিক বিশ্ববিদ্যালয় ভর্তি তথ্য", href: "/gov-services?tab=education", icon: Briefcase },
                { label: "সরকারি চাকরি ও সার্কুলার", href: "/gov-services?tab=jobs", icon: Briefcase },
                { label: "পাসপোর্ট, এনআইডি ও সরকারি ফি", href: "/gov-services?tab=citizen_fees", icon: ShieldCheck },
                { label: "অনলাইন জিডি ও পুলিশ সেবা", href: "/police-services", icon: ShieldAlert },
                { label: "সরকারি ছুটির ক্যালেন্ডার", href: "/holidays", icon: CalendarDays },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-1.5 text-zinc-400 hover:text-emerald-300 transition-colors py-0.5"
                    >
                      <Icon className="h-3 w-3 text-emerald-500/70 group-hover:text-emerald-400 shrink-0" />
                      <span className="truncate group-hover:translate-x-0.5 transition-transform">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. COMPACT TRUST & DISCLAIMER STRIP                                       */}
        {/* ========================================================================= */}
        <div className="rounded-xl bg-zinc-900/60 border border-zinc-800/80 px-3.5 py-2.5 text-[11px] leading-relaxed text-zinc-400 flex items-center gap-2.5">
          <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
          <p>
            <strong className="text-zinc-200">নাগরিক সতর্কতা:</strong> KhujeDekho একটি উন্মুক্ত নাগরিক তথ্য নির্দেশিকা। হাসপাতাল বেড, লোডশেডিং ও পরিবহন তথ্য সরকারি গেজেট ও কমিউনিটি সূত্রে হালনাগাদ করা হয়। জীবনরক্ষাকারী জরুরি মুহূর্তে সরাসরি <strong className="text-rose-400">৯৯৯</strong> বা সংশ্লিষ্ট প্রতিষ্ঠানে কল করুন।
          </p>
        </div>

        {/* ========================================================================= */}
        {/* 4. OFFICIAL POLICY & ADSENSE COMPLIANCE LINKS                             */}
        {/* ========================================================================= */}
        <div className="mt-4 pt-3 border-t border-zinc-800/50 flex items-center justify-center gap-3 sm:gap-6 flex-wrap text-xs text-zinc-400 font-medium">
          <Link href="/about" className="hover:text-emerald-400 transition-colors">
            আমাদের সম্পর্কে
          </Link>
          <span className="text-zinc-700">•</span>
          <Link href="/contact" className="hover:text-emerald-400 transition-colors">
            যোগাযোগ ও ফিডব্যাক
          </Link>
          <span className="text-zinc-700">•</span>
          <Link href="/privacy-policy" className="hover:text-emerald-400 transition-colors">
            গোপনীয়তা নীতিমালা (Privacy Policy)
          </Link>
          <span className="text-zinc-700">•</span>
          <Link href="/terms" className="hover:text-emerald-400 transition-colors">
            ব্যবহারের শর্তাবলী (Terms)
          </Link>
        </div>

        {/* ========================================================================= */}
        {/* 5. SUB-FOOTER BAR                                                         */}
        {/* ========================================================================= */}
        <div className="mt-3 pt-3 border-t border-zinc-800/60 flex items-center justify-center text-xs text-zinc-500 text-center">
          <div className="flex items-center justify-center gap-1.5 flex-wrap">
            <span>© 2026 KhujeDekho (খুঁজে দেখো)</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-emerald-400/90 font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>সকল নাগরিক তথ্য উন্মুক্ত ও সার্বক্ষণিক লাইভ</span>
            </span>
            <span>•</span>
            <Link href="/sentu" className="text-zinc-500 hover:text-emerald-400 transition-colors font-medium">
              অ্যাডমিন কনসোল
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
