// components/CivicStoryCartoonHeroAnimation.tsx - Modern Cartoon Storytelling Animation for KhujeDekho
"use client";

import React, { useState, useEffect } from "react";
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Search,
  ChevronRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  ShoppingBag,
  Bus,
  Hospital,
  Flame,
  ThumbsUp,
  MapPin,
  RefreshCw,
} from "lucide-react";

export function CivicStoryCartoonHeroAnimation() {
  const [activeScene, setActiveScene] = useState<1 | 2 | 3>(1);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-cycle through scenes 1 -> 2 -> 3
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveScene((prev) => (prev === 3 ? 1 : ((prev + 1) as 1 | 2 | 3)));
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full rounded-3xl border border-emerald-500/30 bg-gradient-to-b from-zinc-900/90 via-emerald-950/40 to-zinc-900/95 p-4 sm:p-6 shadow-2xl backdrop-blur-xl overflow-hidden transition-all duration-300 hover:border-emerald-400/50"
    >
      {/* Ambient background glow & radial grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-emerald-500/20 blur-3xl animate-pulse" />
        <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-cyan-500/20 blur-3xl animate-pulse" />
        <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px] opacity-15" />
      </div>

      {/* Top Header: Scene Selector Tabs (Interactive) */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-zinc-800/80 pb-3 mb-4">
        <div className="flex items-center gap-1.5">
          <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[11px] font-black uppercase tracking-wider text-emerald-300">
            কার্টুন স্টোরি: কেন খুঁজে দেখো?
          </span>
        </div>

        {/* 3 Scene Selector Pills */}
        <div className="flex items-center gap-1">
          {[
            { id: 1, label: "১. বিভ্রান্তি 😵" },
            { id: 2, label: "২. অনুসন্ধান 🔍" },
            { id: 3, label: "৩. এক অ্যাপে সমাধান 🚀" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveScene(tab.id as 1 | 2 | 3)}
              className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold transition-all cursor-pointer ${
                activeScene === tab.id
                  ? "bg-emerald-500 text-zinc-950 shadow-md scale-105"
                  : "bg-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-700/80"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="relative z-10 min-h-[310px] sm:min-h-[330px] flex flex-col items-center justify-center">
        {/* ========================================================================= */}
        {/* SCENE 1: THE FRUSTRATION (১০ সাইট ও গ্রুপে ঘুরেও সঠিক তথ্য নেই)            */}
        {/* ========================================================================= */}
        {activeScene === 1 && (
          <div className="w-full flex flex-col items-center text-center animate-in fade-in duration-300">
            {/* Chaotic Floating Badges Around Character */}
            <div className="relative w-full max-w-md h-40 flex items-center justify-center">
              {/* Badges Left */}
              <div className="absolute -left-1 sm:left-0 top-0 max-w-[145px] sm:max-w-[160px] p-2 rounded-xl bg-rose-950/90 border border-rose-500/40 text-left text-[10px] text-rose-200 shadow-lg animate-bubble-float">
                <span className="font-black text-rose-400 flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3 shrink-0" /> মার্কেট কি খোলা?
                </span>
                <p className="text-[9px] text-rose-300/80 mt-0.5 leading-tight">
                  ফেসবুকে বলল খোলা, গিয়ে দেখি গেট বন্ধ! 🤦‍♂️
                </p>
              </div>

              <div className="absolute -left-2 sm:left-1 bottom-1 max-w-[140px] sm:max-w-[155px] p-2 rounded-xl bg-amber-950/90 border border-amber-500/40 text-left text-[10px] text-amber-200 shadow-lg animate-bubble-float [animation-delay:1.2s]">
                <span className="font-black text-amber-400 flex items-center gap-1">
                  <Bus className="h-3 w-3 shrink-0" /> বাসের ভাড়া কত?
                </span>
                <p className="text-[9px] text-amber-300/80 mt-0.5 leading-tight">
                  রুট জানি না, হেল্পার বেশি ভাড়া দাবি করে! 💸
                </p>
              </div>

              {/* Badges Right */}
              <div className="absolute -right-1 sm:right-0 top-0 max-w-[145px] sm:max-w-[160px] p-2 rounded-xl bg-orange-950/90 border border-orange-500/40 text-left text-[10px] text-orange-200 shadow-lg animate-bubble-float [animation-delay:0.7s]">
                <span className="font-black text-orange-400 flex items-center gap-1">
                  <Hospital className="h-3 w-3 shrink-0" /> জরুরি আইসিইউ?
                </span>
                <p className="text-[9px] text-orange-300/80 mt-0.5 leading-tight">
                  ১০টা ফোন নম্বরে কল দিলাম, সব বন্ধ! 📵
                </p>
              </div>

              <div className="absolute -right-2 sm:right-1 bottom-1 max-w-[140px] sm:max-w-[155px] p-2 rounded-xl bg-purple-950/90 border border-purple-500/40 text-left text-[10px] text-purple-200 shadow-lg animate-bubble-float [animation-delay:1.8s]">
                <span className="font-black text-purple-400 flex items-center gap-1">
                  <Zap className="h-3 w-3 shrink-0" /> লোডশেডিং কখন?
                </span>
                <p className="text-[9px] text-purple-300/80 mt-0.5 leading-tight">
                  ৩টা সাইটে ৩ রকম তথ্য, কোনো শিডিউল নেই! ⚡
                </p>
              </div>

              {/* CENTER CARTOON CHARACTER: Confused & Overwhelmed */}
              <div className="relative flex flex-col items-center justify-center animate-cartoon-bob">
                {/* Floating Confused Question Marks */}
                <div className="absolute -top-6 flex items-center gap-1 text-rose-400 font-black text-lg animate-question-spin">
                  <span className="text-xl">?</span>
                  <span className="text-sm text-amber-400">?</span>
                  <span className="text-base text-rose-300">?</span>
                </div>

                {/* SVG Cartoon Character (Confused Face) */}
                <svg
                  className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_10px_20px_rgba(244,63,94,0.3)]"
                  viewBox="0 0 120 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Body / Hoodie */}
                  <rect x="36" y="82" width="48" height="36" rx="14" fill="#3b82f6" />
                  <path d="M48 82 L60 96 L72 82" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" />
                  
                  {/* Neck */}
                  <rect x="52" y="74" width="16" height="12" rx="4" fill="#fbcfe8" />

                  {/* Cartoon Head */}
                  <circle cx="60" cy="50" r="32" fill="#fde047" stroke="#ca8a04" strokeWidth="3" />

                  {/* Hair */}
                  <path
                    d="M32 46 C32 26, 88 26, 88 46 C84 32, 68 28, 60 28 C52 28, 36 32, 32 46 Z"
                    fill="#1e293b"
                  />
                  {/* Curly Bangs */}
                  <circle cx="48" cy="30" r="5" fill="#1e293b" />
                  <circle cx="60" cy="28" r="6" fill="#1e293b" />
                  <circle cx="72" cy="30" r="5" fill="#1e293b" />

                  {/* Confused Eyebrows (Tilted) */}
                  <path d="M42 39 L54 44" stroke="#713f12" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M66 44 L78 39" stroke="#713f12" strokeWidth="2.5" strokeLinecap="round" />

                  {/* Dizzy Spiral Eyes */}
                  <g className="animate-spin" style={{ transformOrigin: "48px 51px", animationDuration: "3s" }}>
                    <path
                      d="M48 48 C51 48, 51 54, 48 54 C45 54, 45 49, 48 49"
                      stroke="#854d0e"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </g>
                  <g className="animate-spin" style={{ transformOrigin: "72px 51px", animationDuration: "3s" }}>
                    <path
                      d="M72 48 C75 48, 75 54, 72 54 C69 54, 69 49, 72 49"
                      stroke="#854d0e"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </g>

                  {/* Cute Wavy Confused Mouth */}
                  <path
                    d="M50 63 Q55 60 60 63 T70 63"
                    stroke="#854d0e"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                  />

                  {/* Sweat Drop on cheek */}
                  <path
                    d="M78 48 C78 45, 82 45, 82 48 C82 50, 78 52, 78 48 Z"
                    fill="#38bdf8"
                    className="animate-bounce"
                  />
                  <circle cx="80" cy="51" r="1.5" fill="#38bdf8" />

                  {/* Left hand scratching head */}
                  <path d="M36 88 Q28 66 38 48" stroke="#ca8a04" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="38" cy="46" r="4.5" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />

                  {/* Right hand holding phone with broken screen */}
                  <path d="M84 88 Q96 74 90 62" stroke="#ca8a04" strokeWidth="4" strokeLinecap="round" />
                  <rect x="88" y="52" width="14" height="22" rx="3" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
                  <rect x="90" y="55" width="10" height="15" rx="1.5" fill="#e11d48" />
                  <line x1="92" y1="58" x2="98" y2="67" stroke="#fff" strokeWidth="1.2" />
                  <line x1="98" y1="58" x2="92" y2="67" stroke="#fff" strokeWidth="1.2" />
                </svg>
              </div>
            </div>

            {/* Scene 1 Caption & Emotional Tag */}
            <div className="mt-4 space-y-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-950/80 border border-rose-500/40 text-xs font-black text-rose-300">
                <span>🤯 প্রতিদিনের তিক্ত বাস্তবতা:</span>
                <span className="text-white">১০ জায়গায় ঘুরেও আসল তথ্য নেই!</span>
              </span>
              <p className="text-[11px] text-zinc-300 max-w-sm mx-auto leading-relaxed">
                ফেসবুক পোস্ট, পুরোনো ব্লগ আর ভুল তথ্যের ভিড়ে মূল্যবান সময় নষ্ট ও প্রতারিত হওয়ার দিন এবার শেষ।
              </p>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* SCENE 2: THE DISCOVERY (খুঁজে দেখো স্মার্ট স্ক্যানিং ইঞ্জিন)                 */}
        {/* ========================================================================= */}
        {activeScene === 2 && (
          <div className="w-full flex flex-col items-center text-center animate-in fade-in duration-300">
            <div className="relative w-full max-w-md h-40 flex items-center justify-center">
              {/* Radar Scanning Rings */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-36 h-36 rounded-full border border-emerald-500/30 animate-ping opacity-30" />
                <div className="w-52 h-52 rounded-full border border-teal-500/20 animate-pulse opacity-40" />
              </div>

              {/* Floating Solution Badges */}
              <div className="absolute left-1 top-2 p-2 rounded-xl bg-emerald-950/90 border border-emerald-400/50 text-left text-[10px] text-emerald-200 shadow-xl animate-bubble-float">
                <span className="font-black text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> লাইভ ভেরিফিকেশন
                </span>
                <p className="text-[9px] text-emerald-300/80 mt-0.5">
                  প্রতিষ্ঠান ও ট্রানজিটের সরাসরি অবস্থান
                </p>
              </div>

              <div className="absolute right-1 top-2 p-2 rounded-xl bg-teal-950/90 border border-teal-400/50 text-left text-[10px] text-teal-200 shadow-xl animate-bubble-float [animation-delay:1s]">
                <span className="font-black text-teal-300 flex items-center gap-1">
                  <MapPin className="h-3 w-3" /> ৬৪ জেলার নেটওয়ার্ক
                </span>
                <p className="text-[9px] text-teal-300/80 mt-0.5">
                  সঠিক এলাকাভিত্তিক ভাড়া ও শিডিউল
                </p>
              </div>

              {/* CENTER CARTOON CHARACTER: Looking Smart with Magnifying Glass */}
              <div className="relative flex flex-col items-center justify-center animate-cartoon-bob">
                {/* Glowing Lightbulb above head */}
                <div className="absolute -top-7 flex items-center justify-center animate-bounce">
                  <div className="flex items-center gap-1 bg-amber-400 text-zinc-950 px-2 py-0.5 rounded-full text-[10px] font-black shadow-lg shadow-amber-400/50">
                    <Lightbulb className="h-3.5 w-3.5 fill-amber-950" />
                    <span>ইউরেকা! পেয়ে গেছি</span>
                  </div>
                </div>

                {/* SVG Cartoon Character (Happy Discoverer) */}
                <svg
                  className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_10px_25px_rgba(16,185,129,0.35)]"
                  viewBox="0 0 120 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Body / Green Civic Vest */}
                  <rect x="36" y="82" width="48" height="36" rx="14" fill="#059669" />
                  <path d="M48 82 L60 96 L72 82" stroke="#047857" strokeWidth="3" strokeLinecap="round" />

                  {/* Neck */}
                  <rect x="52" y="74" width="16" height="12" rx="4" fill="#fbcfe8" />

                  {/* Cartoon Head */}
                  <circle cx="60" cy="50" r="32" fill="#fde047" stroke="#ca8a04" strokeWidth="3" />

                  {/* Hair */}
                  <path
                    d="M32 46 C32 26, 88 26, 88 46 C84 32, 68 28, 60 28 C52 28, 36 32, 32 46 Z"
                    fill="#1e293b"
                  />
                  <circle cx="48" cy="30" r="5" fill="#1e293b" />
                  <circle cx="60" cy="28" r="6" fill="#1e293b" />
                  <circle cx="72" cy="30" r="5" fill="#1e293b" />

                  {/* Curious Happy Eyebrows */}
                  <path d="M42 38 Q48 34 54 38" stroke="#713f12" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                  <path d="M66 38 Q72 34 78 38" stroke="#713f12" strokeWidth="2.5" strokeLinecap="round" fill="none" />

                  {/* Big Sparkly Eyes */}
                  <circle cx="48" cy="48" r="6" fill="#1e293b" />
                  <circle cx="46" cy="46" r="2" fill="#fff" />
                  <circle cx="72" cy="48" r="6" fill="#1e293b" />
                  <circle cx="70" cy="46" r="2" fill="#fff" />

                  {/* Excited "O" Mouth */}
                  <circle cx="60" cy="62" r="5" fill="#b45309" stroke="#713f12" strokeWidth="1.5" />
                  <ellipse cx="60" cy="64" rx="3" ry="1.5" fill="#f87171" />

                  {/* Rosy Cheeks */}
                  <circle cx="39" cy="56" r="4.5" fill="#fca5a5" opacity="0.8" />
                  <circle cx="81" cy="56" r="4.5" fill="#fca5a5" opacity="0.8" />

                  {/* Big Animated Magnifying Glass Hand */}
                  <g className="animate-search-sweep" style={{ transformOrigin: "85px 75px" }}>
                    <path d="M78 84 L95 65" stroke="#ca8a04" strokeWidth="4" strokeLinecap="round" />
                    {/* Glass Handle */}
                    <path d="M96 66 L110 52" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
                    {/* Lens Rim */}
                    <circle cx="94" cy="50" r="16" stroke="#10b981" strokeWidth="4" fill="rgba(16, 185, 129, 0.25)" />
                    {/* Glare */}
                    <path d="M86 44 A10 10 0 0 1 98 42" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                  </g>
                </svg>
              </div>
            </div>

            {/* Scene 2 Caption */}
            <div className="mt-4 space-y-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-400/50 text-xs font-black text-emerald-300">
                <Search className="h-3.5 w-3.5 text-emerald-400" />
                <span>খুঁজে দেখো লাইভ স্ক্যানার:</span>
                <span className="text-white">সব তথ্য যাচাই করে এক সুতোয়!</span>
              </span>
              <p className="text-[11px] text-zinc-300 max-w-sm mx-auto leading-relaxed">
                কোনো অনুমান নয় — মার্কেট কমিটি, পরিবহন তালিকা ও সরকারি শিডিউলের ডেটা রিয়েল-টাইমে বিশ্লেষণ।
              </p>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* SCENE 3: THE SUPER-APP SOLUTION (সব নাগরিক তথ্য এক অ্যাপে ১০০% ভেরিফাইড)    */}
        {/* ========================================================================= */}
        {activeScene === 3 && (
          <div className="w-full flex flex-col items-center text-center animate-in fade-in duration-300">
            {/* 4 Clean Verified Super-Cards replacing chaos */}
            <div className="grid grid-cols-2 gap-2 w-full max-w-md">
              {/* Card 1: Market */}
              <div className="p-2 sm:p-2.5 rounded-2xl bg-zinc-800/90 border border-emerald-500/40 text-left shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-emerald-400 flex items-center gap-1">
                    <ShoppingBag className="h-3 w-3" /> মার্কেট শিডিউল
                  </span>
                  <span className="px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 text-[8px] font-bold">
                    খোলা 🟢
                  </span>
                </div>
                <div className="mt-1 text-[11px] font-extrabold text-white truncate">বসুন্ধরা সিটি মল</div>
                <div className="text-[9px] text-zinc-400">রাত ৮:০০ পর্যন্ত খোলা • পান্থপথ</div>
              </div>

              {/* Card 2: Transit */}
              <div className="p-2 sm:p-2.5 rounded-2xl bg-zinc-800/90 border border-sky-500/40 text-left shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-sky-400 flex items-center gap-1">
                    <Bus className="h-3 w-3" /> বাস ও সঠিক ভাড়া
                  </span>
                  <span className="px-1.5 py-0.2 rounded-full bg-sky-500/20 text-sky-300 text-[8px] font-bold">
                    ৳৩৫ ফিক্সড
                  </span>
                </div>
                <div className="mt-1 text-[11px] font-extrabold text-white truncate">মিরপুর-১০ ⇄ মতিঝিল</div>
                <div className="text-[9px] text-zinc-400">বিহঙ্গ, শিখর ও খাজা বাবা বাস</div>
              </div>

              {/* Card 3: Healthcare */}
              <div className="p-2 sm:p-2.5 rounded-2xl bg-zinc-800/90 border border-rose-500/40 text-left shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-rose-400 flex items-center gap-1">
                    <Hospital className="h-3 w-3" /> জরুরি স্বাস্থ্য
                  </span>
                  <span className="px-1.5 py-0.2 rounded-full bg-rose-500/20 text-rose-300 text-[8px] font-bold">
                    ২৪/৭ আইসিইউ
                  </span>
                </div>
                <div className="mt-1 text-[11px] font-extrabold text-white truncate">ঢাকা মেডিকেল ঢামেক</div>
                <div className="text-[9px] text-zinc-400">জরুরি হেল্পলাইন: ০২-৫৫১৬৫০৮৮</div>
              </div>

              {/* Card 4: Load Shedding */}
              <div className="p-2 sm:p-2.5 rounded-2xl bg-zinc-800/90 border border-amber-500/40 text-left shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-amber-400 flex items-center gap-1">
                    <Zap className="h-3 w-3" /> লোডশেডিং শিডিউল
                  </span>
                  <span className="px-1.5 py-0.2 rounded-full bg-amber-500/20 text-amber-300 text-[8px] font-bold">
                    লাইভ গ্রিড
                  </span>
                </div>
                <div className="mt-1 text-[11px] font-extrabold text-white truncate">ডেসকো ও ডিপিডিসি</div>
                <div className="text-[9px] text-zinc-400">আজ লোডশেডিং শিডিউল স্বাভাবিক</div>
              </div>
            </div>

            {/* Central Celebration & Super-App Badge */}
            <div className="mt-3.5 space-y-2">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white font-black text-xs shadow-xl shadow-emerald-700/30 scale-105 animate-pulse">
                <ThumbsUp className="h-3.5 w-3.5" />
                <span>🇧🇩 বাংলাদেশের ১ম সর্বজনীন সিভিক সুপার-অ্যাপ!</span>
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              </div>

              <p className="text-[11px] text-emerald-200/90 max-w-sm mx-auto font-medium leading-relaxed">
                একটি মাত্র ওয়েবসাইটেই সকল দরকারি তথ্য হাতের মুঠোয় — ১০০% নিরপেক্ষ ও গণ-যাচাইকৃত।
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Interactive Progress Bar & Quick Step Indicators */}
      <div className="relative z-10 mt-3 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[11px]">
        <div className="flex items-center gap-2 text-zinc-400">
          <span className="font-bold text-emerald-400">
            {activeScene === 1 ? "ধাপ ১/৩" : activeScene === 2 ? "ধাপ ২/৩" : "ধাপ ৩/৩"}
          </span>
          <span className="hidden sm:inline">
            {activeScene === 1
              ? "• ইন্টারনেটে বিচ্ছিন্ন ও বিভ্রান্তিকর তথ্য"
              : activeScene === 2
              ? "• খুঁজে দেখো রিয়েল-টাইম তথ্য অনুসন্ধান"
              : "• সকল নাগরিক তথ্য এক প্ল্যাটফর্মে নিশ্চিত!"}
          </span>
        </div>

        {/* Step Toggler Buttons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveScene((prev) => (prev === 1 ? 3 : ((prev - 1) as 1 | 2 | 3)))}
            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs transition-colors cursor-pointer"
            title="পূর্ববর্তী দৃশ্য"
          >
            ←
          </button>
          <button
            onClick={() => setActiveScene((prev) => (prev === 3 ? 1 : ((prev + 1) as 1 | 2 | 3)))}
            className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors cursor-pointer"
            title="পরবর্তী দৃশ্য"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
