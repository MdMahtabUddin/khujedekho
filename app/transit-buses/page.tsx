// app/transit-buses/page.tsx
// Dhaka city buses + tourist-spot bus services — modern Safarnama board.
//
// Data honesty:
// - Dhaka's local buses have NO public timetable and (except the
//   Dhaka Chaka fleet on BusKothay.com) NO public live GPS feed, so
//   this page shows no fake countdown, departed time, speed or
//   position. Route/stop/fare-range/operating-hour/frequency data is
//   a collected directory, labelled সংগৃহীত/আনুমানিক in the UI.
// - The one real live source: Dhaka Chaka buses publish GPS positions
//   on BusKothay.com (Track My Vehicle, launched 1 Aug 2026) — linked
//   as an external gateway, never simulated here.
// - BRTA fare facts: city bus ৳2.70/km, min ৳10 (minibus ৳2.60/৳8),
//   effective 22 Sep 2026 gazette; BRTA helpline 16107.
"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";

// Full Shohoz/BDTickets trip explorer — lazy chunk (collected datasets
// are large), loaded only when the intercity tab opens.
const BusTripExplorer = dynamic(() => import("@/components/BusTripExplorer"), {
  ssr: false,
  loading: () => (
    <div className="rounded-[2rem] bg-white p-6 text-sm font-semibold text-zinc-500 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:text-zinc-400 dark:ring-zinc-800">
      বাসের তালিকা লোড হচ্ছে…
    </div>
  ),
});
import { useLanguage } from "@/components/LanguageContext";
import { TOP_TOURIST_TRAVEL_PLACES } from "@/lib/travelDestinationsBusData";
import { DhakaLocalBusFinder } from "@/components/DhakaLocalBusFinder";
import { DHAKA_BUS_ROUTES } from "@/lib/dhakaCityBusesData";
import {
  BUS_DIVISIONS,
  BUS_OPERATORS,
  BUS_TERMINALS,
  INTERCITY_DESTINATIONS,
  type DivisionId,
  type TerminalId,
} from "@/lib/intercityBusData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import {
  SHOHOZ_COLLECTED_BN,
  SHOHOZ_COLLECTED_EN,
  TICKETING_BY_DISTRICT,
  shohozBookingUrl,
} from "@/lib/ticketingBusData";
import {
  ArrowLeft,
  ArrowRight,
  Bus,
  Clock3,
  Compass,
  ExternalLink,
  Info,
  MapPin,
  Navigation,
  Phone,
  PhoneCall,
  Satellite,
  Search,
  Ticket,
  Building2,
  ChevronDown,
} from "lucide-react";

const FAQ = [
  {
    qBn: "ঢাকার বাসের লাইভ অবস্থান কি দেখা যায়?",
    aBn: "শুধু ঢাকা চাকা বাসের ক্ষেত্রে হ্যাঁ — তাদের বাসে GPS ট্র্যাকিং চালু আছে এবং BusKothay.com-এ আসল লাইভ অবস্থান দেখা যায়। অন্যান্য লোকাল বাসের কোনো পাবলিক লাইভ GPS ফিড নেই, তাই এই পেজে অন্য বাসের অবস্থান অনুমান করে দেখানো হয় না।",
    qEn: "Can I see live bus locations in Dhaka?",
    aEn: "Only for Dhaka Chaka buses — they run GPS tracking and their real live position is on BusKothay.com. Other local buses have no public live GPS feed, so this page never simulates their position.",
  },
  {
    qBn: "বাস কখন ছাড়বে বা কত মিনিটে আসবে জানা যাবে কি?",
    aBn: "ঢাকার লোকাল বাসের প্রকাশিত কোনো টাইমটেবল নেই, তাই নির্দিষ্ট ছাড়ার সময় বা কাউন্টডাউন দেওয়া সম্ভব নয়। রুট কার্ডে সংগৃহীত আনুমানিক চলাচলের সময় ও ট্রিপ-ব্যবধান দেওয়া আছে — যানজটে প্রকৃত ব্যবধান বদলাতে পারে।",
    qEn: "Can I know when a bus will depart or arrive?",
    aEn: "Dhaka local buses have no published timetable, so exact departure times or countdowns are not possible. Route cards show collected approximate operating hours and trip gaps — actual gaps vary with traffic.",
  },
  {
    qBn: "ঢাকা সিটি বাসের ভাড়া কত?",
    aBn: "সরকারি প্রজ্ঞাপন অনুযায়ী ২২ সেপ্টেম্বর ২০২৬ থেকে ঢাকা মহানগরে বাসের ভাড়া প্রতি কিলোমিটারে ২.৭০ টাকা, সর্বনিম্ন ভাড়া ১০ টাকা (মিনিবাসে ২.৬০ টাকা/কিমি, সর্বনিম্ন ৮ টাকা)। বাসে প্রদর্শিত অনুমোদিত ভাড়া চার্টই চূড়ান্ত। শিক্ষার্থীদের হাফ পাস সিটি সার্ভিসে আইডি কার্ড সাপেক্ষে বহাল আছে।",
    qEn: "What is the Dhaka city bus fare?",
    aEn: "Per the government gazette effective 22 September 2026, Dhaka city bus fare is ৳2.70 per km with a ৳10 minimum (minibus ৳2.60/km, ৳8 minimum). The approved fare chart displayed in the bus is final. Student half fare applies on city services with ID card.",
  },
  {
    qBn: "ভাড়া বেশি নিলে অভিযোগ করবো কোথায়?",
    aBn: "বিআরটিএ হেল্পলাইন ১৬১০৭ নম্বরে কল করে অভিযোগ করা যায়। জরুরি সহায়তার জন্য জাতীয় জরুরি সেবা ৯৯৯।",
    qEn: "Where do I complain about overcharging?",
    aEn: "Call the BRTA helpline 16107. For emergencies, national emergency service 999.",
  },
  {
    qBn: "ভ্রমণ স্পটের বাসের ভাড়া ও শিডিউল কি নিশ্চিত?",
    aBn: "না, এগুলো সংগৃহীত আনুমানিক তথ্য। ঋতু, ছুটি ও চাহিদা অনুযায়ী ভাড়া ও শিডিউল বদলায় — টিকিট কাটার আগে অপারেটর বা বুকিং প্ল্যাটফর্মে যাচাই করুন।",
    qEn: "Are tourist-spot bus fares and schedules guaranteed?",
    aEn: "No, they are collected approximate figures. Fares and schedules change with season, holidays and demand — verify with the operator or booking platform before buying.",
  },
  {
    qBn: "ঢাকা থেকে সারাদেশে বাস কোন টার্মিনাল থেকে ছাড়ে?",
    aBn: "এই পেজে ৬৪ জেলার সবকটির তথ্য আছে। চট্টগ্রাম, কক্সবাজার, সিলেট, পাহাড়ি জেলা ও বরিশাল অঞ্চলের বাস মূলত সায়েদাবাদ–আরামবাগ থেকে; রাজশাহী, রংপুর, খুলনাসহ উত্তর ও দক্ষিণ-পশ্চিমের বাস গাবতলী থেকে; ময়মনসিংহ বিভাগের বাস মহাখালী থেকে; আর কাছের জেলার বাস গুলিস্তান–ফুলবাড়িয়া থেকেও ছাড়ে। অপারেটরভেদে কাউন্টার বদলাতে পারে — টিকিটে লেখা বোর্ডিং পয়েন্টই চূড়ান্ত।",
    qEn: "Which terminal do intercity buses leave from in Dhaka?",
    aEn: "This page covers all 64 districts. Chattogram, Cox's Bazar, Sylhet, hill districts and Barishal region mainly from Sayedabad–Arambagh; Rajshahi, Rangpur, Khulna and the north/south-west from Gabtoli; Mymensingh division from Mohakhali; nearby districts also from Gulistan–Fulbaria. Counters vary by operator — the boarding point printed on your ticket is final.",
  },
  {
    qBn: "আন্তঃজেলা বাসের ভাড়া কত?",
    aBn: "বিআরটিএর সেপ্টেম্বর ২০২৬-এ পুনঃনির্ধারিত তালিকা অনুযায়ী যেমন সায়েদাবাদ–চট্টগ্রাম ৫৯৩ টাকা (৫১ সিট), ঢাকা–কক্সবাজার ৯৬৭ টাকা, মহাখালী–ময়মনসিংহ ২৭৮ টাকা। এসি অপারেটরের ভাড়া এর চেয়ে বেশি ও আনুমানিক — এই পেজে যেখানে আনুমানিক লেখা আছে সেখানে কাউন্টার বা বুকিং প্ল্যাটফর্মে যাচাই করুন।",
    qEn: "What are intercity bus fares?",
    aEn: "Per BRTA's September 2026 refixed list, e.g. Sayedabad–Chattogram ৳593 (51-seat), Dhaka–Cox's Bazar ৳967, Mohakhali–Mymensingh ৳278. AC operator fares are higher and approximate — where this page says approximate, verify at the counter or booking platform.",
  },
  {
    qBn: "আন্তঃজেলা বাসের টিকিট অনলাইনে কোথায় পাবো?",
    aBn: "Shohoz (shohoz.com, হটলাইন ১৬৩৭৪) ও BDTickets (bdtickets.com, হটলাইন ১৬৪৬০) প্ল্যাটফর্মে ঢাকা থেকে বেশিরভাগ জেলার বাসের টিকিট অনলাইনে পাওয়া যায়। এই পেজের ‘সব বাস একসাথে খুঁজুন’ অংশে রুট বেছে Shohoz-এর সংগৃহীত সব ট্রিপের বিবরণ (অপারেটর, ছাড়ার সময়, ভাড়া, কোচ, বোর্ডিং পয়েন্ট) আর BDTickets-এর অপারেটর তালিকা এই পেজেই দেখতে পাবেন, বুকিং বোতামসহ। সংগৃহীত তথ্য ১৭ নভেম্বর ২০২৬-এর — নির্দিষ্ট তারিখের সময়, ভাড়া ও আসন বুকিং পেজেই চূড়ান্ত।",
    qEn: "Where can I buy intercity bus tickets online?",
    aEn: "Shohoz (shohoz.com, hotline 16374) and BDTickets (bdtickets.com, hotline 16460) sell online tickets from Dhaka to most districts. In the 'Search all buses in one place' section on this page, pick a route to see all collected Shohoz trip details (operator, departure, fare, coach, boarding points) and the BDTickets operator list right here, with booking buttons. Collected data is from 17 November 2026 — times, fares and seats for a travel date are final only on the booking page.",
  },
];

export default function BusRoutesPage() {
  const { lang } = useLanguage();
  const bn = lang === "bn";
  const num = (n: number) => (bn ? toBnDigit(n) : String(n));

  // URL tab sync — legacy intercity tab links land on travel spots.
  // Read via useSyncExternalStore so SSR/first paint stay consistent.
  const tabParam = useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).get("tab"),
    () => null
  );
  const [sectionOverride, setSectionOverride] = useState<
    "dhaka_city" | "intercity" | "travel_places" | null
  >(null);
  const busSection =
    sectionOverride ??
    (tabParam === "intercity" || tabParam === "long_route"
      ? "intercity"
      : tabParam &&
          !["dhaka_local", "dhaka", "local", "dhakabus"].includes(tabParam)
        ? "travel_places"
        : "dhaka_city");
  const setBusSection = setSectionOverride;
  const [now, setNow] = useState<Date | null>(null);

  // Live Dhaka clock (the only truly live element besides the
  // external Dhaka Chaka GPS gateway)
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  const dateLabel = now
    ? now.toLocaleDateString(bn ? "bn-BD" : "en-GB", {
        timeZone: "Asia/Dhaka",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";
  const clockLabel = now
    ? now.toLocaleTimeString(bn ? "bn-BD" : "en-US", {
        timeZone: "Asia/Dhaka",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
      })
    : "";

  const stats = [
    {
      label: bn ? "সংগৃহীত সিটি বাস রুট" : "Collected city bus routes",
      value: num(DHAKA_BUS_ROUTES.length),
    },
    {
      label: bn ? "জেলা (সারাদেশ)" : "Districts (nationwide)",
      value: num(INTERCITY_DESTINATIONS.length),
    },
    {
      label: bn ? "বিআরটিএ ভাড়া (প্রতি কিমি)" : "BRTA fare (per km)",
      value: bn ? "৳২.৭০" : "৳2.70",
    },
    {
      label: bn ? "সর্বনিম্ন ভাড়া (বাস)" : "Minimum fare (bus)",
      value: bn ? "৳১০" : "৳10",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f8fb] px-4 py-8 dark:bg-zinc-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <Link
          href="/transit"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:underline dark:text-sky-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {bn ? "সফরনামা • Safarnama-তে ফিরুন" : "Back to Safarnama"}
        </Link>

        {/* Hero */}
        <header className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#06263f] via-[#073a5e] to-[#0284c7] p-6 text-white shadow-lg shadow-sky-900/20 sm:p-8">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-cyan-300/10 blur-3xl"
          />
          <div className="relative">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-black ring-1 ring-white/25 backdrop-blur">
                <Bus className="h-3.5 w-3.5" />
                {bn
                  ? "বাস • ঢাকা সিটি + সারাদেশ আন্তঃজেলা"
                  : "Bus • Dhaka city + intercity nationwide"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-[11px] font-black text-amber-100 ring-1 ring-amber-300/40 backdrop-blur">
                <Info className="h-3.5 w-3.5" />
                {bn
                  ? "লোকাল বাসের পাবলিক টাইমটেবল নেই"
                  : "No public timetable for local buses"}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums text-sky-100/90">
                <Clock3 className="h-3.5 w-3.5" />
                {now
                  ? `${dateLabel} • ${bn ? "ঢাকা" : "Dhaka"} ${clockLabel}`
                  : bn
                    ? "ঢাকার সময় আসছে…"
                    : "Loading Dhaka time…"}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">
              {bn
                ? "বাস — ঢাকার ভেতরে ও সারাদেশে"
                : "Bus — Across Dhaka & All Bangladesh"}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sky-50/90">
              {bn
                ? `ঢাকা সিটির রুট-স্টপেজ-ভাড়া আর ৬৪ জেলার আন্তঃজেলা বাসের টার্মিনাল, অপারেটর ও বিআরটিএ নির্ধারিত ভাড়া — এক পেজেই। লোকাল বাসের প্রকাশিত টাইমটেবল বা (ঢাকা চাকা ছাড়া) লাইভ GPS নেই — তাই এখানে ভুয়া কাউন্টডাউন বা অনুমান করা অবস্থান দেখানো হয় না।`
                : `Dhaka city routes, stops and fares plus intercity terminals, operators and BRTA fixed fares for all 64 districts — on one page. Local buses have no published timetable and (except Dhaka Chaka) no live GPS — so no fake countdowns or simulated positions here.`}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="https://buskothay.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-black text-sky-800 transition hover:bg-sky-50"
              >
                <Satellite className="h-3.5 w-3.5" />
                {bn
                  ? "ঢাকা চাকা বাসের আসল লাইভ অবস্থান (BusKothay)"
                  : "Dhaka Chaka real live location (BusKothay)"}
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="tel:16107"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                {bn ? "বিআরটিএ হেল্পলাইন ১৬১০৭" : "BRTA helpline 16107"}
              </a>
            </div>

            <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/20 backdrop-blur"
                >
                  <dt className="text-[11px] font-semibold text-sky-100/80">
                    {s.label}
                  </dt>
                  <dd className="mt-0.5 text-xl font-black tabular-nums">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        {/* Real live location gateway */}
        <section className="rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-[#0284C7] ring-1 ring-sky-100 dark:bg-sky-950/60 dark:ring-sky-900">
              <Navigation className="h-6 w-6" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="flex flex-wrap items-center gap-2 text-base font-black text-zinc-900 dark:text-white">
                {bn ? "আসল লাইভ অবস্থান — শুধু ঢাকা চাকা" : "Real live location — Dhaka Chaka only"}
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-black text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  GPS LIVE
                </span>
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 sm:text-sm">
                {bn
                  ? "ঢাকা চাকা বাসে GPS ট্র্যাকিং চালু আছে — BusKothay.com-এ ম্যাপে তাদের আসল অবস্থান ও কাছের বাস দেখা যায়। বাকি লোকাল বাসের পাবলিক লাইভ ফিড এখনো নেই; সরকারি উদ্যোগে সব গণপরিবহনে GPS বাধ্যতামূলক হচ্ছে, ফিড এলে এখানেই যুক্ত হবে। ততদিন রুট কার্ডের সংগৃহীত আনুমানিক ট্রিপ-ব্যবধানই ভরসা।"
                  : "Dhaka Chaka buses run GPS tracking — see their real position and nearest bus on the map at BusKothay.com. Other local buses have no public live feed yet; GPS is becoming mandatory for all public transport, and the feed will be added here when available. Until then, route cards show collected approximate trip gaps."}
              </p>
            </div>
            <a
              href="https://buskothay.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0284C7] px-4 py-2.5 text-xs font-black text-white transition hover:bg-sky-700"
            >
              {bn ? "লাইভ ম্যাপ খুলুন" : "Open live map"}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* Section switcher */}
        <div
          className="grid grid-cols-3 gap-1 rounded-full bg-white p-1 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800"
          role="tablist"
          aria-label={bn ? "বাস বিভাগ" : "Bus sections"}
        >
          {(
            [
              {
                id: "dhaka_city" as const,
                icon: Bus,
                labelBn: "ঢাকা সিটি বাস",
                labelEn: "Dhaka City Bus",
              },
              {
                id: "intercity" as const,
                icon: Building2,
                labelBn: "সারাদেশ আন্তঃজেলা",
                labelEn: "Intercity nationwide",
              },
              {
                id: "travel_places" as const,
                icon: Compass,
                labelBn: "ভ্রমণ স্পটের বাস",
                labelEn: "Tourist-spot buses",
              },
            ]
          ).map((tab) => {
            const active = busSection === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setBusSection(tab.id)}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-black transition sm:text-sm ${
                  active
                    ? "bg-[#0284C7] text-white shadow-sm"
                    : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                }`}
              >
                <Icon className="h-4 w-4" />
                {bn ? tab.labelBn : tab.labelEn}
              </button>
            );
          })}
        </div>

        {busSection === "dhaka_city" ? (
          <DhakaLocalBusFinder />
        ) : busSection === "intercity" ? (
          <IntercitySection bn={bn} num={num} />
        ) : (
          <section className="space-y-4">
            <div className="rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-6">
              <h2 className="text-lg font-black tracking-tight text-zinc-900 dark:text-white sm:text-xl">
                {bn
                  ? "শীর্ষ ৮ ভ্রমণ স্পটের বাস সার্ভিস"
                  : "Bus services for top 8 tourist spots"}
              </h2>
              <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 sm:text-sm">
                {bn
                  ? "প্রতিটি গন্তব্যের পরিচিত অপারেটর, ঢাকার বোর্ডিং পয়েন্ট এবং সংগৃহীত আনুমানিক ভাড়া ও শিডিউল। ভাড়া-শিডিউল ঋতু ও ছুটি অনুযায়ী বদলায় — টিকিটের আগে অপারেটরে যাচাই করুন।"
                  : "Known operators, Dhaka boarding points and collected approximate fares and schedules per destination. Fares and schedules change with season and holidays — verify with the operator before buying."}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {TOP_TOURIST_TRAVEL_PLACES.map((place) => (
                <article
                  key={place.id}
                  className="flex flex-col justify-between gap-4 rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-zinc-200/70 transition hover:ring-sky-300 dark:bg-zinc-900 dark:ring-zinc-800 dark:hover:ring-sky-800 sm:p-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-base font-black text-zinc-900 dark:text-white">
                          {bn ? place.nameBn : place.nameEn}
                        </h3>
                        <p className="mt-0.5 line-clamp-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                          {place.taglineBn}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-black tabular-nums text-sky-700 ring-1 ring-sky-100 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-900">
                        {num(place.distanceKm)} {bn ? "কিমি" : "km"} •{" "}
                        {place.estTravelTimeBn}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {place.keyAttractions.map((att) => (
                        <span
                          key={att}
                          className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                        >
                          {att}
                        </span>
                      ))}
                    </div>

                    <p className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                      <span>
                        <strong className="font-bold text-zinc-700 dark:text-zinc-200">
                          {bn ? "ঢাকার বোর্ডিং: " : "Dhaka boarding: "}
                        </strong>
                        {place.popularBoardingDhaka}
                      </span>
                    </p>

                    <div className="space-y-2">
                      {place.topOperators.map((bus) => (
                        <div
                          key={`${place.id}-${bus.operatorCode}-${bus.nameEn}`}
                          className="rounded-2xl bg-zinc-50/80 p-3 ring-1 ring-zinc-200/70 dark:bg-zinc-800/50 dark:ring-zinc-700/60"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-black text-zinc-900 dark:text-white">
                              {bn ? bus.nameBn : bus.nameEn}
                            </span>
                            {bus.badgeBn && (
                              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-black text-amber-700 ring-1 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800">
                                {bus.badgeBn}
                              </span>
                            )}
                            <span className="ml-auto text-xs font-black tabular-nums text-emerald-700 dark:text-emerald-400">
                              {bus.fareRangeBn}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                            {bus.coachTypeBn} •{" "}
                            {bn ? "সংগৃহীত শিডিউল: " : "Collected schedule: "}
                            {bus.schedulesSnippetBn}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-1.5">
                            {bus.counterHelpline && (
                              <a
                                href={`tel:${bus.counterHelpline.replace(/[^+\d]/g, "")}`}
                                className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-zinc-700 ring-1 ring-zinc-200 transition hover:ring-sky-300 dark:bg-zinc-900 dark:text-zinc-200 dark:ring-zinc-700"
                              >
                                <Phone className="h-3 w-3" />
                                {bus.counterHelpline}
                              </a>
                            )}
                            {bus.bookingUrl && (
                              <a
                                href={bus.bookingUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full bg-[#0284C7] px-2.5 py-1 text-[11px] font-black text-white transition hover:bg-sky-700"
                              >
                                <Ticket className="h-3 w-3" />
                                {bn ? "ই-টিকিট" : "E-ticket"}
                              </a>
                            )}
                            <span className="text-[10px] font-semibold text-zinc-400">
                              {bn
                                ? "ভাড়া/শিডিউল আনুমানিক — যাচাই করুন"
                                : "Fare/schedule approximate — verify"}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800">
                    <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      {bn
                        ? "ঘুরে দেখো-তে স্থানটির বিস্তারিত দেখুন"
                        : "See the place in GhureDekho"}
                    </span>
                    <Link
                      href="/tourist-places"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1.5 text-xs font-black text-sky-700 ring-1 ring-sky-100 transition hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-900"
                    >
                      {bn ? "সব ভ্রমণ স্থান" : "All tourist places"}
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* FAQ (visible copy of layout.tsx FAQPage schema) */}
        <section className="rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-6">
          <h2 className="text-base font-black text-zinc-900 dark:text-white sm:text-lg">
            {bn ? "সাধারণ জিজ্ঞাসা" : "Frequently asked questions"}
          </h2>
          <div className="mt-4 space-y-3">
            {FAQ.map((item) => (
              <details
                key={item.qEn}
                className="group rounded-2xl bg-zinc-50/80 p-4 ring-1 ring-zinc-200/70 dark:bg-zinc-800/50 dark:ring-zinc-700/60"
              >
                <summary className="cursor-pointer list-none text-sm font-black text-zinc-900 marker:hidden dark:text-white">
                  {bn ? item.qBn : item.qEn}
                </summary>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-sm">
                  {bn ? item.aBn : item.aEn}
                </p>
              </details>
            ))}
          </div>
          <p className="mt-4 flex items-start gap-1.5 text-[11px] leading-relaxed text-zinc-400">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            {bn
              ? "রুট, স্টপেজ, চলাচলের সময়, ট্রিপ-ব্যবধান ও ভাড়ার পরিসর সংগৃহীত তথ্য — রুট ও ভাড়া বদলাতে পারে, বাসে প্রদর্শিত অনুমোদিত ভাড়া চার্ট ও কাউন্টারের তথ্যই চূড়ান্ত।"
              : "Routes, stops, operating hours, trip gaps and fare ranges are collected data — routes and fares can change; the approved fare chart displayed in the bus and counter information are final."}
          </p>
        </section>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// Intercity (সারাদেশ) section — terminal guide, destination search,
// operator cards. No schedules are shown: operators publish no single
// public timetable, so exact departure times come from the counter /
// booking platform (linked, verified only).
// ------------------------------------------------------------------

// Shohoz + BDTickets collected details for one district card.
// Shohoz: collected snapshot 17 Nov 2026 (trips, sampled fare range,
// sample departure times, frequent boarding points) — not live.
// BDTickets: collected route/operator directory + booking link only.
function TicketingDetails({
  districtId,
  bn,
  num,
}: {
  districtId: string;
  bn: boolean;
  num: (n: number) => string;
}) {
  const t = TICKETING_BY_DISTRICT[districtId];
  if (!t) return null;
  const money = (n: number) =>
    bn ? `৳${toBnDigit(n.toLocaleString("en-IN"))}` : `৳${n.toLocaleString("en-IN")}`;
  const time = (hhmm: string) => {
    const [h, m] = hhmm.split(":").map(Number);
    const period = bn
      ? h < 4
        ? "রাত"
        : h < 12
          ? "সকাল"
          : h < 16
            ? "দুপুর"
            : h < 19
              ? "বিকাল"
              : "রাত"
      : h < 12
        ? "AM"
        : "PM";
    const dh = h === 0 ? 12 : h > 12 ? h - 12 : h;
    return bn
      ? `${period} ${toBnDigit(dh)}:${toBnDigit(String(m).padStart(2, "0"))}`
      : `${dh}:${String(m).padStart(2, "0")} ${period}`;
  };
  return (
    <div className="space-y-3">
      {t.shohoz.map((r) => (
        <div
          key={r.cityEn}
          className="rounded-2xl bg-sky-50/70 p-3 ring-1 ring-sky-100 dark:bg-sky-950/40 dark:ring-sky-900"
        >
          <p className="flex flex-wrap items-center gap-1.5 text-[11px] font-black text-sky-800 dark:text-sky-200">
            <Ticket className="h-3.5 w-3.5" />
            {bn ? "Shohoz-এ বাস" : "Buses on Shohoz"}
            {r.labelBn ? (
              <span className="font-bold text-sky-600 dark:text-sky-300">
                ({bn ? r.labelBn : r.labelEn})
              </span>
            ) : null}
            <span className="ml-auto font-bold tabular-nums text-sky-600 dark:text-sky-300">
              {num(r.trips)} {bn ? "টি ট্রিপ তালিকাভুক্ত" : "trips listed"}
            </span>
          </p>
          {r.fareMin ? (
            <p className="mt-1.5 text-xs font-black tabular-nums text-zinc-800 dark:text-zinc-100">
              {bn ? "ভাড়া" : "Fare"} {money(r.fareMin)}
              {r.fareMax && r.fareMax !== r.fareMin ? ` – ${money(r.fareMax)}` : ""}
              <span className="ml-1 font-semibold text-zinc-400">
                ({bn ? `সংগৃহীত, ${SHOHOZ_COLLECTED_BN}` : `collected, ${SHOHOZ_COLLECTED_EN}`})
              </span>
            </p>
          ) : null}
          {r.sampleTimes.length ? (
            <p className="mt-1 flex flex-wrap items-center gap-1 text-[11px] font-semibold tabular-nums text-zinc-600 dark:text-zinc-300">
              <Clock3 className="h-3 w-3 shrink-0 text-[#0284C7]" />
              {bn ? "নমুনা ছাড়ার সময়:" : "Sample departures:"}{" "}
              {r.sampleTimes.map(time).join(" · ")}
            </p>
          ) : null}
          {r.boarding.length ? (
            <p className="mt-1 flex items-start gap-1 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-[#0284C7]" />
              {bn ? "বোর্ডিং:" : "Boarding:"} {r.boarding.join(", ")}
            </p>
          ) : null}
          {r.operators.length ? (
            <p className="mt-1 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              {r.operators.join(" · ")}
            </p>
          ) : null}
          <a
            href={shohozBookingUrl(r.cityEn)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#0284C7] px-3 py-1.5 text-[11px] font-black text-white transition hover:bg-sky-700"
          >
            <Ticket className="h-3 w-3" />
            {bn ? "Shohoz-এ টিকিট দেখুন" : "See tickets on Shohoz"}
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      ))}
      {t.bdtickets ? (
        <div className="rounded-2xl bg-emerald-50/70 p-3 ring-1 ring-emerald-100 dark:bg-emerald-950/40 dark:ring-emerald-900">
          <p className="flex flex-wrap items-center gap-1.5 text-[11px] font-black text-emerald-800 dark:text-emerald-200">
            <Ticket className="h-3.5 w-3.5" />
            {bn ? "BDTickets-এ বাস" : "Buses on BDTickets"}
            {t.bdtickets.labelBn ? (
              <span className="font-bold text-emerald-600 dark:text-emerald-300">
                ({bn ? t.bdtickets.labelBn : t.bdtickets.labelEn})
              </span>
            ) : null}
          </p>
          {t.bdtickets.operators.length ? (
            <p className="mt-1 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              {t.bdtickets.operators.join(" · ")}
            </p>
          ) : null}
          <p className="mt-1 text-[11px] text-zinc-400">
            {bn
              ? "ছাড়ার সময় ও ভাড়া বুকিং পেজে তারিখ অনুযায়ী চূড়ান্ত"
              : "Departure times and fares are final on the booking page for your date"}
          </p>
          <a
            href={t.bdtickets.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1.5 text-[11px] font-black text-white transition hover:bg-emerald-700"
          >
            <Ticket className="h-3 w-3" />
            {bn ? "BDTickets-এ টিকিট দেখুন" : "See tickets on BDTickets"}
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      ) : null}
    </div>
  );
}

function IntercitySection({
  bn,
  num,
}: {
  bn: boolean;
  num: (n: number) => string;
}) {
  const [query, setQuery] = useState("");
  const [terminal, setTerminal] = useState<TerminalId | "all">("all");
  const [division, setDivision] = useState<DivisionId | "all">("all");
  const [expanded, setExpanded] = useState<string | null>(null);
  const q = query.trim().toLowerCase();
  const destinations = INTERCITY_DESTINATIONS.filter((d) => {
    if (terminal !== "all" && d.terminal !== terminal) return false;
    if (division !== "all" && d.division !== division) return false;
    if (!q) return true;
    return (
      d.nameBn.includes(query.trim()) ||
      d.nameEn.toLowerCase().includes(q) ||
      d.divisionBn.includes(query.trim()) ||
      d.divisionEn.toLowerCase().includes(q) ||
      d.operators.some((o) => o.toLowerCase().includes(q))
    );
  });
  const terminalName = (id: TerminalId) => {
    if (id === "dhaka") return bn ? "ঢাকা সিটি" : "Dhaka city";
    const t = BUS_TERMINALS.find((x) => x.id === id);
    return t ? (bn ? t.nameBn : t.nameEn) : id;
  };

  return (
    <section className="space-y-4">
      {/* Full Shohoz + BDTickets trip explorer */}
      <BusTripExplorer bn={bn} num={num} />

      {/* Terminal guide */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {BUS_TERMINALS.map((t) => (
          <article
            key={t.id}
            className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-[#0284C7] ring-1 ring-sky-100 dark:bg-sky-950/60 dark:ring-sky-900">
                <Building2 className="h-5 w-5" />
              </span>
              <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                {bn ? t.nameBn : t.nameEn}
              </h3>
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
              {bn ? t.areaBn : t.areaEn}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
              {bn ? t.servesBn : t.servesEn}
            </p>
            <p className="mt-3 text-[11px] font-black tabular-nums text-sky-700 dark:text-sky-400">
              {num(
                INTERCITY_DESTINATIONS.filter((d) => d.terminal === t.id)
                  .length
              )}{" "}
              {bn ? "টি জেলা এই টার্মিনাল থেকে" : "districts from this terminal"}
            </p>
          </article>
        ))}
      </div>


      {/* Shohoz + BDTickets platform banner */}
      <div className="rounded-[2rem] bg-gradient-to-r from-sky-700 to-[#0284C7] p-4 text-white shadow-sm sm:p-6">
        <h2 className="flex items-center gap-2 text-base font-black sm:text-lg">
          <Ticket className="h-5 w-5" />
          {bn
            ? "অনলাইনে টিকিট: Shohoz ও BDTickets"
            : "Online tickets: Shohoz & BDTickets"}
        </h2>
        <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-sky-100 sm:text-sm">
          {bn
            ? `উপরের ‘সব বাস একসাথে খুঁজুন’ অংশে রুট বাছলেই Shohoz-এর সংগৃহীত সব ট্রিপের বিবরণ ও BDTickets-এর অপারেটর তালিকা এই পেজেই পাবেন (${SHOHOZ_COLLECTED_BN} সংগৃহীত)। নির্দিষ্ট তারিখের সময়, ভাড়া ও আসন বুকিং পেজেই চূড়ান্ত।`
            : `Pick a route in 'Search all buses in one place' above for all collected Shohoz trip details and the BDTickets operator list right on this page (collected ${SHOHOZ_COLLECTED_EN}). Times, fares and seats for your date are final only on the booking page.`}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <a
            href="https://www.shohoz.com/bus-tickets"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-black text-sky-800 transition hover:bg-sky-50"
          >
            Shohoz <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href="tel:16374"
            className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-black tabular-nums text-white ring-1 ring-white/40 transition hover:bg-white/25"
          >
            <Phone className="h-3 w-3" /> {bn ? "Shohoz হটলাইন" : "Shohoz hotline"} {num(16374)}
          </a>
          <a
            href="https://bdtickets.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-black text-emerald-800 transition hover:bg-emerald-50"
          >
            BDTickets <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href="tel:16460"
            className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-black tabular-nums text-white ring-1 ring-white/40 transition hover:bg-white/25"
          >
            <Phone className="h-3 w-3" /> {bn ? "BDTickets হটলাইন" : "BDTickets hotline"} {num(16460)}
          </a>
        </div>
      </div>

      {/* Search + terminal filter */}
      <div className="rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-6">
        <h2 className="text-lg font-black tracking-tight text-zinc-900 dark:text-white sm:text-xl">
          {bn ? "কোথায় যাবেন? ৬৪ জেলার সব বাস" : "Where are you going? Buses to all 64 districts"}
        </h2>
        <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 sm:text-sm">
          {bn
            ? "বিভাগ বেছে বা জেলা খুঁজলেই কোন টার্মিনাল থেকে ছাড়ে, পরিচিত অপারেটর আর ভাড়ার ধারণা পাবেন। ছাড়ার নির্দিষ্ট সময় অপারেটরের কাউন্টার বা বুকিং প্ল্যাটফর্মে জানা যাবে — একক প্রকাশিত টাইমটেবল নেই বলে এখানে সময় বানানো হয়নি।"
            : "Pick a division or search a district for its departure terminal, known operators and fare idea. Exact departure times come from the operator counter or booking platform — there is no single published timetable, so no times are invented here."}
        </p>
        <div className="relative mt-4">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              bn
                ? "গন্তব্য বা অপারেটর খুঁজুন — যেমন কক্সবাজার, Green Line"
                : "Search destination or operator — e.g. Cox's Bazar, Green Line"
            }
            className="w-full rounded-full bg-zinc-50 py-3 pl-11 pr-4 text-sm font-semibold text-zinc-900 ring-1 ring-zinc-200 outline-none transition placeholder:text-zinc-400 focus:ring-2 focus:ring-[#0284C7] dark:bg-zinc-800/60 dark:text-white dark:ring-zinc-700"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {(
            [
              { id: "all" as const, bn: "সব টার্মিনাল", en: "All terminals" },
              ...BUS_TERMINALS.map((t) => ({
                id: t.id as TerminalId | "all",
                bn: t.nameBn,
                en: t.nameEn,
              })),
            ]
          ).map((chip) => {
            const active = terminal === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setTerminal(chip.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-black transition ${
                  active
                    ? "bg-[#0284C7] text-white"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                }`}
              >
                {bn ? chip.bn : chip.en}
              </button>
            );
          })}
          <span className="ml-auto self-center text-[11px] font-bold tabular-nums text-zinc-400">
            {num(destinations.length)} {bn ? "টি জেলা" : "districts"}
          </span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {(
            [
              { id: "all" as const, bn: "সব বিভাগ", en: "All divisions" },
              ...BUS_DIVISIONS.map((dv) => ({
                id: dv.id as DivisionId | "all",
                bn: `${dv.nameBn} বিভাগ`,
                en: `${dv.nameEn} division`,
              })),
            ]
          ).map((chip) => {
            const active = division === chip.id;
            const count =
              chip.id === "all"
                ? INTERCITY_DESTINATIONS.length
                : INTERCITY_DESTINATIONS.filter((d) => d.division === chip.id)
                    .length;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setDivision(chip.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-black transition ${
                  active
                    ? "bg-emerald-600 text-white"
                    : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-900"
                }`}
              >
                {bn ? chip.bn : chip.en} ({num(count)})
              </button>
            );
          })}
        </div>
      </div>

      {/* Destination cards */}
      {destinations.length === 0 ? (
        <div className="rounded-[2rem] bg-white p-8 text-center text-sm font-semibold text-zinc-500 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:text-zinc-400 dark:ring-zinc-800">
          {bn
            ? "এই নামে গন্তব্য পাওয়া যায়নি — অন্য বানানে খুঁজুন বা টার্মিনাল ফিল্টার বদলান।"
            : "No destination found — try another spelling or terminal filter."}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d) => (
            <article
              key={d.id}
              className="flex flex-col gap-3 rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-zinc-200/70 transition hover:ring-sky-300 dark:bg-zinc-900 dark:ring-zinc-800 dark:hover:ring-sky-800"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-black text-zinc-900 dark:text-white">
                    {d.id === "dhaka"
                      ? bn
                        ? "ঢাকা (সিটি বাস)"
                        : "Dhaka (city bus)"
                      : bn
                        ? `ঢাকা → ${d.nameBn}`
                        : `Dhaka → ${d.nameEn}`}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                    {bn ? `${d.divisionBn} বিভাগ` : `${d.divisionEn} division`}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-black text-sky-700 ring-1 ring-sky-100 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-900">
                  {terminalName(d.terminal)}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {d.operators.length === 0 ? (
                  <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    {bn
                      ? "স্থানীয়/আঞ্চলিক অপারেটর — কাউন্টারে যাচাই করুন"
                      : "Local/regional operators — verify at counter"}
                  </span>
                ) : null}
                {d.operators.map((op) => (
                  <span
                    key={op}
                    className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    {op}
                  </span>
                ))}
              </div>

              <div className="mt-auto space-y-1.5 border-t border-zinc-100 pt-3 dark:border-zinc-800">
                {d.brtaFareBn ? (
                  <p className="text-xs font-black tabular-nums text-emerald-700 dark:text-emerald-400">
                    {bn ? d.brtaFareBn : d.brtaFareEn}
                    <span className="ml-1 font-semibold text-zinc-400">
                      ({bn ? "সেপ্টেম্বর ২০২৬" : "Sep 2026"})
                    </span>
                  </p>
                ) : null}
                {d.approxFareBn ? (
                  <p className="text-xs font-bold tabular-nums text-zinc-600 dark:text-zinc-300">
                    {bn ? d.approxFareBn : d.approxFareEn}
                  </p>
                ) : null}
                {!d.brtaFareBn && !d.approxFareBn ? (
                  <p className="text-xs font-semibold text-zinc-400">
                    {bn
                      ? "ভাড়া কাউন্টারে যাচাই করুন"
                      : "Verify fare at the counter"}
                  </p>
                ) : null}
                {d.noteBn ? (
                  <p className="text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {bn ? d.noteBn : d.noteEn}
                  </p>
                ) : null}
                {TICKETING_BY_DISTRICT[d.id] ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setExpanded(expanded === d.id ? null : d.id)
                      }
                      aria-expanded={expanded === d.id}
                      className="inline-flex items-center gap-1 self-start rounded-full bg-sky-50 px-3 py-1.5 text-[11px] font-black text-sky-700 ring-1 ring-sky-100 transition hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-900 dark:hover:bg-sky-900/60"
                    >
                      <Ticket className="h-3 w-3" />
                      {bn ? "বাসের বিবরণ ও টিকিট" : "Bus details & tickets"}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${expanded === d.id ? "rotate-180" : ""}`}
                      />
                    </button>
                    {expanded === d.id ? (
                      <TicketingDetails districtId={d.id} bn={bn} num={num} />
                    ) : null}
                  </>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Operator cards */}
      <div className="rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-6">
        <h2 className="text-base font-black text-zinc-900 dark:text-white sm:text-lg">
          {bn ? "পরিচিত আন্তঃজেলা অপারেটর" : "Known intercity operators"}
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 sm:text-sm">
          {bn
            ? "টিকিট অপারেটরের কাউন্টার, অফিসিয়াল সাইট, Shohoz ও BDTickets প্ল্যাটফর্মে পাওয়া যায়। যাচাই করা লিংক/হটলাইনই শুধু দেওয়া হয়েছে।"
            : "Tickets at operator counters, official sites, and the Shohoz and BDTickets platforms. Only verified links/hotlines are shown."}
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {BUS_OPERATORS.map((op) => (
            <div
              key={op.nameEn}
              className="rounded-2xl bg-zinc-50/80 p-4 ring-1 ring-zinc-200/70 dark:bg-zinc-800/50 dark:ring-zinc-700/60"
            >
              <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                {bn ? op.nameBn : op.nameEn}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                {bn ? op.routesBn : op.routesEn}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {op.hotline ? (
                  <a
                    href={`tel:${op.hotline.replace(/[^+\d]/g, "")}`}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold tabular-nums text-zinc-700 ring-1 ring-zinc-200 transition hover:ring-sky-300 dark:bg-zinc-900 dark:text-zinc-200 dark:ring-zinc-700"
                  >
                    <Phone className="h-3 w-3" />
                    {op.hotline}
                  </a>
                ) : null}
                {op.bookingUrl ? (
                  <a
                    href={op.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#0284C7] px-2.5 py-1 text-[11px] font-black text-white transition hover:bg-sky-700"
                  >
                    <Ticket className="h-3 w-3" />
                    {bn ? op.bookingLabelBn : op.bookingLabelEn}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : null}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 flex items-start gap-1.5 text-[11px] leading-relaxed text-zinc-400">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {bn
            ? "টার্মিনাল বিভাজন প্রচলিত ব্যবস্থা অনুযায়ী; অপারেটরভেদে অন্য কাউন্টার থেকেও ছাড়তে পারে — টিকিটে লেখা বোর্ডিং পয়েন্ট ও সময়ই চূড়ান্ত। ঈদ/ছুটির মৌসুমে আগাম টিকিট কাটুন।"
            : "Terminal split follows the established arrangement; operators may also depart from other counters — the boarding point and time printed on your ticket are final. Book early in Eid/holiday season."}
        </p>
      </div>
    </section>
  );
}
