// components/CivicStoryCartoonHeroAnimation.tsx — Real Civic Story: Frustrated → Asked People → False Info Online → KhujeDekho Solves Everything!
"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2, Sparkles, Search, Train, Hospital, ShoppingCart, Briefcase, Clock, MapPin, AlertCircle } from "lucide-react";

export function CivicStoryCartoonHeroAnimation() {
  const [scene, setScene] = useState<1 | 2 | 3 | 4>(1);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timings: Record<number, number> = { 1: 4000, 2: 3800, 3: 3800, 4: 5000 };
    const t = setTimeout(() => {
      setScene((prev) => (prev === 4 ? 1 : ((prev + 1) as 1 | 2 | 3 | 4)));
    }, timings[scene]);
    return () => clearTimeout(t);
  }, [scene, isPaused]);

  const scenes = [
    { id: 1, emoji: "😟", label: "১. তথ্যের খোঁজে হয়রান" },
    { id: 2, emoji: "🚶", label: "২. মানুষকে জিজ্ঞেস, উত্তর নেই" },
    { id: 3, emoji: "😤", label: "৩. ভুয়া সাইটে সময় নষ্ট" },
    { id: 4, emoji: "🎉", label: "৪. খুঁজে দেখো = লাইভ সমাধান" },
  ];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full rounded-3xl border border-emerald-500/25 bg-gradient-to-b from-zinc-900/95 via-emerald-950/30 to-zinc-900/95 overflow-hidden shadow-2xl select-none"
    >
      {/* Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-emerald-500/15 blur-3xl animate-pulse" />
        <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-cyan-500/15 blur-3xl animate-pulse" />
        <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:18px_18px] opacity-[0.06]" />
      </div>

      {/* Header: Scene Progress & Timeline */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-3 pb-2.5 border-b border-zinc-800/60">
        <div className="flex items-center gap-1.5">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[10px] font-black uppercase tracking-wider text-emerald-300">
            বাস্তব জীবনের গল্প
          </span>
        </div>
        <div className="flex items-center gap-1">
          {scenes.map((s) => (
            <button
              key={s.id}
              onClick={() => setScene(s.id as 1 | 2 | 3 | 4)}
              title={s.label}
              className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                scene === s.id ? "w-6 bg-emerald-400" : "w-1.5 bg-zinc-700 hover:bg-zinc-500"
              }`}
            />
          ))}
        </div>
        <span className="text-[10px] text-zinc-400 font-medium hidden sm:inline">
          {scenes[scene - 1].emoji} {scenes[scene - 1].label}
        </span>
      </div>

      {/* Stage */}
      <div className="relative z-10 px-4 pb-4 pt-3 min-h-[290px] sm:min-h-[310px] flex flex-col items-center justify-between">

        {/* ══════════════════════════════════════════════════════ */}
        {/* SCENE 1 — দৈনন্দিন জরুরি তথ্য নিয়ে বিভ্রান্তি ও চিন্তা */}
        {/* ══════════════════════════════════════════════════════ */}
        {scene === 1 && (
          <div className="w-full flex flex-col items-center animate-in fade-in duration-300">
            {/* 4 Real Website Use Cases floating as chaotic question bubbles */}
            <div className="relative w-full max-w-sm h-36 flex items-center justify-center">
              {/* Top Left: Metro & Bus */}
              <div className="absolute left-0 top-1 w-[138px] p-2 rounded-xl bg-sky-950/80 border border-sky-500/40 text-[9px] text-sky-200 shadow-lg animate-[bounce_3s_ease-in-out_infinite]">
                <p className="font-black text-sky-400 flex items-center gap-1">🚇 পরের মেট্রো কখন?</p>
                <p className="text-sky-300/80 mt-0.5 leading-tight">উত্তরা থেকে মতিঝিল শেষ ট্রেন কয়টায়?</p>
              </div>

              {/* Top Right: Hospital Emergency */}
              <div className="absolute right-0 top-0 w-[140px] p-2 rounded-xl bg-rose-950/80 border border-rose-500/40 text-[9px] text-rose-200 shadow-lg animate-[bounce_3.5s_ease-in-out_infinite_0.8s]">
                <p className="font-black text-rose-400 flex items-center gap-1">🏥 রাত ২টায় হাসপাতাল?</p>
                <p className="text-rose-300/80 mt-0.5 leading-tight">নিকটস্থ আইসিইউ ও রক্তদাতা কোথায় পাব?</p>
              </div>

              {/* Bottom Right: Market Holidays */}
              <div className="absolute right-0 bottom-0 w-[138px] p-2 rounded-xl bg-purple-950/80 border border-purple-500/40 text-[9px] text-purple-200 shadow-lg animate-[bounce_4s_ease-in-out_infinite_1.5s]">
                <p className="font-black text-purple-400 flex items-center gap-1">🛍️ মার্কেট খোলা তো?</p>
                <p className="text-purple-300/80 mt-0.5 leading-tight">গিয়ে যেন না দেখি পুরো গেট বন্ধ!</p>
              </div>

              {/* Bottom Left: Govt Jobs */}
              <div className="absolute left-0 bottom-0 w-[135px] p-2 rounded-xl bg-amber-950/80 border border-amber-500/40 text-[9px] text-amber-200 shadow-lg animate-[bounce_3.2s_ease-in-out_infinite_0.4s]">
                <p className="font-black text-amber-400 flex items-center gap-1">🏛️ চাকরির আসল গেজেট?</p>
                <p className="text-amber-300/80 mt-0.5 leading-tight">পেট্রোবাংলা ও বিসিআইসি সার্কুলার কই?</p>
              </div>

              {/* CENTER — Confused character scratching head */}
              <div className="relative z-10 flex flex-col items-center">
                <svg viewBox="0 0 60 70" className="w-14 h-16 drop-shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="30" cy="14" r="12" fill="#fde047" stroke="#ca8a04" strokeWidth="2"/>
                  <path d="M22 10 C22 4, 38 4, 38 10" fill="#1e293b"/>
                  {/* Confused spiral eyes */}
                  <circle cx="26" cy="15" r="2" fill="#1e293b"/>
                  <circle cx="34" cy="15" r="2" fill="#1e293b"/>
                  <path d="M26 21 Q30 18 34 21" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                  {/* Body */}
                  <rect x="18" y="26" width="24" height="26" rx="8" fill="#0284c7"/>
                  <rect x="20" y="52" width="8" height="14" rx="4" fill="#fde047"/>
                  <rect x="32" y="52" width="8" height="14" rx="4" fill="#fde047"/>
                  {/* Scratching head arm */}
                  <path d="M42 32 L48 20 L38 12" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M18 32 L8 38" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
                <div className="text-[9px] bg-zinc-800/80 border border-zinc-700 text-amber-300 px-2 py-0.5 rounded-full font-bold mt-1">
                  কোথায় পাব সঠিক তথ্য? 🤔
                </div>
              </div>
            </div>

            <div className="w-full text-center mt-2 border-t border-zinc-800/60 pt-2">
              <p className="text-xs font-bold text-zinc-200">
                প্রতিদিন দরকারি নাগরিক তথ্য খুঁজতে গিয়ে আমরা সবাই হয়রান!
              </p>
              <p className="text-[10px] text-zinc-400 mt-0.5">
                মেট্রো, বাসভাড়া, খোলা হাসপাতাল, মার্কেট ছুটি ও সরকারি চাকরির সঠিক তথ্য জানা বড় কঠিন।
              </p>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════ */}
        {/* SCENE 2 — রাস্তায় হেঁটে মানুষকে জিজ্ঞেস, কেউ জানে না   */}
        {/* ══════════════════════════════════════════════════════ */}
        {scene === 2 && (
          <div className="w-full flex flex-col items-center animate-in fade-in duration-300 gap-2">
            <div className="relative w-full max-w-sm flex items-end justify-between px-2 h-36">
              {/* Person asking — walking with bag */}
              <div className="flex flex-col items-center">
                <div className="text-[9px] bg-sky-950/80 border border-sky-400/40 text-sky-200 rounded-xl px-2 py-1 mb-1 font-bold text-center leading-tight">
                  "ভাই, মেট্রোরেল<br/>কয়টায় ছাড়বে?"
                </div>
                <svg viewBox="0 0 60 76" className="w-13 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="30" cy="15" r="11" fill="#fde047" stroke="#ca8a04" strokeWidth="2"/>
                  <path d="M22 11 C22 5, 38 5, 38 11" fill="#1e293b"/>
                  <circle cx="26" cy="16" r="2" fill="#1e293b"/>
                  <circle cx="34" cy="16" r="2" fill="#1e293b"/>
                  <path d="M26 21 Q30 24 34 21" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                  <rect x="18" y="26" width="24" height="28" rx="8" fill="#0284c7"/>
                  {/* Walking legs */}
                  <path d="M22 54 L17 70" stroke="#fde047" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M38 54 L44 68" stroke="#fde047" strokeWidth="3" strokeLinecap="round"/>
                  {/* Stretched arm asking */}
                  <path d="M42 34 L54 30" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M18 34 L10 44" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>

              {/* Person 1 asked — shrugging */}
              <div className="flex flex-col items-center">
                <div className="text-[9px] bg-zinc-800/90 border border-zinc-600/50 text-zinc-300 rounded-xl px-2 py-1 mb-1 font-bold text-center leading-tight">
                  "জানি না ভাই!<br/>অন্য কাউকে পুছুন" 🤷
                </div>
                <svg viewBox="0 0 60 76" className="w-12 h-15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="30" cy="15" r="11" fill="#fbbf24" stroke="#ca8a04" strokeWidth="2"/>
                  <path d="M22 11 C22 5, 38 5, 38 11" fill="#374151"/>
                  <circle cx="26" cy="16" r="2" fill="#1e293b"/>
                  <circle cx="34" cy="16" r="2" fill="#1e293b"/>
                  <path d="M27 21 Q30 19 33 21" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                  <rect x="18" y="26" width="24" height="26" rx="8" fill="#475569"/>
                  <rect x="20" y="52" width="8" height="18" rx="4" fill="#fbbf24"/>
                  <rect x="32" y="52" width="8" height="18" rx="4" fill="#fbbf24"/>
                  {/* Shrug arms */}
                  <path d="M18 32 L8 24" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M42 32 L52 24" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>

              {/* Person 2 asked — holding phone saying search net */}
              <div className="flex flex-col items-center">
                <div className="text-[9px] bg-zinc-800/90 border border-zinc-600/50 text-zinc-300 rounded-xl px-2 py-1 mb-1 font-bold text-center leading-tight">
                  "নেটে খোঁজেন,<br/>আমি তো জানি না" 😅
                </div>
                <svg viewBox="0 0 60 76" className="w-12 h-15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="30" cy="15" r="11" fill="#fde8a0" stroke="#ca8a04" strokeWidth="2"/>
                  <path d="M22 11 C24 6, 36 6, 38 11" fill="#1e293b"/>
                  <circle cx="26" cy="16" r="2" fill="#1e293b"/>
                  <circle cx="34" cy="16" r="2" fill="#1e293b"/>
                  <path d="M27 22 Q30 20 33 22" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                  <rect x="18" y="26" width="24" height="26" rx="8" fill="#7c3aed"/>
                  <rect x="20" y="52" width="8" height="18" rx="4" fill="#fde8a0"/>
                  <rect x="32" y="52" width="8" height="18" rx="4" fill="#fde8a0"/>
                  <path d="M18 32 L7 28" stroke="#fde8a0" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M42 32 L53 28" stroke="#fde8a0" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>
            </div>

            {/* Street road line */}
            <div className="w-full h-1 bg-gradient-to-r from-transparent via-zinc-600 to-transparent rounded-full" />

            <div className="w-full text-center pt-2">
              <p className="text-xs font-bold text-zinc-200">
                রাস্তায় হেঁটে হেঁটে ২-৩ জনকে জিজ্ঞেস করলেন — কিন্তু সমাধান মিলল না! 😔
              </p>
              <p className="text-[10px] text-zinc-400">
                একেকজন একেক তথ্য দেয়, সময় শুধু নষ্টই হয়।
              </p>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════ */}
        {/* SCENE 3 — ইন্টারনেটে খুঁজে পুরোনো ডেটা ও ভুল তথ্যে বিভ্রান্ত */}
        {/* ══════════════════════════════════════════════════════ */}
        {scene === 3 && (
          <div className="w-full flex flex-col items-center animate-in fade-in duration-300 gap-2">
            {/* Mockup phone showing 4 outdated search results */}
            <div className="w-full max-w-sm rounded-2xl bg-zinc-900/90 border border-zinc-700/60 p-2.5 space-y-1.5">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-1 text-[9px] text-zinc-400">
                <span className="flex items-center gap-1 font-bold text-rose-400">
                  <AlertCircle className="h-3 w-3" />
                  ১০টা ওয়েবসাইট ঘাঁটছেন, কিন্তু...
                </span>
                <span className="text-zinc-500">ভুল ও মেয়াদোত্তীর্ণ তথ্য</span>
              </div>

              <div className="grid grid-cols-2 gap-1.5 text-[9px]">
                <div className="p-1.5 rounded-lg bg-rose-950/50 border border-rose-800/40 text-rose-300">
                  <span className="font-bold text-rose-400 block">❌ পুরনো বাসভাড়া:</span>
                  ২০২২ সালের মেয়াদোত্তীর্ণ চার্ট, হেল্পার অতিরিক্ত ভাড়া কাটে!
                </div>
                <div className="p-1.5 rounded-lg bg-amber-950/50 border border-amber-800/40 text-amber-300">
                  <span className="font-bold text-amber-400 block">❌ মার্কেট ছুটি ভুল:</span>
                  গুগলে লেখা খোলা, গিয়ে দেখেন পুরো গেট বন্ধ!
                </div>
                <div className="p-1.5 rounded-lg bg-rose-950/50 border border-rose-800/40 text-rose-300">
                  <span className="font-bold text-rose-400 block">❌ হাসপাতালের নম্বর বন্ধ:</span>
                  জরুরি রক্ত ও আইসিইউর কোনো রিয়েল-টাইম আপডেট নেই!
                </div>
                <div className="p-1.5 rounded-lg bg-purple-950/50 border border-purple-800/40 text-purple-300">
                  <span className="font-bold text-purple-400 block">❌ ভুয়া সার্কুলার:</span>
                  সোশ্যাল মিডিয়ার ভুয়া চাকরির লিংকে আবেদন করে প্রতারণা!
                </div>
              </div>
            </div>

            {/* Character sweating in extreme frustration */}
            <div className="flex items-center gap-2.5 mt-1">
              <svg viewBox="0 0 60 70" className="w-12 h-14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="30" cy="14" r="12" fill="#fde047" stroke="#ca8a04" strokeWidth="2"/>
                <path d="M22 10 C22 4, 38 4, 38 10" fill="#1e293b"/>
                <circle cx="26" cy="15" r="2" fill="#1e293b"/>
                <circle cx="34" cy="15" r="2" fill="#1e293b"/>
                <path d="M26 21 Q30 17 34 21" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                {/* Big sweat drops */}
                <ellipse cx="42" cy="12" rx="2" ry="3" fill="#38bdf8" />
                <ellipse cx="18" cy="12" rx="2" ry="3" fill="#38bdf8" />
                <rect x="18" y="26" width="24" height="26" rx="8" fill="#dc2626"/>
                <rect x="20" y="52" width="8" height="14" rx="4" fill="#fde047"/>
                <rect x="32" y="52" width="8" height="14" rx="4" fill="#fde047"/>
                {/* Gripping head in tension */}
                <path d="M18 30 L12 18 L22 14" stroke="#fde047" strokeWidth="2" strokeLinecap="round"/>
                <path d="M42 30 L48 18 L38 14" stroke="#fde047" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <div className="space-y-1">
                <span className="inline-block text-[10px] bg-rose-950/80 border border-rose-600/40 text-rose-200 rounded-lg px-2 py-0.5 font-bold">
                  😤 টেনশন ও হয়রানি বাড়ছেই!
                </span>
                <p className="text-[10px] text-zinc-300 font-medium">
                  "একটি নির্ভরযোগ্য সাইট কি নেই যেখানে সব তথ্য একসাথে পাব?"
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════ */}
        {/* SCENE 4 — KhujeDekho খুঁজে পেলেন! মুহূর্তেই লাইভ সমাধান 🎉 */}
        {/* ══════════════════════════════════════════════════════ */}
        {scene === 4 && (
          <div className="w-full flex flex-col items-center animate-in fade-in duration-300 gap-2">
            {/* The KhujeDekho Super-App Screen */}
            <div className="w-full max-w-sm rounded-2xl bg-gradient-to-b from-[#022119] to-zinc-900 border-2 border-emerald-400/60 p-2.5 shadow-2xl shadow-emerald-500/20 space-y-1.5">
              {/* Top App URL */}
              <div className="flex items-center justify-between bg-emerald-950/80 rounded-lg px-2.5 py-1 border border-emerald-600/40">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px]">🟢</span>
                  <span className="text-[9px] font-black text-white">khujedekho.com</span>
                </div>
                <span className="text-[9px] font-black text-emerald-300 bg-emerald-900/60 px-1.5 py-0.2 rounded border border-emerald-500/40 animate-pulse">
                  লাইভ সিভিক ডাটা
                </span>
              </div>

              {/* 4 Real Website Answers Right Here */}
              <div className="grid grid-cols-2 gap-1.5 text-[9px]">
                {/* 1. Metro */}
                <div className="p-1.5 rounded-lg bg-sky-950/60 border border-sky-500/30 flex items-start gap-1.5">
                  <Train className="h-3.5 w-3.5 text-sky-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-bold text-white block">মেট্রোরেল MRT-6</span>
                    <span className="text-sky-300 font-extrabold">৩ মিনিটে পরবর্তী ট্রেন • লাইভ</span>
                  </div>
                </div>

                {/* 2. Hospital */}
                <div className="p-1.5 rounded-lg bg-rose-950/60 border border-rose-500/30 flex items-start gap-1.5">
                  <Hospital className="h-3.5 w-3.5 text-rose-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-bold text-white block">খোলা জরুরি হাসপাতাল</span>
                    <span className="text-rose-300 font-extrabold">ঢামেক ও আইসিইউ • ২৪/৭</span>
                  </div>
                </div>

                {/* 3. Market */}
                <div className="p-1.5 rounded-lg bg-purple-950/60 border border-purple-500/30 flex items-start gap-1.5">
                  <ShoppingCart className="h-3.5 w-3.5 text-purple-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-bold text-white block">মার্কেট ছুটি মনিটর</span>
                    <span className="text-purple-300 font-extrabold">বসুন্ধরা সিটি আজ খোলা</span>
                  </div>
                </div>

                {/* 4. Govt Jobs */}
                <div className="p-1.5 rounded-lg bg-amber-950/60 border border-amber-500/30 flex items-start gap-1.5">
                  <Briefcase className="h-3.5 w-3.5 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-bold text-white block">সরকারি চাকরি নিয়োগ</span>
                    <span className="text-amber-300 font-extrabold">পেট্রোবাংলা ৭৫৩ পদ লাইভ</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Victorious Person Smiling with Arms in Air */}
            <div className="flex items-center gap-3 mt-1">
              <svg viewBox="0 0 60 70" className="w-13 h-15 drop-shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="30" cy="14" r="12" fill="#fde047" stroke="#ca8a04" strokeWidth="2"/>
                <path d="M22 10 C22 4, 38 4, 38 10" fill="#1e293b"/>
                {/* Happy curved eyes */}
                <path d="M24 14 Q26 11 28 14" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round"/>
                <path d="M32 14 Q34 11 36 14" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round"/>
                {/* Big happy smile */}
                <path d="M23 20 Q30 27 37 20" stroke="#78350f" strokeWidth="2" strokeLinecap="round" fill="none"/>
                <circle cx="22" cy="18" r="3" fill="#f43f5e" opacity="0.3"/>
                <circle cx="38" cy="18" r="3" fill="#f43f5e" opacity="0.3"/>
                <rect x="18" y="26" width="24" height="26" rx="8" fill="#059669"/>
                <rect x="20" y="52" width="8" height="14" rx="4" fill="#fde047"/>
                <rect x="32" y="52" width="8" height="14" rx="4" fill="#fde047"/>
                {/* Arms raised in victory */}
                <path d="M18 32 L8 18" stroke="#fde047" strokeWidth="3" strokeLinecap="round"/>
                <path d="M42 32 L52 18" stroke="#fde047" strokeWidth="3" strokeLinecap="round"/>
                <circle cx="8" cy="18" r="3" fill="#fde047"/>
                <circle cx="52" cy="18" r="3" fill="#fde047"/>
              </svg>
              <div className="space-y-1">
                <div className="text-[10px] bg-emerald-900/80 border border-emerald-400/50 text-emerald-200 rounded-xl px-2.5 py-1 font-black flex items-center gap-1 shadow-md">
                  <Sparkles className="h-3 w-3 text-amber-300" />
                  সঠিক সময়ে সঠিক ঠিকানায় পৌঁছালেন! 🎉
                </div>
                <p className="text-[10px] text-emerald-300 font-bold">
                  ✅ হয়রানি শেষ • সময় বাঁচল • ১০০% সঠিক তথ্য
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Interactive Step Switcher & Replay */}
        <div className="w-full flex items-center justify-between pt-2 border-t border-zinc-800/60 text-[10px] text-zinc-400">
          <span>গল্পের ধাপ: {scene}/৪</span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setScene((prev) => (prev === 1 ? 4 : ((prev - 1) as 1 | 2 | 3 | 4)))}
              className="px-2 py-0.5 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold cursor-pointer transition-colors"
            >
              ◀ আগেরটি
            </button>
            <button
              onClick={() => setScene((prev) => (prev === 4 ? 1 : ((prev + 1) as 1 | 2 | 3 | 4)))}
              className="px-2 py-0.5 rounded-md bg-emerald-700 hover:bg-emerald-600 text-white font-bold cursor-pointer transition-colors"
            >
              পরবর্তী ধাপ ▶
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
