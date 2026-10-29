// components/CivicStoryCartoonHeroAnimation.tsx — Story: Frustrated → Asked 2-3 people → No answer → KhujeDekho = Instant Solution
"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2, Sparkles, Search } from "lucide-react";

export function CivicStoryCartoonHeroAnimation() {
  const [scene, setScene] = useState<1 | 2 | 3 | 4>(1);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timings: Record<number, number> = { 1: 3800, 2: 3500, 3: 3500, 4: 4500 };
    const t = setTimeout(() => {
      setScene((prev) => (prev === 4 ? 1 : ((prev + 1) as 1 | 2 | 3 | 4)));
    }, timings[scene]);
    return () => clearTimeout(t);
  }, [scene, isPaused]);

  // Scene labels
  const scenes = [
    { id: 1, emoji: "😟", label: "সমস্যায় পড়লেন" },
    { id: 2, emoji: "🚶", label: "অনেক খোঁজাখুঁজি" },
    { id: 3, emoji: "🤷", label: "কেউ জানে না!" },
    { id: 4, emoji: "✅", label: "খুঁজে দেখো!" },
  ];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full rounded-3xl border border-emerald-500/25 bg-gradient-to-b from-zinc-900/95 via-emerald-950/30 to-zinc-900/95 overflow-hidden shadow-2xl"
    >
      {/* Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-emerald-500/15 blur-3xl animate-pulse" />
        <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-cyan-500/15 blur-3xl animate-pulse" />
        <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:18px_18px] opacity-[0.06]" />
      </div>

      {/* Header: Scene progress pills */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-3.5 pb-3 border-b border-zinc-800/60">
        <div className="flex items-center gap-1.5">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[10px] font-black uppercase tracking-wider text-emerald-300">
            সত্যিকারের গল্প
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
        <span className="text-[10px] text-zinc-500 font-medium">
          {scenes[scene - 1].emoji} {scenes[scene - 1].label}
        </span>
      </div>

      {/* Stage */}
      <div className="relative z-10 px-4 pb-4 pt-3 min-h-[270px] sm:min-h-[290px] flex flex-col items-center justify-between">

        {/* ══════════════════════════════════════════════════════ */}
        {/* SCENE 1 — ব্যক্তি হয়রান, তথ্য খুঁজছে কিন্তু পাচ্ছে না */}
        {/* ══════════════════════════════════════════════════════ */}
        {scene === 1 && (
          <div className="w-full flex flex-col items-center animate-in fade-in duration-300">
            {/* Floating chaos bubbles */}
            <div className="relative w-full max-w-sm h-36 flex items-center justify-center">
              {/* Left problem bubble */}
              <div className="absolute left-0 top-2 w-[130px] p-2 rounded-xl bg-rose-950/80 border border-rose-500/40 text-[9px] text-rose-200 shadow-lg animate-[bounce_3s_ease-in-out_infinite]">
                <p className="font-black text-rose-400">😩 মার্কেট খোলা?</p>
                <p className="text-rose-300/80 mt-0.5 leading-tight">ফেসবুকে লিখল খোলা, গিয়ে গেট বন্ধ!</p>
              </div>

              {/* Right top bubble */}
              <div className="absolute right-0 top-0 w-[128px] p-2 rounded-xl bg-amber-950/80 border border-amber-500/40 text-[9px] text-amber-200 shadow-lg animate-[bounce_3.5s_ease-in-out_infinite_0.8s]">
                <p className="font-black text-amber-400">😤 বাসের ভাড়া?</p>
                <p className="text-amber-300/80 mt-0.5 leading-tight">হেল্পার মনগড়া ভাড়া বলে!</p>
              </div>

              {/* Right bottom bubble */}
              <div className="absolute right-0 bottom-1 w-[130px] p-2 rounded-xl bg-purple-950/80 border border-purple-500/40 text-[9px] text-purple-200 shadow-lg animate-[bounce_4s_ease-in-out_infinite_1.5s]">
                <p className="font-black text-purple-400">😵 হাসপাতাল?</p>
                <p className="text-purple-300/80 mt-0.5 leading-tight">১০টা নম্বর বন্ধ, আইসিইউ নেই!</p>
              </div>

              {/* Left bottom */}
              <div className="absolute left-0 bottom-2 w-[120px] p-2 rounded-xl bg-orange-950/80 border border-orange-500/40 text-[9px] text-orange-200 shadow-lg animate-[bounce_3.2s_ease-in-out_infinite_0.4s]">
                <p className="font-black text-orange-400">⚡ লোডশেডিং?</p>
                <p className="text-orange-300/80 mt-0.5 leading-tight">৩টা সাইটে ৩ রকম!</p>
              </div>

              {/* CENTER — Confused character */}
              <div className="flex flex-col items-center animate-[bounce_2s_ease-in-out_infinite]">
                {/* Spinning question marks */}
                <div className="flex gap-0.5 text-rose-400 font-black text-base mb-1">
                  <span className="animate-spin" style={{ animationDuration: "2s" }}>?</span>
                  <span className="text-amber-400 animate-spin" style={{ animationDuration: "3s" }}>?</span>
                  <span className="animate-spin" style={{ animationDuration: "2.5s" }}>?</span>
                </div>
                {/* SVG Character - Frustrated */}
                <svg viewBox="0 0 90 100" className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Body */}
                  <rect x="28" y="65" width="34" height="30" rx="10" fill="#3b82f6"/>
                  <rect x="20" y="68" width="15" height="22" rx="6" fill="#2563eb"/>
                  <rect x="55" y="68" width="15" height="22" rx="6" fill="#2563eb"/>
                  {/* Neck */}
                  <rect x="37" y="58" width="16" height="10" rx="4" fill="#fbbf24"/>
                  {/* Head */}
                  <circle cx="45" cy="36" r="26" fill="#fde047" stroke="#ca8a04" strokeWidth="2.5"/>
                  {/* Hair */}
                  <path d="M22 32 C22 16, 68 16, 68 32 C64 20, 52 16, 45 16 C38 16, 26 20, 22 32Z" fill="#1e293b"/>
                  {/* Worried Eyebrows */}
                  <path d="M32 26 L42 30" stroke="#78350f" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M48 30 L58 26" stroke="#78350f" strokeWidth="2" strokeLinecap="round"/>
                  {/* Teary eyes */}
                  <circle cx="37" cy="36" r="4" fill="#fff"/>
                  <circle cx="37" cy="37" r="2.5" fill="#1e293b"/>
                  <circle cx="53" cy="36" r="4" fill="#fff"/>
                  <circle cx="53" cy="37" r="2.5" fill="#1e293b"/>
                  {/* Tear drops */}
                  <ellipse cx="34" cy="43" rx="2" ry="3" fill="#38bdf8" opacity="0.8"/>
                  <ellipse cx="56" cy="43" rx="2" ry="3" fill="#38bdf8" opacity="0.8"/>
                  {/* Sad mouth */}
                  <path d="M37 48 Q45 44 53 48" stroke="#78350f" strokeWidth="2" strokeLinecap="round" fill="none"/>
                  {/* Hand on head */}
                  <path d="M62 28 Q72 22 75 30" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round"/>
                </svg>
                <span className="mt-1 text-[9px] text-rose-300 font-bold bg-rose-950/60 px-2 py-0.5 rounded-full border border-rose-500/30">
                  😟 তথ্য পাচ্ছেন না!
                </span>
              </div>
            </div>

            <p className="mt-2 text-center text-[11px] text-zinc-400 font-medium">
              ১০টা জায়গায় খুঁজলেন — কোনো সঠিক উত্তর নেই
            </p>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════ */}
        {/* SCENE 2 — রাস্তায় হেঁটে হেঁটে ২-৩ জনকে জিজ্ঞেস করছে */}
        {/* ══════════════════════════════════════════════════════ */}
        {scene === 2 && (
          <div className="w-full flex flex-col items-center animate-in fade-in duration-300 gap-3">
            <div className="relative w-full max-w-xs flex items-end justify-center gap-4 h-36">
              {/* Person asking — walking */}
              <div className="flex flex-col items-center">
                <div className="text-[9px] bg-sky-900/70 border border-sky-500/40 text-sky-200 rounded-xl px-2 py-1 mb-1 font-bold max-w-[90px] text-center leading-tight">
                  "বাসের ভাড়া<br/>কত ভাই?"
                </div>
                <svg viewBox="0 0 60 80" className="w-14 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="30" cy="16" r="12" fill="#fde047" stroke="#ca8a04" strokeWidth="2"/>
                  <path d="M22 12 C22 6, 38 6, 38 12" fill="#1e293b"/>
                  <circle cx="26" cy="17" r="2" fill="#1e293b"/>
                  <circle cx="34" cy="17" r="2" fill="#1e293b"/>
                  <path d="M26 22 Q30 25 34 22" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                  <rect x="18" y="28" width="24" height="28" rx="8" fill="#10b981"/>
                  {/* Walking legs */}
                  <path d="M22 56 L18 72" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M38 56 L43 70" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round"/>
                  {/* Arms stretched */}
                  <path d="M18 36 L8 44" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M42 36 L52 34" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>

              {/* Person 1 they're asking — shrugging */}
              <div className="flex flex-col items-center">
                <div className="text-[9px] bg-zinc-800/70 border border-zinc-600/40 text-zinc-300 rounded-xl px-2 py-1 mb-1 font-bold max-w-[80px] text-center leading-tight">
                  "জানি না!"<br/>🤷
                </div>
                <svg viewBox="0 0 60 80" className="w-13 h-15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="30" cy="16" r="12" fill="#fbbf24" stroke="#ca8a04" strokeWidth="2"/>
                  <path d="M22 12 C22 6, 38 6, 38 12" fill="#374151"/>
                  <circle cx="26" cy="17" r="2" fill="#1e293b"/>
                  <circle cx="34" cy="17" r="2" fill="#1e293b"/>
                  <path d="M27 22 Q30 20 33 22" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                  <rect x="18" y="28" width="24" height="26" rx="8" fill="#6b7280"/>
                  <rect x="20" y="54" width="8" height="18" rx="4" fill="#fbbf24"/>
                  <rect x="32" y="54" width="8" height="18" rx="4" fill="#fbbf24"/>
                  {/* Shrug arms */}
                  <path d="M18 34 L8 28" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M42 34 L52 28" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>

              {/* Person 2 also shrugging */}
              <div className="flex flex-col items-center">
                <div className="text-[9px] bg-zinc-800/70 border border-zinc-600/40 text-zinc-300 rounded-xl px-2 py-1 mb-1 font-bold max-w-[80px] text-center leading-tight">
                  "নেটে খোঁজো!"<br/>😅
                </div>
                <svg viewBox="0 0 60 80" className="w-12 h-14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="30" cy="16" r="12" fill="#fde8a0" stroke="#ca8a04" strokeWidth="2"/>
                  <path d="M22 12 C24 7, 36 7, 38 12" fill="#1e293b"/>
                  <circle cx="26" cy="17" r="2" fill="#1e293b"/>
                  <circle cx="34" cy="17" r="2" fill="#1e293b"/>
                  <path d="M27 23 Q30 21 33 23" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                  <rect x="18" y="28" width="24" height="26" rx="8" fill="#8b5cf6"/>
                  <rect x="20" y="54" width="8" height="18" rx="4" fill="#fde8a0"/>
                  <rect x="32" y="54" width="8" height="18" rx="4" fill="#fde8a0"/>
                  <path d="M18 34 L7 30" stroke="#fde8a0" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M42 34 L53 30" stroke="#fde8a0" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>
            </div>

            {/* Ground / Road line */}
            <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-zinc-700 to-transparent rounded-full" />

            <p className="text-center text-[11px] text-zinc-400 font-medium">
              ২-৩ জনকে জিজ্ঞেস করলেন, কেউ সঠিক উত্তর দিতে পারলেন না 😔
            </p>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════ */}
        {/* SCENE 3 — টেনশনে আছে, অনেক সাইট খুলেছে কিন্তু নেই */}
        {/* ══════════════════════════════════════════════════════ */}
        {scene === 3 && (
          <div className="w-full flex flex-col items-center animate-in fade-in duration-300 gap-2">
            {/* Phone/browser mockup showing wrong sites */}
            <div className="relative w-full max-w-[280px]">
              {/* Fake browser tabs */}
              <div className="flex gap-1 mb-1">
                {["❌ Google", "❌ Facebook", "❌ Site #3", "❌ Site #4"].map((t, i) => (
                  <div key={i} className="flex-1 text-[7px] bg-rose-950/60 border border-rose-700/40 text-rose-400 rounded-t px-1 py-0.5 truncate font-bold text-center">
                    {t}
                  </div>
                ))}
              </div>
              {/* Browser content */}
              <div className="bg-zinc-900/90 border border-zinc-700/60 rounded-xl p-3 space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className="h-5 flex-1 bg-zinc-800 rounded flex items-center px-2">
                    <span className="text-[8px] text-zinc-500 truncate">google.com → "বাসের ভাড়া মিরপুর?"</span>
                  </div>
                  <Search className="h-3 w-3 text-zinc-500" />
                </div>
                {[
                  { title: "১ বছর আগের পুরনো ডেটা", color: "rose" },
                  { title: "ভুল তথ্য: আপডেট নেই", color: "amber" },
                  { title: "সাইট ডাউন / Error 404", color: "rose" },
                  { title: "পেইড বিজ্ঞাপন, সঠিক নয়", color: "zinc" },
                ].map((r, i) => (
                  <div key={i} className={`flex items-center gap-1.5 p-1.5 rounded-lg bg-${r.color}-950/40 border border-${r.color}-800/30`}>
                    <span className="text-rose-500 font-black text-[10px]">✕</span>
                    <span className={`text-[9px] text-${r.color}-300 font-medium`}>{r.title}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sad person looking at phone */}
            <div className="flex items-center gap-3 mt-1">
              <svg viewBox="0 0 60 70" className="w-12 h-14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="30" cy="14" r="12" fill="#fde047" stroke="#ca8a04" strokeWidth="2"/>
                <path d="M22 10 C22 4, 38 4, 38 10" fill="#1e293b"/>
                <circle cx="26" cy="15" r="2" fill="#1e293b"/>
                <circle cx="34" cy="15" r="2" fill="#1e293b"/>
                <path d="M26 21 Q30 18 34 21" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                {/* Sweat */}
                <ellipse cx="40" cy="14" rx="1.5" ry="2.5" fill="#38bdf8" opacity="0.9"/>
                <rect x="18" y="26" width="24" height="26" rx="8" fill="#dc2626"/>
                <rect x="20" y="52" width="8" height="14" rx="4" fill="#fde047"/>
                <rect x="32" y="52" width="8" height="14" rx="4" fill="#fde047"/>
                {/* Holding phone */}
                <rect x="5" y="32" width="14" height="22" rx="3" fill="#18181b" stroke="#52525b" strokeWidth="1"/>
                <rect x="7" y="34" width="10" height="14" rx="1" fill="#1d4ed8" opacity="0.6"/>
                <path d="M18 36 L22 34" stroke="#fde047" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <div className="space-y-1">
                <div className="text-[10px] bg-rose-950/60 border border-rose-500/30 text-rose-200 rounded-xl px-2 py-1 font-bold">
                  😫 কোনো সঠিক তথ্য নেই!
                </div>
                <div className="text-[10px] bg-amber-950/60 border border-amber-500/30 text-amber-200 rounded-xl px-2 py-1 font-bold">
                  ⏰ অনেক সময় নষ্ট হলো
                </div>
                <div className="text-[10px] bg-zinc-800/60 border border-zinc-600/30 text-zinc-300 rounded-xl px-2 py-1 font-bold">
                  😤 টেনশন বাড়ছেই!
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════ */}
        {/* SCENE 4 — KhujeDekho খুলে মুহূর্তেই সব সমাধান! 🎉     */}
        {/* ══════════════════════════════════════════════════════ */}
        {scene === 4 && (
          <div className="w-full flex flex-col items-center animate-in fade-in duration-300 gap-2">
            {/* Phone showing KhujeDekho */}
            <div className="relative">
              {/* Celebration sparkles */}
              {["✨", "🎉", "⭐", "✨", "🌟"].map((s, i) => (
                <span
                  key={i}
                  className="absolute text-base animate-bounce"
                  style={{
                    top: `${[-20, -18, -22, -15, -25][i]}px`,
                    left: `${[10, 30, 55, 75, 90][i]}%`,
                    animationDelay: `${i * 0.15}s`,
                    animationDuration: "1.2s",
                  }}
                >
                  {s}
                </span>
              ))}

              {/* KhujeDekho "phone screen" */}
              <div className="w-[220px] bg-gradient-to-b from-emerald-950 to-zinc-900 border-2 border-emerald-400/60 rounded-2xl p-2.5 shadow-2xl shadow-emerald-500/20">
                {/* URL bar */}
                <div className="flex items-center gap-1 bg-emerald-950/80 rounded-lg px-2 py-1 mb-2 border border-emerald-700/40">
                  <span className="text-emerald-400 text-[8px]">🔒</span>
                  <span className="text-[8px] text-emerald-300 font-bold">khujedekho.com</span>
                  <span className="ml-auto text-[8px] text-emerald-400 font-black animate-pulse">● LIVE</span>
                </div>

                {/* Results */}
                {[
                  { icon: "🚌", title: "মিরপুর→মতিঝিল বাসভাড়া", value: "৳১৫ (BRTA)", color: "from-sky-600 to-blue-600" },
                  { icon: "🏥", title: "নিকটতম খোলা হাসপাতাল", value: "ঢামেক • ২.১ কিমি", color: "from-rose-600 to-red-600" },
                  { icon: "🛍️", title: "বসুন্ধরা সিটি আজ", value: "খোলা (বৃহস্পতিবার)", color: "from-purple-600 to-violet-600" },
                ].map((r, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 p-1.5 rounded-lg mb-1 bg-zinc-800/60 border border-emerald-800/30 animate-in fade-in"
                    style={{ animationDelay: `${i * 200}ms` }}
                  >
                    <div className={`flex-shrink-0 h-6 w-6 rounded-md bg-gradient-to-br ${r.color} flex items-center justify-center text-[11px]`}>
                      {r.icon}
                    </div>
                    <div>
                      <p className="text-[8px] text-zinc-400 leading-tight">{r.title}</p>
                      <p className="text-[9px] text-emerald-300 font-black leading-tight">{r.value}</p>
                    </div>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 ml-auto flex-shrink-0" />
                  </div>
                ))}
              </div>
            </div>

            {/* Happy character */}
            <div className="flex items-center gap-3 mt-1">
              <svg viewBox="0 0 60 70" className="w-14 h-16 drop-shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="30" cy="14" r="12" fill="#fde047" stroke="#ca8a04" strokeWidth="2"/>
                <path d="M22 10 C22 4, 38 4, 38 10" fill="#1e293b"/>
                {/* Happy eyes — big smile */}
                <path d="M24 14 Q26 12 28 14" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round"/>
                <path d="M32 14 Q34 12 36 14" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round"/>
                {/* Big smile */}
                <path d="M23 20 Q30 27 37 20" stroke="#78350f" strokeWidth="2" strokeLinecap="round" fill="none"/>
                {/* Rosy cheeks */}
                <circle cx="22" cy="18" r="3" fill="#f43f5e" opacity="0.3"/>
                <circle cx="38" cy="18" r="3" fill="#f43f5e" opacity="0.3"/>
                <rect x="18" y="26" width="24" height="26" rx="8" fill="#10b981"/>
                <rect x="20" y="52" width="8" height="14" rx="4" fill="#fde047"/>
                <rect x="32" y="52" width="8" height="14" rx="4" fill="#fde047"/>
                {/* Victory arms up */}
                <path d="M18 32 L8 20" stroke="#fde047" strokeWidth="3" strokeLinecap="round"/>
                <path d="M42 32 L52 20" stroke="#fde047" strokeWidth="3" strokeLinecap="round"/>
                {/* Hands */}
                <circle cx="8" cy="20" r="3" fill="#fde047"/>
                <circle cx="52" cy="20" r="3" fill="#fde047"/>
              </svg>
              <div className="space-y-1">
                <div className="text-[10px] bg-emerald-900/60 border border-emerald-400/40 text-emerald-200 rounded-xl px-2.5 py-1 font-black flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-amber-300" />
                  মুহূর্তেই সব উত্তর পেলেন!
                </div>
                <div className="text-[10px] bg-emerald-950/50 border border-emerald-700/30 text-emerald-300 rounded-xl px-2.5 py-1 font-bold">
                  ✅ ১০০% সঠিক ও লাইভ তথ্য
                </div>
                <div className="text-[10px] bg-teal-950/50 border border-teal-700/30 text-teal-300 rounded-xl px-2.5 py-1 font-bold">
                  🚀 সময় বাঁচল, ঝামেলা নেই!
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom CTA — visible on scene 4 */}
        <div className={`w-full transition-all duration-500 ${scene === 4 ? "opacity-100" : "opacity-0"}`}>
          <div className="flex items-center justify-center gap-2 pt-2 border-t border-emerald-800/40">
            <span className="text-[10px] text-emerald-400 font-black">খুঁজে দেখো</span>
            <span className="text-[9px] text-zinc-500">—</span>
            <span className="text-[10px] text-zinc-400">বাংলাদেশের সব নাগরিক সেবা, এক প্ল্যাটফর্মে</span>
          </div>
        </div>
      </div>
    </div>
  );
}
