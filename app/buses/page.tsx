// app/buses/page.tsx - Dhaka City Buses (Stops & Traffic Signals) + Bangladesh Long Route Buses
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  DHAKA_DETAILED_BUS_ROUTES,
  DhakaBusRoute,
} from "@/lib/dhakaBusTrafficData";
import {
  BANGLADESH_LONG_ROUTE_BUSES,
  LongRouteBus,
} from "@/lib/longRouteBusData";
import {
  ArrowLeft,
  Bus,
  Search,
  MapPin,
  ArrowRight,
  Sparkles,
  Info,
  Navigation,
  AlertTriangle,
  Clock,
  ExternalLink,
  ChevronRight,
  Phone,
  Ticket,
  ShieldCheck,
  Building,
} from "lucide-react";

export default function BusRoutesPage() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<"city" | "long_route">("city");

  // City Bus State
  const [fromQuery, setFromQuery] = useState("");
  const [toQuery, setToQuery] = useState("");
  const [selectedBusSignals, setSelectedBusSignals] = useState<DhakaBusRoute | null>(null);

  // Long Route State
  const [longRouteSearch, setLongRouteSearch] = useState("");
  const [selectedDivision, setSelectedDivision] = useState("all");

  const quickStops = [
    "মিরপুর ১০",
    "ফার্মগেট",
    "উত্তরা",
    "শাহবাগ",
    "মতিঝিল",
    "ধানমন্ডি",
    "বাড্ডা",
    "যাত্রাবাড়ী",
    "মোহাম্মদপুর",
    "বিমানবন্দর",
  ];

  // City Filter
  const filteredCityBuses = DHAKA_DETAILED_BUS_ROUTES.filter((bus) => {
    const f = fromQuery.toLowerCase().trim();
    const t = toQuery.toLowerCase().trim();
    const allText = (
      bus.nameBn +
      " " +
      bus.routeViaBn +
      " " +
      bus.stopsBn.join(" ")
    ).toLowerCase();

    const hasFrom = !f || allText.includes(f);
    const hasTo = !t || allText.includes(t);
    return hasFrom && hasTo;
  });

  // Long Route Filter
  const longRouteDivisions = ["all", "চট্টগ্রাম", "সিলেট", "রাজশাহী", "খুলনা", "বরিশাল", "রংপুর"];
  const filteredLongBuses = BANGLADESH_LONG_ROUTE_BUSES.filter((b) => {
    if (selectedDivision !== "all" && b.divisionBn !== selectedDivision) return false;
    if (longRouteSearch.trim()) {
      const q = longRouteSearch.toLowerCase();
      return (
        b.operatorBn.toLowerCase().includes(q) ||
        b.destinationCityBn.toLowerCase().includes(q) ||
        b.routeBn.toLowerCase().includes(q) ||
        b.countersDhaka.join(" ").toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 dark:bg-zinc-950 font-sans">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 shadow-2xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 mb-3 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md">
                <Bus className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "বাংলাদেশ বাস রুট ও ট্রানজিট গাইড" : "Bangladesh Bus Routes & Transit Guide"}
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                  ঢাকা সিটির সব বাসের স্টপেজ, ট্রাফিক সিগন্যাল পয়েন্ট এবং দেশের সকল দূরপাল্লার বাস সার্ভিস।
                </p>
              </div>
            </div>

            {/* TAB SELECTOR: CITY BUS VS LONG ROUTE BUS */}
            <div className="flex items-center gap-1.5 rounded-2xl bg-zinc-100 dark:bg-zinc-800 p-1 self-start sm:self-auto border border-zinc-200 dark:border-zinc-700">
              <button
                onClick={() => setActiveTab("city")}
                className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-black transition-all ${
                  activeTab === "city"
                    ? "bg-blue-600 text-white shadow-xs"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <span>🏙️ ঢাকা সিটি লোকাল বাস</span>
              </button>
              <button
                onClick={() => setActiveTab("long_route")}
                className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-black transition-all ${
                  activeTab === "long_route"
                    ? "bg-blue-600 text-white shadow-xs"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                }`}
              >
                <span>🛣️ দূরপাল্লার বাস (Long Route)</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* ========================================================= */}
        {/* TAB 1: DHAKA CITY BUSES (STOPS & TRAFFIC SIGNALS) */}
        {/* ========================================================= */}
        {activeTab === "city" && (
          <div className="space-y-6">
            {/* Route Finder Input Box */}
            <div className="rounded-3xl border border-blue-200 bg-blue-50/50 p-5 dark:border-blue-900 dark:bg-blue-950/20 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-blue-900 dark:text-blue-300">
                  🔍 কোথা থেকে কোথায় যাবেন? (রুট সার্চ)
                </span>
                <span className="text-[11px] text-zinc-500 font-semibold">
                  স্টপেজ ও সিগন্যাল ভিত্তিক ফিল্টার
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-3 h-4 w-4 text-blue-600" />
                  <input
                    type="text"
                    value={fromQuery}
                    onChange={(e) => setFromQuery(e.target.value)}
                    placeholder="কোথা থেকে উঠবেন? (উদা: মিরপুর ১০, ফার্মগেট, বাড্ডা)..."
                    className="w-full rounded-2xl border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="relative">
                  <Navigation className="absolute left-3.5 top-3 h-4 w-4 text-emerald-600" />
                  <input
                    type="text"
                    value={toQuery}
                    onChange={(e) => setToQuery(e.target.value)}
                    placeholder="কোথায় নামবেন? (উদা: মতিঝিল, শাহবাগ, উত্তরা)..."
                    className="w-full rounded-2xl border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Quick Stop Suggestions */}
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none text-[11px] font-bold pt-1">
                <span className="text-zinc-500 whitespace-nowrap">জনপ্রিয় স্টপেজ:</span>
                {quickStops.map((st) => (
                  <button
                    key={st}
                    onClick={() => {
                      if (!fromQuery) setFromQuery(st);
                      else setToQuery(st);
                    }}
                    className="rounded-xl border border-zinc-200 bg-white px-2.5 py-1 text-zinc-700 hover:border-blue-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 whitespace-nowrap shadow-2xs"
                  >
                    {st}
                  </button>
                ))}
                {(fromQuery || toQuery) && (
                  <button
                    onClick={() => {
                      setFromQuery("");
                      setToQuery("");
                    }}
                    className="rounded-xl bg-zinc-200 px-2 py-1 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200 whitespace-nowrap font-bold"
                  >
                    রিসেট ✕
                  </button>
                )}
              </div>
            </div>

            {/* City Bus Results */}
            <div className="flex items-center justify-between text-xs font-bold text-zinc-500">
              <span>পাওয়া গেছে {filteredCityBuses.length} টি বাসের বিস্তারিত রুট ও সিগন্যাল তালিকা</span>
              <span>সরকারি বিআরটিএ চার্ট অনুযায়ী ভাড়া</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredCityBuses.map((bus) => (
                <div
                  key={bus.id}
                  className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs hover:border-blue-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    {/* Top Bus Name & Service */}
                    <div className="flex items-center justify-between gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                      <div className="flex items-center gap-2.5">
                        <span className={`rounded-xl px-3 py-1 text-xs font-black shadow-xs ${bus.colorClass}`}>
                          🚌 {bus.nameBn}
                        </span>
                        <span className="text-[11px] text-zinc-400 font-bold hidden sm:inline">
                          {bus.nameEn}
                        </span>
                      </div>
                      <span className="rounded-full bg-blue-50 text-blue-800 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-black px-2.5 py-0.5 border border-blue-200/60 dark:border-blue-800/60">
                        {bus.serviceTypeBn}
                      </span>
                    </div>

                    {/* Origin & Destination */}
                    <div className="flex items-center justify-between text-xs font-black text-zinc-900 dark:text-white bg-zinc-50 dark:bg-zinc-800/60 p-2.5 rounded-2xl">
                      <span className="text-blue-700 dark:text-blue-300">
                        🟢 {bus.originBn}
                      </span>
                      <ArrowRight className="h-4 w-4 text-zinc-400" />
                      <span className="text-rose-700 dark:text-rose-300">
                        🔴 {bus.destinationBn}
                      </span>
                    </div>

                    {/* Route Text */}
                    <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      <strong>মূল রুট:</strong> {bus.routeViaBn}
                    </p>

                    {/* All Stops Pills */}
                    <div>
                      <span className="text-[10px] font-black uppercase text-zinc-400 block mb-1.5">
                        📍 বাসের স্টপেজ তালিকা ({bus.stopsBn.length} টি স্টপ):
                      </span>
                      <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto pr-1">
                        {bus.stopsBn.map((st, idx) => (
                          <span
                            key={idx}
                            className="rounded-lg bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-[10px] font-bold text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-750"
                          >
                            {st}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* TRAFFIC SIGNALS ON THE ROUTE */}
                    <div className="rounded-2xl border border-rose-200/70 bg-rose-50/50 p-3.5 dark:border-rose-900/40 dark:bg-rose-950/20 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-black text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                          <span>🚦 রুটের প্রধান ট্রাফিক সিগন্যাল পয়েন্টসমূহ ({bus.signals.length} টি)</span>
                        </span>
                        <span className="text-[10px] text-zinc-400 font-bold">আনুমানিক জ্যামের সময়</span>
                      </div>

                      <div className="space-y-1.5 pt-1">
                        {bus.signals.map((sig, sIdx) => (
                          <div
                            key={sIdx}
                            className="flex items-start justify-between gap-2 text-[11px] bg-white dark:bg-zinc-900 p-2 rounded-xl border border-rose-100 dark:border-zinc-800"
                          >
                            <div>
                              <span className="font-black text-zinc-800 dark:text-zinc-200 block">
                                🛑 {sig.signalNameBn}
                              </span>
                              <span className="text-[10px] text-zinc-500">
                                {sig.tipBn}
                              </span>
                            </div>
                            <span className="shrink-0 font-bold text-rose-700 dark:text-rose-400 font-mono text-[10px] bg-rose-100 dark:bg-rose-950/80 px-2 py-0.5 rounded-md">
                              ⏱️ {sig.expectedWaitMin}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom: Fare & Frequency */}
                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] text-zinc-400 block font-bold">ভাড়া (বিআরটিএ চার্ট):</span>
                      <span className="font-black text-zinc-900 dark:text-white font-mono text-sm">
                        {bus.fareMinMaxBn}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-zinc-400 block font-bold">ছাড়ার সময় ব্যবধান:</span>
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">
                        {bus.frequencyBn}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: LONG ROUTE INTER-DISTRICT BUSES */}
        {/* ========================================================= */}
        {activeTab === "long_route" && (
          <div className="space-y-6">
            {/* Long Route Search & Division Filter */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                  <input
                    type="text"
                    value={longRouteSearch}
                    onChange={(e) => setLongRouteSearch(e.target.value)}
                    placeholder="অপারেটর, শহর বা কাউন্টার খুঁজুন (উদা: গ্রিন লাইন, কক্সবাজার, আরামবাগ)..."
                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  />
                </div>

                {/* Division Filter */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
                  <span className="text-zinc-400 shrink-0 text-[11px]">বিভাগ:</span>
                  {longRouteDivisions.map((div) => (
                    <button
                      key={div}
                      onClick={() => setSelectedDivision(div)}
                      className={`rounded-xl px-3 py-1.5 transition-all whitespace-nowrap ${
                        selectedDivision === div
                          ? "bg-blue-600 text-white shadow-xs"
                          : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                      }`}
                    >
                      {div === "all" ? "সকল বিভাগ" : div}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Long Route Buses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredLongBuses.map((bus) => (
                <div
                  key={bus.id}
                  className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs hover:border-blue-400 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`rounded-xl px-3 py-1 text-xs font-black shadow-xs ${bus.badgeClass}`}>
                            🛣️ {bus.operatorBn}
                          </span>
                          <span className="text-[10px] text-zinc-400 font-bold">
                            {bus.divisionBn} বিভাগ
                          </span>
                        </div>
                        <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100 mt-1">
                          {bus.routeBn}
                        </h2>
                        <span className="text-[11px] text-zinc-500 font-semibold">
                          {bus.tagBn}
                        </span>
                      </div>

                      <span className="rounded-full bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-black px-2.5 py-1 border border-emerald-200 dark:border-emerald-800 shrink-0">
                        ⏱️ {bus.durationHoursBn}
                      </span>
                    </div>

                    {/* Highway Route */}
                    <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-700 dark:text-zinc-300">
                      <strong>হাইওয়ে রুট:</strong> {bus.highwayRouteBn}
                    </div>

                    {/* Coach Types & Ticket Fares */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-black uppercase text-zinc-400 block">
                        🎫 বাসের ধরন ও টিকিট ভাড়া:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {bus.coachTypes.map((c, cIdx) => (
                          <div
                            key={cIdx}
                            className="rounded-xl border border-zinc-200/80 bg-zinc-50/50 p-2 text-center dark:border-zinc-800 dark:bg-zinc-800/50"
                          >
                            <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block truncate">
                              {c.typeBn}
                            </span>
                            <span className="text-xs font-black text-zinc-900 dark:text-zinc-100">
                              {c.fareBn}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Counters in Dhaka & Destination */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                      <div className="rounded-2xl border border-zinc-100 bg-zinc-50/70 p-2.5 dark:border-zinc-800 dark:bg-zinc-850">
                        <span className="text-[10px] font-black text-zinc-400 block uppercase">
                          📍 ঢাকার প্রধান কাউন্টার:
                        </span>
                        <p className="font-semibold text-zinc-800 dark:text-zinc-200 text-[11px] mt-0.5">
                          {bus.countersDhaka.join(", ")}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-zinc-100 bg-zinc-50/70 p-2.5 dark:border-zinc-800 dark:bg-zinc-850">
                        <span className="text-[10px] font-black text-zinc-400 block uppercase">
                          📍 গন্তব্যের কাউন্টার:
                        </span>
                        <p className="font-semibold text-zinc-800 dark:text-zinc-200 text-[11px] mt-0.5">
                          {bus.countersDestination.join(", ")}
                        </p>
                      </div>
                    </div>

                    {/* Departure Timing */}
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      <strong>ছাড়ার শিডিউল:</strong> {bus.departureScheduleBn}
                    </p>
                  </div>

                  {/* Bottom Footer: Call Hotline & Book Online */}
                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                    <a
                      href={`tel:${bus.hotline}`}
                      className="inline-flex items-center gap-1.5 font-bold text-zinc-700 hover:text-blue-600 dark:text-zinc-300"
                    >
                      <Phone className="h-3.5 w-3.5 text-blue-600" />
                      <span>হটলাইন: {bus.hotline}</span>
                    </a>

                    <a
                      href={bus.onlineBookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-blue-700 transition-colors"
                    >
                      <span>টিকিট কাটুন</span>
                      <ExternalLink className="h-3.5 w-3.5" />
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
