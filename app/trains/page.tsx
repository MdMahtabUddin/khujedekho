// app/trains/page.tsx - Bangladesh Railway Live Train Tracker & Station Progress System
"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import {
  BANGLADESH_INTERCITY_TRAINS,
  LiveTrain,
  getTrainLiveState,
  TrainLiveState,
} from "@/lib/trainLiveTracking";
import {
  ArrowLeft,
  Train,
  Clock,
  MapPin,
  Calendar,
  ExternalLink,
  Search,
  RefreshCw,
  Sparkles,
  ChevronRight,
  X,
  Gauge,
  CheckCircle2,
  AlertCircle,
  PhoneCall,
  Ticket,
  SlidersHorizontal,
  Compass,
  Radio,
  Eye,
  Flame,
  Zap,
} from "lucide-react";

export default function TrainsSchedulePage() {
  const { lang } = useLanguage();
  const [search, setSearch] = useState("");
  const [selectedDest, setSelectedDest] = useState("all");
  const [timeFilter, setTimeFilter] = useState<"all" | "morning" | "afternoon" | "night">("all");
  const [zoneFilter, setZoneFilter] = useState<"all" | "eastern" | "western">("all");
  const [sortBy, setSortBy] = useState<"dep_time" | "duration" | "seats">("dep_time");
  const [currentTime, setCurrentTime] = useState<string>("");
  const [autoRefreshSecs, setAutoRefreshSecs] = useState<number>(15);
  const [selectedTrain, setSelectedTrain] = useState<LiveTrain | null>(null);

  // Live Clock & 1-second Refresh
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };

    updateTime();
    const interval = setInterval(() => {
      updateTime();
      setAutoRefreshSecs((prev) => (prev <= 1 ? 15 : prev - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Real-time Next 3 Upcoming Trains Countdown Calculation (Updated Every Second)
  const upcomingTrainsCountdown = useMemo(() => {
    const now = new Date();
    const dhakaNowStr = now.toLocaleTimeString("en-US", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const [h, m, s] = dhakaNowStr.split(":").map(Number);
    const nowSecs = (h || 0) * 3600 + (m || 0) * 60 + (s || 0);

    const dhakaDayStr = now.toLocaleDateString("en-US", { timeZone: "Asia/Dhaka", weekday: "long" });
    const dayNameBnMap: Record<string, string> = {
      Sunday: "রবিবার",
      Monday: "সোমবার",
      Tuesday: "মঙ্গলবার",
      Wednesday: "বুধবার",
      Thursday: "বৃহস্পতিবার",
      Friday: "শুক্রবার",
      Saturday: "শনিবার",
    };
    const todayBn = dayNameBnMap[dhakaDayStr] || "";

    const candidates = BANGLADESH_INTERCITY_TRAINS.map((train) => {
      const [depH, depM] = train.departureTime.split(":").map(Number);
      const depSecs = depH * 3600 + depM * 60;
      let diffSec = depSecs - nowSecs;
      let departsTomorrow = false;

      if (diffSec <= 0) {
        // Already departed today, next run is tomorrow
        diffSec += 24 * 3600;
        departsTomorrow = true;
      }

      const isOffToday = train.offDayBn.includes(todayBn);

      return {
        train,
        diffSec,
        departsTomorrow,
        isOffToday,
        hours: Math.floor(diffSec / 3600),
        mins: Math.floor((diffSec % 3600) / 60),
        secs: diffSec % 60,
      };
    });

    // Sort by diffSec ascending (soonest departure first)
    candidates.sort((a, b) => a.diffSec - b.diffSec);

    // Return the top 3 upcoming trains
    return candidates.slice(0, 3);
  }, [currentTime]);

  const destinations = useMemo(
    () => [
      { id: "all", nameBn: "সব গন্তব্য (৪১টি ট্রেন)", nameEn: "All Routes" },
      { id: "চট্টগ্রাম", nameBn: "চট্টগ্রাম", nameEn: "Chattogram" },
      { id: "কক্সবাজার", nameBn: "কক্সবাজার", nameEn: "Cox's Bazar" },
      { id: "সিলেট", nameBn: "সিলেট", nameEn: "Sylhet" },
      { id: "রাজশাহী", nameBn: "রাজশাহী", nameEn: "Rajshahi" },
      { id: "খুলনা", nameBn: "খুলনা", nameEn: "Khulna" },
      { id: "রংপুর", nameBn: "রংপুর", nameEn: "Rangpur" },
      { id: "পঞ্চগড়", nameBn: "পঞ্চগড়", nameEn: "Panchagarh" },
      { id: "চিলাহাটি", nameBn: "চিলাহাটি (নীলফামারী)", nameEn: "Chilahati" },
      { id: "দেওয়ানগঞ্জ", nameBn: "দেওয়ানগঞ্জ", nameEn: "Dewanganj" },
      { id: "তারাকান্দি", nameBn: "তারাকান্দি", nameEn: "Tarakandi" },
      { id: "ময়মনসিংহ", nameBn: "ময়মনসিংহ/জামালপুর", nameEn: "Mymensingh" },
      { id: "মোহনগঞ্জ", nameBn: "মোহনগঞ্জ (নেত্রকোণা)", nameEn: "Mohanganj" },
      { id: "কিশোরগঞ্জ", nameBn: "কিশোরগঞ্জ", nameEn: "Kishoreganj" },
      { id: "লালমনিরহাট", nameBn: "লালমনিরহাট", nameEn: "Lalmonirhat" },
      { id: "বেনাপোল", nameBn: "বেনাপোল", nameEn: "Benapole" },
      { id: "চাঁদপুর", nameBn: "চাঁদপুর", nameEn: "Chandpur" },
      { id: "পাবনা", nameBn: "পাবনা/ঢালারচর", nameEn: "Pabna" },
    ],
    []
  );

  const filteredTrains = useMemo(() => {
    const list = BANGLADESH_INTERCITY_TRAINS.filter((t) => {
      if (selectedDest !== "all" && !t.destinationBn.includes(selectedDest) && !t.originBn.includes(selectedDest)) {
        return false;
      }

      if (zoneFilter === "eastern" && t.zone !== "পূর্বাঞ্চল") return false;
      if (zoneFilter === "western" && t.zone !== "পশ্চিমাঞ্চল") return false;

      const [h] = t.departureTime.split(":").map(Number);
      if (timeFilter === "morning" && (h < 6 || h >= 12)) return false;
      if (timeFilter === "afternoon" && (h < 12 || h >= 18)) return false;
      if (timeFilter === "night" && (h >= 6 && h < 18)) return false;

      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          t.nameBn.toLowerCase().includes(q) ||
          t.nameEn.toLowerCase().includes(q) ||
          t.destinationBn.toLowerCase().includes(q) ||
          t.destinationEn.toLowerCase().includes(q) ||
          t.originBn.toLowerCase().includes(q) ||
          t.originEn.toLowerCase().includes(q) ||
          t.trainNo.includes(q)
        );
      }
      return true;
    });

    if (sortBy === "duration") {
      return [...list].sort((a, b) => a.totalDurationMin - b.totalDurationMin);
    } else if (sortBy === "seats") {
      return [...list].sort(
        (a, b) =>
          b.ticketAvailability.shovonSeats +
          b.ticketAvailability.snigdhaSeats -
          (a.ticketAvailability.shovonSeats + a.ticketAvailability.snigdhaSeats)
      );
    } else {
      // dep_time
      return [...list].sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    }
  }, [selectedDest, zoneFilter, timeFilter, search, sortBy]);

  const selectedTrainLive = selectedTrain ? getTrainLiveState(selectedTrain) : null;

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 dark:bg-zinc-950 font-sans">
      {/* Top Header */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 shadow-2xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{lang === "bn" ? "খুঁজে দেখো হোমে ফিরুন" : "Back to Home"}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Live Clock Badge */}
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-950/80 px-3.5 py-1 text-xs font-bold text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                <span>
                  {lang === "bn"
                    ? `বাংলাদেশ রেলওয়ে সময়: ${currentTime || "লাইভ"} (BST)`
                    : `Railway BST Clock: ${currentTime || "LIVE"}`}
                </span>
              </div>

              {/* Auto Refresh */}
              <div className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 px-3 py-1 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                <Clock className="h-3 w-3 text-emerald-600" />
                <span>
                  {lang === "bn"
                    ? `স্বয়ংক্রিয় আপডেট: ${autoRefreshSecs}s`
                    : `Auto Sync: ${autoRefreshSecs}s`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Banner with Railway Motion Visualizer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
        <div className="rounded-3xl bg-gradient-to-br from-emerald-950 via-teal-950 to-slate-950 text-white p-6 sm:p-10 shadow-2xl relative overflow-hidden border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-500">
          {/* Animated Traveling Border Beam */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 via-teal-300 to-transparent animate-beam-shimmer pointer-events-none" />

          <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none animate-aurora-glow" />
          <div className="absolute bottom-0 right-10 w-80 h-80 bg-teal-500/15 rounded-full blur-3xl pointer-events-none animate-pulse-subtle" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-3.5 py-1 text-xs font-black text-emerald-300 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="font-mono tracking-wider animate-pulse">LIVE</span>
                <span>
                  {lang === "bn"
                    ? "• বাংলাদেশ রেলওয়ে লাইভ ট্র্যাকার ও টিকিট প্রাপ্যতা"
                    : "• Bangladesh Railway Live Track & Seat Availability"}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                {lang === "bn" ? (
                  <>
                    দেশের সকল আন্তঃনগর ট্রেন <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">
                      লাইভ অবস্থান ও টিকিট বুকিং প্রাপ্যতা
                    </span>
                  </>
                ) : (
                  <>
                    Bangladesh Intercity Trains <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">
                      Live Running Status & Ticket Availability
                    </span>
                  </>
                )}
              </h1>

              <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                {lang === "bn"
                  ? "সোনার বাংলা, সুবর্ণ, কক্সবাজার, পারাবত, পদ্মা, সিল্কসিটি, সুন্দরবন ও বেনাপোল এক্সপ্রেসসহ দেশের প্রতিটি রুটের রিয়েল-টাইম ট্রেন ট্র্যাকিং, স্টপেজ সময়সূচি, ট্রেনের গতি এবং অফিশিয়াল ই-টিকিট কাউন্টারের সরাসরি তথ্য।"
                  : "Live position, station timeline, running speed, coach fare matrix, and Bangladesh Railway e-ticket availability for all major intercity routes connecting Dhaka, Chattogram, Cox's Bazar, Sylhet, Rajshahi, Khulna and Northern Bengal."}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-bold text-emerald-200">
                <span className="bg-white/10 px-3 py-1 rounded-full border border-white/10 backdrop-blur-xs">
                  {lang === "bn" ? "✓ রিয়েল-টাইম স্টেশন প্রগ্রেস" : "✓ Real-time Station Progress"}
                </span>
                <span className="bg-white/10 px-3 py-1 rounded-full border border-white/10 backdrop-blur-xs">
                  {lang === "bn" ? "✓ অনলাইন টিকিট আসন সংখ্যা" : "✓ Online Seat Availability"}
                </span>
                <a
                  href="https://eticket.railway.gov.bd"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-zinc-950 px-4 py-1.5 rounded-full font-black text-xs transition-all shadow-md ml-auto sm:ml-0"
                >
                  <Ticket className="h-3.5 w-3.5" />
                  <span>
                    {lang === "bn"
                      ? "রেলওয়ে ই-টিকিট পোর্টাল →"
                      : "Official E-Ticket Portal →"}
                  </span>
                </a>
              </div>
            </div>

            {/* Railway Track Motion Graphic */}
            <div className="hidden lg:flex flex-col items-center justify-center p-6 rounded-3xl bg-slate-900/80 border border-emerald-500/30 backdrop-blur-md w-72 shrink-0 space-y-3">
              <div className="flex items-center justify-between w-full text-xs font-bold text-emerald-300">
                <span>{lang === "bn" ? "সক্রিয় ট্রেন রুট" : "Active Routes"}</span>
                <span className="font-mono bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-300">
                  {BANGLADESH_INTERCITY_TRAINS.length} Trains
                </span>
              </div>

              {/* Animated Track Line */}
              <div className="relative w-full h-12 flex items-center justify-center">
                <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500 rounded-full" />
                <div className="absolute animate-plane-pulse flex items-center justify-center">
                  <div className="p-2 rounded-xl bg-emerald-600 text-white shadow-lg border border-emerald-300">
                    <Train className="h-5 w-5" />
                  </div>
                </div>
              </div>

              <div className="text-center text-[11px] text-zinc-300">
                <span className="font-bold text-white">
                  {lang === "bn" ? "পূর্বাঞ্চল ও পশ্চিমাঞ্চল" : "Eastern & Western Zones"}
                </span>
                <p className="text-[10px] text-zinc-400 mt-0.5">
                  {lang === "bn" ? "মিটারগেজ ও ব্রডগেজ নেটওয়ার্ক" : "Meter Gauge & Broad Gauge Lines"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 🔴 LIVE COUNTDOWN: NEXT 3 UPCOMING TRAINS (এখন থেকে পরবর্তী ৩টি ট্রেন)     */}
      {/* ========================================================================= */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
        <div className="rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-900 to-emerald-950 text-white p-5 sm:p-7 border border-emerald-500/30 hover:border-emerald-500/50 shadow-xl space-y-4 relative overflow-hidden transition-all duration-500">
          {/* Animated Traveling Border Beam */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-rose-500 via-amber-400 to-transparent animate-beam-shimmer pointer-events-none" />

          {/* Subtle Glow Background Accent */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none animate-aurora-glow" />
          <div className="absolute bottom-0 left-10 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-subtle" />

          {/* Countdown Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-3">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500" />
              </span>
              <div>
                <h2 className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-2">
                  <span>পরবর্তী ৩টি আসন্ন ট্রেনের লাইভ কাউন্টডাউন</span>
                  <span className="text-[10px] bg-rose-600/90 text-white px-2 py-0.5 rounded-full font-mono uppercase tracking-wider font-bold">
                    LIVE
                  </span>
                </h2>
                <p className="text-xs text-zinc-400 mt-0.5">
                  বাংলাদেশ রেলওয়ে বর্তমান সময় ({currentTime || "লাইভ"}) অনুযায়ী পরবর্তী ৩টি ট্রেনের ছাড়ার সঠিক সময়ের লাইভ টাইমার
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 font-mono px-3 py-1 rounded-full font-bold flex items-center gap-1.5">
                <Radio className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
                <span>প্রতি সেকেন্ডে রিয়েল-টাইম রিফ্রেশ</span>
              </span>
            </div>
          </div>

          {/* The 3 Upcoming Train Live Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {upcomingTrainsCountdown.map(({ train, diffSec, departsTomorrow, isOffToday, hours, mins, secs }, idx) => (
              <div
                key={train.id}
                className="rounded-2xl bg-zinc-950/70 border border-zinc-800 hover:border-emerald-500/60 transition-all p-4.5 space-y-3.5 relative overflow-hidden group shadow-lg flex flex-col justify-between"
              >
                {/* Top Train Meta */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[11px] font-black">
                      <Flame className="h-3 w-3 text-amber-400" />
                      <span>আসন্ন ট্রেন #{toBnDigit(idx + 1)}</span>
                    </span>

                    <span className="text-[11px] font-mono font-bold text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded-lg border border-amber-400/20">
                      {departsTomorrow ? "আগামীকাল " : "আজ "}
                      {train.departureTimeFormatted}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-black text-white group-hover:text-emerald-300 transition-colors">
                      {train.nameBn}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-mono mt-0.5">
                      <span>নং {train.trainNo}</span>
                      <span>•</span>
                      <span>{train.typeBn}</span>
                      <span>•</span>
                      <span className="text-emerald-400">{train.zone}</span>
                    </div>
                  </div>

                  {/* Route Corridor */}
                  <div className="flex items-center justify-between text-xs font-bold pt-1 text-zinc-200">
                    <span className="truncate max-w-[110px] text-zinc-300">{train.originBn}</span>
                    <span className="text-emerald-400 px-1 font-mono">➔</span>
                    <span className="truncate max-w-[120px] text-emerald-300 text-right">{train.destinationBn}</span>
                  </div>
                </div>

                {/* Digital Countdown Clock Box */}
                <div className="p-3 rounded-xl bg-zinc-900/90 border border-emerald-500/30 space-y-1.5 text-center">
                  <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-black block">
                    {departsTomorrow ? "ছাড়তে বাকি (আগামীকাল যাত্রা)" : "ছাড়ার সময় বাকি:"}
                  </span>

                  <div className="grid grid-cols-3 gap-1.5 font-mono">
                    <div className="p-1.5 rounded-lg bg-zinc-950 border border-zinc-800">
                      <span className="text-lg font-black text-white block">
                        {toBnDigit(String(hours).padStart(2, "0"))}
                      </span>
                      <span className="text-[9px] text-zinc-400 uppercase">ঘণ্টা</span>
                    </div>
                    <div className="p-1.5 rounded-lg bg-zinc-950 border border-zinc-800">
                      <span className="text-lg font-black text-emerald-400 block">
                        {toBnDigit(String(mins).padStart(2, "0"))}
                      </span>
                      <span className="text-[9px] text-zinc-400 uppercase">মিনিট</span>
                    </div>
                    <div className="p-1.5 rounded-lg bg-zinc-950 border border-zinc-800">
                      <span className="text-lg font-black text-amber-400 block animate-pulse">
                        {toBnDigit(String(secs).padStart(2, "0"))}
                      </span>
                      <span className="text-[9px] text-zinc-400 uppercase">সেকেন্ড</span>
                    </div>
                  </div>

                  {isOffToday && (
                    <span className="text-[10px] text-amber-300 block font-bold pt-0.5">
                      ⚠️ আজ সাপ্তাহিক বন্ধ (পরবর্তী শিডিউল দেখানো হচ্ছে)
                    </span>
                  )}
                </div>

                {/* Seat Preview & Booking Links */}
                <div className="space-y-2 pt-1 border-t border-zinc-800 text-xs">
                  <div className="flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                    <span>শোভন: <strong className="text-emerald-300 font-bold">{toBnDigit(train.ticketAvailability.shovonSeats)}</strong></span>
                    <span>স্নিগ্ধা: <strong className="text-sky-300 font-bold">{toBnDigit(train.ticketAvailability.snigdhaSeats)}</strong></span>
                    <span>এসি: <strong className="text-purple-300 font-bold">{toBnDigit(train.ticketAvailability.acSeats)}</strong></span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => setSelectedTrain(train)}
                      className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold transition-colors cursor-pointer text-center"
                    >
                      স্টপেজ দেখুন
                    </button>
                    <a
                      href={train.ticketAvailability.bookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black transition-colors text-center shadow-xs"
                    >
                      ই-টিকিট বুকিং →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Control & Search Bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        <div className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
          {/* Destination Quick Filters */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
              <span className="text-[11px] font-bold text-zinc-400 shrink-0 uppercase tracking-wider flex items-center gap-1">
                <SlidersHorizontal className="h-3 w-3" />
                <span>{lang === "bn" ? "গন্তব্য অনুযায়ী:" : "Destinations:"}</span>
              </span>

              {destinations.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setSelectedDest(d.id)}
                  className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all border ${
                    selectedDest === d.id
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border-zinc-200 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  {lang === "bn" ? d.nameBn : d.nameEn}
                </button>
              ))}
            </div>
          </div>

          {/* Time of Day, Zone & Sort Filters */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-100 dark:border-zinc-800 text-xs">
            {/* Time of Day Tabs */}
            <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800/80 p-1 rounded-2xl border border-zinc-200 dark:border-zinc-700 shrink-0">
              <button
                type="button"
                onClick={() => setTimeFilter("all")}
                className={`px-3 py-1 rounded-xl font-bold transition-all ${
                  timeFilter === "all"
                    ? "bg-white dark:bg-zinc-900 text-emerald-600 shadow-2xs"
                    : "text-zinc-600 dark:text-zinc-400"
                }`}
              >
                সব সময়
              </button>
              <button
                type="button"
                onClick={() => setTimeFilter("morning")}
                className={`px-3 py-1 rounded-xl font-bold transition-all ${
                  timeFilter === "morning"
                    ? "bg-white dark:bg-zinc-900 text-amber-600 shadow-2xs"
                    : "text-zinc-600 dark:text-zinc-400"
                }`}
              >
                🌅 সকাল (০৬-১২)
              </button>
              <button
                type="button"
                onClick={() => setTimeFilter("afternoon")}
                className={`px-3 py-1 rounded-xl font-bold transition-all ${
                  timeFilter === "afternoon"
                    ? "bg-white dark:bg-zinc-900 text-sky-600 shadow-2xs"
                    : "text-zinc-600 dark:text-zinc-400"
                }`}
              >
                ☀️ দুপুর (১২-১৮)
              </button>
              <button
                type="button"
                onClick={() => setTimeFilter("night")}
                className={`px-3 py-1 rounded-xl font-bold transition-all ${
                  timeFilter === "night"
                    ? "bg-white dark:bg-zinc-900 text-purple-600 shadow-2xs"
                    : "text-zinc-600 dark:text-zinc-400"
                }`}
              >
                🌙 রাত (১৮-০৬)
              </button>
            </div>

            {/* Zone Filter */}
            <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800/80 p-1 rounded-2xl border border-zinc-200 dark:border-zinc-700 shrink-0">
              <button
                type="button"
                onClick={() => setZoneFilter("all")}
                className={`px-3 py-1 rounded-xl font-bold transition-all ${
                  zoneFilter === "all"
                    ? "bg-white dark:bg-zinc-900 text-emerald-600 shadow-2xs"
                    : "text-zinc-600 dark:text-zinc-400"
                }`}
              >
                সব জোন
              </button>
              <button
                type="button"
                onClick={() => setZoneFilter("eastern")}
                className={`px-3 py-1 rounded-xl font-bold transition-all ${
                  zoneFilter === "eastern"
                    ? "bg-white dark:bg-zinc-900 text-emerald-600 shadow-2xs"
                    : "text-zinc-600 dark:text-zinc-400"
                }`}
              >
                পূর্বাঞ্চল
              </button>
              <button
                type="button"
                onClick={() => setZoneFilter("western")}
                className={`px-3 py-1 rounded-xl font-bold transition-all ${
                  zoneFilter === "western"
                    ? "bg-white dark:bg-zinc-900 text-emerald-600 shadow-2xs"
                    : "text-zinc-600 dark:text-zinc-400"
                }`}
              >
                পশ্চিমাঞ্চল
              </button>
            </div>

            {/* Sort Filter */}
            <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800/80 p-1 rounded-2xl border border-zinc-200 dark:border-zinc-700 shrink-0">
              <span className="text-[10px] text-zinc-400 px-1 font-bold">সাজান:</span>
              <button
                type="button"
                onClick={() => setSortBy("dep_time")}
                className={`px-2.5 py-1 rounded-xl font-bold transition-all ${
                  sortBy === "dep_time"
                    ? "bg-white dark:bg-zinc-900 text-emerald-600 shadow-2xs"
                    : "text-zinc-600 dark:text-zinc-400"
                }`}
              >
                ⏰ সময়সূচি
              </button>
              <button
                type="button"
                onClick={() => setSortBy("duration")}
                className={`px-2.5 py-1 rounded-xl font-bold transition-all ${
                  sortBy === "duration"
                    ? "bg-white dark:bg-zinc-900 text-emerald-600 shadow-2xs"
                    : "text-zinc-600 dark:text-zinc-400"
                }`}
              >
                ⚡ দ্রুততম
              </button>
              <button
                type="button"
                onClick={() => setSortBy("seats")}
                className={`px-2.5 py-1 rounded-xl font-bold transition-all ${
                  sortBy === "seats"
                    ? "bg-white dark:bg-zinc-900 text-emerald-600 shadow-2xs"
                    : "text-zinc-600 dark:text-zinc-400"
                }`}
              >
                🎫 আসন প্রাপ্যতা
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                lang === "bn"
                  ? "ট্রেনের নাম, ট্রেন নম্বর বা গন্তব্য খুঁজুন... (যেমন: সোনার বাংলা, ৭৮৭, চট্টগ্রাম, কক্সবাজার, পদ্মা)"
                  : "Search train name, number or destination... (e.g. Sonar Bangla, 787, Chattogram, Cox's Bazar)"
              }
              className="w-full rounded-2xl border border-zinc-200 pl-10 pr-10 py-3 text-xs sm:text-sm bg-zinc-50 dark:bg-zinc-800/80 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Train Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTrains.map((train) => {
            const live = getTrainLiveState(train);
            const isSelected = selectedTrain?.id === train.id;

            return (
              <div
                key={train.id}
                className={`rounded-3xl border transition-all p-5 shadow-xs hover:shadow-lg flex flex-col justify-between space-y-4 relative overflow-hidden group bg-white dark:bg-zinc-900 ${
                  isSelected
                    ? "border-emerald-500 ring-2 ring-emerald-500/20"
                    : "border-zinc-200/90 dark:border-zinc-800"
                }`}
              >
                {/* Top Header: Train Name & Number */}
                <div className="flex items-start justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2.5 rounded-2xl bg-emerald-600 text-white shadow-xs">
                      <Train className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100">
                        {lang === "bn" ? train.nameBn : train.nameEn}
                      </h3>
                      <div className="flex items-center gap-2 text-[11px] text-zinc-400 font-mono">
                        <span>
                          {lang === "bn" ? "ট্রেন নং" : "Train No"}: {train.trainNo}
                        </span>
                        <span>•</span>
                        <span>{lang === "bn" ? train.typeBn : train.typeEn}</span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${live.statusBadgeColor}`}
                  >
                    {live.status === "EN_ROUTE" && (
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                    )}
                    <span>{lang === "bn" ? live.statusBadgeBn : live.statusBadgeEn}</span>
                  </span>
                </div>

                {/* Route Visualizer */}
                <div className="space-y-3 py-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-zinc-400 uppercase font-bold block">
                        {lang === "bn" ? "প্রস্থান" : "Departure"}
                      </span>
                      <p className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                        {lang === "bn" ? train.originBn : train.originEn}
                      </p>
                      <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        {train.departureTime}
                      </span>
                    </div>

                    {/* Animated Trail */}
                    <div className="flex-1 mx-3 flex flex-col items-center">
                      <span className="text-[10px] font-bold text-zinc-400 font-mono mb-1">
                        {Math.floor(train.totalDurationMin / 60)}h {train.totalDurationMin % 60}m
                      </span>
                      <div className="relative w-full flex items-center justify-center">
                        <div className="h-1 w-full bg-zinc-200 dark:bg-zinc-700 rounded-full" />
                        <div
                          style={{ width: `${live.progressPercent}%` }}
                          className="absolute left-0 h-1 bg-emerald-500 rounded-full transition-all duration-500"
                        />
                        <div className="absolute animate-plane-pulse">
                          <Train className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        </div>
                      </div>
                      <span className="text-[9px] text-zinc-400 mt-1">
                        {lang === "bn" ? train.routeType : train.routeTypeEn}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-zinc-400 uppercase font-bold block">
                        {lang === "bn" ? "গন্তব্য" : "Arrival"}
                      </span>
                      <p className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                        {lang === "bn" ? train.destinationBn : train.destinationEn}
                      </p>
                      <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        {train.arrivalTime}
                      </span>
                    </div>
                  </div>

                  {/* Live Segment / Current Station Alert */}
                  <div className="p-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-100 dark:border-zinc-800 text-xs flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Radio className="h-3 w-3 text-emerald-600 animate-pulse shrink-0" />
                      <span className="text-zinc-700 dark:text-zinc-300 font-semibold truncate max-w-[200px]">
                        {lang === "bn" ? live.currentSegmentBn : live.currentSegmentEn}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-zinc-400 shrink-0">
                      {live.currentSpeedKmH} km/h
                    </span>
                  </div>
                </div>

                {/* Ticket Availability Section (NEW FEATURE) */}
                <div className="rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-850 p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-600 dark:text-zinc-300 flex items-center gap-1">
                      <Ticket className="h-3.5 w-3.5 text-amber-500" />
                      <span>{lang === "bn" ? "টিকিট প্রাপ্যতা:" : "Ticket Availability:"}</span>
                    </span>

                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-black border ${train.ticketAvailability.badgeColor}`}
                    >
                      {lang === "bn"
                        ? train.ticketAvailability.statusBn
                        : train.ticketAvailability.statusEn}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-1 text-center text-[10px] font-bold">
                    <div className="p-1.5 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200/60 dark:border-zinc-700">
                      <span className="text-zinc-400 block">{lang === "bn" ? "শোভন চেয়ার" : "Shovon"}</span>
                      <span className="text-emerald-600 font-mono font-black text-xs">
                        {train.ticketAvailability.shovonSeats} {lang === "bn" ? "সিট" : "Seats"}
                      </span>
                    </div>
                    <div className="p-1.5 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200/60 dark:border-zinc-700">
                      <span className="text-zinc-400 block">{lang === "bn" ? "স্নিগ্ধা" : "Snigdha"}</span>
                      <span className="text-sky-600 font-mono font-black text-xs">
                        {train.ticketAvailability.snigdhaSeats} {lang === "bn" ? "সিট" : "Seats"}
                      </span>
                    </div>
                    <div className="p-1.5 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200/60 dark:border-zinc-700">
                      <span className="text-zinc-400 block">{lang === "bn" ? "এসি সিট" : "AC Seat"}</span>
                      <span className="text-purple-600 font-mono font-black text-xs">
                        {train.ticketAvailability.acSeats} {lang === "bn" ? "সিট" : "Seats"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Buttons */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => setSelectedTrain(train)}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 py-2.5 text-xs font-black transition-colors"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>{lang === "bn" ? "স্টপেজ ও বিস্তারিত" : "Route Details"}</span>
                  </button>

                  <a
                    href={train.ticketAvailability.bookingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white py-2.5 text-xs font-black shadow-2xs transition-colors"
                  >
                    <span>{lang === "bn" ? "ই-টিকিট কাটুন" : "Book Ticket"}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* INTERACTIVE TRAIN ROUTE & STOPPAGES DETAILS MODAL */}
      {/* ========================================================================= */}
      {selectedTrain && selectedTrainLive && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fade-in">
          <div className="relative w-full max-w-3xl rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden my-6">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-950 text-white p-5 sm:p-6 relative">
              <button
                onClick={() => setSelectedTrain(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
                title={lang === "bn" ? "বন্ধ করুন" : "Close"}
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pr-10">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-emerald-600 text-white shadow-md">
                    <Train className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black">
                      {lang === "bn" ? selectedTrain.nameBn : selectedTrain.nameEn}
                    </h3>
                    <p className="text-xs text-emerald-200/80">
                      {lang === "bn" ? "ট্রেন নম্বর" : "Train No"}: {selectedTrain.trainNo} •{" "}
                      {lang === "bn" ? selectedTrain.zone : selectedTrain.zoneEn} •{" "}
                      {lang === "bn" ? `সাপ্তাহিক বন্ধ: ${selectedTrain.offDayBn}` : `Off Day: ${selectedTrain.offDayEn}`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-black ${selectedTrainLive.statusBadgeColor}`}
                  >
                    <span>
                      {lang === "bn"
                        ? selectedTrainLive.statusBadgeBn
                        : selectedTrainLive.statusBadgeEn}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Content Body */}
            <div className="p-5 sm:p-6 space-y-6 max-h-[75vh] overflow-y-auto">
              {/* Telemetry Dashboard */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700">
                  <span className="text-[10px] font-bold text-zinc-400 block">
                    {lang === "bn" ? "বর্তমান সেকশন:" : "Current Location:"}
                  </span>
                  <span className="font-black text-zinc-900 dark:text-zinc-100 text-xs block mt-0.5">
                    {lang === "bn" ? selectedTrainLive.currentStationNameBn : selectedTrainLive.currentStationNameEn}
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700">
                  <span className="text-[10px] font-bold text-zinc-400 block">
                    {lang === "bn" ? "পরবর্তী স্টপ:" : "Next Stoppage:"}
                  </span>
                  <span className="font-black text-emerald-600 text-xs block mt-0.5">
                    {lang === "bn" ? selectedTrainLive.nextStationNameBn : selectedTrainLive.nextStationNameEn}
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700">
                  <span className="text-[10px] font-bold text-zinc-400 block">
                    {lang === "bn" ? "চলমান গতি:" : "Current Speed:"}
                  </span>
                  <span className="font-black text-sky-600 font-mono text-sm block mt-0.5">
                    {selectedTrainLive.currentSpeedKmH} km/h
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700">
                  <span className="text-[10px] font-bold text-zinc-400 block">
                    {lang === "bn" ? "বিলম্ব অবস্থা:" : "Schedule Status:"}
                  </span>
                  <span className="font-black text-amber-600 text-xs block mt-0.5">
                    {lang === "bn" ? selectedTrainLive.delayTextBn : selectedTrainLive.delayTextEn}
                  </span>
                </div>
              </div>

              {/* Station Progression Timeline */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-zinc-500 tracking-wider">
                  {lang === "bn"
                    ? "রুট ম্যাপ ও স্টপেজ সময়সূচি (Stoppages Timeline):"
                    : "Route Stoppages & Timings:"}
                </h4>

                <div className="relative pl-6 space-y-4 border-l-2 border-emerald-500/30 ml-3">
                  {selectedTrain.stations.map((station, idx) => {
                    const isPassed = selectedTrainLive.passedStationIndices.includes(idx);
                    const isCurrent = selectedTrainLive.currentStationIndex === idx;

                    return (
                      <div key={station.stationCode} className="relative group">
                        {/* Dot indicator */}
                        <div
                          className={`absolute -left-[31px] top-1 h-4 w-4 rounded-full border-2 transition-all ${
                            isCurrent
                              ? "bg-emerald-500 border-white ring-4 ring-emerald-500/30 animate-pulse"
                              : isPassed
                              ? "bg-emerald-600 border-white"
                              : "bg-white border-zinc-300 dark:bg-zinc-800 dark:border-zinc-600"
                          }`}
                        />

                        <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 flex items-center justify-between text-xs">
                          <div>
                            <div className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                              <span>{lang === "bn" ? station.stationNameBn : station.stationNameEn}</span>
                              <span className="text-[10px] font-mono text-zinc-400">
                                ({station.stationCode})
                              </span>
                              {isCurrent && (
                                <span className="bg-emerald-100 text-emerald-800 text-[9px] px-2 py-0.2 rounded font-black">
                                  {lang === "bn" ? "বর্তমান অবস্থান" : "Current Location"}
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-zinc-500">
                              {lang === "bn" ? "প্ল্যাটফর্ম" : "Platform"}: {station.platform} •{" "}
                              {station.distanceKm} km
                            </span>
                          </div>

                          <div className="text-right font-mono">
                            <span className="text-zinc-400 block text-[10px]">
                              {lang === "bn" ? "আগমন / প্রস্থান" : "Arr / Dep"}
                            </span>
                            <span className="font-bold text-zinc-800 dark:text-zinc-200">
                              {station.scheduledArrival} - {station.scheduledDeparture}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Coach Classes & Ticket Fare Matrix */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/80 dark:bg-zinc-800/50 p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-700 pb-2">
                  <span className="text-xs font-black uppercase text-zinc-700 dark:text-zinc-200">
                    {lang === "bn" ? "ভাড়া তালিকা ও আসন ব্যবস্থা" : "Ticket Fares & Seating Classes"}
                  </span>
                  <span className="text-xs text-amber-600 font-bold">
                    {lang === "bn" ? "ভ্যাট ও সার্ভিস চার্জ অন্তর্ভুক্ত" : "VAT & Taxes Included"}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700">
                    <span className="text-zinc-400 font-semibold block">
                      {lang === "bn" ? "শোভন চেয়ার" : "Shovon Chair"}
                    </span>
                    <span className="text-base font-black font-mono text-zinc-900 dark:text-zinc-100 mt-1 block">
                      ৳ {selectedTrain.fare.shovonChair}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700">
                    <span className="text-zinc-400 font-semibold block">
                      {lang === "bn" ? "স্নিগ্ধা (এসি চেয়ার)" : "Snigdha (AC Chair)"}
                    </span>
                    <span className="text-base font-black font-mono text-zinc-900 dark:text-zinc-100 mt-1 block">
                      ৳ {selectedTrain.fare.snigdha}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700">
                    <span className="text-zinc-400 font-semibold block">
                      {lang === "bn" ? "এসি সিট" : "AC Seat"}
                    </span>
                    <span className="text-base font-black font-mono text-zinc-900 dark:text-zinc-100 mt-1 block">
                      ৳ {selectedTrain.fare.acSeat}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700">
                    <span className="text-zinc-400 font-semibold block">
                      {lang === "bn" ? "এসি বার্থ (কেবিন)" : "AC Berth (Cabin)"}
                    </span>
                    <span className="text-base font-black font-mono text-zinc-900 dark:text-zinc-100 mt-1 block">
                      ৳ {selectedTrain.fare.acBerth || "--"}
                    </span>
                  </div>
                </div>

                {/* Direct Booking CTA */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-zinc-200 dark:border-zinc-700">
                  <div className="text-xs text-zinc-500">
                    {lang === "bn"
                      ? selectedTrain.ticketAvailability.noticeBn
                      : selectedTrain.ticketAvailability.noticeEn}
                  </div>

                  <a
                    href={selectedTrain.ticketAvailability.bookingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 text-xs font-black shadow-md transition-all self-end sm:self-auto"
                  >
                    <Ticket className="h-4 w-4" />
                    <span>
                      {lang === "bn" ? "রেলওয়ে অফিশিয়াল ই-টিকিট বুকিং" : "Book via Bangladesh Railway"}
                    </span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-zinc-100 dark:border-zinc-800 p-4 bg-zinc-50 dark:bg-zinc-850 flex items-center justify-between">
              <span className="text-[11px] text-zinc-400">
                {lang === "bn"
                  ? "উৎস: বাংলাদেশ রেলওয়ে সেন্ট্রাল টাইমটেবিল ও ই-টিকিটিং পোর্টাল"
                  : "Source: Bangladesh Railway Central Timetable & E-Ticketing"}
              </span>
              <button
                onClick={() => setSelectedTrain(null)}
                className="px-4 py-1.5 rounded-xl bg-zinc-200 dark:bg-zinc-700 hover:bg-zinc-300 text-xs font-bold text-zinc-800 dark:text-zinc-200 transition-colors"
              >
                {lang === "bn" ? "বন্ধ করুন" : "Close"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
