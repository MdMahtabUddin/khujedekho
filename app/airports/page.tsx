// app/airports/page.tsx - All Bangladesh Airports & Airline-wise Ticket Prices Guide
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  BANGLADESH_AIRPORTS,
  BANGLADESH_AIRLINES,
  ALL_ROUTE_FARES,
  AirportDetail,
  FlightRouteFare,
} from "@/lib/airportsAndFaresData";
import {
  ArrowLeft,
  Plane,
  Ticket,
  MapPin,
  PhoneCall,
  Search,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Luggage,
  Sparkles,
  ArrowRight,
  PlaneTakeoff,
  PlaneLanding,
  Building,
} from "lucide-react";

export default function AirportsAndFaresPage() {
  const { lang } = useLanguage();
  const [activeMainTab, setActiveMainTab] = useState<"airports" | "fares" | "airlines">("fares");
  const [airportTypeFilter, setAirportTypeFilter] = useState<"all" | "international" | "domestic" | "stolport_special">("all");
  const [fareCategoryFilter, setFareCategoryFilter] = useState<"all" | "domestic" | "international">("all");
  const [selectedRouteId, setSelectedRouteId] = useState<string>("rt-dac-cxb");
  const [searchAirport, setSearchAirport] = useState("");

  const filteredAirports = BANGLADESH_AIRPORTS.filter((apt) => {
    if (airportTypeFilter !== "all" && apt.type !== airportTypeFilter) return false;
    if (searchAirport.trim()) {
      const q = searchAirport.toLowerCase();
      return (
        apt.nameBn.toLowerCase().includes(q) ||
        apt.nameEn.toLowerCase().includes(q) ||
        apt.iata.toLowerCase().includes(q) ||
        apt.cityBn.toLowerCase().includes(q) ||
        apt.divisionBn.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const filteredRoutes = ALL_ROUTE_FARES.filter((rt) => {
    if (fareCategoryFilter !== "all" && rt.category !== fareCategoryFilter) return false;
    return true;
  });

  const currentRoute = ALL_ROUTE_FARES.find((r) => r.id === selectedRouteId) || ALL_ROUTE_FARES[0];

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 dark:bg-zinc-950 font-sans">
      {/* Top Banner Header */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 mb-2 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
              </Link>
              <div className="flex items-center gap-2.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-xs">
                  <Plane className="h-6 w-6" />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                    {lang === "bn"
                      ? "বাংলাদেশের সকল বিমানবন্দর ও এয়ারলাইন্স অনুযায়ী ভাড়া"
                      : "Bangladesh Airports & Flight Ticket Prices"}
                  </h1>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                    দেশের ১৪টি বিমানবন্দরের পূর্ণাঙ্গ বিবরণ এবং বিমান, ইউএস-বাংলা, নভোএয়ার ও এয়ার অ্যাস্ট্রার ভাড়ার তুলনা।
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Link to Dhaka Airport Live FIDS */}
            <Link
              href="/flights"
              className="inline-flex items-center gap-2 rounded-2xl border border-sky-300 bg-sky-50 px-4 py-2 text-xs font-bold text-sky-900 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300 shadow-xs transition-colors self-start md:self-auto"
            >
              <PlaneTakeoff className="h-4 w-4 text-sky-600" />
              <span>{lang === "bn" ? "ঢাকা এয়ারপোর্ট লাইভ ফ্লাইট শিডিউল দেখুন →" : "View DAC Live Flights Board →"}</span>
            </Link>
          </div>

          {/* Main Segmented Control Tabs */}
          <div className="mt-6 flex items-center gap-2 overflow-x-auto border-t border-zinc-100 pt-4 dark:border-zinc-800 scrollbar-none">
            <button
              onClick={() => setActiveMainTab("fares")}
              className={`flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs font-black transition-all ${
                activeMainTab === "fares"
                  ? "bg-sky-600 text-white shadow-md shadow-sky-600/20"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
            >
              <Ticket className="h-4 w-4" />
              <span>{lang === "bn" ? "🎟️ এয়ারলাইন্স অনুযায়ী বিমান ভাড়া" : "Flight Ticket Prices"}</span>
            </button>

            <button
              onClick={() => setActiveMainTab("airports")}
              className={`flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs font-black transition-all ${
                activeMainTab === "airports"
                  ? "bg-sky-600 text-white shadow-md shadow-sky-600/20"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
            >
              <Building className="h-4 w-4" />
              <span>{lang === "bn" ? "✈️ বাংলাদেশের ১৪টি বিমানবন্দর" : "14 Airports in Bangladesh"}</span>
            </button>

            <button
              onClick={() => setActiveMainTab("airlines")}
              className={`flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs font-black transition-all ${
                activeMainTab === "airlines"
                  ? "bg-sky-600 text-white shadow-md shadow-sky-600/20"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
            >
              <Luggage className="h-4 w-4" />
              <span>{lang === "bn" ? "🧳 এয়ারলাইন্স ও ব্যাগেজ নিয়ম" : "Airlines & Baggage Rules"}</span>
            </button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ============================================================== */}
        {/* TAB 1: TICKET FARES COMPARISON BY AIRLINE */}
        {/* ============================================================== */}
        {activeMainTab === "fares" && (
          <div className="space-y-6 animate-fade-in">
            {/* Category Filter & Route Selector */}
            <div className="rounded-3xl border border-sky-200 bg-white p-5 sm:p-7 shadow-xs dark:border-sky-900/60 dark:bg-zinc-900 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 pb-4 dark:border-zinc-800">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-sky-800 dark:text-sky-300 bg-sky-50 dark:bg-sky-950 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-900">
                    রুট সিলেক্টর
                  </span>
                  <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 mt-1">
                    গন্তব্য রুট নির্বাচন করুন
                  </h2>
                </div>

                <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-2xl text-xs font-bold">
                  <button
                    onClick={() => setFareCategoryFilter("all")}
                    className={`rounded-xl px-3 py-1 transition-all ${
                      fareCategoryFilter === "all"
                        ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                        : "text-zinc-600 dark:text-zinc-400"
                    }`}
                  >
                    সব রুট
                  </button>
                  <button
                    onClick={() => setFareCategoryFilter("domestic")}
                    className={`rounded-xl px-3 py-1 transition-all ${
                      fareCategoryFilter === "domestic"
                        ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                        : "text-zinc-600 dark:text-zinc-400"
                    }`}
                  >
                    🇧🇩 অভ্যন্তরীণ রুট
                  </button>
                  <button
                    onClick={() => setFareCategoryFilter("international")}
                    className={`rounded-xl px-3 py-1 transition-all ${
                      fareCategoryFilter === "international"
                        ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                        : "text-zinc-600 dark:text-zinc-400"
                    }`}
                  >
                    🌐 আন্তর্জাতিক রুট
                  </button>
                </div>
              </div>

              {/* Route Buttons Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
                {filteredRoutes.map((rt) => (
                  <button
                    key={rt.id}
                    onClick={() => setSelectedRouteId(rt.id)}
                    className={`rounded-2xl border p-3 text-left transition-all ${
                      selectedRouteId === rt.id
                        ? "border-sky-500 bg-sky-50/80 dark:bg-sky-950/40 shadow-xs ring-2 ring-sky-500/20"
                        : "border-zinc-200 bg-zinc-50/50 hover:bg-white dark:border-zinc-800 dark:bg-zinc-850"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold text-zinc-500 mb-1">
                      <span>{rt.fromCode} ⇋ {rt.toCode}</span>
                      <span className="text-[10px] text-sky-600 dark:text-sky-400 font-mono">
                        {rt.flightDuration}
                      </span>
                    </div>
                    <p className="text-xs font-black text-zinc-900 dark:text-zinc-100 truncate">
                      {rt.fromCityBn} ⇋ {rt.toCityBn}
                    </p>
                    <span className="text-[10px] text-zinc-400 font-bold block mt-1">
                      {rt.airlines.length} টি এয়ারলাইন্স
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Route Airline Comparison Details */}
            {currentRoute && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-linear-to-r from-sky-800 to-indigo-900 text-white p-5">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-sky-200">
                      নির্বাচিত রুট বিবরণী
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black mt-0.5">
                      {currentRoute.fromCityBn} ({currentRoute.fromCode}) ⇋ {currentRoute.toCityBn} ({currentRoute.toCode})
                    </h3>
                    <p className="text-xs text-sky-100 mt-1">
                      🛫 {currentRoute.fromAirportBn} ➔ 🛬 {currentRoute.toAirportBn} • ভ্রমণের সময়: {currentRoute.flightDuration}
                    </p>
                  </div>

                  <span className="rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-bold text-white self-start sm:self-auto">
                    {currentRoute.category === "domestic" ? "অভ্যন্তরীণ ফ্লাইট" : "আন্তর্জাতিক ফ্লাইট"}
                  </span>
                </div>

                {/* Airline Comparison Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {currentRoute.airlines.map((al) => (
                    <div
                      key={al.airlineId}
                      className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 flex flex-col justify-between space-y-4 hover:border-sky-300 transition-all"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
                          <div>
                            <span className="text-[10px] font-black text-sky-800 dark:text-sky-300 bg-sky-100 dark:bg-sky-950 px-2 py-0.5 rounded-sm">
                              {al.code}
                            </span>
                            <h4 className="text-base font-black text-zinc-900 dark:text-zinc-100 mt-1">
                              {al.airlineNameBn}
                            </h4>
                          </div>
                          <span className="text-2xl">✈️</span>
                        </div>

                        {/* Price Details */}
                        <div className="space-y-2 pt-1">
                          <div className="rounded-2xl bg-emerald-50/70 p-3 border border-emerald-200/60 dark:bg-emerald-950/20 dark:border-emerald-900">
                            <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 block">
                              প্রোমো / আর্লি বার্ড ফেয়ার (শুরু):
                            </span>
                            <p className="text-2xl font-black text-emerald-900 dark:text-emerald-300 font-mono">
                              ৳ {al.promoFare.toLocaleString("bn-BD")}
                            </p>
                            <span className="text-[10px] text-emerald-700 dark:text-emerald-400">
                              আগে বুকিং করলে সর্বনিম্ন ভাড়া
                            </span>
                          </div>

                          <div className="flex items-center justify-between text-xs py-1 px-1">
                            <span className="text-zinc-500 font-bold">রেগুলার ইকোনমি ফেয়ার:</span>
                            <span className="font-black text-zinc-900 dark:text-white font-mono">
                              ৳ {al.regularFare.toLocaleString("bn-BD")}
                            </span>
                          </div>

                          {al.businessFare && (
                            <div className="flex items-center justify-between text-xs py-1 px-1 border-t border-zinc-100 dark:border-zinc-800">
                              <span className="text-amber-700 dark:text-amber-400 font-bold">বিজনেস ক্লাস ফেয়ার:</span>
                              <span className="font-black text-amber-800 dark:text-amber-300 font-mono">
                                ৳ {al.businessFare.toLocaleString("bn-BD")}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Frequency & Baggage info */}
                        <div className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                          <p className="flex items-center gap-1.5">
                            <Luggage className="h-3.5 w-3.5 text-sky-600" />
                            <span><strong>ব্যাগেজ:</strong> {al.baggageAllowanceBn}</span>
                          </p>
                          <p className="flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-indigo-600" />
                            <span><strong>ফ্লাইট:</strong> {al.frequencyBn}</span>
                          </p>
                        </div>
                      </div>

                      <a
                        href={al.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 w-full rounded-2xl bg-sky-600 py-2.5 text-xs font-bold text-white hover:bg-sky-700 transition-colors shadow-xs"
                      >
                        <span>অফিশিয়াল টিকিট বুকিং</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ))}
                </div>

                <p className="text-[11px] text-zinc-500 text-right">
                  * ভাড়ার পরিমাণ সিজন, আসন প্রাপ্যতা ও সরকারি ট্যাক্স পরিবর্তনের সাপেক্ষে কিছুটা পরিবর্তিত হতে পারে।
                </p>
              </div>
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 2: ALL 14 AIRPORTS IN BANGLADESH DIRECTORY */}
        {/* ============================================================== */}
        {activeMainTab === "airports" && (
          <div className="space-y-6 animate-fade-in">
            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  value={searchAirport}
                  onChange={(e) => setSearchAirport(e.target.value)}
                  placeholder="বিমানবন্দর, শহর বা IATA কোড খুঁজুন..."
                  className="w-full rounded-2xl border border-zinc-200 bg-white py-2 pl-9 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none pb-1">
                {[
                  { id: "all", label: "সকল বিমানবন্দর (১৪টি)" },
                  { id: "international", label: "আন্তর্জাতিক (৩টি)" },
                  { id: "domestic", label: "সক্রিয় অভ্যন্তরীণ (৫টি)" },
                  { id: "stolport_special", label: "স্টলপোর্ট ও বিশেষ (৬টি)" },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setAirportTypeFilter(f.id as any)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                      airportTypeFilter === f.id
                        ? "bg-sky-600 text-white shadow-xs"
                        : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Airport Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredAirports.map((apt) => (
                <div
                  key={apt.id}
                  className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 flex flex-col justify-between space-y-4 hover:border-sky-300 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="rounded-lg bg-sky-600 px-2 py-0.5 text-xs font-black text-white font-mono">
                            {apt.iata}
                          </span>
                          <span className="text-[10px] font-mono text-zinc-500 font-bold">
                            ICAO: {apt.icao}
                          </span>
                        </div>
                        <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 mt-1">
                          {apt.nameBn}
                        </h3>
                        <span className="text-[11px] text-zinc-500 font-medium">{apt.nameEn}</span>
                      </div>

                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-black ${
                          apt.type === "international"
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                            : apt.type === "domestic"
                            ? "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300"
                            : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                        }`}
                      >
                        {apt.typeBn}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      📍 <strong>অবস্থান:</strong> {apt.addressBn}
                    </p>

                    <div className="rounded-2xl bg-zinc-50 p-3 dark:bg-zinc-850 space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                      <p>
                        • <strong>রানওয়ে ও টার্মিনাল:</strong> {apt.runwayLength} | {apt.terminalsCount}
                      </p>
                      <p>
                        • <strong>চালু এয়ারলাইন্স:</strong> {apt.operatingAirlinesBn.join(", ")}
                      </p>
                      <p>
                        • <strong>সুবিধাসমূহ:</strong> {apt.facilitiesBn.join(", ")}
                      </p>
                    </div>

                    {/* Transit Details */}
                    <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-3 text-xs text-sky-900 dark:border-sky-900 dark:bg-sky-950/20 dark:text-sky-200 space-y-1">
                      <p>
                        🚕 <strong>যাতায়াত ও সিএনজি ভাড়া:</strong> {apt.transitToCityBn.taxiCngFare}
                      </p>
                      <p>
                        🚌 <strong>দূরত্ব ও বাস:</strong> {apt.transitToCityBn.distanceFromCityCenter}
                      </p>
                    </div>

                    <p className="text-xs text-zinc-600 dark:text-zinc-400 pt-1">
                      💡 {apt.highlightBn}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                    <span className="text-zinc-500 font-bold">
                      হটলাইন: <strong className="text-zinc-900 dark:text-white font-mono">{apt.helpline}</strong>
                    </span>
                    <a
                      href={`tel:${apt.helpline.split("/")[0].trim()}`}
                      className="inline-flex items-center gap-1 rounded-full bg-sky-600 px-3 py-1 text-xs font-bold text-white hover:bg-sky-700 shadow-xs"
                    >
                      <PhoneCall className="h-3 w-3" />
                      <span>কল দিন</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 3: AIRLINES & BAGGAGE ALLOWANCE */}
        {/* ============================================================== */}
        {activeMainTab === "airlines" && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BANGLADESH_AIRLINES.map((al) => (
                <div
                  key={al.id}
                  className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
                    <div className="flex items-center gap-2.5">
                      <span className="text-3xl">{al.logoEmoji}</span>
                      <div>
                        <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100">
                          {al.nameBn}
                        </h3>
                        <span className="text-xs text-zinc-500">{al.nameEn} ({al.code})</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-zinc-600 dark:text-zinc-300 font-bold">
                    {al.taglineBn}
                  </p>

                  <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-850 space-y-2 text-xs">
                    <div className="flex items-start gap-2">
                      <Luggage className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
                      <div>
                        <strong>হ্যান্ড ব্যাগেজ (কেবিন):</strong> {al.cabinBaggage}
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Luggage className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <strong>চেক-ইন লাগেজ:</strong> {al.checkInBaggage}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-800 text-xs">
                    <span className="text-zinc-500">
                      হটলাইন: <strong className="text-zinc-900 dark:text-white font-mono">{al.hotline}</strong>
                    </span>
                    <a
                      href={al.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-sky-600 hover:text-sky-700 dark:text-sky-400"
                    >
                      <span>অফিশিয়াল ওয়েবসাইট</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
