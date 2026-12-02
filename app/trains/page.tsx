// app/trains/page.tsx - Clean Modern International Standard Bangladesh Railway Live Hub
"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import {
  BANGLADESH_INTERCITY_TRAINS,
  LiveTrain,
  getTrainLiveState,
} from "@/lib/trainLiveTracking";
import {
  Train,
  Clock,
  ExternalLink,
  Search,
  X,
  Ticket,
  SlidersHorizontal,
  ArrowUpRight,
  ChevronRight,
  MapPin,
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

  // Next 3 upcoming trains countdown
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

    candidates.sort((a, b) => a.diffSec - b.diffSec);
    return candidates.slice(0, 3);
  }, [currentTime]);

  const destinations = useMemo(
    () => [
      { id: "all", nameBn: `সব গন্তব্য (${toBnDigit(BANGLADESH_INTERCITY_TRAINS.length)})`, nameEn: `All (${BANGLADESH_INTERCITY_TRAINS.length})` },
      { id: "চট্টগ্রাম", nameBn: "চট্টগ্রাম", nameEn: "Chattogram" },
      { id: "কক্সবাজার", nameBn: "কক্সবাজার", nameEn: "Cox's Bazar" },
      { id: "সিলেট", nameBn: "সিলেট", nameEn: "Sylhet" },
      { id: "রাজশাহী", nameBn: "রাজশাহী", nameEn: "Rajshahi" },
      { id: "খুলনা", nameBn: "খুলনা", nameEn: "Khulna" },
      { id: "রংপুর", nameBn: "রংপুর", nameEn: "Rangpur" },
      { id: "পঞ্চগড়", nameBn: "পঞ্চগড়", nameEn: "Panchagarh" },
      { id: "চিলাহাটি", nameBn: "চিলাহাটি", nameEn: "Chilahati" },
      { id: "দেওয়ানগঞ্জ", nameBn: "দেওয়ানগঞ্জ", nameEn: "Dewanganj" },
      { id: "ময়মনসিংহ", nameBn: "ময়মনসিংহ", nameEn: "Mymensingh" },
      { id: "কিশোরগঞ্জ", nameBn: "কিশোরগঞ্জ", nameEn: "Kishoreganj" },
      { id: "লালমনিরহাট", nameBn: "লালমনিরহাট", nameEn: "Lalmonirhat" },
      { id: "বেনাপোল", nameBn: "বেনাপোল", nameEn: "Benapole" },
      { id: "চাঁদপুর", nameBn: "চাঁদপুর", nameEn: "Chandpur" },
      { id: "পাবনা", nameBn: "পাবনা", nameEn: "Pabna" },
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
      if (timeFilter === "night" && h >= 6 && h < 18) return false;

      if (search.trim()) {
        const q = search.toLowerCase();
        const match =
          t.nameBn.toLowerCase().includes(q) ||
          t.nameEn.toLowerCase().includes(q) ||
          t.trainNo.toLowerCase().includes(q) ||
          t.destinationBn.toLowerCase().includes(q) ||
          t.destinationEn.toLowerCase().includes(q) ||
          t.originBn.toLowerCase().includes(q) ||
          t.stations.some((s) => s.stationNameBn.toLowerCase().includes(q) || s.stationNameEn.toLowerCase().includes(q));
        if (!match) return false;
      }
      return true;
    });

    if (sortBy === "duration") {
      return [...list].sort((a, b) => a.totalDurationMin - b.totalDurationMin);
    } else if (sortBy === "seats") {
      return [...list].sort(
        (a, b) =>
          b.ticketAvailability.shovonSeats + b.ticketAvailability.snigdhaSeats -
          (a.ticketAvailability.shovonSeats + a.ticketAvailability.snigdhaSeats)
      );
    }
    return [...list].sort((a, b) => a.departureTime.localeCompare(b.departureTime));
  }, [selectedDest, zoneFilter, timeFilter, search, sortBy]);

  const selectedTrainLive = selectedTrain ? getTrainLiveState(selectedTrain) : null;

  return (
    <div className="min-h-screen bg-zinc-50/70 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 pb-20">
      {/* ===================================================================== */}
      {/* 1. CLEAN INTERNATIONAL HEADER                                         */}
      {/* ===================================================================== */}
      <header className="border-b border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 sm:py-6 space-y-4">
          <div className="flex items-center justify-between gap-3 text-xs">
            <nav className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
              <Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                {lang === "bn" ? "হোম" : "Home"}
              </Link>
              <span>/</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-medium">
                {lang === "bn" ? "বাংলাদেশ রেলওয়ে" : "Bangladesh Railway"}
              </span>
            </nav>

            <Link
              href="/buses"
              className="inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white font-medium transition-colors"
            >
              <span>{lang === "bn" ? "ঢাকা ও আন্তঃজেলা বাস" : "Dhaka & Intercity Buses"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  {lang === "bn"
                    ? "বাংলাদেশ রেলওয়ে আন্তঃনগর ট্রেন সময়সূচি"
                    : "Bangladesh Railway Intercity Schedule"}
                </h1>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>{lang === "bn" ? `লাইভ ${currentTime || "BST"}` : `Live ${currentTime || "BST"}`}</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-2xl">
                {lang === "bn"
                  ? `${toBnDigit(BANGLADESH_INTERCITY_TRAINS.length)}টি আন্তঃনগর ট্রেনের লাইভ অবস্থান, স্টপেজ সময়সূচি, ভাড়া ও আসন প্রাপ্যতা।`
                  : `Live status, route stoppages, ticket fares, and seat availability for ${BANGLADESH_INTERCITY_TRAINS.length} intercity trains.`}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-start md:self-auto">
              <span className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 text-xs text-zinc-600 dark:text-zinc-300 tabular-nums">
                <Clock className="h-3.5 w-3.5 text-zinc-400" />
                <span>{autoRefreshSecs}s</span>
              </span>

              <a
                href="https://eticket.railway.gov.bd"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 text-xs font-semibold transition-colors"
              >
                <Ticket className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "রেলওয়ে ই-টিকিট" : "E-Ticket Portal"}</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* =================================================================== */}
        {/* 2. COMPACT NEXT 3 UPCOMING DEPARTURES                               */}
        {/* =================================================================== */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-zinc-900 dark:text-white">
              {lang === "bn" ? "পরবর্তী ৩টি আসন্ন ট্রেন" : "Next 3 Departures"}
            </h2>
            <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
              {lang === "bn" ? "রিয়েল-টাইম কাউন্টডাউন" : "Live countdown"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {upcomingTrainsCountdown.map(({ train, departsTomorrow, isOffToday, hours, mins, secs }, idx) => (
              <div
                key={train.id}
                className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 flex flex-col justify-between gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        #{toBnDigit(idx + 1)}
                      </span>
                      <span>•</span>
                      <span className="font-mono">{train.trainNo}</span>
                      <span>•</span>
                      <span>{train.zone}</span>
                    </div>
                    <h3 className="text-sm font-bold text-zinc-950 dark:text-white truncate mt-0.5">
                      {lang === "bn" ? train.nameBn : train.nameEn}
                    </h3>
                  </div>

                  <span className="text-[11px] font-medium tabular-nums text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-md shrink-0">
                    {departsTomorrow ? (lang === "bn" ? "আগামীকাল " : "Tmrw ") : ""}
                    {train.departureTimeFormatted}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-300">
                  <span className="truncate">{lang === "bn" ? train.originBn : train.originEn}</span>
                  <span className="text-zinc-400 px-2">→</span>
                  <span className="truncate font-semibold text-zinc-900 dark:text-white">
                    {lang === "bn" ? train.destinationBn : train.destinationEn}
                  </span>
                </div>

                <div className="pt-2.5 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
                  <div className="font-mono text-sm font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                    {toBnDigit(String(hours).padStart(2, "0"))}:
                    {toBnDigit(String(mins).padStart(2, "0"))}:
                    {toBnDigit(String(secs).padStart(2, "0"))}
                    {isOffToday && (
                      <span className="ml-1.5 text-[10px] font-sans font-medium text-amber-600 dark:text-amber-400">
                        (আজ বন্ধ)
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setSelectedTrain(train)}
                      className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white font-semibold cursor-pointer"
                    >
                      {lang === "bn" ? "স্টপেজ" : "Stops"}
                    </button>
                    <a
                      href={train.ticketAvailability.bookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-emerald-700 dark:text-emerald-400 hover:underline font-semibold"
                    >
                      {lang === "bn" ? "টিকিট →" : "Book →"}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =================================================================== */}
        {/* 3. UNIFIED SEARCH & FILTER TOOLBAR                                  */}
        {/* =================================================================== */}
        <section className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3.5">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  lang === "bn"
                    ? "ট্রেনের নাম, নম্বর বা স্টেশন লিখুন (যেমন: সোনার বাংলা, ৭৮৭, কক্সবাজার)..."
                    : "Search train name, number or station..."
                }
                className="w-full h-10 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-800/60 pl-9 pr-9 text-xs sm:text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Zone & Time Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xl bg-zinc-100 dark:bg-zinc-800 p-0.5 text-xs font-semibold">
                {[
                  { id: "all", bn: "সব সময়", en: "Any" },
                  { id: "morning", bn: "সকাল", en: "Morning" },
                  { id: "afternoon", bn: "দুপুর", en: "Day" },
                  { id: "night", bn: "রাত", en: "Night" },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTimeFilter(t.id as any)}
                    className={`px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      timeFilter === t.id
                        ? "bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white shadow-2xs"
                        : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                    }`}
                  >
                    {lang === "bn" ? t.bn : t.en}
                  </button>
                ))}
              </div>

              <div className="inline-flex rounded-xl bg-zinc-100 dark:bg-zinc-800 p-0.5 text-xs font-semibold">
                {[
                  { id: "all", bn: "সব জোন", en: "All" },
                  { id: "eastern", bn: "পূর্বাঞ্চল", en: "East" },
                  { id: "western", bn: "পশ্চিমাঞ্চল", en: "West" },
                ].map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setZoneFilter(z.id as any)}
                    className={`px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      zoneFilter === z.id
                        ? "bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white shadow-2xs"
                        : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                    }`}
                  >
                    {lang === "bn" ? z.bn : z.en}
                  </button>
                ))}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="h-9 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-2.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 focus:outline-none"
              >
                <option value="dep_time">{lang === "bn" ? "ছাড়ার সময় অনুযায়ী" : "Departure Time"}</option>
                <option value="duration">{lang === "bn" ? "কম সময়সাপেক্ষ" : "Fastest"}</option>
                <option value="seats">{lang === "bn" ? "বেশি খালি সিট" : "Most Seats"}</option>
              </select>
            </div>
          </div>

          {/* Destination Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none text-xs pt-1 border-t border-zinc-100 dark:border-zinc-800">
            <SlidersHorizontal className="h-3.5 w-3.5 text-zinc-400 shrink-0 mr-1" />
            {destinations.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDest(d.id)}
                className={`px-3 py-1 rounded-full font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedDest === d.id
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                }`}
              >
                {lang === "bn" ? d.nameBn : d.nameEn}
              </button>
            ))}
          </div>
        </section>

        {/* =================================================================== */}
        {/* 4. CLEAN TRAIN LISTING GRID                                         */}
        {/* =================================================================== */}
        <section className="space-y-3">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>
              {lang === "bn"
                ? `${toBnDigit(filteredTrains.length)}টি ট্রেন পাওয়া গেছে`
                : `${filteredTrains.length} trains found`}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTrains.map((train) => {
              const live = getTrainLiveState(train);
              const isSelected = selectedTrain?.id === train.id;

              return (
                <article
                  key={train.id}
                  className={`rounded-2xl border bg-white dark:bg-zinc-900 p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors ${
                    isSelected
                      ? "border-emerald-500 ring-2 ring-emerald-500/15"
                      : "border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
                  }`}
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-zinc-950 dark:text-white truncate">
                        {lang === "bn" ? train.nameBn : train.nameEn}
                      </h3>
                      <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 font-mono">
                        <span>#{train.trainNo}</span>
                        <span>•</span>
                        <span className="font-sans">{lang === "bn" ? train.zone : train.zoneEn}</span>
                        <span>•</span>
                        <span className="font-sans truncate">
                          {lang === "bn" ? `বন্ধ: ${train.offDayBn}` : `Off: ${train.offDayEn}`}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold shrink-0 ${live.statusBadgeColor}`}
                    >
                      <span>{lang === "bn" ? live.statusBadgeBn : live.statusBadgeEn}</span>
                    </span>
                  </div>

                  {/* Route & Progress */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                          {lang === "bn" ? train.originBn : train.originEn}
                        </p>
                        <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                          {train.departureTime}
                        </span>
                      </div>

                      <div className="flex-1 px-2 flex flex-col items-center">
                        <span className="text-[10px] font-mono text-zinc-400 mb-1 tabular-nums">
                          {Math.floor(train.totalDurationMin / 60)}h {train.totalDurationMin % 60}m
                        </span>
                        <div className="w-full h-1 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                          <div
                            style={{ width: `${live.progressPercent}%` }}
                            className="h-full bg-emerald-500 rounded-full"
                          />
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                          {lang === "bn" ? train.destinationBn : train.destinationEn}
                        </p>
                        <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                          {train.arrivalTime}
                        </span>
                      </div>
                    </div>

                    {/* Live Location Line */}
                    <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg px-2.5 py-1.5">
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <MapPin className="h-3 w-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span className="truncate">
                          {lang === "bn" ? live.currentSegmentBn : live.currentSegmentEn}
                        </span>
                      </span>
                      <span className="font-mono tabular-nums shrink-0 ml-2">
                        {live.currentSpeedKmH} km/h
                      </span>
                    </div>
                  </div>

                  {/* Clean Seat Availability Row (Typographic Dividers) */}
                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 grid grid-cols-3 gap-2 text-center">
                    <div>
                      <span className="text-[10.5px] text-zinc-500 dark:text-zinc-400 block">
                        {lang === "bn" ? "শোভন" : "Shovon"}
                      </span>
                      <span className="text-xs font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                        {toBnDigit(train.ticketAvailability.shovonSeats)}
                      </span>
                    </div>
                    <div className="border-l border-zinc-100 dark:border-zinc-800">
                      <span className="text-[10.5px] text-zinc-500 dark:text-zinc-400 block">
                        {lang === "bn" ? "স্নিগ্ধা" : "Snigdha"}
                      </span>
                      <span className="text-xs font-bold font-mono tabular-nums text-sky-700 dark:text-sky-400">
                        {toBnDigit(train.ticketAvailability.snigdhaSeats)}
                      </span>
                    </div>
                    <div className="border-l border-zinc-100 dark:border-zinc-800">
                      <span className="text-[10.5px] text-zinc-500 dark:text-zinc-400 block">
                        {lang === "bn" ? "এসি সিট" : "AC Seat"}
                      </span>
                      <span className="text-xs font-bold font-mono tabular-nums text-purple-700 dark:text-purple-400">
                        {toBnDigit(train.ticketAvailability.acSeats)}
                      </span>
                    </div>
                  </div>

                  {/* Clean Action Bar */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedTrain(train)}
                      className="h-9 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-800/60 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {lang === "bn" ? "স্টপেজ ও ভাড়া" : "Stops & Fare"}
                    </button>

                    <a
                      href={train.ticketAvailability.bookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="h-9 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors"
                    >
                      <span>{lang === "bn" ? "ই-টিকিট" : "Book"}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      {/* ===================================================================== */}
      {/* 5. CLEAN TRAIN ROUTE & STOPPAGES MODAL                                */}
      {/* ===================================================================== */}
      {selectedTrain && selectedTrainLive && (
        <div
          onClick={() => setSelectedTrain(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden my-6"
          >
            {/* Modal Header */}
            <div className="border-b border-zinc-200/80 dark:border-zinc-800 p-5 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                    {lang === "bn" ? selectedTrain.nameBn : selectedTrain.nameEn}
                  </h3>
                  <span
                    className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${selectedTrainLive.statusBadgeColor}`}
                  >
                    {lang === "bn" ? selectedTrainLive.statusBadgeBn : selectedTrainLive.statusBadgeEn}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  #{selectedTrain.trainNo} • {lang === "bn" ? selectedTrain.zone : selectedTrain.zoneEn} •{" "}
                  {lang === "bn"
                    ? `সাপ্তাহিক বন্ধ: ${selectedTrain.offDayBn}`
                    : `Off Day: ${selectedTrain.offDayEn}`}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTrain(null)}
                className="h-8 w-8 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 flex items-center justify-center text-zinc-600 dark:text-zinc-300 cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-5 max-h-[75vh] overflow-y-auto">
              {/* Telemetry Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-800">
                  <span className="text-[10.5px] text-zinc-500 block">
                    {lang === "bn" ? "বর্তমান অবস্থান" : "Current"}
                  </span>
                  <span className="font-bold text-zinc-900 dark:text-white block mt-0.5">
                    {lang === "bn" ? selectedTrainLive.currentStationNameBn : selectedTrainLive.currentStationNameEn}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-800">
                  <span className="text-[10.5px] text-zinc-500 block">
                    {lang === "bn" ? "পরবর্তী স্টপ" : "Next Stop"}
                  </span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400 block mt-0.5">
                    {lang === "bn" ? selectedTrainLive.nextStationNameBn : selectedTrainLive.nextStationNameEn}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-800">
                  <span className="text-[10.5px] text-zinc-500 block">
                    {lang === "bn" ? "গতি" : "Speed"}
                  </span>
                  <span className="font-bold font-mono tabular-nums text-zinc-900 dark:text-white block mt-0.5">
                    {selectedTrainLive.currentSpeedKmH} km/h
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-800">
                  <span className="text-[10.5px] text-zinc-500 block">
                    {lang === "bn" ? "সময়ানুবর্তিতা" : "Status"}
                  </span>
                  <span className="font-bold text-zinc-900 dark:text-white block mt-0.5">
                    {lang === "bn" ? selectedTrainLive.delayTextBn : selectedTrainLive.delayTextEn}
                  </span>
                </div>
              </div>

              {/* Stoppages Timeline */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                  {lang === "bn" ? "স্টপেজ সময়সূচি" : "Route Stoppages"}
                </h4>
                <div className="divide-y divide-zinc-100 dark:divide-zinc-800 rounded-xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden">
                  {selectedTrain.stations.map((station, idx) => {
                    const isPassed = selectedTrainLive.passedStationIndices.includes(idx);
                    const isCurrent = selectedTrainLive.currentStationIndex === idx;
                    return (
                      <div
                        key={station.stationCode}
                        className={`px-3.5 py-2.5 flex items-center justify-between text-xs ${
                          isCurrent ? "bg-emerald-50/70 dark:bg-emerald-950/30" : "bg-white dark:bg-zinc-900"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`h-2.5 w-2.5 rounded-full shrink-0 ${
                              isCurrent
                                ? "bg-emerald-500 ring-4 ring-emerald-500/20"
                                : isPassed
                                ? "bg-emerald-600"
                                : "bg-zinc-300 dark:bg-zinc-700"
                            }`}
                          />
                          <div className="min-w-0">
                            <div className="font-semibold text-zinc-900 dark:text-white flex items-center gap-1.5">
                              <span className="truncate">
                                {lang === "bn" ? station.stationNameBn : station.stationNameEn}
                              </span>
                              <span className="text-[10px] font-mono text-zinc-400">
                                ({station.stationCode})
                              </span>
                            </div>
                            <span className="text-[11px] text-zinc-500">
                              {lang === "bn" ? "প্ল্যাটফর্ম" : "Platform"} {station.platform} • {station.distanceKm} km
                            </span>
                          </div>
                        </div>

                        <div className="text-right font-mono tabular-nums text-zinc-700 dark:text-zinc-300 shrink-0 ml-2">
                          {station.scheduledArrival} – {station.scheduledDeparture}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Fare Matrix */}
              <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-zinc-900 dark:text-white">
                    {lang === "bn" ? "আসন ভেদে ভাড়া" : "Ticket Fares"}
                  </span>
                  <span className="text-[11px] text-zinc-500">
                    {lang === "bn" ? "ভ্যাট ও চার্জ সহ" : "Incl. VAT"}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {[
                    { label: lang === "bn" ? "শোভন চেয়ার" : "Shovon", val: selectedTrain.fare.shovonChair },
                    { label: lang === "bn" ? "স্নিগ্ধা" : "Snigdha", val: selectedTrain.fare.snigdha },
                    { label: lang === "bn" ? "এসি সিট" : "AC Seat", val: selectedTrain.fare.acSeat },
                    { label: lang === "bn" ? "এসি বার্থ" : "AC Berth", val: selectedTrain.fare.acBerth || "--" },
                  ].map((f) => (
                    <div
                      key={f.label}
                      className="p-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800"
                    >
                      <span className="text-[10.5px] text-zinc-500 block">{f.label}</span>
                      <span className="text-sm font-bold font-mono tabular-nums text-zinc-900 dark:text-white mt-0.5 block">
                        ৳{f.val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-zinc-100 dark:border-zinc-800 px-5 py-3.5 bg-zinc-50/70 dark:bg-zinc-900 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedTrain(null)}
                className="h-9 px-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer"
              >
                {lang === "bn" ? "বন্ধ করুন" : "Close"}
              </button>
              <a
                href={selectedTrain.ticketAvailability.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="h-9 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Ticket className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "ই-টিকিট কাটুন" : "Book E-Ticket"}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
