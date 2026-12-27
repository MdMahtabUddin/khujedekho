// components/Footer.tsx - Modern Compact International Standard Footer for KhujeDekho
"use client";

import React from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { useCivicTheme } from "./CivicThemeContext";
import { PhoneCall, Siren, PlusCircle } from "lucide-react";

export function Footer() {
  const { theme } = useCivicTheme();

  return (
    <footer className="bg-zinc-950 text-zinc-400 border-t border-zinc-800/80 pb-20 md:pb-0">
      <div className={`h-[2px] w-full bg-gradient-to-r ${theme.beamGradient}`} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Compact 4-Col Row */}
        <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Brand & Quick Actions */}
          <div className="md:col-span-4 space-y-3">
            <Logo size="md" variant="dark" />
            <p className="text-xs text-zinc-400 leading-relaxed max-w-xs">
              বাংলাদেশের নাগরিক তথ্য, লাইভ ট্রানজিট ও জরুরি সেবার উন্মুক্ত ডিরেক্টরি।
            </p>
            <div className="flex items-center gap-1.5 flex-wrap text-[11px]">
              <a
                href="tel:999"
                className="inline-flex items-center gap-1 rounded-full bg-rose-600/90 hover:bg-rose-500 text-white px-2.5 py-1 font-bold transition-colors"
              >
                <Siren className="h-3 w-3" />
                <span>৯৯৯</span>
              </a>
              <a
                href="tel:16263"
                className="inline-flex items-center gap-1 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 px-2.5 py-1 font-semibold transition-colors"
              >
                <PhoneCall className="h-3 w-3 text-emerald-400" />
                <span>১৬২৬৩</span>
              </a>
              <Link prefetch={false}
                href="/en"
                hrefLang="en"
                className="inline-flex items-center gap-1 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 px-2.5 py-1 font-semibold transition-colors"
              >
                <span>English edition</span>
              </Link>
              <Link prefetch={false}
                href="/add-business"
                className="inline-flex items-center gap-1 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1 font-semibold transition-colors"
              >
                <PlusCircle className="h-3 w-3" />
                <span>প্রতিষ্ঠান যুক্ত করুন</span>
              </Link>
            </div>
          </div>

          {/* 3 Compact Link Columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-5 text-xs">
            <div className="space-y-2">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-200">
                যাতায়াত ও ভ্রমণ
              </h4>
              <ul className="space-y-1.5">
                <li><Link prefetch={false} href="/transit-metro" className="hover:text-white transition-colors">মেট্রোরেল MRT-6</Link></li>
                <li><Link prefetch={false} href="/transit-buses" className="hover:text-white transition-colors">বাস রুট ও ভাড়া</Link></li>
                <li><Link prefetch={false} href="/transit-trains" className="hover:text-white transition-colors">আন্তঃনগর ট্রেন</Link></li>
                <li><Link prefetch={false} href="/transit-launches" className="hover:text-white transition-colors">লঞ্চ ও নৌপরিবহন</Link></li>
                <li><Link prefetch={false} href="/transit-flights" className="hover:text-white transition-colors">বিমান ফ্লাইট স্ট্যাটাস</Link></li>
                <li><Link prefetch={false} href="/tolls" className="hover:text-white transition-colors">সেতু ও এক্সপ্রেসওয়ে টোল</Link></li>
                <li><Link prefetch={false} href="/tourist-places" className="hover:text-white transition-colors">দর্শনীয় স্থান</Link></li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-200">
                জরুরি ও বাজারদর
              </h4>
              <ul className="space-y-1.5">
                <li><Link prefetch={false} href="/gold" className="hover:text-white transition-colors">আজকের স্বর্ণের দাম (BAJUS)</Link></li>
                <li><Link prefetch={false} href="/forex" className="hover:text-white transition-colors">ডলার ও রেমিট্যান্স রেট</Link></li>
                <li><Link prefetch={false} href="/bajaar" className="hover:text-white transition-colors">আজকের কাঁচাবাজার</Link></li>
                <li><Link prefetch={false} href="/tcb-trucks" className="hover:text-white transition-colors">টিসিবি ট্রাক সেল</Link></li>
                <li><Link prefetch={false} href="/health_info" className="hover:text-white transition-colors">সরকারি হাসপাতাল ও ICU</Link></li>
                <li><Link prefetch={false} href="/blood" className="hover:text-white transition-colors">ব্লাড ব্যাংক ও রক্তদাতা</Link></li>
                <li><Link prefetch={false} href="/market-holidays" className="hover:text-white transition-colors">মার্কেট ছুটির দিন</Link></li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-200">
                সরকারি ও নাগরিক সেবা
              </h4>
              <ul className="space-y-1.5">
                <li><Link prefetch={false} href="/gov-services-jobs" className="hover:text-white transition-colors">সরকারি চাকরি</Link></li>
                <li><Link prefetch={false} href="/gov-services-passport" className="hover:text-white transition-colors">ই-পাসপোর্ট ও এনআইডি</Link></li>
                <li><Link prefetch={false} href="/gov-services-land_mutation" className="hover:text-white transition-colors">ভূমি ই-নামজারি ও খতিয়ান</Link></li>
                <li><Link prefetch={false} href="/electricity" className="hover:text-white transition-colors">বিদ্যুৎ ও লোডশেডিং</Link></li>
                <li><Link prefetch={false} href="/post-codes" className="hover:text-white transition-colors">৬৪ জেলার পোস্ট কোড</Link></li>
                <li><Link prefetch={false} href="/prayer-times" className="hover:text-white transition-colors">নামাজের সময়সূচি</Link></li>
                <li><Link prefetch={false} href="/app" className="hover:text-emerald-400 text-emerald-300 font-semibold transition-colors">মোবাইল অ্যাপ ইনস্টল</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Single Clean Bottom Bar */}
        <div className="py-3.5 border-t border-zinc-800/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-zinc-500">
          <span>© {new Date().getFullYear()} KhujeDekho (খুঁজে দেখো) • উন্মুক্ত নাগরিক তথ্য নির্দেশিকা</span>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <Link prefetch={false} href="/about" className="hover:text-zinc-200 transition-colors">আমাদের সম্পর্কে</Link>
            <Link prefetch={false} href="/contact" className="hover:text-zinc-200 transition-colors">যোগাযোগ</Link>
            <Link prefetch={false} href="/privacy-policy" className="hover:text-zinc-200 transition-colors">Privacy Policy</Link>
            <Link prefetch={false} href="/terms" className="hover:text-zinc-200 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
