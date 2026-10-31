// app/peoples-choice/page.tsx - Dedicated People's Choice Awards Page
"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PublicReactionSection } from "@/components/PublicReactionSection";
import { useLanguage } from "@/components/LanguageContext";
import { Trophy, ShieldCheck, Flame, Users, Sparkles, ChevronRight, Lock } from "lucide-react";

export default function PeoplesChoicePage() {
  const { lang } = useLanguage();
  const bn = lang === "bn";

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col selection:bg-amber-500 selection:text-white">
      <Navbar />

      <main className="flex-1 w-full pb-16">
        {/* Hero Header Strip */}
        <section className="relative overflow-hidden border-b border-amber-500/20 bg-gradient-to-b from-amber-950/40 via-zinc-950 to-zinc-950 pt-8 pb-10 sm:pt-12 sm:pb-14">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-xs text-zinc-400 mb-4 font-medium">
              <Link href="/" className="hover:text-emerald-400 transition-colors">
                {bn ? "হোম" : "Home"}
              </Link>
              <ChevronRight className="h-3 w-3 text-zinc-600" />
              <span className="text-amber-400 font-bold">
                {bn ? "জনতার রায়: শহরের সেরা" : "People's Choice Awards"}
              </span>
            </div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-black text-amber-300 backdrop-blur-md mb-4 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-amber-400 animate-spin-slow" />
              <span>{bn ? "১০০% স্বচ্ছ ও লাইভ নাগরিক পোল" : "100% Transparent Citizen Polls"}</span>
              <span className="inline-flex items-center px-1.5 py-0.2 rounded-full text-[9px] font-black bg-gradient-to-r from-amber-500 to-orange-500 text-white">
                LIVE
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-4">
              {bn ? (
                <>
                  জনতার রায় — <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400 bg-clip-text text-transparent">শহরের সেরা</span> প্রতিষ্ঠান ও সেবা
                </>
              ) : (
                <>
                  People&apos;s Choice — <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400 bg-clip-text text-transparent">City&apos;s Finest</span>
                </>
              )}
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base text-zinc-300 max-w-3xl leading-relaxed mb-6">
              {bn
                ? "শহরের সেরা কাচ্চি বিরিয়ানি, আস্থার জরুরি হাসপাতাল, কেনাকাটার সেরা শপিং মল, জনপ্রিয় ক্যাফে, বিশ্ববিদ্যালয় ও নির্ভরযোগ্য কুরিয়ারে আপনার মূল্যবান রায় দিন। কোনো ফেক রেটিং নেই — এক ফোন নম্বর থেকে একটি ক্যাটাগরিতে কেবল একটিই ভোট।"
                : "Vote for the undisputed kings of taste, healthcare, shopping, coffee, campus, and logistics in Bangladesh. Zero fake reviews — strictly one vote per verified phone number per category."}
            </p>

            {/* Feature Badges */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-bold text-zinc-300">
              <div className="flex items-center gap-1.5 rounded-xl bg-zinc-900/80 border border-zinc-800 px-3 py-1.5">
                <Lock className="h-3.5 w-3.5 text-emerald-400" />
                <span>{bn ? "১ ফোনে ১ ভোট (স্থায়ী লক)" : "1 Phone = 1 Permanent Vote"}</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-xl bg-zinc-900/80 border border-zinc-800 px-3 py-1.5">
                <Flame className="h-3.5 w-3.5 text-orange-400" />
                <span>{bn ? "রিয়েল-টাইম লাইভ লিডারবোর্ড" : "Real-time Live Leaderboard"}</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-xl bg-zinc-900/80 border border-zinc-800 px-3 py-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-blue-400" />
                <span>{bn ? "শতভাগ ভেরিফায়েড ও নিরপেক্ষ" : "100% Verified & Impartial"}</span>
              </div>
            </div>
          </div>
        </section>

        {/* The Full Interactive Voting Section */}
        <div className="mt-8">
          <PublicReactionSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
