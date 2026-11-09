// app/brand/page.tsx - Official Brand Identity, Logo Kit & Guidelines for KhujeDekho
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { Logo } from "@/components/Logo";
import {
  ArrowLeft,
  Download,
  Copy,
  Check,
  Sparkles,
  Layers,
  Palette,
  Type,
  ShieldCheck,
  Compass,
  Clock,
  MapPin,
  ExternalLink
} from "lucide-react";

export default function BrandIdentityPage() {
  const { lang } = useLanguage();
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const colors = [
    {
      name: "Emerald Green (প্রধান সবুজ)",
      role: "Primary Brand / জীবন ও খোলা থাকার সংকেত",
      hex: "#059669",
      bgClass: "bg-emerald-600",
      textClass: "text-emerald-600",
    },
    {
      name: "Ocean Teal (সমুদ্রের নীল-সবুজ)",
      role: "Secondary / প্রযুক্তি ও নির্ভরযোগ্যতা",
      hex: "#0284C7",
      bgClass: "bg-sky-600",
      textClass: "text-sky-600",
    },
    {
      name: "Solar Amber (সোনালী বিকন)",
      role: "Accent / লাইভ পালস ও সঠিক সময় সংকেত",
      hex: "#F59E0B",
      bgClass: "bg-amber-500",
      textClass: "text-amber-500",
    },
    {
      name: "Midnight Slate (গাঢ় স্লেট)",
      role: "Typography / প্রিমিয়াম টেক্সট ব্যাকড্রপ",
      hex: "#064E3B",
      bgClass: "bg-emerald-950",
      textClass: "text-emerald-950",
    },
  ];

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-10 px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Top Navigation */}
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
        </Link>
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-950/80 px-4 py-1 text-xs font-bold text-emerald-800 dark:text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>খুঁজে দেখো (KhujeDekho) অফিশিয়াল ব্র্যান্ড আইডেন্টিটি কিট</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-emerald-950 via-teal-950 to-zinc-900 text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-500">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 via-teal-300 to-transparent animate-beam-shimmer pointer-events-none" />
        <div className="pointer-events-none absolute -top-16 -right-16 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl animate-aurora-glow" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-teal-500/15 blur-3xl animate-pulse-subtle" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold text-emerald-200 backdrop-blur-md">
            <Compass className="h-4 w-4" />
            <span>প্রফেশনাল লোগো ডিজাইন ও ব্র্যান্ড গাইডলাইন</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            “খুঁজে দেখো” লোগো ও ব্র্যান্ড আইডেন্টিটি
          </h1>

          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
            একটি আধুনিক ও আন্তর্জাতিক মানের সুপার-অ্যাপের প্রতীক। <strong>“সঠিক সময়ে সঠিক ঠিকানায়”</strong> স্লোগানকে
            মূর্ত করে তুলতে <em>লোকেশন পিন</em> (ঠিকানা) এবং <em>প্রিসিশন ঘড়ির কাঁটা ও রাডার পালস</em> (সঠিক সময়)-এর
            এক নিপুণ জ্যামিতিক সংমিশ্রণ।
          </p>

          <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold text-emerald-200">
            <span className="bg-white/10 px-3.5 py-1.5 rounded-full">✓ আধুনিক মিনিমালিস্ট প্রতীক</span>
            <span className="bg-white/10 px-3.5 py-1.5 rounded-full">✓ গোল্ডেন রেশিও জ্যামিতি</span>
            <span className="bg-white/10 px-3.5 py-1.5 rounded-full">✓ রেটিনা ও ৪K ভেক্টর রেডি</span>
          </div>
        </div>
      </div>

      {/* Section 1: Logo Showcase in Multiple Contexts */}
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100">
              লোগো ভ্যারিয়েশন ও প্রর্দশনী
            </h2>
            <p className="text-xs text-zinc-500 mt-1">
              লাইট মোড, ডার্ক মোড এবং মোবাইল অ্যাপ আইকন ফরম্যাটে লোগোর ব্যবহার
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Light Background Signature Lockup */}
          <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-xs flex flex-col justify-between items-center text-center space-y-6">
            <span className="text-[11px] font-black uppercase text-zinc-400 tracking-wider">
              ১. লাইট ব্যাকগ্রাউন্ড সিগনেচার
            </span>
            <div className="py-6">
              <Logo size="xl" showTagline={true} asLink={false} />
            </div>
            <div className="text-xs text-zinc-500">
              ওয়েবসাইট হেডার, প্রিন্ট ও অফিশিয়াল নথিপত্রের জন্য আদর্শ
            </div>
          </div>

          {/* Card 2: Dark Slate Luxury Lockup */}
          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8 shadow-xl flex flex-col justify-between items-center text-center space-y-6">
            <span className="text-[11px] font-black uppercase text-zinc-500 tracking-wider">
              ২. ডার্ক প্রিমিয়াম ব্যাকগ্রাউন্ড
            </span>
            <div className="py-6">
              <Logo size="xl" showTagline={true} asLink={false} variant="dark" />
            </div>
            <div className="text-xs text-zinc-400">
              ডার্ক মোড ইউজার ইন্টারফেস ও নাইট ভিউর জন্য স্বয়ংক্রিয় অ্যাডাপ্টেশন
            </div>
          </div>

          {/* Card 3: Mobile App Icon (Squircle Badge) */}
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-b from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-zinc-950 p-8 shadow-xs flex flex-col justify-between items-center text-center space-y-6">
            <span className="text-[11px] font-black uppercase text-zinc-500 tracking-wider">
              ৩. মোবাইল অ্যাপ আইকন (App Icon)
            </span>
            <div className="py-4">
              <div className="h-24 w-24 rounded-3xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-sky-600 p-1 shadow-xl shadow-emerald-700/30 flex items-center justify-center transform hover:scale-105 transition-transform">
                <div className="h-full w-full rounded-[22px] bg-white/10 backdrop-blur-xs flex items-center justify-center">
                  <Logo size="lg" iconOnly={true} asLink={false} />
                </div>
              </div>
            </div>
            <div className="text-xs text-zinc-500">
              গুগল প্লে স্টোর, অ্যাপল অ্যাপ স্টোর ও পিডব্লিউএ (PWA) আইকন
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Logo Anatomy & Meaning */}
      <div className="mx-auto max-w-7xl rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-10 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-8">
        <div>
          <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Layers className="h-5 w-5 text-emerald-600" />
            <span>লোগোর প্রতীক ও অন্তর্নিহিত অর্থ (Design Anatomy)</span>
          </h3>
          <p className="text-xs text-zinc-500 mt-1">
            প্রতিটি উপাদান সুনির্দিষ্ট অর্থ ও নাগরিকের উপকারের কথা মাথায় রেখে নকশা করা হয়েছে
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 dark:border-emerald-950 dark:bg-emerald-950/20 p-5 space-y-2">
            <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-sm">
              <MapPin className="h-4 w-4" />
              <span>১. লোকেশন পিন (সঠিক ঠিকানা)</span>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              আইকনের বহিরাবরণটি একটি আধুনিক জিও-লোকেশন মার্কার। এটি নির্দেশ করে ব্যবহারকারী বাংলাদেশের
              যেকোনো প্রান্তের যেকোনো দোকান, হাসপাতাল বা সেবার নির্ভুল অবস্থান পাবেন।
            </p>
          </div>

          <div className="rounded-2xl border border-sky-100 bg-sky-50/50 dark:border-sky-950 dark:bg-sky-950/20 p-5 space-y-2">
            <div className="flex items-center gap-2 text-sky-800 dark:text-sky-300 font-bold text-sm">
              <Clock className="h-4 w-4" />
              <span>২. ১০:১০ ক্রোনোগ্রাফ (সঠিক সময়)</span>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              পিনের কেন্দ্রে অবস্থিত সূক্ষ্ম ঘড়ির কাঁটা ১০টা বেজে ১০ মিনিট নির্দেশ করে—যা বিশ্বজুড়ে ঘড়ি শিল্পে
              আশাবাদ ও নিখুঁত সময়সীমার প্রতীক। এটি দোকান ও সেবার রিয়েল-টাইম খোলার সময় নিশ্চিত করে।
            </p>
          </div>

          <div className="rounded-2xl border border-amber-100 bg-amber-50/50 dark:border-amber-950 dark:bg-amber-950/20 p-5 space-y-2">
            <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold text-sm">
              <Sparkles className="h-4 w-4" />
              <span>৩. সোনালী রাডার পালস (লাইভ সিগন্যাল)</span>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              মাঝখানের সোনালী বিন্দুটি সার্বক্ষণিক লাইভ থাকার সংকেত দেয়। এছাড়াও উপরের ছোট তারাটি আবিষ্কারের
              আনন্দ ও নাগরিক সেবার আধুনিক প্রযুক্তির প্রতিশ্রুতি বহন করে।
            </p>
          </div>
        </div>
      </div>

      {/* Section 3: Brand Color Palette */}
      <div className="mx-auto max-w-7xl rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-10 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-6">
        <div>
          <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Palette className="h-5 w-5 text-emerald-600" />
            <span>অফিশিয়াল কালার প্যালেট (Brand Colors)</span>
          </h3>
          <p className="text-xs text-zinc-500 mt-1">
            ক্লিক করে হেক্স কোড (HEX Code) কপি করুন
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {colors.map((c, idx) => (
            <div
              key={idx}
              onClick={() => handleCopy(c.hex)}
              className="cursor-pointer group rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 bg-zinc-50 dark:bg-zinc-850 hover:border-emerald-400 transition-all space-y-3"
            >
              <div className={`h-16 w-full rounded-xl ${c.bgClass} shadow-inner flex items-end p-2.5 justify-end`}>
                <span className="text-[10px] font-black bg-black/40 text-white px-2 py-0.5 rounded-md backdrop-blur-xs">
                  {copiedColor === c.hex ? "কপি হয়েছে!" : "ক্লিক করে কপি"}
                </span>
              </div>
              <div>
                <div className="text-xs font-black text-zinc-900 dark:text-zinc-100">
                  {c.name}
                </div>
                <div className="text-[11px] text-zinc-500 mt-0.5">{c.role}</div>
                <div className="text-xs font-mono font-bold text-zinc-700 dark:text-zinc-300 mt-1.5 flex items-center justify-between">
                  <span>{c.hex}</span>
                  {copiedColor === c.hex ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-zinc-400 group-hover:text-zinc-600" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 4: Assets & File Downloads */}
      <div className="mx-auto max-w-7xl rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-10 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-6">
        <div>
          <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Download className="h-5 w-5 text-emerald-600" />
            <span>লোগো ফাইল ডাউনলোড (Download Vector & Assets)</span>
          </h3>
          <p className="text-xs text-zinc-500 mt-1">
            যেকোনো রেজোলিউশনে প্রিন্ট বা ডিজিটালে ব্যবহারের জন্য ভেক্টর ফাইল সরাসরি ডাউনলোড করুন
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href="/logo.svg"
            download="khujedekho-logo.svg"
            className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300 hover:bg-emerald-100 transition-colors"
          >
            <div className="space-y-0.5">
              <span className="text-xs font-black block">Vector Full Logo (SVG)</span>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400 block">ওয়েবসাইট ও ব্যানারের জন্য</span>
            </div>
            <Download className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
          </a>

          <a
            href="/logo-icon.svg"
            download="khujedekho-icon.svg"
            className="flex items-center justify-between rounded-2xl border border-sky-200 bg-sky-50/60 p-4 text-sky-950 dark:border-sky-900 dark:bg-sky-950/30 dark:text-sky-300 hover:bg-sky-100 transition-colors"
          >
            <div className="space-y-0.5">
              <span className="text-xs font-black block">App Icon (512x512 SVG)</span>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400 block">মোবাইল অ্যাপ ও সোশ্যাল প্রোফাইল</span>
            </div>
            <Download className="h-4 w-4 text-sky-700 dark:text-sky-400" />
          </a>

          <a
            href="/logo-app-icon.jpg"
            download="khujedekho-app-icon.jpg"
            className="flex items-center justify-between rounded-2xl border border-amber-200 bg-amber-50/60 p-4 text-amber-950 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-300 hover:bg-amber-100 transition-colors"
          >
            <div className="space-y-0.5">
              <span className="text-xs font-black block">3D App Icon (JPG)</span>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400 block">গ্লসি ৩ডি প্রিমিয়াম ফিনিশ</span>
            </div>
            <Download className="h-4 w-4 text-amber-700 dark:text-amber-400" />
          </a>
        </div>
      </div>
    </div>
  );
}
