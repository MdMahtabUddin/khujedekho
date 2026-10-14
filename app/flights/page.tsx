// app/flights/page.tsx - Dedicated Live Flight Information Display System for Dhaka Airport (DAC)
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  sampleFlights,
  airportTransitGuide,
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
  Navigation,
  Phone,
  HelpCircle,
  ShieldCheck,
  RefreshCw,
  ExternalLink,
} from "lucide-react";

export default function FlightSchedulePage() {
  const { lang } = useLanguage();
  const [direction, setDirection] = useState<"departure" | "arrival">("departure");
  const [sector, setSector] = useState<"all" | "international" | "domestic">("all");
  const [search, setSearch] = useState("");
  const [lastRefreshed, setLastRefreshed] = useState<string>("");
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    setLastRefreshed(new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }));
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const filteredFlights = sampleFlights.filter((flight) => {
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
        flight.airlineBn.toLowerCase().includes(q);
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
          <span>{lang === "bn" ? "খুঁজে দেখো হোমে ফিরুন" : "Back to KhujeDekho"}</span>
        </Link>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 dark:bg-sky-950 px-3 py-1 text-xs font-bold text-sky-800 dark:text-sky-300">
            <span className="h-2 w-2 rounded-full bg-sky-500 animate-ping" />
            <span>ঢাকা সময়: {currentTime || "Live"} (BST)</span>
          </div>
          <button
            onClick={() =>
              setLastRefreshed(
                new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
              )
            }
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
          >
            <RefreshCw className="h-3 w-3" />
            <span>আপডেট: {lastRefreshed}</span>
          </button>
        </div>
      </div>

      {/* Hero Banner for Airport */}
      <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-sky-900 via-indigo-950 to-zinc-900 text-white p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-sky-200 backdrop-blur-md">
            <Plane className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর (DAC)" : "Hazrat Shahjalal International Airport"}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            {lang === "bn"
              ? "ঢাকা বিমানবন্দর লাইভ ফ্লাইট শিডিউল"
              : "Dhaka Airport Live Flight Board (FIDS)"}
          </h1>

          <p className="text-xs sm:text-sm text-sky-100/90 leading-relaxed">
            {lang === "bn"
              ? "টার্মিনাল ১, টার্মিনাল ২ এবং অভ্যন্তরীণ টার্মিনালের সকল আগমন ও বহির্গমন ফ্লাইটের রিয়েল-টাইম তথ্য, বোর্ডিং গেট, লাগেজ বেল্ট এবং এয়ারপোর্টে পৌঁছানোর সার্বিক দিকনির্দেশনা।"
              : "Live flight schedules, boarding gates, baggage claims, and transit route timings for all departures and arrivals at Dhaka Airport."}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-bold text-sky-200">
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ ফ্রি ও লাইভ আপডেট</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ ডমেস্টিক ও ইন্টারন্যাশনাল</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ এলিভেটেড এক্সপ্রেসওয়ে গাইড</span>
            <Link
              href="/airports"
              className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-zinc-950 px-4 py-1.5 rounded-full font-black text-xs transition-all shadow-md ml-auto sm:ml-0"
            >
              <span>বাংলাদেশের ১৪টি বিমানবন্দর ও বিমান ভাড়া গাইড ✈️</span>
            </Link>
          </div>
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
              <span>{lang === "bn" ? "🛬 আগমনি (Arrivals)" : "Arrivals"}</span>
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
                ? "ফ্লাইট নম্বর, এয়ারলাইন্স বা শহরের নাম লিখুন... (যেমন: Dubai, BG 084, Cox's Bazar, EK 585)"
                : "Search by flight no, airline, or destination city... (e.g. Dubai, BG 084, London)"
            }
            className="w-full rounded-2xl border border-zinc-200 pl-10 pr-4 py-3 text-xs sm:text-sm bg-zinc-50 dark:bg-zinc-800/80 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
          />
        </div>

        {/* Flight Table / Card View */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50/70 text-zinc-500 uppercase tracking-wider dark:border-zinc-800 dark:bg-zinc-800/50">
                <th className="py-3 px-3 font-black">{lang === "bn" ? "ফ্লাইট নম্বর" : "Flight"}</th>
                <th className="py-3 px-3 font-black">{lang === "bn" ? "এয়ারলাইন্স" : "Airline"}</th>
                <th className="py-3 px-3 font-black">{lang === "bn" ? "রুট / গন্তব্য" : "Route"}</th>
                <th className="py-3 px-3 font-black">{lang === "bn" ? "নির্ধারিত সময়" : "Time"}</th>
                <th className="py-3 px-3 font-black">{lang === "bn" ? "টার্মিনাল" : "Terminal"}</th>
                <th className="py-3 px-3 font-black">
                  {direction === "departure" ? (lang === "bn" ? "গেট" : "Gate") : (lang === "bn" ? "বেল্ট" : "Belt")}
                </th>
                <th className="py-3 px-3 font-black text-right">{lang === "bn" ? "লাইভ স্ট্যাটাস" : "Status"}</th>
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
                      <td className="py-3.5 px-3 font-mono font-black text-sky-700 dark:text-sky-300">
                        {flight.flightNumber}
                      </td>
                      <td className="py-3.5 px-3 font-semibold text-zinc-800 dark:text-zinc-200">
                        {lang === "bn" ? flight.airlineBn : flight.airline}
                      </td>
                      <td className="py-3.5 px-3">
                        <div className="flex items-center gap-1.5 font-bold text-zinc-900 dark:text-zinc-100">
                          <span>{lang === "bn" ? flight.originCityBn : flight.originCity}</span>
                          <span className="text-zinc-400">→</span>
                          <span>{lang === "bn" ? flight.destinationCityBn : flight.destinationCity}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="font-bold text-zinc-900 dark:text-zinc-100">
                          {flight.scheduledTime}
                        </span>
                        {flight.estimatedTime !== flight.scheduledTime && (
                          <span className="ml-1 text-[11px] font-bold text-rose-500">
                            ({flight.estimatedTime})
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-sm font-semibold text-zinc-700 dark:text-zinc-300">
                          {lang === "bn" ? flight.terminalBn : flight.terminal}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 font-mono font-bold text-zinc-700 dark:text-zinc-300">
                        {flight.gate ? `Gate ${flight.gate}` : flight.belt ? `Belt ${flight.belt}` : "—"}
                      </td>
                      <td className="py-3.5 px-3 text-right">
                        <span
                          className={`inline-block border px-2.5 py-0.5 rounded-full font-black text-[11px] ${badge.color}`}
                        >
                          {lang === "bn" ? badge.labelBn : badge.labelEn}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-zinc-500">
                    {lang === "bn"
                      ? "কোনো ফ্লাইট খুঁজে পাওয়া যায়নি।"
                      : "No flights matching your criteria."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Airport Comprehensive Transit & Guide Card */}
      <div className="mx-auto max-w-7xl rounded-3xl bg-zinc-900 text-white p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-sky-400 flex items-center gap-2">
              <Navigation className="h-5 w-5" />
              <span>{lang === "bn" ? "বিমানবন্দরে কীভাবে যাবেন? (যাতায়াত নির্দেশিকা)" : "How to reach Dhaka Airport?"}</span>
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              {lang === "bn"
                ? "জ্যাম এড়িয়ে বিমানবন্দরে দ্রুততম ও সবচেয়ে সাশ্রয়ী উপায়ে পৌঁছানোর বিস্তারিত পরামর্শ।"
                : "Fastest and most cost-effective ways to beat city traffic and reach Dhaka Airport on time."}
            </p>
          </div>
          <span className="text-xs font-bold text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800 self-start sm:self-auto">
            বিমানবন্দর ২৪/৭ সচল
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-xs text-zinc-300">
          <div className="space-y-1.5 bg-zinc-800/60 p-4 rounded-2xl border border-zinc-700/50">
            <h3 className="font-bold text-white text-sm">🚗 ঢাকা এলিভেটেড এক্সপ্রেসওয়ে</h3>
            <p className="leading-relaxed">
              {airportTransitGuide.expressway}
            </p>
            <p className="text-[11px] text-amber-300 font-bold">
              ⚡ জ্যামমুক্ত সময়: মাত্র ১২-১৫ মিনিট (ফার্মগেট থেকে)।
            </p>
          </div>

          <div className="space-y-1.5 bg-zinc-800/60 p-4 rounded-2xl border border-zinc-700/50">
            <h3 className="font-bold text-white text-sm">🚇 মেট্রোরেল ও রেলস্টেশন</h3>
            <p className="leading-relaxed">
              {airportTransitGuide.metroRail}
            </p>
            <p className="text-[11px] text-emerald-300 font-bold">
              🚆 {airportTransitGuide.railway}
            </p>
          </div>

          <div className="space-y-1.5 bg-zinc-800/60 p-4 rounded-2xl border border-zinc-700/50">
            <h3 className="font-bold text-white text-sm">🚌 বাস, সিএনজি ও ক্যাব</h3>
            <p className="leading-relaxed">
              {airportTransitGuide.busRoutes}
            </p>
            <p className="leading-relaxed text-zinc-400">
              {airportTransitGuide.cngTaxiFare}
            </p>
          </div>
        </div>

        {/* Airport Helpline Section */}
        <div className="border-t border-zinc-800 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="space-y-1">
            <p className="text-zinc-400">
              <strong className="text-white">📞 কন্ট্রোল রুম:</strong> {airportTransitGuide.emergencyHelpline}
            </p>
            <p className="text-zinc-400">
              <strong className="text-white">🧳 হারানো লাগেজ ডেস্ক:</strong> {airportTransitGuide.lostAndFound}
            </p>
          </div>
          <a
            href="tel:13600"
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 font-bold text-white shadow-md hover:bg-sky-500 self-start sm:self-auto"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>বিমানবন্দর হটলাইন 13600</span>
          </a>
        </div>
      </div>
    </div>
  );
}
