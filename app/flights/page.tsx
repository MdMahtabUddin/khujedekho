// app/flights/page.tsx - Multi-Airport Live Flight Schedule for Dhaka (DAC), Chittagong (CGP) & Sylhet (ZYL)
"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  AirportCode,
  airportMetaMap,
  getLiveFlights,
  getFlightStatusBadge,
  FlightInfo,
} from "@/lib/flightData";
import {
  Plane,
  PlaneTakeoff,
  PlaneLanding,
  Search,
  Clock,
  ArrowLeft,
  Phone,
  RefreshCw,
  ExternalLink,
  MapPin,
  Ticket,
  Sparkles,
  Info
} from "lucide-react";

export default function FlightSchedulePage() {
  const { lang } = useLanguage();
  const [selectedAirport, setSelectedAirport] = useState<AirportCode>("DAC");
  const [direction, setDirection] = useState<"departure" | "arrival">("departure");
  const [sector, setSector] = useState<"all" | "international" | "domestic">("all");
  const [search, setSearch] = useState("");
  const [currentTime, setCurrentTime] = useState<string>("");
  const [lastRefreshed, setLastRefreshed] = useState<string>("");
  const [autoRefreshSecs, setAutoRefreshSecs] = useState<number>(15);
  const [flights, setFlights] = useState<FlightInfo[]>(() => getLiveFlights("DAC"));

  // Function to load live flights
  const refreshLiveFlights = useCallback((airport: AirportCode) => {
    const now = new Date();
    const live = getLiveFlights(airport, now);
    setFlights(live);
    setLastRefreshed(
      now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    );
    setAutoRefreshSecs(15);
  }, []);

  // Sync when airport changes
  useEffect(() => {
    refreshLiveFlights(selectedAirport);
  }, [selectedAirport, refreshLiveFlights]);

  // Live Clock & 15-second Auto Refresh
  useEffect(() => {
    const clockInterval = setInterval(() => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
      setAutoRefreshSecs((prev) => {
        if (prev <= 1) {
          refreshLiveFlights(selectedAirport);
          return 15;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(clockInterval);
  }, [selectedAirport, refreshLiveFlights]);

  const activeMeta = airportMetaMap[selectedAirport];

  const filteredFlights = flights.filter((flight) => {
    if (flight.direction !== direction) return false;
    if (sector !== "all" && flight.type !== sector) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const match =
        flight.flightNumber.toLowerCase().includes(q) ||
        flight.originCity.toLowerCase().includes(q) ||
        flight.originCityBn.toLowerCase().includes(q) ||
        flight.destinationCity.toLowerCase().includes(q) ||
        flight.destinationCityBn.toLowerCase().includes(q) ||
        flight.airline.toLowerCase().includes(q) ||
        flight.airlineBn.toLowerCase().includes(q) ||
        flight.ticketPriceFormatted.includes(q);
      if (!match) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Top Breadcrumb & Live Time Bar */}
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === "bn" ? "খুঁজে দেখো হোমে ফিরুন" : "Back to Home"}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          {/* Live Clock Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-sky-100 dark:bg-sky-950/80 px-3.5 py-1 text-xs font-bold text-sky-800 dark:text-sky-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <span>ঢাকা সময়: {currentTime || "লাইভ"} (BST)</span>
          </div>

          {/* Auto Refresh Countdown */}
          <div className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 dark:bg-zinc-850 px-3 py-1 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
            <Clock className="h-3 w-3 text-sky-600" />
            <span>অটো-আপডেট: {autoRefreshSecs}s</span>
          </div>

          {/* Manual Refresh Button */}
          <button
            onClick={() => refreshLiveFlights(selectedAirport)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-1 text-xs font-bold text-zinc-700 dark:text-zinc-200 hover:border-sky-400 hover:text-sky-600 transition-colors shadow-xs"
            title="লাইভ ফ্লাইট শিডিউল এখনই রিফ্রেশ করুন"
          >
            <RefreshCw className="h-3.5 w-3.5 text-sky-600" />
            <span>রিফ্রেশ ({lastRefreshed})</span>
          </button>
        </div>
      </div>

      {/* Hero Banner for Multi-Airport FIDS */}
      <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-sky-950 via-indigo-950 to-zinc-900 text-white p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-4xl space-y-3.5">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-sky-200 backdrop-blur-md">
            <Plane className="h-3.5 w-3.5" />
            <span>বাংলাদেশ ৩টি আন্তর্জাতিক বিমানবন্দর লাইভ ডিসপ্লে সিস্টেম (FIDS)</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            ঢাকা, চট্টগ্রাম ও সিলেট বিমানবন্দর লাইভ ফ্লাইট শিডিউল ও টিকিট ভাড়া
          </h1>

          <p className="text-xs sm:text-sm text-sky-100/90 leading-relaxed">
            হযরত শাহজালাল (DAC), শাহ আমানত (CGP) এবং ওসমানী (ZYL) আন্তর্জাতিক বিমানবন্দরের সকল ফ্লাইটের রিয়েল-টাইম
            উড্ডয়ন, অবতরণ, বোর্ডিং গেট এবং এয়ারলাইন্স অনুযায়ী তাৎক্ষণিক টিকিট বুকিং ভাড়ার তালিকা।
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-bold text-sky-200">
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ লাইভ ১৫-সেকেন্ড অটো-রিফ্রেশ</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ প্রতিটি ফ্লাইটের টিকিট মূল্য</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ সরাসরি এয়ারলাইন্স বুকিং লিংক</span>
            <Link
              href="/airports"
              className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-zinc-950 px-4 py-1.5 rounded-full font-black text-xs transition-all shadow-md ml-auto sm:ml-0"
            >
              <span>দেশের সকল ১৪টি বিমানবন্দরের পূর্ণ বিবরণ →</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 3 AIRPORTS SELECTION TABS */}
      <div className="mx-auto max-w-7xl">
        <div className="text-xs font-black uppercase text-zinc-500 tracking-wider mb-2.5 flex items-center gap-2">
          <MapPin className="h-4 w-4 text-sky-600" />
          <span>বিমানবন্দর নির্বাচন করুন (Select Airport):</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* DAC */}
          <button
            onClick={() => setSelectedAirport("DAC")}
            className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden ${
              selectedAirport === "DAC"
                ? "bg-white border-sky-500 shadow-md ring-2 ring-sky-500/20 dark:bg-zinc-900 dark:border-sky-400"
                : "bg-white/80 border-zinc-200 hover:bg-white hover:border-zinc-300 dark:bg-zinc-900/60 dark:border-zinc-800"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-sky-700 dark:text-sky-400">DAC / VGHS</span>
              <span className={`h-2.5 w-2.5 rounded-full ${selectedAirport === "DAC" ? "bg-emerald-500 animate-pulse" : "bg-zinc-300"}`} />
            </div>
            <div className="text-sm font-black text-zinc-900 dark:text-zinc-100 mt-1">
              হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর
            </div>
            <div className="text-xs text-zinc-500 mt-0.5">কুর্মিটোলা, ঢাকা • টার্মিনাল ১, ২ ও ৩</div>
          </button>

          {/* CGP */}
          <button
            onClick={() => setSelectedAirport("CGP")}
            className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden ${
              selectedAirport === "CGP"
                ? "bg-white border-sky-500 shadow-md ring-2 ring-sky-500/20 dark:bg-zinc-900 dark:border-sky-400"
                : "bg-white/80 border-zinc-200 hover:bg-white hover:border-zinc-300 dark:bg-zinc-900/60 dark:border-zinc-800"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-sky-700 dark:text-sky-400">CGP / VGEG</span>
              <span className={`h-2.5 w-2.5 rounded-full ${selectedAirport === "CGP" ? "bg-emerald-500 animate-pulse" : "bg-zinc-300"}`} />
            </div>
            <div className="text-sm font-black text-zinc-900 dark:text-zinc-100 mt-1">
              শাহ আমানত আন্তর্জাতিক বিমানবন্দর
            </div>
            <div className="text-xs text-zinc-500 mt-0.5">পতেঙ্গা, চট্টগ্রাম • আন্তর্জাতিক ও অভ্যন্তরীণ</div>
          </button>

          {/* ZYL */}
          <button
            onClick={() => setSelectedAirport("ZYL")}
            className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden ${
              selectedAirport === "ZYL"
                ? "bg-white border-sky-500 shadow-md ring-2 ring-sky-500/20 dark:bg-zinc-900 dark:border-sky-400"
                : "bg-white/80 border-zinc-200 hover:bg-white hover:border-zinc-300 dark:bg-zinc-900/60 dark:border-zinc-800"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-sky-700 dark:text-sky-400">ZYL / VGSY</span>
              <span className={`h-2.5 w-2.5 rounded-full ${selectedAirport === "ZYL" ? "bg-emerald-500 animate-pulse" : "bg-zinc-300"}`} />
            </div>
            <div className="text-sm font-black text-zinc-900 dark:text-zinc-100 mt-1">
              ওসমানী আন্তর্জাতিক বিমানবন্দর
            </div>
            <div className="text-xs text-zinc-500 mt-0.5">আম্বরখানা রোড, সিলেট • ইউকে ডিরেক্ট ফ্লাইট</div>
          </button>
        </div>
      </div>

      {/* Control & Search Bar */}
      <div className="mx-auto max-w-7xl rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 pb-4 dark:border-zinc-800">
          {/* Direction Toggle */}
          <div className="flex items-center gap-2 bg-zinc-100 p-1 rounded-2xl dark:bg-zinc-800">
            <button
              onClick={() => setDirection("departure")}
              className={`flex items-center gap-2 rounded-xl px-5 py-2 text-xs font-black transition-all ${
                direction === "departure"
                  ? "bg-sky-600 text-white shadow-xs"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <PlaneTakeoff className="h-4 w-4" />
              <span>{lang === "bn" ? "🛫 বহির্গমন (Departures)" : "Departures"}</span>
            </button>
            <button
              onClick={() => setDirection("arrival")}
              className={`flex items-center gap-2 rounded-xl px-5 py-2 text-xs font-black transition-all ${
                direction === "arrival"
                  ? "bg-sky-600 text-white shadow-xs"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <PlaneLanding className="h-4 w-4" />
              <span>{lang === "bn" ? "🛬 আগমনী (Arrivals)" : "Arrivals"}</span>
            </button>
          </div>

          {/* Sector Buttons */}
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <button
              onClick={() => setSector("all")}
              className={`rounded-xl px-3.5 py-1.5 transition-colors ${
                sector === "all"
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
              }`}
            >
              {lang === "bn" ? "সব ফ্লাইট" : "All"}
            </button>
            <button
              onClick={() => setSector("international")}
              className={`rounded-xl px-3.5 py-1.5 transition-colors ${
                sector === "international"
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
              }`}
            >
              {lang === "bn" ? "🌐 আন্তর্জাতিক" : "International"}
            </button>
            <button
              onClick={() => setSector("domestic")}
              className={`rounded-xl px-3.5 py-1.5 transition-colors ${
                sector === "domestic"
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
              }`}
            >
              {lang === "bn" ? "🇧🇩 অভ্যন্তরীণ" : "Domestic"}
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
                ? `ফ্লাইট নম্বর, এয়ারলাইন্স, গন্তব্য বা টিকিট ভাড়া খুঁজুন... (যেমন: Dubai, BG 084, কক্সবাজার, ৳ ৪,২০০)`
                : "Search by flight no, airline, destination city or ticket price..."
            }
            className="w-full rounded-2xl border border-zinc-200 pl-10 pr-4 py-3 text-xs sm:text-sm bg-zinc-50 dark:bg-zinc-800/80 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
          />
        </div>

        {/* Flight Table With Ticket Price Column after Route */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50/70 text-zinc-500 uppercase tracking-wider dark:border-zinc-800 dark:bg-zinc-800/50">
                <th className="py-3 px-3 font-black">{lang === "bn" ? "ফ্লাইট" : "Flight"}</th>
                <th className="py-3 px-3 font-black">{lang === "bn" ? "এয়ারলাইন্স" : "Airline"}</th>
                <th className="py-3 px-3 font-black">{lang === "bn" ? "রুট / শহর" : "Route"}</th>
                {/* TICKET PRICE COLUMN RIGHT AFTER ROUTE */}
                <th className="py-3 px-3 font-black text-amber-700 dark:text-amber-400 bg-amber-50/40 dark:bg-amber-950/20">
                  {lang === "bn" ? "🎫 টিকিট ভাড়া (Ticket Price)" : "Ticket Price"}
                </th>
                <th className="py-3 px-3 font-black">{lang === "bn" ? "সময় ও কাউন্টডাউন" : "Time"}</th>
                <th className="py-3 px-3 font-black">
                  {direction === "departure" ? (lang === "bn" ? "টার্মিনাল / গেট" : "Terminal / Gate") : (lang === "bn" ? "টার্মিনাল / বেল্ট" : "Terminal / Belt")}
                </th>
                <th className="py-3 px-3 font-black text-right">{lang === "bn" ? "লাইভ স্ট্যাটাস" : "Live Status"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
              {filteredFlights.length > 0 ? (
                filteredFlights.map((flight) => {
                  const badge = getFlightStatusBadge(flight.status);
                  return (
                    <tr
                      key={flight.id}
                      className="hover:bg-sky-50/50 dark:hover:bg-zinc-800/40 transition-colors"
                    >
                      {/* 1. Flight Number */}
                      <td className="py-3.5 px-3 font-mono font-black text-sky-700 dark:text-sky-300">
                        {flight.flightNumber}
                        <div className="text-[10px] text-zinc-400 font-sans font-normal">
                          {flight.aircraft}
                        </div>
                      </td>

                      {/* 2. Airline */}
                      <td className="py-3.5 px-3 font-bold text-zinc-800 dark:text-zinc-200">
                        {lang === "bn" ? flight.airlineBn : flight.airline}
                      </td>

                      {/* 3. Route */}
                      <td className="py-3.5 px-3">
                        <div className="flex items-center gap-1.5 font-black text-zinc-900 dark:text-zinc-100">
                          <span>{lang === "bn" ? flight.originCityBn : flight.originCity}</span>
                          <span className="text-zinc-400">➔</span>
                          <span className="text-sky-700 dark:text-sky-400">
                            {lang === "bn" ? flight.destinationCityBn : flight.destinationCity}
                          </span>
                        </div>
                        <div className="text-[10px] text-zinc-400">
                          {flight.originCode} ➔ {flight.destinationCode} ({flight.type === "domestic" ? "অভ্যন্তরীণ" : "আন্তর্জাতিক"})
                        </div>
                      </td>

                      {/* 4. Ticket Price (Column after Route) */}
                      <td className="py-3.5 px-3 bg-amber-50/30 dark:bg-amber-950/10">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-black text-amber-800 dark:text-amber-300">
                            {flight.ticketPriceFormatted}
                          </span>
                          <a
                            href={flight.bookingUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white px-2 py-1 text-[10px] font-black shadow-2xs transition-colors"
                            title="অফিশিয়াল এয়ারলাইন্স পোর্টালে টিকিট বুকিং করুন"
                          >
                            <span>বুকিং</span>
                            <ExternalLink className="h-2.5 w-2.5" />
                          </a>
                        </div>
                        <div className="text-[10px] text-zinc-400">প্রারম্ভিক একমুখী ভাড়া</div>
                      </td>

                      {/* 5. Scheduled & Estimated Time */}
                      <td className="py-3.5 px-3">
                        <div className="font-mono font-black text-zinc-900 dark:text-zinc-100 text-sm">
                          {flight.estimatedTime}
                        </div>
                        <div className="text-[10px] text-zinc-400">
                          নির্ধারিত: {flight.scheduledTime}
                        </div>
                        {flight.countdownNoticeBn && (
                          <div className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                            {flight.countdownNoticeBn}
                          </div>
                        )}
                      </td>

                      {/* 6. Terminal & Gate/Belt */}
                      <td className="py-3.5 px-3">
                        <div className="font-bold text-zinc-800 dark:text-zinc-200">
                          {flight.terminalBn}
                        </div>
                        <div className="text-[10px] text-zinc-500">
                          {direction === "departure" ? `গেট: ${flight.gate || "ঘোষিত হবে"}` : `লাগেজ বেল্ট: ${flight.belt || "অপেক্ষমান"}`}
                        </div>
                      </td>

                      {/* 7. Live Status */}
                      <td className="py-3.5 px-3 text-right">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold shadow-2xs ${badge.color}`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                          <span>{lang === "bn" ? flight.statusTextBn : badge.labelEn}</span>
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-zinc-400">
                    <Plane className="mx-auto h-8 w-8 text-zinc-300 dark:text-zinc-700 mb-2 animate-bounce" />
                    <p className="font-semibold text-sm">কোনো ফ্লাইট পাওয়া যায়নি</p>
                    <p className="text-xs">অনুসন্ধান বা ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন।</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transit Guide for Selected Airport */}
      <div className="mx-auto max-w-7xl rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
          <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Info className="h-5 w-5 text-sky-600" />
            <span>{activeMeta.nameBn} — যাতায়াত ও যাত্রী সহায়তা গাইড</span>
          </h3>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-zinc-600 dark:text-zinc-300">
            <Phone className="h-3.5 w-3.5 text-sky-600" />
            <span>হেল্পলাইন: {activeMeta.helpline}</span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {activeMeta.transitGuideBn}
        </p>

        <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold text-sky-700 dark:text-sky-300">
          <Link
            href="/airports"
            className="hover:underline inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400"
          >
            <span>দেশের বাকি ১১টি অভ্যন্তরীণ ও এসটিওএল বিমানবন্দর দেখতে ক্লিক করুন →</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
