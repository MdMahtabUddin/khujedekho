// app/transit-launches/page.tsx
// Bangladesh launch schedule board + BIWTC ferry ghat directory.
//
// Data honesty:
// - There is NO reliable free AIS/live-position feed for Bangladeshi
//   launches, so this page shows NO live position, speed, progress or
//   "currently at X ghat" claim. Everything time-based is derived
//   from the published timetable in BANGLADESH_LAUNCH_DATABASE and
//   labelled শিডিউলভিত্তিক (schedule-based): "ছাড়তে বাকি" /
//   "ছাড়ার সময় পেরিয়েছে … আগে" is timetable arithmetic against
//   the Dhaka clock, not tracking. Launches run on rotation, so a
//   listed vessel may not sail today — confirm at the ghat/operator.
// - getAllLiveLaunches()/getLiveLaunchStatus() in
//   lib/launchLiveTracking.ts fabricate progress %, speed, current
//   river location, next-stop ETA and passed/current stoppages from
//   elapsed time, and invent a +30 min down-line departure offset.
//   None of that is used here; only the static database is read.
// - lib/ferryWaterwaysLive.ts generates waiting truck/bus/car counts,
//   queue status, active-ferry counts/names, wait times and channel
//   conditions from a seeded time-of-day model. None of that is
//   shown; only static ghat facts (name, river, route, connecting
//   districts, typical crossing duration, listed ferry allocation)
//   are used. Unverified per-ghat phone numbers are not shown —
//   the official contact given is the BIWTA hotline 16113.
// - Cabin fares come from the database and are labelled আনুমানিক /
//   অপারেটরে যাচাই করুন. Cabin availability ("উপলব্ধ/সীমিত আসন")
//   and passenger capacity in the data are not shown: availability
//   is invented and capacity is unverified.
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { BANGLADESH_LAUNCH_DATABASE } from "@/lib/launchLiveTracking";
import { getLiveFerryGhats } from "@/lib/ferryWaterwaysLive";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import {
  Ship,
  Search,
  Phone,
  X,
  ExternalLink,
  ArrowLeft,
  ArrowUpRight,
  CalendarClock,
  CircleAlert,
  Clock3,
  MapPin,
  ChevronDown,
} from "lucide-react";

type Launch = (typeof BANGLADESH_LAUNCH_DATABASE)[number];
type BoardStatus = "upcoming" | "departed-window";
type StatusFilter = "all" | BoardStatus;

interface BoardRow {
  launch: Launch;
  depMinutes: number;
  /** Minutes until scheduled departure; negative once it has passed. */
  diff: number;
  status: BoardStatus;
  /** Sort key: upcoming first (soonest), then departed-window. */
  sortKey: number;
}

// Keyed by string: the database currently has no biwtc_steamer entry,
// but the category exists in the lib's type union.
const CATEGORY: Record<string, { bn: string; en: string }> = {
  night_luxury: { bn: "রাতের লঞ্চ", en: "Night launch" },
  day_highspeed: { bn: "ডে / হাইস্পিড", en: "Day / high-speed" },
  biwtc_steamer: { bn: "বিআইডব্লিউটিসি স্টিমার", en: "BIWTC steamer" },
  tourist_cruise: { bn: "পর্যটন ক্রুজ", en: "Tourist cruise" },
};

function dhakaNow(): { minutes: number; clock: string; dateLabel: string } {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? "0");
  const h = get("hour") % 24;
  const m = get("minute");
  const s = get("second");
  const pad = (n: number) => String(n).padStart(2, "0");
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return {
    minutes: h * 60 + m,
    clock: `${h12}:${pad(m)}:${pad(s)} ${h >= 12 ? "PM" : "AM"}`,
    dateLabel: now.toLocaleDateString("bn-BD", {
      timeZone: "Asia/Dhaka",
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
  };
}

/** "রাত ৮:৪৫" / "8:45 PM" from minutes-of-day. */
function formatMinutes(total: number, bn: boolean): string {
  const t = ((Math.round(total) % 1440) + 1440) % 1440;
  const h = Math.floor(t / 60);
  const m = t % 60;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const time = `${h12}:${String(m).padStart(2, "0")}`;
  if (!bn) return `${time} ${h >= 12 ? "PM" : "AM"}`;
  const period =
    h < 4 ? "রাত" : h < 6 ? "ভোর" : h < 12 ? "সকাল" : h < 15 ? "দুপুর" : h < 18 ? "বিকাল" : h < 20 ? "সন্ধ্যা" : "রাত";
  return `${period} ${toBnDigit(time)}`;
}

function durationLabel(minutes: number, bn: boolean): string {
  const abs = Math.abs(Math.round(minutes));
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  if (bn) {
    if (h === 0) return `${toBnDigit(m)} মিনিট`;
    if (m === 0) return `${toBnDigit(h)} ঘণ্টা`;
    return `${toBnDigit(h)} ঘণ্টা ${toBnDigit(m)} মিনিট`;
  }
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} hr`;
  return `${h} hr ${m} min`;
}

const ROUTE_CHIPS: { id: string; bn: string; en: string; match?: (l: Launch) => boolean }[] = [
  { id: "all", bn: "সব নৌযান", en: "All vessels" },
  { id: "barishal", bn: "ঢাকা ⇄ বরিশাল", en: "Barishal", match: (l) => l.routeBn.includes("বরিশাল") },
  { id: "chandpur", bn: "ঢাকা ⇄ চাঁদপুর", en: "Chandpur", match: (l) => l.routeBn.includes("চাঁদপুর") },
  {
    id: "bhola",
    bn: "ভোলা ও ইলিশা",
    en: "Bhola",
    match: (l) => l.routeBn.includes("ভোলা") || l.routeBn.includes("চরফ্যাশন"),
  },
  {
    id: "patuakhali",
    bn: "পটুয়াখালী ও বরগুনা",
    en: "Patuakhali",
    match: (l) =>
      l.routeBn.includes("পটুয়াখালী") || l.routeBn.includes("বরগুনা") || l.routeBn.includes("ঝালকাঠি"),
  },
  {
    id: "monpura",
    bn: "মনপুরা ও হাতিয়া",
    en: "Monpura & Hatiya",
    match: (l) =>
      l.routeBn.includes("মনপুরা") || l.routeBn.includes("হাতিয়া") || l.routeBn.includes("নিঝুম"),
  },
  {
    id: "saint-martin",
    bn: "সেন্টমার্টিন",
    en: "Saint Martin",
    match: (l) => l.routeBn.includes("সেন্টমার্টিন") || l.destinationBn.includes("সেন্টমার্টিন"),
  },
  {
    id: "sundarban",
    bn: "সুন্দরবন ও মোংলা",
    en: "Sundarban",
    match: (l) => l.routeBn.includes("সুন্দরবন") || l.routeBn.includes("মোংলা") || l.routeBn.includes("খুলনা"),
  },
  { id: "highspeed", bn: "ডে / হাইস্পিড", en: "Day / high-speed", match: (l) => l.serviceCategory === "day_highspeed" },
  { id: "steamer", bn: "স্টিমার", en: "Steamer", match: (l) => (l.serviceCategory as string) === "biwtc_steamer" },
];

/** Visible FAQ — must match the FAQPage schema in layout.tsx. */
const FAQS: { qBn: string; aBn: string; qEn: string; aEn: string }[] = [
  {
    qBn: "ঢাকা সদরঘাট থেকে বরিশাল ও ভোলার লঞ্চ কখন ছাড়ে?",
    aBn: "শিডিউল অনুযায়ী ঢাকা সদরঘাট থেকে প্রতিদিন সন্ধ্যা ৬টা থেকে রাত ৯টার মধ্যে বরিশাল, পটুয়াখালী, ভোলা ও বরগুনাগামী বেশিরভাগ লঞ্চ ছাড়ে। লঞ্চ রোটেশনে চলে — আজ কোনটি চলবে, তা ঘাটে বা অপারেটরে যাচাই করুন।",
    qEn: "When do launches leave Sadarghat for Barishal and Bhola?",
    aEn: "Per the timetable, most launches for Barishal, Patuakhali, Bhola and Barguna leave Sadarghat between 6 PM and 9 PM. Launches run on rotation — confirm today's vessel at the ghat or with the operator.",
  },
  {
    qBn: "লঞ্চের ডেক ও এসি কেবিনের ভাড়া কত?",
    aBn: "এই পেজের ভাড়া আনুমানিক: ঢাকা–বরিশাল রুটে ডেক সাধারণত ৩৫০–৪০০ টাকা, সিঙ্গেল এসি কেবিন ১,২০০–১,৫০০ টাকা, ডাবল এসি কেবিন ২,৪০০–২,৮০০ টাকা। প্রকৃত ভাড়া অপারেটরে যাচাই করুন।",
    qEn: "What are deck and AC cabin fares?",
    aEn: "Fares on this page are approximate: on Dhaka–Barishal, deck is typically ৳350–400, single AC cabin ৳1,200–1,500 and double AC cabin ৳2,400–2,800. Verify the actual fare with the operator.",
  },
  {
    qBn: "এই পেজে কি লঞ্চের লাইভ অবস্থান দেখা যায়?",
    aBn: "না। বাংলাদেশের লঞ্চের নির্ভরযোগ্য ফ্রি লাইভ (AIS) অবস্থান পাওয়া যায় না, তাই এই পেজে লাইভ অবস্থান, গতি বা অগ্রগতি দেখানো হয় না। এখানে শুধু শিডিউলভিত্তিক ছাড়ার সময় ও আনুমানিক পৌঁছানোর সময় দেওয়া আছে।",
    qEn: "Does this page show live launch positions?",
    aEn: "No. There is no reliable free live (AIS) position feed for Bangladeshi launches, so no live position, speed or progress is shown — only schedule-based departure and approximate arrival times.",
  },
  {
    qBn: "ফেরিঘাটের গাড়ির লাইন বা অপেক্ষার সময় কীভাবে জানব?",
    aBn: "এই পেজে ফেরিঘাটের লাইভ কিউ দেখানো হয় না। যাত্রার আগে বিআইডব্লিউটিএ হটলাইন ১৬১১৩-এ কল করে ঘাটের সর্বশেষ অবস্থা ও চলাচল যাচাই করুন।",
    qEn: "How do I check ferry ghat queues or waiting times?",
    aEn: "Live ferry queues are not shown on this page. Before travelling, call the BIWTA hotline 16113 to confirm the latest ghat situation and whether ferries are running.",
  },
];

export default function LaunchSchedulePage() {
  const { lang } = useLanguage();
  const bn = lang === "bn";
  const [now, setNow] = useState<ReturnType<typeof dhakaNow> | null>(null);
  const [routeFilter, setRouteFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<BoardRow | null>(null);
  const [ferryFilter, setFerryFilter] = useState("all");

  useEffect(() => {
    const tick = () => setNow(dhakaNow());
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  // Static ghat facts only — every generated queue/active/wait field
  // from getLiveFerryGhats() is deliberately discarded.
  const ferryGhats = useMemo(
    () =>
      getLiveFerryGhats().map((g) => ({
        id: g.id,
        nameBn: g.ghatNameBn,
        nameEn: g.ghatNameEn,
        riverBn: g.riverBn,
        riverEn: g.riverEn,
        routeBn: g.routeBn,
        routeEn: g.routeEn,
        districtsBn: g.connectingDistrictsBn,
        districtsEn: g.connectingDistrictsEn,
        crossingBn: g.crossingDurationBn,
        crossingEn: g.crossingDurationEn,
        listedFerries: g.totalFerriesAssigned,
      })),
    []
  );

  const board: BoardRow[] = useMemo(() => {
    if (!now) return [];
    return BANGLADESH_LAUNCH_DATABASE.map((launch) => {
      const depMinutes = Math.round(launch.baseDepartureHour * 60) % 1440;
      let diff = depMinutes - now.minutes;
      // Departure passed longer ago than the scheduled voyage: the
      // next sailing is tomorrow's, so it reads as upcoming again.
      if (diff < -launch.durationHours * 60) diff += 1440;
      const status: BoardStatus = diff > 0 ? "upcoming" : "departed-window";
      return {
        launch,
        depMinutes,
        diff,
        status,
        sortKey: status === "upcoming" ? diff : 10000 - diff,
      };
    }).sort((a, b) => a.sortKey - b.sortKey);
  }, [now]);

  const upcomingCount = board.filter((r) => r.status === "upcoming").length;
  const departedCount = board.length - upcomingCount;
  const next3 = board.filter((r) => r.status === "upcoming").slice(0, 3);

  const filtered = useMemo(() => {
    const chip = ROUTE_CHIPS.find((c) => c.id === routeFilter);
    const q = search.trim().toLowerCase();
    return board.filter((row) => {
      if (chip?.match && !chip.match(row.launch)) return false;
      if (statusFilter !== "all" && row.status !== statusFilter) return false;
      if (!q) return true;
      const l = row.launch;
      return [l.vesselNameBn, l.vesselNameEn, l.routeBn, l.routeEn, l.destinationBn, l.destinationEn, l.departurePointBn]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [board, routeFilter, statusFilter, search]);

  const filteredFerries = ferryGhats.filter((g) => {
    if (ferryFilter === "all") return true;
    if (ferryFilter === "padma") return g.id.includes("paturia") || g.id.includes("shimulia");
    if (ferryFilter === "meghna") return g.id.includes("harina") || g.id.includes("ilisha");
    if (ferryFilter === "jamuna") return g.id.includes("aricha") || g.id.includes("chilmari");
    if (ferryFilter === "barishal-bhola") return g.id.includes("laharhat");
    return true;
  });

  const statusPill = (row: BoardRow) =>
    row.status === "upcoming" ? (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-sky-700 ring-1 ring-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:ring-sky-800">
        <Clock3 className="h-3 w-3" />
        {bn ? `ছাড়তে বাকি ${durationLabel(row.diff, bn)}` : `Departs in ${durationLabel(row.diff, bn)}`}
      </span>
    ) : (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-bold text-zinc-600 ring-1 ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700">
        <CalendarClock className="h-3 w-3" />
        {bn
          ? `ছাড়ার সময় ${durationLabel(row.diff, bn)} আগে পেরিয়েছে`
          : `Scheduled departure passed ${durationLabel(row.diff, bn)} ago`}
      </span>
    );

  const fareOf = (l: Launch, pred: (typeBn: string) => boolean) =>
    l.cabins.find((c) => pred(c.typeBn))?.fareBn;

  return (
    <div className="min-h-screen bg-[#f4f8fb] px-4 py-8 dark:bg-zinc-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/transit"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:underline dark:text-sky-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {bn ? "সফরনামা • Safarnama-তে ফিরুন" : "Back to Safarnama"}
          </Link>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <Link href="/transit-trains" className="hidden items-center gap-1 text-zinc-600 hover:text-sky-700 dark:text-zinc-400 sm:inline-flex">
              {bn ? "ট্রেন সময়সূচি" : "Trains"} <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/transit-flights" className="inline-flex items-center gap-1 text-zinc-600 hover:text-sky-700 dark:text-zinc-400">
              {bn ? "ফ্লাইট" : "Flights"} <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Hero — Safarnama navy/sky, glass stats, live Dhaka clock */}
        <header className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#06263f] via-[#073a5e] to-[#0284c7] p-6 text-white shadow-lg shadow-sky-900/20 sm:p-8">
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-cyan-300/10 blur-3xl" />
          <div className="relative">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-black ring-1 ring-white/25 backdrop-blur">
                <Ship className="h-3.5 w-3.5" />
                {bn ? "শিডিউলভিত্তিক লঞ্চ বোর্ড" : "Schedule-based launch board"}
              </span>
              <span className="text-xs font-semibold text-sky-100/90 tabular-nums">
                {now ? `${now.dateLabel} • ${bn ? "ঢাকা" : "Dhaka"} ${bn ? toBnDigit(now.clock) : now.clock}` : "…"}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">
              {bn ? "লঞ্চ ও ফেরি — শিডিউল অনুযায়ী আজকের বোর্ড" : "Launches & Ferries — Today's Schedule Board"}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sky-50/90">
              {bn
                ? "সদরঘাট থেকে বরিশাল, চাঁদপুর, ভোলাসহ প্রধান রুটের লঞ্চের শিডিউলভিত্তিক ছাড়ার সময় ও আনুমানিক কেবিন ভাড়া। লঞ্চ রোটেশনে চলে — আজ কোনটি চলবে ঘাটে/অপারেটরে যাচাই করুন। সেন্টমার্টিন জাহাজ মৌসুমে (নভেম্বর–মার্চ) কক্সবাজার থেকে ছাড়ে।"
                : "Schedule-based departure times and approximate cabin fares for major routes from Sadarghat. Launches run on rotation — confirm today's vessel at the ghat or with the operator."}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="tel:16113"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-black text-[#073a5e] transition hover:bg-sky-50"
              >
                <Phone className="h-3.5 w-3.5" />
                {bn ? "BIWTA হটলাইন ১৬১১৩" : "BIWTA hotline 16113"}
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-100/90">
                <CircleAlert className="h-3.5 w-3.5" />
                {bn
                  ? "ঝড়/কুয়াশায় চলাচল বন্ধ হতে পারে — যাত্রার আগে ১৬১১৩-এ যাচাই করুন"
                  : "Services may stop in storm/fog — verify on 16113 before travelling"}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: bn ? "তালিকাভুক্ত নৌযান" : "Listed vessels", value: board.length || BANGLADESH_LAUNCH_DATABASE.length },
                { label: bn ? "আসন্ন ছাড়া (শিডিউল)" : "Upcoming departures", value: upcomingCount },
                { label: bn ? "ছাড়ার সময় পেরিয়েছে" : "Departure time passed", value: departedCount },
                { label: bn ? "ফেরিঘাট তালিকা" : "Ferry ghats listed", value: ferryGhats.length },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/20 backdrop-blur">
                  <div className="text-2xl font-black tabular-nums">{bn ? toBnDigit(s.value) : s.value}</div>
                  <div className="mt-0.5 text-[11px] font-semibold text-sky-100/85">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </header>

        {/* Honesty strip */}
        <div className="flex items-start gap-2.5 rounded-2xl bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-900">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            {bn
              ? "লাইভ অবস্থান নয়: বাংলাদেশের লঞ্চের নির্ভরযোগ্য ফ্রি AIS/লাইভ অবস্থান পাওয়া যায় না, তাই এখানে অবস্থান, গতি বা ফেরিঘাটের কিউ দেখানো হয় না। “ছাড়তে বাকি / ছাড়ার সময় পেরিয়েছে” শুধু শিডিউল ও ঢাকার ঘড়ির হিসাব — লঞ্চটি আজ চলছে কিনা তা নিশ্চিত করে না।"
              : "Not live tracking: no reliable free AIS feed exists for Bangladeshi launches, so position, speed and ferry queues are not shown. Countdowns are timetable arithmetic against the Dhaka clock and do not confirm a vessel is sailing today."}
          </p>
        </div>

        {/* Next 3 scheduled departures */}
        <section className="space-y-3">
          <div className="flex items-end justify-between gap-3">
            <h2 className="text-base font-black text-zinc-950 dark:text-white">
              {bn ? "পরবর্তী ৩টি শিডিউলভিত্তিক ছাড়া" : "Next 3 scheduled departures"}
            </h2>
            <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
              {bn ? "শিডিউলভিত্তিক • রোটেশন যাচাই করুন" : "Schedule-based • confirm rotation"}
            </span>
          </div>
          {!now ? (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-36 animate-pulse rounded-[1.5rem] bg-white ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {next3.map((row, idx) => (
                <button
                  key={row.launch.id}
                  type="button"
                  onClick={() => setSelected(row)}
                  className="rounded-[1.5rem] bg-white p-4 text-left ring-1 ring-zinc-200 transition hover:ring-sky-300 dark:bg-zinc-900 dark:ring-zinc-800 dark:hover:ring-sky-800"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-black text-sky-700 dark:text-sky-400">
                      #{bn ? toBnDigit(idx + 1) : idx + 1} • {formatMinutes(row.depMinutes, bn)}
                    </span>
                    {statusPill(row)}
                  </div>
                  <div className="mt-2 truncate text-sm font-black text-zinc-950 dark:text-white">
                    {bn ? row.launch.vesselNameBn : row.launch.vesselNameEn}
                  </div>
                  <div className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                    {bn ? row.launch.routeBn : row.launch.routeEn}
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-2.5 text-xs dark:border-zinc-800">
                    <span className="text-zinc-500">
                      {bn ? "ডেক (আনুমানিক):" : "Deck (approx.):"}{" "}
                      <strong className="text-zinc-900 dark:text-white">
                        {fareOf(row.launch, (t) => t.includes("ডেক")) ?? "—"}
                      </strong>
                    </span>
                    <span className="text-zinc-500">
                      {bn ? "কেবিন:" : "Cabin:"}{" "}
                      <strong className="text-zinc-900 dark:text-white">
                        {fareOf(row.launch, (t) => t.includes("ডাবল")) ?? fareOf(row.launch, (t) => t.includes("কেবিন")) ?? "—"}
                      </strong>
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Search / status / route toolbar */}
        <section className="space-y-3 rounded-[1.5rem] bg-white p-4 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="inline-flex self-start rounded-full bg-zinc-100 p-1 text-xs font-bold dark:bg-zinc-800">
              {(
                [
                  { id: "all", bn: "সব", en: "All" },
                  { id: "upcoming", bn: "আসন্ন ছাড়া", en: "Upcoming" },
                  { id: "departed-window", bn: "সময় পেরিয়েছে", en: "Time passed" },
                ] as { id: StatusFilter; bn: string; en: string }[]
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setStatusFilter(t.id)}
                  className={`rounded-full px-3.5 py-1.5 transition ${
                    statusFilter === t.id
                      ? "bg-sky-600 text-white shadow-sm"
                      : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                  }`}
                >
                  {bn ? t.bn : t.en}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={bn ? "লঞ্চের নাম বা গন্তব্য খুঁজুন (মানামী, বরিশাল)…" : "Search vessel or route…"}
                className="h-10 w-full rounded-full border border-zinc-200 bg-zinc-50 pl-9 pr-9 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/25 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-white"
              />
              {search && (
                <button
                  type="button"
                  aria-label={bn ? "খোঁজ মুছুন" : "Clear search"}
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto border-t border-zinc-100 pt-3 text-xs dark:border-zinc-800">
            {ROUTE_CHIPS.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setRouteFilter(chip.id)}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 font-semibold transition ${
                  routeFilter === chip.id
                    ? "bg-sky-600 text-white"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                }`}
              >
                {chip.id === "all" && board.length
                  ? `${bn ? chip.bn : chip.en} (${bn ? toBnDigit(board.length) : board.length})`
                  : bn
                    ? chip.bn
                    : chip.en}
              </button>
            ))}
          </div>
        </section>

        {/* Schedule board grid */}
        <section className="space-y-3">
          <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            {bn
              ? `${toBnDigit(filtered.length)}টি নৌযান দেখানো হচ্ছে — সব সময় শিডিউলভিত্তিক, ভাড়া আনুমানিক`
              : `Showing ${filtered.length} vessels — all times schedule-based, fares approximate`}
          </p>
          {now && filtered.length === 0 && (
            <div className="rounded-[1.5rem] bg-white px-6 py-12 text-center ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
              <Ship className="mx-auto h-8 w-8 text-sky-500" />
              <p className="mt-3 text-sm font-bold text-zinc-900 dark:text-white">
                {bn ? "এই ফিল্টারে কোনো নৌযান নেই" : "No vessels match this filter"}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setRouteFilter("all");
                  setStatusFilter("all");
                }}
                className="mt-4 inline-flex rounded-full bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-700"
              >
                {bn ? "ফিল্টার মুছুন" : "Clear filters"}
              </button>
            </div>
          )}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((row) => {
              const l = row.launch;
              const arrMinutes = row.depMinutes + l.durationHours * 60;
              return (
                <article
                  key={l.id}
                  className="flex flex-col justify-between gap-4 rounded-[1.5rem] bg-white p-5 ring-1 ring-zinc-200 transition hover:ring-sky-300 dark:bg-zinc-900 dark:ring-zinc-800 dark:hover:ring-sky-800"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-black text-zinc-950 dark:text-white">
                          {bn ? l.vesselNameBn : l.vesselNameEn}
                        </h3>
                        <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                          {bn ? l.routeBn : l.routeEn}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-sky-50 px-2 py-0.5 text-[10.5px] font-bold text-sky-700 ring-1 ring-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:ring-sky-800">
                        {bn ? CATEGORY[l.serviceCategory].bn : CATEGORY[l.serviceCategory].en}
                      </span>
                    </div>

                    {/* Timeline: scheduled departure → approximate arrival */}
                    <div className="flex items-start gap-3">
                      <div className="flex flex-col items-center pt-1">
                        <span className="h-2 w-2 rounded-full bg-sky-600" />
                        <span className="my-1 h-8 w-px border-l border-dashed border-sky-300 dark:border-sky-800" />
                        <span className="h-2 w-2 rounded-full border-2 border-sky-600 bg-white dark:bg-zinc-900" />
                      </div>
                      <div className="min-w-0 flex-1 space-y-2.5 text-xs">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="min-w-0 truncate font-semibold text-zinc-900 dark:text-zinc-100">
                            {bn ? l.departurePointBn : l.departurePointEn}
                          </span>
                          <span className="shrink-0 font-black tabular-nums text-sky-700 dark:text-sky-400">
                            {formatMinutes(row.depMinutes, bn)}
                          </span>
                        </div>
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="min-w-0 truncate font-semibold text-zinc-900 dark:text-zinc-100">
                            {bn ? l.destinationBn : l.destinationEn}
                          </span>
                          <span className="shrink-0 tabular-nums text-zinc-500">
                            {bn ? "আনুমানিক " : "approx. "}
                            {formatMinutes(arrMinutes, bn)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {statusPill(row)}
                      <span className="text-[11px] font-semibold text-zinc-400">
                        {bn
                          ? `শিডিউল যাত্রা ≈ ${durationLabel(l.durationHours * 60, bn)}`
                          : `Scheduled voyage ≈ ${durationLabel(l.durationHours * 60, bn)}`}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-zinc-100 pt-2.5 text-xs dark:border-zinc-800">
                      {l.cabins.slice(0, 4).map((c) => (
                        <div key={c.typeBn} className="flex items-baseline justify-between gap-1">
                          <span className="truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                            {bn ? c.typeBn : c.typeEn}
                          </span>
                          <span className="shrink-0 font-bold tabular-nums text-zinc-900 dark:text-white">
                            {bn ? c.fareBn : c.fareEn}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="text-[10.5px] text-zinc-400">
                      {bn ? "ভাড়া আনুমানিক — অপারেটরে যাচাই করুন" : "Fares approximate — verify with operator"}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800">
                    <button
                      type="button"
                      onClick={() => setSelected(row)}
                      className="h-9 flex-1 rounded-full bg-zinc-100 text-xs font-bold text-zinc-800 transition hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
                    >
                      {bn ? "রুট ও কেবিন" : "Route & cabins"}
                    </button>
                    {l.contactNumber && (
                      <a
                        href={`tel:${l.contactNumber.split(",")[0].trim()}`}
                        className="inline-flex h-9 items-center gap-1 rounded-full px-3 text-xs font-bold text-sky-700 ring-1 ring-sky-200 transition hover:bg-sky-50 dark:text-sky-300 dark:ring-sky-800 dark:hover:bg-sky-950/50"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        {bn ? "কল" : "Call"}
                      </a>
                    )}
                    <a
                      href={l.onlineBookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1 rounded-full bg-sky-600 px-3.5 text-xs font-bold text-white transition hover:bg-sky-700"
                    >
                      {bn ? "বুকিং" : "Book"}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Ferry ghat directory — static facts only, no queue numbers */}
        <section className="overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
          <div className="flex flex-col gap-3 border-b border-zinc-100 p-5 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700 ring-1 ring-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:ring-sky-800">
                <Ship className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-black text-zinc-950 dark:text-white">
                  {bn ? "বিআইডব্লিউটিসি ফেরিঘাট তালিকা" : "BIWTC Ferry Ghat Directory"}
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {bn
                    ? "রুট ও আনুমানিক পারাপার সময় — লাইভ কিউ/অপেক্ষা এখানে দেখানো হয় না, ১৬১১৩-এ যাচাই করুন"
                    : "Routes and typical crossing times — live queues are not shown; verify on 16113"}
                </p>
              </div>
            </div>
            <a
              href="tel:16113"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 self-start rounded-full bg-sky-600 px-4 text-xs font-bold text-white transition hover:bg-sky-700 sm:self-auto"
            >
              <Phone className="h-3.5 w-3.5" />
              {bn ? "BIWTA ১৬১১৩" : "BIWTA 16113"}
            </a>
          </div>

          <div className="space-y-4 p-5">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {[
                { id: "all", bn: "সকল ফেরিঘাট", en: "All ghats" },
                { id: "padma", bn: "পদ্মা (পাটুরিয়া/শিমুলিয়া)", en: "Padma" },
                { id: "meghna", bn: "মেঘনা (হরিণা/ইলিশা)", en: "Meghna" },
                { id: "jamuna", bn: "যমুনা/ব্রহ্মপুত্র", en: "Jamuna/Brahmaputra" },
                { id: "barishal-bhola", bn: "লাহারহাট–ভেদুরিয়া", en: "Laharhat–Bheduria" },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFerryFilter(f.id)}
                  className={`rounded-full px-3 py-1.5 font-semibold transition ${
                    ferryFilter === f.id
                      ? "bg-sky-600 text-white"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                  }`}
                >
                  {bn ? f.bn : f.en}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredFerries.map((g) => (
                <div
                  key={g.id}
                  className="space-y-2.5 rounded-2xl bg-zinc-50/70 p-4 ring-1 ring-zinc-200/80 dark:bg-zinc-800/30 dark:ring-zinc-800"
                >
                  <div>
                    <h3 className="text-sm font-black text-zinc-950 dark:text-white">{bn ? g.nameBn : g.nameEn}</h3>
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                      <MapPin className="h-3 w-3" />
                      {bn ? g.riverBn : g.riverEn} • {bn ? g.routeBn : g.routeEn}
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {bn ? g.districtsBn : g.districtsEn}
                  </p>
                  <div className="space-y-1 border-t border-zinc-200/70 pt-2.5 text-xs dark:border-zinc-800">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-zinc-500">{bn ? "আনুমানিক পারাপার" : "Typical crossing"}</span>
                      <strong className="text-right text-zinc-900 dark:text-white">{bn ? g.crossingBn : g.crossingEn}</strong>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-zinc-500">{bn ? "তালিকাভুক্ত ফেরি বরাদ্দ" : "Listed ferry allocation"}</span>
                      <strong className="tabular-nums text-zinc-900 dark:text-white">
                        {bn ? `${toBnDigit(g.listedFerries)}টি` : g.listedFerries}
                      </strong>
                    </div>
                  </div>
                  <p className="text-[10.5px] text-zinc-400">
                    {bn
                      ? "আজ কয়টি ফেরি চলছে ও কিউ কত — ১৬১১৩-এ যাচাই করুন"
                      : "Ferries running today and queue length — verify on 16113"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ — matches layout.tsx FAQPage schema */}
        <section className="space-y-3">
          <h2 className="text-base font-black text-zinc-950 dark:text-white">
            {bn ? "সাধারণ জিজ্ঞাসা" : "Frequently asked questions"}
          </h2>
          <div className="divide-y divide-zinc-100 overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-zinc-200 dark:divide-zinc-800 dark:bg-zinc-900 dark:ring-zinc-800">
            {FAQS.map((f) => (
              <details key={f.qBn} className="group px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-zinc-900 dark:text-white [&::-webkit-details-marker]:hidden">
                  {bn ? f.qBn : f.qEn}
                  <ChevronDown className="h-4 w-4 shrink-0 text-zinc-400 transition group-open:rotate-180" />
                </summary>
                <p className="mt-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{bn ? f.aBn : f.aEn}</p>
              </details>
            ))}
          </div>
          <p className="text-[11px] leading-relaxed text-zinc-400">
            {bn
              ? "সময়সূচি ও ভাড়া তালিকাভুক্ত শিডিউল থেকে নেওয়া এবং পরিবর্তন হতে পারে। ফেরত যাত্রার (ডাউন-লাইন) নির্ভরযোগ্য শিডিউল এই তালিকায় নেই — অপারেটর/ঘাটে যাচাই করুন। জরুরি প্রয়োজনে BIWTA হটলাইন ১৬১১৩।"
              : "Times and fares come from the listed timetable and can change. Reliable return (down-line) times are not in this dataset — verify with the operator/ghat. BIWTA hotline: 16113."}
          </p>
        </section>
      </div>

      {/* Route & cabin modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[1.5rem] bg-white shadow-2xl ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800 sm:rounded-[1.5rem]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-100 p-5 dark:border-zinc-800">
              <div className="min-w-0">
                <h3 className="truncate text-lg font-black text-zinc-950 dark:text-white">
                  {bn ? selected.launch.vesselNameBn : selected.launch.vesselNameEn}
                </h3>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {bn ? selected.launch.routeBn : selected.launch.routeEn} •{" "}
                  {bn ? CATEGORY[selected.launch.serviceCategory].bn : CATEGORY[selected.launch.serviceCategory].en}
                </p>
              </div>
              <button
                type="button"
                aria-label={bn ? "বন্ধ করুন" : "Close"}
                onClick={() => setSelected(null)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-sky-50 px-4 py-3 text-xs text-sky-900 ring-1 ring-sky-200 dark:bg-sky-950/40 dark:text-sky-200 dark:ring-sky-900">
                {statusPill(selected)}
                <span>
                  {bn
                    ? `শিডিউল ছাড়া ${formatMinutes(selected.depMinutes, bn)} • আনুমানিক পৌঁছানো ${formatMinutes(selected.depMinutes + selected.launch.durationHours * 60, bn)} — লাইভ অবস্থান নয়, আজ চলবে কিনা ঘাটে যাচাই করুন (১৬১১৩)।`
                    : `Scheduled departure ${formatMinutes(selected.depMinutes, bn)} • approx. arrival ${formatMinutes(selected.depMinutes + selected.launch.durationHours * 60, bn)} — not live position; confirm it sails today (16113).`}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-zinc-500">
                  {bn ? "রুটের প্রধান পয়েন্ট (দূরত্ব আনুমানিক)" : "Main route points (distance approx.)"}
                </h4>
                <ol className="overflow-hidden rounded-2xl ring-1 ring-zinc-200 dark:ring-zinc-800">
                  {selected.launch.routeStops.map((stop, idx) => (
                    <li
                      key={`${stop.nameBn}-${idx}`}
                      className="flex items-center justify-between gap-3 border-b border-zinc-100 bg-white px-4 py-2.5 text-xs last:border-0 dark:border-zinc-800 dark:bg-zinc-900"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                            idx === 0 || idx === selected.launch.routeStops.length - 1
                              ? "bg-sky-600"
                              : "border-2 border-sky-300 bg-white dark:bg-zinc-900"
                          }`}
                        />
                        <span className="truncate font-semibold text-zinc-900 dark:text-white">
                          {bn ? stop.nameBn : stop.nameEn}
                        </span>
                      </span>
                      <span className="shrink-0 tabular-nums text-zinc-400">
                        {bn ? `${toBnDigit(stop.km)} কিমি` : `${stop.km} km`}
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="text-[10.5px] text-zinc-400">
                  {bn
                    ? "সব পয়েন্টে যাত্রী ওঠানামা নাও হতে পারে — স্টপেজ অপারেটরে যাচাই করুন।"
                    : "Not every point is a passenger stop — verify stoppages with the operator."}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-zinc-500">
                  {bn ? "কেবিন ভাড়া (আনুমানিক — অপারেটরে যাচাই করুন)" : "Cabin fares (approx. — verify with operator)"}
                </h4>
                <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                  {selected.launch.cabins.map((c) => (
                    <div
                      key={c.typeBn}
                      className="flex items-center justify-between gap-2 rounded-2xl bg-zinc-50 px-3.5 py-2.5 ring-1 ring-zinc-200/80 dark:bg-zinc-800/40 dark:ring-zinc-800"
                    >
                      <span className="font-semibold text-zinc-900 dark:text-white">{bn ? c.typeBn : c.typeEn}</span>
                      <strong className="tabular-nums text-sky-700 dark:text-sky-400">{bn ? c.fareBn : c.fareEn}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-zinc-100 bg-zinc-50/70 px-5 py-3.5 dark:border-zinc-800 dark:bg-zinc-900">
              {selected.launch.contactNumber ? (
                <a
                  href={`tel:${selected.launch.contactNumber.split(",")[0].trim()}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-400"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {bn ? toBnDigit(selected.launch.contactNumber.split(",")[0].trim()) : selected.launch.contactNumber.split(",")[0].trim()}
                </a>
              ) : (
                <a href="tel:16113" className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-400">
                  <Phone className="h-3.5 w-3.5" />
                  {bn ? "BIWTA ১৬১১৩" : "BIWTA 16113"}
                </a>
              )}
              <a
                href={selected.launch.onlineBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-sky-600 px-4 text-xs font-bold text-white transition hover:bg-sky-700"
              >
                {bn ? "অনলাইনে টিকিট" : "Book online"}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
