// app/buses/page.tsx - Dhaka city bus finder & tourist-spot bus services
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { TOP_TOURIST_TRAVEL_PLACES } from "@/lib/travelDestinationsBusData";
import { DhakaLocalBusFinder } from "@/components/DhakaLocalBusFinder";
import { DHAKA_BUS_ROUTES } from "@/lib/dhakaCityBusesData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import {
  ArrowRight,
  ArrowUpRight,
  Bus,
  Compass,
  ExternalLink,
  Phone,
} from "lucide-react";

export default function BusRoutesPage() {
  const { lang } = useLanguage();

  // Primary 2-Section Switcher: Dhaka City Bus vs Tourist-Spot Bus Services
  const [busSection, setBusSection] = useState<"dhaka_city" | "travel_places">("dhaka_city");
  const [currentTimeStr, setCurrentTimeStr] = useState<string>("");

  // URL Tab Sync — legacy intercity tab links land on the remaining travel-spots section
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    if (!tab) return;
    if (["dhaka_local", "dhaka", "local", "dhakabus"].includes(tab)) {
      setBusSection("dhaka_city");
    } else {
      // travel / travel_places and the removed tabs (live_tracking, all_districts,
      // tolls, terminals_fares, bdtickets, ...) all fall back to travel spots
      setBusSection("travel_places");
    }
  }, []);

  // Bangladesh time clock
  useEffect(() => {
    const updateTime = () =>
      setCurrentTimeStr(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50/70 dark:bg-zinc-950 pb-20 space-y-6 font-sans text-zinc-900 dark:text-zinc-100">
      <header className="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 sm:py-6 space-y-4">
          <div className="flex items-center justify-between gap-3 text-xs">
            <nav className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
              <Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                {lang === "bn" ? "হোম" : "Home"}
              </Link>
              <span>/</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-medium">
                {lang === "bn" ? "ঢাকা ও আন্তঃজেলা বাস" : "Dhaka & Intercity Buses"}
              </span>
            </nav>

            <Link
              href="/transit-trains"
              className="inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white font-medium transition-colors"
            >
              <span>{lang === "bn" ? "আন্তঃনগর ট্রেন সময়সূচি" : "Intercity Trains"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {lang === "bn"
                  ? "ঢাকা সিটি ও আন্তঃজেলা বাস নেটওয়ার্ক"
                  : "Dhaka City & Intercity Bus Network"}
              </h1>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 dark:border-sky-900/70 bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 text-[11px] font-medium text-sky-700 dark:text-sky-300">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                <span>{lang === "bn" ? `বাংলাদেশ সময় ${currentTimeStr || "BST"}` : `Bangladesh time ${currentTimeStr || "BST"}`}</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {lang === "bn"
                ? `ঢাকার ভেতরের ${toBnDigit(DHAKA_BUS_ROUTES.length)}টি লোকাল বাস রুট ও বিআরটিএ ভাড়া এবং শীর্ষ ভ্রমণ স্পটে যাওয়ার বাস সার্ভিস, ভাড়া ও বোর্ডিং পয়েন্ট।`
                : `${DHAKA_BUS_ROUTES.length} Dhaka City local bus routes with BRTA fares, plus bus services, fares and boarding points for top tourist spots.`}
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        {/* 2-SECTION SELECTOR: DHAKA CITY BUS vs TOURIST SPOTS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setBusSection("dhaka_city")}
            aria-pressed={busSection === "dhaka_city"}
            className={`rounded-2xl border p-4 text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
              busSection === "dhaka_city"
                ? "border-emerald-500 bg-white dark:bg-zinc-900 ring-2 ring-emerald-500/15"
                : "border-zinc-200/80 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 hover:border-zinc-300 dark:hover:border-zinc-700"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                  busSection === "dhaka_city"
                    ? "bg-emerald-600 text-white"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                <Bus className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-bold text-zinc-950 dark:text-white">
                  {lang === "bn" ? "১. ঢাকা সিটি বাস" : "1. Dhaka City Bus"}
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                  {lang === "bn"
                    ? `${toBnDigit(DHAKA_BUS_ROUTES.length)}টি লোকাল ও এসি বাস রুট, স্টপেজ ও বিআরটিএ ভাড়া`
                    : `${DHAKA_BUS_ROUTES.length} Local & AC routes, stoppages & BRTA fare`}
                </div>
              </div>
            </div>
            <span
              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full shrink-0 ${
                busSection === "dhaka_city"
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                  : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
              }`}
            >
              {lang === "bn" ? "সিটি রুট" : "City"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setBusSection("travel_places")}
            aria-pressed={busSection === "travel_places"}
            className={`rounded-2xl border p-4 text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
              busSection === "travel_places"
                ? "border-sky-600 bg-white dark:bg-zinc-900 ring-2 ring-sky-600/15"
                : "border-zinc-200/80 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 hover:border-zinc-300 dark:hover:border-zinc-700"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                  busSection === "travel_places"
                    ? "bg-sky-600 text-white"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                <Compass className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-bold text-zinc-950 dark:text-white">
                  {lang === "bn" ? "২. ভ্রমণ স্পট" : "2. Tourist Spots"}
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                  {lang === "bn"
                    ? "শীর্ষ ৮ পর্যটন স্থানের বাস সার্ভিস, ভাড়া ও বোর্ডিং পয়েন্ট"
                    : "Bus services, fares & boarding points for top 8 tourist spots"}
                </div>
              </div>
            </div>
            <span
              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full shrink-0 ${
                busSection === "travel_places"
                  ? "bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300"
                  : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
              }`}
            >
              {lang === "bn" ? "ভ্রমণ" : "Travel"}
            </span>
          </button>
        </div>

        {/* SECTION 1: DHAKA CITY BUS */}
        {busSection === "dhaka_city" && (
          <div className="animate-fade-in">
            <DhakaLocalBusFinder />
          </div>
        )}

        {/* SECTION 2: TOURIST SPOTS (ভ্রমণ স্পট) */}
        {busSection === "travel_places" && (
  <div className="mx-auto max-w-7xl space-y-6 animate-fade-in">
    {/* Hero Header */}
    <div className="rounded-[1.75rem] border border-zinc-200/80 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
          <Compass className="h-4 w-4 text-sky-600" />
          <span>{lang === "bn" ? "ভ্রমণ গন্তব্য স্পেশাল বাস সার্ভিস" : "Top Tourist Destinations Bus Directory"}</span>
        </div>
        <h2 className="text-xl sm:text-3xl font-black tracking-tight text-zinc-950 dark:text-white">
          {lang === "bn"
            ? "বাংলাদেশের শীর্ষ ৮ পর্যটন স্থানের সেরা ও জনপ্রিয় বাস সার্ভিস"
            : "Top 3 Bus Services for Bangladesh’s Best 8 Travel Destinations"}
        </h2>
        <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
          {lang === "bn"
            ? "কক্সবাজারের লাক্সারি স্লিপার কোচ থেকে সাজেক-খাগড়াছড়ির বাস, কিংবা সিলেটের শ্রীমঙ্গল চা বাগান — প্রতিটি আকর্ষণীয় ভ্রমণ স্থানের শীর্ষ ৩ বাস কোম্পানি, টিকিট ভাড়া, ঢাকা বোর্ডিং পয়েন্ট ও হেল্পলাইন।"
            : "Discover the top 3 collected bus operators, luxury sleeper and AC coaches, fares, boarding counters, and booking hotlines for all major tourist spots across Bangladesh."}
        </p>
      </div>
    </div>

    {/* Tourist Places Grid (8 Destinations) */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {TOP_TOURIST_TRAVEL_PLACES.map((place) => (
        <div
          key={place.id}
          className="rounded-[1.75rem] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-sky-500/40 transition-all flex flex-col justify-between space-y-5"
        >
          <div className="space-y-4">
            {/* Card Header */}
            <div className="flex items-start justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-black text-zinc-900 dark:text-zinc-100">
                    {place.nameBn}
                  </span>
                  <span className="text-xs text-zinc-400 font-mono hidden sm:inline">({place.nameEn})</span>
                </div>
                <p className="text-[11px] text-zinc-500 mt-1 line-clamp-1">
                  {place.taglineBn}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="inline-block bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 rounded-xl text-xs font-mono font-black text-zinc-800 dark:text-zinc-200">
                  {place.distanceKm} কিমি • {place.estTravelTimeBn}
                </span>
              </div>
            </div>

            {/* Highlights / Attractions */}
            <div>
              <div className="text-[11px] font-black uppercase text-zinc-400 tracking-wider mb-1.5">
                {lang === "bn" ? "প্রধান আকর্ষণ ও স্থানসমূহ" : "Key Attractions"}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {place.keyAttractions.map((att, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-bold bg-zinc-50 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 px-2 py-0.5 rounded-lg border border-zinc-200 dark:border-zinc-700"
                  >
                    {att}
                  </span>
                ))}
              </div>
            </div>

            {/* Boarding Point in Dhaka */}
            <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 p-3 text-xs flex items-center justify-between gap-2 border border-zinc-100 dark:border-zinc-800">
              <span className="text-zinc-500 dark:text-zinc-400 font-bold shrink-0">
                {lang === "bn" ? "ঢাকার প্রধান বোর্ডিং:" : "Dhaka Boarding:"}
              </span>
              <span className="font-bold text-zinc-800 dark:text-zinc-200 text-right truncate">
                {place.popularBoardingDhaka}
              </span>
            </div>

            {/* Top 3 Bus Companies */}
            <div className="space-y-2.5">
              <div className="text-xs font-black text-zinc-900 dark:text-zinc-100 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Bus className="h-3.5 w-3.5 text-sky-600" />
                  <span>{lang === "bn" ? "শীর্ষ ৩ সেরা বাস অপারেটর" : "Top 3 Bus Operators"}</span>
                </span>
                <span className="text-[10px] text-zinc-400">
                  ভাড়া ও শিডিউল অপারেটরে যাচাই করুন
                </span>
              </div>

              <div className="space-y-2">
                {place.topOperators.map((bus, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:border-emerald-500/50 transition-colors"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 text-[10px] font-black">
                          {idx + 1}
                        </span>
                        <span className="text-xs font-black text-zinc-900 dark:text-zinc-100">
                          {bus.nameBn}
                        </span>
                        <span className="text-[10px] text-zinc-400 font-mono hidden sm:inline">
                          ({bus.nameEn})
                        </span>
                        {bus.badgeBn && (
                          <span className="text-[9px] font-black bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 px-1.5 py-0.2 rounded-md">
                            {bus.badgeBn}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-zinc-500 dark:text-zinc-400 flex flex-wrap gap-x-2">
                        <span>{bus.coachTypeBn}</span>
                        <span>•</span>
                        <span>{bus.schedulesSnippetBn}</span>
                      </div>
                    </div>

                    <div className="flex items-center sm:flex-col sm:items-end justify-between shrink-0 gap-1 border-t sm:border-t-0 pt-1.5 sm:pt-0 border-zinc-100 dark:border-zinc-800">
                      <span className="text-xs font-mono font-black text-emerald-700 dark:text-emerald-400">
                        {bus.fareRangeBn}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {bus.counterHelpline && (
                          <a
                            href={"tel:" + bus.counterHelpline}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-zinc-600 dark:text-zinc-300 hover:text-emerald-600 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-lg cursor-pointer"
                            title="কাউন্টার হটলাইন"
                          >
                            <Phone className="h-2.5 w-2.5" />
                            <span>{bus.counterHelpline}</span>
                          </a>
                        )}
                        {bus.bookingUrl && (
                          <a
                            href={bus.bookingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-black text-white bg-emerald-600 hover:bg-emerald-700 px-2 py-0.5 rounded-lg shadow-xs cursor-pointer"
                          >
                            <span>ই-টিকিট</span>
                            <ExternalLink className="h-2.5 w-2.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-zinc-100 dark:border-zinc-800 pt-3 flex items-center justify-between gap-2">
            <span className="text-[11px] text-zinc-500">
              {lang === "bn" ? "ভাড়া ও শিডিউল যাত্রার আগে অপারেটরে যাচাই করুন" : "Verify fare and schedule with the operator before travel"}
            </span>
            <Link
              href="/tourist-places"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-300 hover:text-sky-800 bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 px-3 py-1.5 rounded-xl border border-sky-200 dark:border-sky-900 transition-colors shrink-0"
            >
              <span>{lang === "bn" ? "সব ভ্রমণ স্থান" : "All tourist places"}</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      ))}
    </div>
  </div>

        )}
      </div>
    </div>
  );
}
