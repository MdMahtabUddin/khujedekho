// app/transit-metro/page.tsx
// Dhaka Metro Rail (MRT Line-6) — schedule-based next-train countdown,
// first/last trains, route map and fare calculator.
//
// Data honesty:
// - DMTCL publishes NO live GPS / real-time train positions for MRT-6,
//   so nothing here is "live tracking". Every countdown, "last departed"
//   and station time is an ESTIMATE computed in this file from the
//   published first/last train times plus an approximate headway, and
//   is labelled শিডিউলভিত্তিক (schedule-based) in the UI.
// - Verified facts only: MRT-6 Uttara North ⇄ Motijheel, 16 stations;
//   Sat–Thu first train 06:30 ex-Uttara North / 07:15 ex-Motijheel,
//   last 21:50 / 22:30; Friday first 15:00 / 15:20, same last trains;
//   fare ৳20–100 (lib/extraCivicData fare matrix); MRT/Rapid Pass 10%
//   discount (same lib); DMTCL helpline 16145.
// - No fabricated train positions, active-train counts, occupancy/crowd
//   levels or platform numbers are shown.
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { METRO_STATIONS, calculateMetroFare } from "@/lib/extraCivicData";
import {
  ArrowDown,
  ArrowLeft,
  ArrowLeftRight,
  ArrowUp,
  CalendarClock,
  Clock3,
  CreditCard,
  Info,
  MapPin,
  PhoneCall,
  Ticket,
  Timer,
  Train,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Schedule model (all estimates — see header note)                    */
/* ------------------------------------------------------------------ */

type Direction = "toMotijheel" | "toUttara";

/** Minutes after midnight, Asia/Dhaka. weekday: 0=Sun … 5=Fri, 6=Sat. */
const TERMINUS = {
  toMotijheel: {
    // departs Uttara North
    first: (weekday: number) => (weekday === 5 ? 15 * 60 : 6 * 60 + 30),
    last: 21 * 60 + 50,
  },
  toUttara: {
    // departs Motijheel
    first: (weekday: number) => (weekday === 5 ? 15 * 60 + 20 : 7 * 60 + 15),
    last: 22 * 60 + 30,
  },
} as const;

/**
 * Approximate headway (minutes between trains) by time of day, from the
 * DMTCL timetable summary already recorded in lib/metroLiveTracking:
 * ~5 min weekday peaks, 6–8 min off-peak, longer early/late and Fri/Sat.
 * This is an assumption for the estimate, not a live feed.
 */
function headwayAt(minuteOfDay: number, weekday: number): number {
  const isWeekday = weekday !== 5 && weekday !== 6; // Sun–Thu
  if (
    isWeekday &&
    ((minuteOfDay >= 491 && minuteOfDay <= 600) ||
      (minuteOfDay >= 991 && minuteOfDay <= 1145))
  )
    return 5;
  if (minuteOfDay < 450 || minuteOfDay > 1260) return 15;
  if (!isWeekday) return 10;
  return 8;
}

/** Estimated terminus departure times for one direction/day. */
function terminusDepartures(direction: Direction, weekday: number): number[] {
  const { first, last } = TERMINUS[direction];
  const times: number[] = [];
  let t = first(weekday);
  while (t < last) {
    times.push(t);
    t += headwayAt(t, weekday);
  }
  times.push(last); // published last train, always exact
  return times;
}

/** ~2.5 min per station gap (same basis as calculateMetroFare). */
const MIN_PER_GAP = 2.5;

/**
 * Estimated times a train of this direction is at the given station.
 * gaps 0 = origin terminus (departure), 15 = destination terminus
 * (arrival only), in between = departure from that station.
 */
function stationTimes(
  direction: Direction,
  stationOrder: number,
  weekday: number
): { times: number[]; gaps: number; isArrivalOnly: boolean } {
  const gaps =
    direction === "toMotijheel" ? stationOrder - 1 : 16 - stationOrder;
  const offset = gaps * MIN_PER_GAP;
  return {
    times: terminusDepartures(direction, weekday).map((t) => t + offset),
    gaps,
    isArrivalOnly: gaps === 15,
  };
}

interface DirectionEstimate {
  /** Next estimated time today, or tomorrow's first (+1440) if done. */
  nextAbs: number;
  nextIsTomorrow: boolean;
  /** Last estimated time already passed today, or null if none yet. */
  lastDeparted: number | null;
  firstToday: number;
  lastToday: number;
  headwayNow: number;
  isArrivalOnly: boolean;
}

function estimateDirection(
  direction: Direction,
  stationOrder: number,
  weekday: number,
  nowMinutes: number
): DirectionEstimate {
  const today = stationTimes(direction, stationOrder, weekday);
  const nextToday = today.times.find((t) => t > nowMinutes);
  const passed = today.times.filter((t) => t <= nowMinutes);
  let nextAbs: number;
  let nextIsTomorrow = false;
  if (nextToday !== undefined) {
    nextAbs = nextToday;
  } else {
    const tomorrow = stationTimes(direction, stationOrder, (weekday + 1) % 7);
    nextAbs = tomorrow.times[0] + 1440;
    nextIsTomorrow = true;
  }
  return {
    nextAbs,
    nextIsTomorrow,
    lastDeparted: passed.length ? passed[passed.length - 1] : null,
    firstToday: today.times[0],
    lastToday: today.times[today.times.length - 1],
    headwayNow: headwayAt(Math.min(nowMinutes, 1439), weekday),
    isArrivalOnly: today.isArrivalOnly,
  };
}

/* ------------------------------------------------------------------ */
/* Dhaka clock + formatting                                            */
/* ------------------------------------------------------------------ */

interface DhakaNow {
  weekday: number; // 0=Sun … 6=Sat
  minutes: number; // fractional, includes seconds
  dateLabelBn: string;
  dateLabelEn: string;
  clockLabelBn: string;
  clockLabelEn: string;
}

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function dhakaNow(): DhakaNow {
  const date = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const hour = Number(get("hour")) % 24;
  const minute = Number(get("minute"));
  const second = Number(get("second"));
  return {
    weekday: WEEKDAY_INDEX[get("weekday")] ?? 0,
    minutes: hour * 60 + minute + second / 60,
    dateLabelBn: date.toLocaleDateString("bn-BD", {
      timeZone: "Asia/Dhaka",
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    dateLabelEn: date.toLocaleDateString("en-GB", {
      timeZone: "Asia/Dhaka",
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    clockLabelBn: date.toLocaleTimeString("bn-BD", {
      timeZone: "Asia/Dhaka",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
    }),
    clockLabelEn: date.toLocaleTimeString("en-US", {
      timeZone: "Asia/Dhaka",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
    }),
  };
}

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const toBn = (value: string | number) =>
  String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
const num = (value: string | number, bn: boolean) =>
  bn ? toBn(value) : String(value);

/** "সকাল ৬:৩০" / "6:30 AM" from minutes after midnight (may exceed 1440). */
function fmtTime(minutes: number, bn: boolean): string {
  const total = Math.round(minutes) % 1440;
  const h = Math.floor(total / 60);
  const m = total % 60;
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  const mm = String(m).padStart(2, "0");
  if (!bn) return `${hour12}:${mm} ${h < 12 ? "AM" : "PM"}`;
  const period =
    h < 4
      ? "রাত"
      : h < 6
        ? "ভোর"
        : h < 12
          ? "সকাল"
          : h < 15
            ? "দুপুর"
            : h < 18
              ? "বিকাল"
              : h < 20
                ? "সন্ধ্যা"
                : "রাত";
  return `${period} ${toBn(`${hour12}:${mm}`)}`;
}

/** Big countdown clock: "০৭:৩২" or "১:০৫:২০" (bn digits when bn). */
function fmtCountdown(totalSeconds: number, bn: boolean): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(sec).padStart(2, "0");
  return num(h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`, bn);
}

/** "১২ মিনিট আগে" / "2 hr 5 min ago" style duration (no suffix). */
function fmtDuration(minutes: number, bn: boolean): string {
  const abs = Math.round(Math.abs(minutes));
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  if (bn) {
    if (h === 0) return `${toBn(m)} মিনিট`;
    if (m === 0) return `${toBn(h)} ঘণ্টা`;
    return `${toBn(h)} ঘণ্টা ${toBn(m)} মিনিট`;
  }
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} hr`;
  return `${h} hr ${m} min`;
}

/* ------------------------------------------------------------------ */
/* FAQ — bn text matches the FAQPage schema in layout.tsx exactly      */
/* ------------------------------------------------------------------ */

const FAQ = [
  {
    qBn: "ঢাকা মেট্রোরেলের প্রথম ও শেষ ট্রেন কখন ছাড়ে?",
    aBn: "শনিবার থেকে বৃহস্পতিবার প্রথম ট্রেন সকাল ৬টা ৩০ মিনিটে উত্তরা উত্তর থেকে ও সকাল ৭টা ১৫ মিনিটে মতিঝিল থেকে ছাড়ে। শেষ ট্রেন রাত ৯টা ৫০ মিনিটে উত্তরা উত্তর থেকে ও রাত ১০টা ৩০ মিনিটে মতিঝিল থেকে ছাড়ে। কর্মদিবসের পিক আওয়ারে প্রায় প্রতি ৫ মিনিট পরপর ট্রেন ছাড়ে।",
    qEn: "When do the first and last Dhaka Metro trains leave?",
    aEn: "Saturday to Thursday, the first train leaves Uttara North at 6:30 AM and Motijheel at 7:15 AM. The last train leaves Uttara North at 9:50 PM and Motijheel at 10:30 PM. In weekday peak hours trains run about every 5 minutes.",
  },
  {
    qBn: "উত্তরা উত্তর থেকে মতিঝিল পর্যন্ত মেট্রোরেলের ভাড়া কত?",
    aBn: "মেট্রোরেলে সর্বনিম্ন ভাড়া ২০ টাকা (যেকোনো এক স্টেশন)। উত্তরা উত্তর থেকে মতিঝিল পর্যন্ত সম্পূর্ণ যাত্রার ভাড়া ১০০ টাকা। এমআরটি পাস বা র‍্যাপিড পাস ব্যবহার করলে প্রতি যাত্রায় ১০% ছাড় পাওয়া যায়।",
    qEn: "What is the fare from Uttara North to Motijheel?",
    aEn: "The minimum metro fare is ৳20 (any one station). The full Uttara North to Motijheel journey costs ৳100. Using an MRT Pass or Rapid Pass gives a 10% discount on every trip.",
  },
  {
    qBn: "মেট্রোরেল কি শুক্রবারে চলাচল করে?",
    aBn: "হ্যাঁ, শুক্রবার প্রথম ট্রেন বিকাল ৩টায় উত্তরা উত্তর থেকে ও বিকাল ৩টা ২০ মিনিটে মতিঝিল থেকে ছাড়ে। শেষ ট্রেন রাত ৯টা ৫০ মিনিটে উত্তরা উত্তর থেকে ও রাত ১০টা ৩০ মিনিটে মতিঝিল থেকে ছাড়ে।",
    qEn: "Does the metro run on Fridays?",
    aEn: "Yes. On Fridays the first train leaves Uttara North at 3:00 PM and Motijheel at 3:20 PM. The last train leaves Uttara North at 9:50 PM and Motijheel at 10:30 PM.",
  },
  {
    qBn: "মেট্রোরেলের লাইভ ট্র্যাকিং বা লাইভ অবস্থান কি পাওয়া যায়?",
    aBn: "না। DMTCL মেট্রোরেলের লাইভ GPS অবস্থান প্রকাশ করে না, তাই কোনো ওয়েবসাইটেই আসল লাইভ ট্র্যাকিং পাওয়া যায় না। এই পেজের পরবর্তী ট্রেনের কাউন্টডাউন ও শেষ ছাড়া ট্রেনের সময় প্রকাশিত শিডিউল ও আনুমানিক ট্রেন-ব্যবধান ধরে হিসাব করা — বিলম্ব হলে প্রকৃত সময় বদলাতে পারে। স্টেশনের ডিসপ্লে বোর্ড ও ঘোষণাই চূড়ান্ত।",
    qEn: "Is live tracking / live train position available for the metro?",
    aEn: "No. DMTCL does not publish live GPS positions for MRT-6, so no website has real live tracking. The next-train countdown and last-departed times on this page are calculated from the published schedule and approximate headway — actual times can shift if trains are delayed. Station display boards and announcements are final.",
  },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function MetroPage() {
  const { lang } = useLanguage();
  const bn = lang === "bn";
  const [trackedStationId, setTrackedStationId] = useState("farmgate");
  const [fromStationId, setFromStationId] = useState("uttara-north");
  const [toStationId, setToStationId] = useState("motijheel");
  // Null until mounted: the clock/countdown are client-only, so SSR and
  // first paint agree and there is no hydration mismatch.
  const [now, setNow] = useState<DhakaNow | null>(null);

  useEffect(() => {
    const tick = () => setNow(dhakaNow());
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  const trackedStation =
    METRO_STATIONS.find((s) => s.id === trackedStationId) ?? METRO_STATIONS[10];
  const fareResult = calculateMetroFare(fromStationId, toStationId);

  const estimates = useMemo(() => {
    if (!now) return null;
    return {
      toMotijheel: estimateDirection(
        "toMotijheel",
        trackedStation.order,
        now.weekday,
        now.minutes
      ),
      toUttara: estimateDirection(
        "toUttara",
        trackedStation.order,
        now.weekday,
        now.minutes
      ),
    };
  }, [now, trackedStation.order]);

  const isFriday = now?.weekday === 5;
  const todayFirstUttara = now ? TERMINUS.toMotijheel.first(now.weekday) : null;
  const todayFirstMotijheel = now ? TERMINUS.toUttara.first(now.weekday) : null;
  // Service window: first departure ex-Uttara → last arrival at Uttara
  // (22:30 ex-Motijheel + ~37.5 min run), all schedule-based.
  const serviceOpen =
    now !== null &&
    todayFirstUttara !== null &&
    now.minutes >= todayFirstUttara &&
    now.minutes <= TERMINUS.toUttara.last + 15 * MIN_PER_GAP;

  const stationName = (s: (typeof METRO_STATIONS)[number]) =>
    bn ? s.nameBn : s.nameEn;

  const directionCard = (
    direction: Direction,
    estimate: DirectionEstimate | null
  ) => {
    const toMotijheel = direction === "toMotijheel";
    const destBn = toMotijheel ? "মতিঝিল অভিমুখী" : "উত্তরা উত্তর অভিমুখী";
    const destEn = toMotijheel ? "Towards Motijheel" : "Towards Uttara North";
    const accent = toMotijheel
      ? "bg-emerald-600"
      : "bg-[#0284C7]";
    const softRing = toMotijheel
      ? "ring-emerald-200 dark:ring-emerald-900"
      : "ring-sky-200 dark:ring-sky-900";
    const countdownSeconds =
      estimate && now ? (estimate.nextAbs - now.minutes) * 60 : null;

    return (
      <div
        className={`rounded-3xl bg-zinc-50/80 p-5 ring-1 dark:bg-zinc-800/50 sm:p-6 ${softRing}`}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-black text-white ${accent}`}
          >
            {toMotijheel ? (
              <ArrowDown className="h-3.5 w-3.5" />
            ) : (
              <ArrowUp className="h-3.5 w-3.5" />
            )}
            {bn ? destBn : destEn}
          </span>
          <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-zinc-500 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:ring-zinc-700">
            {bn ? "শিডিউলভিত্তিক" : "Schedule-based"}
          </span>
        </div>

        {estimate?.isArrivalOnly && (
          <p className="mt-3 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            {bn
              ? "এটি এই দিকের শেষ স্টেশন — এখান থেকে এই দিকে ট্রেন ছাড়ে না, নিচে পৌঁছানোর আনুমানিক সময়।"
              : "This is the terminus for this direction — trains only arrive here. Estimated arrival below."}
          </p>
        )}

        <p className="mt-4 text-[11px] font-bold uppercase tracking-wide text-zinc-400">
          {estimate?.isArrivalOnly
            ? bn
              ? "পরবর্তী ট্রেন পৌঁছাতে বাকি (আনুমানিক)"
              : "Next train arrives in (estimate)"
            : bn
              ? "পরবর্তী ট্রেন ছাড়তে বাকি (আনুমানিক)"
              : "Next train departs in (estimate)"}
        </p>
        <p className="mt-1 text-5xl font-black tabular-nums tracking-tight text-zinc-900 dark:text-white">
          {countdownSeconds !== null ? fmtCountdown(countdownSeconds, bn) : "--:--"}
        </p>
        <p className="mt-1.5 text-sm font-semibold text-zinc-600 dark:text-zinc-300">
          {estimate
            ? bn
              ? `${estimate.nextIsTomorrow ? "আগামীকাল " : ""}${fmtTime(estimate.nextAbs, bn)} নাগাদ`
              : `${estimate.nextIsTomorrow ? "Tomorrow " : ""}around ${fmtTime(estimate.nextAbs, bn)}`
            : bn
              ? "হিসাব হচ্ছে…"
              : "Calculating…"}
        </p>

        <dl className="mt-5 space-y-2 border-t border-zinc-200/80 pt-4 text-xs dark:border-zinc-700/60">
          <div className="flex items-center justify-between gap-3">
            <dt className="font-semibold text-zinc-500 dark:text-zinc-400">
              {estimate?.isArrivalOnly
                ? bn
                  ? "শেষ পৌঁছানো ট্রেন (আনুমানিক)"
                  : "Last arrival (estimate)"
                : bn
                  ? "শেষ ছাড়া ট্রেন (আনুমানিক)"
                  : "Last departed (estimate)"}
            </dt>
            <dd className="text-right font-bold tabular-nums text-zinc-900 dark:text-white">
              {estimate?.lastDeparted !== null && estimate && now
                ? bn
                  ? `${fmtTime(estimate.lastDeparted, bn)} • ${fmtDuration(now.minutes - estimate.lastDeparted, bn)} আগে`
                  : `${fmtTime(estimate.lastDeparted, bn)} • ${fmtDuration(now.minutes - estimate.lastDeparted, bn)} ago`
                : bn
                  ? "আজ এখনো ছাড়েনি"
                  : "None yet today"}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="font-semibold text-zinc-500 dark:text-zinc-400">
              {bn ? "আজ প্রথম / শেষ (এই স্টেশনে)" : "First / last today (this station)"}
            </dt>
            <dd className="text-right font-bold tabular-nums text-zinc-900 dark:text-white">
              {estimate
                ? `${fmtTime(estimate.firstToday, bn)} / ${fmtTime(estimate.lastToday, bn)}`
                : "—"}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="font-semibold text-zinc-500 dark:text-zinc-400">
              {bn ? "আনুমানিক ট্রেন-ব্যবধান এখন" : "Approx. headway now"}
            </dt>
            <dd className="text-right font-bold tabular-nums text-zinc-900 dark:text-white">
              {estimate
                ? bn
                  ? `প্রায় ${toBn(estimate.headwayNow)} মিনিট`
                  : `about ${estimate.headwayNow} min`
                : "—"}
            </dd>
          </div>
        </dl>
      </div>
    );
  };

  const scheduleRows = [
    {
      labelBn: "শনিবার–বৃহস্পতিবার",
      labelEn: "Saturday–Thursday",
      today: now !== null && !isFriday,
      firstUttara: 6 * 60 + 30,
      firstMotijheel: 7 * 60 + 15,
    },
    {
      labelBn: "শুক্রবার",
      labelEn: "Friday",
      today: now !== null && isFriday,
      firstUttara: 15 * 60,
      firstMotijheel: 15 * 60 + 20,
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
                <Train className="h-3.5 w-3.5" />
                {bn
                  ? "MRT Line-6 • শিডিউলভিত্তিক সময়"
                  : "MRT Line-6 • Schedule-based times"}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-black ring-1 backdrop-blur ${
                  now === null
                    ? "bg-white/10 ring-white/25"
                    : serviceOpen
                      ? "bg-emerald-500/20 text-emerald-100 ring-emerald-300/40"
                      : "bg-rose-500/20 text-rose-100 ring-rose-300/40"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    now === null
                      ? "bg-white/60"
                      : serviceOpen
                        ? "bg-emerald-300"
                        : "bg-rose-300"
                  }`}
                />
                {now === null
                  ? bn
                    ? "অবস্থা দেখা হচ্ছে…"
                    : "Checking status…"
                  : serviceOpen
                    ? bn
                      ? "শিডিউল অনুযায়ী সেবা চলছে"
                      : "Service running (per schedule)"
                    : bn
                      ? "শিডিউল অনুযায়ী এখন বন্ধ"
                      : "Closed now (per schedule)"}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums text-sky-100/90">
                <Clock3 className="h-3.5 w-3.5" />
                {now
                  ? `${bn ? now.dateLabelBn : now.dateLabelEn} • ${bn ? "ঢাকা" : "Dhaka"} ${bn ? now.clockLabelBn : now.clockLabelEn}`
                  : bn
                    ? "ঢাকার সময় আসছে…"
                    : "Loading Dhaka time…"}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">
              {bn
                ? "ঢাকা মেট্রোরেল — পরবর্তী ট্রেন কখন"
                : "Dhaka Metro Rail — When Is the Next Train"}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sky-50/90">
              {bn
                ? "উত্তরা উত্তর ⇄ মতিঝিল (MRT Line-6, ১৬ স্টেশন)। নিজের স্টেশন বেছে নিলেই দুই দিকের পরবর্তী ট্রেনের কাউন্টডাউন, শেষ ছাড়া ট্রেনের আনুমানিক সময়, প্রথম/শেষ ট্রেন ও ভাড়া দেখতে পাবেন। DMTCL লাইভ GPS প্রকাশ করে না — তাই সব সময়ই প্রকাশিত শিডিউলভিত্তিক আনুমানিক হিসাব, লাইভ ট্র্যাকিং নয়।"
                : "Uttara North ⇄ Motijheel (MRT Line-6, 16 stations). Pick your station for the next-train countdown in both directions, the estimated last departure, first/last trains and fares. DMTCL publishes no live GPS — every time here is a schedule-based estimate, not live tracking."}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="tel:16145"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-black text-sky-800 transition hover:bg-sky-50"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                {bn ? "DMTCL হেল্পলাইন ১৬১৪৫" : "DMTCL helpline 16145"}
              </a>
              {now && !serviceOpen && todayFirstUttara !== null && (
                <span className="text-xs font-semibold text-sky-100/90">
                  {bn
                    ? `আজ প্রথম ট্রেন: উত্তরা উত্তর ${fmtTime(todayFirstUttara, bn)} • মতিঝিল ${todayFirstMotijheel !== null ? fmtTime(todayFirstMotijheel, bn) : ""}`
                    : `First trains today: Uttara North ${fmtTime(todayFirstUttara, bn)} • Motijheel ${todayFirstMotijheel !== null ? fmtTime(todayFirstMotijheel, bn) : ""}`}
                </span>
              )}
            </div>

            <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                {
                  label: bn ? "স্টেশন (উত্তরা ⇄ মতিঝিল)" : "Stations (Uttara ⇄ Motijheel)",
                  value: num(16, bn),
                },
                {
                  label: bn ? "ভাড়া (সর্বনিম্ন–সর্বোচ্চ)" : "Fare (min–max)",
                  value: bn ? "৳২০–১০০" : "৳20–100",
                },
                {
                  label: bn ? "আজ প্রথম ট্রেন (উত্তরা উত্তর)" : "First train today (Uttara North)",
                  value:
                    todayFirstUttara !== null ? fmtTime(todayFirstUttara, bn) : "—",
                },
                {
                  label: bn ? "আজ শেষ ট্রেন (মতিঝিল)" : "Last train today (Motijheel)",
                  value: fmtTime(TERMINUS.toUttara.last, bn),
                },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/20 backdrop-blur"
                >
                  <dd className="text-xl font-black tabular-nums sm:text-2xl">
                    {s.value}
                  </dd>
                  <dt className="mt-0.5 text-[11px] font-semibold text-sky-100/90">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </header>

        {/* Next train countdown */}
        <section className="rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-6">
          <div className="flex flex-col gap-4 px-1 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-black tracking-tight text-zinc-900 dark:text-white">
                <Timer className="h-5 w-5 text-[#0284C7]" />
                {bn
                  ? `${trackedStation.nameBn} স্টেশন — পরবর্তী ট্রেন`
                  : `${trackedStation.nameEn} station — next train`}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                {bn
                  ? `${trackedStation.areaBn} • শিডিউলভিত্তিক আনুমানিক হিসাব (লাইভ GPS নয়)। স্টেশন বদলাতে নিচের রুট ম্যাপে ক্লিকও করতে পারেন।`
                  : "Schedule-based estimate (not live GPS). You can also tap a station on the route map below."}
              </p>
            </div>
            <label className="shrink-0">
              <span className="mb-1.5 block text-xs font-bold text-zinc-600 dark:text-zinc-300">
                {bn ? "আপনার স্টেশন" : "Your station"}
              </span>
              <select
                value={trackedStationId}
                onChange={(e) => setTrackedStationId(e.target.value)}
                className="w-full cursor-pointer rounded-full bg-zinc-50 px-4 py-2.5 text-sm font-bold text-zinc-900 ring-1 ring-zinc-200 outline-none focus:ring-2 focus:ring-sky-500 dark:bg-zinc-800 dark:text-white dark:ring-zinc-700 sm:w-auto"
              >
                {METRO_STATIONS.map((st) => (
                  <option key={st.id} value={st.id}>
                    {num(st.order, bn)}. {stationName(st)}
                    {bn ? ` (${st.areaBn})` : ""}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {directionCard("toMotijheel", estimates?.toMotijheel ?? null)}
            {directionCard("toUttara", estimates?.toUttara ?? null)}
          </div>

          <p className="flex items-start gap-2 px-1 pt-4 text-[11px] leading-relaxed text-zinc-400 dark:text-zinc-500">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              {bn
                ? "কীভাবে হিসাব: প্রকাশিত প্রথম/শেষ ট্রেনের সময় থেকে আনুমানিক ট্রেন-ব্যবধান (পিক আওয়ারে প্রায় ৫ মিনিট, অন্য সময় ৮–১৫ মিনিট) ও স্টেশনপ্রতি প্রায় ২.৫ মিনিট ধরে। বিলম্ব বা শিডিউল বদলালে প্রকৃত সময় আলাদা হতে পারে — স্টেশনের ডিসপ্লে বোর্ড ও ঘোষণাই চূড়ান্ত।"
                : "How it's calculated: from the published first/last train times, using an approximate headway (about 5 min in peak hours, 8–15 min otherwise) and about 2.5 min per station gap. Delays or schedule changes will shift actual times — station displays and announcements are final."}
            </span>
          </p>
        </section>

        {/* First / last trains */}
        <section className="rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-6">
          <h2 className="flex items-center gap-2 px-1 text-lg font-black tracking-tight text-zinc-900 dark:text-white">
            <CalendarClock className="h-5 w-5 text-[#0284C7]" />
            {bn ? "প্রথম ও শেষ ট্রেন — দুই দিকেই" : "First and last trains — both directions"}
          </h2>
          <div className="mt-4 space-y-3">
            {scheduleRows.map((row) => (
              <div
                key={row.labelEn}
                className={`rounded-3xl p-5 ring-1 ${
                  row.today
                    ? "bg-sky-50 ring-sky-200 dark:bg-sky-950/40 dark:ring-sky-900"
                    : "bg-zinc-50/80 ring-zinc-100 dark:bg-zinc-800/50 dark:ring-zinc-800"
                }`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                    {bn ? row.labelBn : row.labelEn}
                  </h3>
                  {row.today && (
                    <span className="rounded-full bg-[#0284C7] px-2.5 py-0.5 text-[10px] font-black text-white">
                      {bn ? "আজ" : "Today"}
                    </span>
                  )}
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-black text-emerald-700 dark:text-emerald-400">
                      <ArrowDown className="h-3.5 w-3.5" />
                      {bn ? "উত্তরা উত্তর থেকে মতিঝিলমুখী" : "Uttara North → Motijheel"}
                    </p>
                    <p className="mt-1.5 text-sm font-semibold tabular-nums text-zinc-700 dark:text-zinc-200">
                      {bn
                        ? `প্রথম ${fmtTime(row.firstUttara, bn)} • শেষ ${fmtTime(TERMINUS.toMotijheel.last, bn)}`
                        : `First ${fmtTime(row.firstUttara, bn)} • Last ${fmtTime(TERMINUS.toMotijheel.last, bn)}`}
                    </p>
                  </div>
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-black text-sky-700 dark:text-sky-400">
                      <ArrowUp className="h-3.5 w-3.5" />
                      {bn ? "মতিঝিল থেকে উত্তরামুখী" : "Motijheel → Uttara North"}
                    </p>
                    <p className="mt-1.5 text-sm font-semibold tabular-nums text-zinc-700 dark:text-zinc-200">
                      {bn
                        ? `প্রথম ${fmtTime(row.firstMotijheel, bn)} • শেষ ${fmtTime(TERMINUS.toUttara.last, bn)}`
                        : `First ${fmtTime(row.firstMotijheel, bn)} • Last ${fmtTime(TERMINUS.toUttara.last, bn)}`}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="px-1 pt-3 text-[11px] leading-relaxed text-zinc-400 dark:text-zinc-500">
            {bn
              ? "কর্মদিবসের পিক আওয়ারে প্রায় প্রতি ৫ মিনিট, অফ-পিকে ৬–৮ মিনিট পরপর ট্রেন; ভোর/রাত ও শুক্র-শনিবারে ব্যবধান বেশি হতে পারে (শিডিউলভিত্তিক আনুমানিক)।"
              : "About every 5 minutes in weekday peaks and 6–8 minutes off-peak; gaps can be longer early/late and on Fri–Sat (schedule-based approximation)."}
          </p>
        </section>

        {/* Route map */}
        <section className="rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-6">
          <div className="px-1 pb-2">
            <h2 className="flex items-center gap-2 text-lg font-black tracking-tight text-zinc-900 dark:text-white">
              <MapPin className="h-5 w-5 text-[#0284C7]" />
              {bn ? "রুট ম্যাপ — ১৬টি স্টেশন" : "Route map — 16 stations"}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              {bn
                ? `স্থির রুট লাইন (লাইভ অবস্থান নয়)। স্টেশনে ক্লিক করলে সেটি নির্বাচিত হবে; ডানদিকে ${trackedStation.nameBn} থেকে ওই স্টেশনের ভাড়া।`
                : `Static route line (not live positions). Tap a station to select it; the chip shows the fare from ${trackedStation.nameEn}.`}
            </p>
          </div>

          <ol className="relative mx-auto max-w-3xl">
            <span
              aria-hidden
              className="absolute bottom-6 left-[27px] top-6 w-0.5 rounded bg-gradient-to-b from-[#0284C7] via-sky-300 to-emerald-500 dark:via-sky-800"
            />
            {METRO_STATIONS.map((st) => {
              const selected = st.id === trackedStationId;
              const isTerminus = st.order === 1 || st.order === 16;
              const fare = calculateMetroFare(trackedStationId, st.id).singleFare;
              return (
                <li key={st.id} className="relative">
                  <button
                    type="button"
                    onClick={() => setTrackedStationId(st.id)}
                    aria-pressed={selected}
                    className={`flex w-full items-center gap-3 rounded-2xl px-2 py-2.5 text-left transition sm:gap-4 sm:px-3 ${
                      selected
                        ? "bg-sky-50 ring-1 ring-sky-200 dark:bg-sky-950/40 dark:ring-sky-900"
                        : "hover:bg-zinc-50 dark:hover:bg-zinc-800/60"
                    }`}
                  >
                    <span
                      className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-black tabular-nums ring-4 ring-white dark:ring-zinc-900 ${
                        selected
                          ? "bg-[#0284C7] text-white"
                          : isTerminus
                            ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                            : "bg-white text-zinc-600 ring-1 ring-zinc-300 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700"
                      }`}
                    >
                      {num(st.order, bn)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block truncate text-sm font-black ${
                          selected
                            ? "text-sky-800 dark:text-sky-300"
                            : "text-zinc-900 dark:text-white"
                        }`}
                      >
                        {stationName(st)}
                        {isTerminus && (
                          <span className="ml-2 rounded-full bg-zinc-100 px-2 py-0.5 align-middle text-[10px] font-bold text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                            {bn ? "শেষ স্টেশন" : "Terminus"}
                          </span>
                        )}
                      </span>
                      <span className="block truncate text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                        {bn ? st.areaBn : st.nameBn}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-black tabular-nums ${
                        selected
                          ? "bg-[#0284C7] text-white"
                          : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                      }`}
                    >
                      {selected
                        ? bn
                          ? "নির্বাচিত"
                          : "Selected"
                        : bn
                          ? `৳${toBn(fare)}`
                          : `৳${fare}`}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Fare calculator */}
        <section className="rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-2 px-1 pb-5">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-black tracking-tight text-zinc-900 dark:text-white">
                <Ticket className="h-5 w-5 text-[#0284C7]" />
                {bn ? "ভাড়া ক্যালকুলেটর" : "Fare calculator"}
              </h2>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                {bn
                  ? "সর্বনিম্ন ৳২০ • সর্বোচ্চ ৳১০০ • MRT/র‍্যাপিড পাসে ১০% ছাড়"
                  : "Min ৳20 • Max ৳100 • 10% off with MRT/Rapid Pass"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-end gap-3 md:grid-cols-[1fr_auto_1fr]">
            <label>
              <span className="mb-1.5 block text-xs font-bold text-zinc-600 dark:text-zinc-300">
                {bn ? "কোথা থেকে উঠবেন" : "From"}
              </span>
              <select
                value={fromStationId}
                onChange={(e) => setFromStationId(e.target.value)}
                className="w-full cursor-pointer rounded-2xl bg-zinc-50 px-4 py-3 text-sm font-bold text-zinc-900 ring-1 ring-zinc-200 outline-none focus:ring-2 focus:ring-sky-500 dark:bg-zinc-800 dark:text-white dark:ring-zinc-700"
              >
                {METRO_STATIONS.map((st) => (
                  <option key={st.id} value={st.id}>
                    {num(st.order, bn)}. {stationName(st)}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={() => {
                setFromStationId(toStationId);
                setToStationId(fromStationId);
              }}
              title={bn ? "স্টেশন অদল-বদল করুন" : "Swap stations"}
              aria-label={bn ? "স্টেশন অদল-বদল করুন" : "Swap stations"}
              className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-sky-50 text-[#0284C7] ring-1 ring-sky-200 transition hover:bg-sky-100 dark:bg-sky-950/50 dark:ring-sky-900"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </button>
            <label>
              <span className="mb-1.5 block text-xs font-bold text-zinc-600 dark:text-zinc-300">
                {bn ? "কোথায় যাবেন" : "To"}
              </span>
              <select
                value={toStationId}
                onChange={(e) => setToStationId(e.target.value)}
                className="w-full cursor-pointer rounded-2xl bg-zinc-50 px-4 py-3 text-sm font-bold text-zinc-900 ring-1 ring-zinc-200 outline-none focus:ring-2 focus:ring-sky-500 dark:bg-zinc-800 dark:text-white dark:ring-zinc-700"
              >
                {METRO_STATIONS.map((st) => (
                  <option key={st.id} value={st.id}>
                    {num(st.order, bn)}. {stationName(st)}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {fareResult.stationCount === 0 ? (
            <p className="mt-5 rounded-2xl bg-zinc-50 p-5 text-center text-sm font-semibold text-zinc-500 ring-1 ring-zinc-100 dark:bg-zinc-800/60 dark:ring-zinc-800">
              {bn
                ? "একই স্টেশন নির্বাচিত — যাওয়ার স্টেশন বদলে ভাড়া দেখুন।"
                : "Same station selected — pick a different destination to see the fare."}
            </p>
          ) : (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-3xl bg-zinc-50/80 p-5 text-center ring-1 ring-zinc-100 dark:bg-zinc-800/50 dark:ring-zinc-800">
                <p className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
                  {bn ? "সিঙ্গেল জার্নি টিকিট" : "Single journey ticket"}
                </p>
                <p className="mt-1 text-3xl font-black tabular-nums text-zinc-900 dark:text-white">
                  ৳{num(fareResult.singleFare, bn)}
                </p>
                <p className="mt-1 text-[11px] font-medium text-zinc-400">
                  {bn ? "কাউন্টার ও ভেন্ডিং মেশিন" : "Counter & vending machine"}
                </p>
              </div>
              <div className="rounded-3xl bg-emerald-50/80 p-5 text-center ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:ring-emerald-900">
                <p className="text-[11px] font-black text-emerald-700 dark:text-emerald-300">
                  {bn ? "MRT / র‍্যাপিড পাস (১০% ছাড়)" : "MRT / Rapid Pass (10% off)"}
                </p>
                <p className="mt-1 text-3xl font-black tabular-nums text-emerald-700 dark:text-emerald-400">
                  ৳{num(fareResult.rapidPassFare, bn)}
                </p>
                <p className="mt-1 text-[11px] font-medium text-emerald-700/70 dark:text-emerald-300/70">
                  {bn ? "প্রতি ট্রিপে স্বয়ংক্রিয় ছাড়" : "Automatic discount per trip"}
                </p>
              </div>
              <div className="rounded-3xl bg-zinc-50/80 p-5 text-center ring-1 ring-zinc-100 dark:bg-zinc-800/50 dark:ring-zinc-800">
                <p className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
                  {bn ? "আনুমানিক যাত্রার সময়" : "Approx. journey time"}
                </p>
                <p className="mt-1 text-3xl font-black tabular-nums text-zinc-900 dark:text-white">
                  {bn
                    ? `~${toBn(fareResult.approxMinutes)} মি.`
                    : `~${fareResult.approxMinutes} min`}
                </p>
                <p className="mt-1 text-[11px] font-medium text-zinc-400">
                  {bn
                    ? `${toBn(fareResult.stationCount)}টি স্টেশন ব্যবধান`
                    : `${fareResult.stationCount} station gaps`}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Pass + helpline */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800">
            <h2 className="flex items-center gap-2 text-base font-black tracking-tight text-zinc-900 dark:text-white">
              <CreditCard className="h-5 w-5 text-[#0284C7]" />
              {bn ? "MRT পাস ও র‍্যাপিড পাস" : "MRT Pass & Rapid Pass"}
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              <li>
                •{" "}
                {bn
                  ? "পাস ব্যবহারে প্রতি ট্রিপে মূল ভাড়ার উপর ১০% ছাড় — উপরের ক্যালকুলেটরেই ছাড়সহ ভাড়া দেখা যাবে।"
                  : "Pass holders get 10% off the fare on every trip — the calculator above shows the discounted fare."}
              </li>
              <li>
                •{" "}
                {bn
                  ? "পাসের দাম, জামানত ও রিচার্জের সীমা বদলাতে পারে — কেনার আগে DMTCL-এর অফিসিয়াল তথ্য বা স্টেশন কাউন্টারে যাচাই করুন।"
                  : "Pass price, deposit and recharge limits can change — check official DMTCL information or the station counter before buying."}
              </li>
            </ul>
          </div>
          <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800">
            <h2 className="flex items-center gap-2 text-base font-black tracking-tight text-zinc-900 dark:text-white">
              <PhoneCall className="h-5 w-5 text-[#0284C7]" />
              {bn ? "সাহায্য দরকার?" : "Need help?"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {bn
                ? "শিডিউল বদল, সেবা বন্ধ বা পাস সংক্রান্ত যেকোনো প্রশ্নে DMTCL হেল্পলাইনে কল করুন। জরুরি ঘোষণার জন্য স্টেশনের ডিসপ্লে বোর্ডই চূড়ান্ত।"
                : "For schedule changes, service suspensions or pass questions, call the DMTCL helpline. Station display boards are final for urgent announcements."}
            </p>
            <a
              href="tel:16145"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0284C7] px-4 py-2 text-xs font-black text-white transition hover:bg-sky-700"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              {bn ? "কল করুন ১৬১৪৫" : "Call 16145"}
            </a>
          </div>
        </section>

        {/* FAQ (visible copy of layout.tsx FAQPage schema) */}
        <section className="rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-6">
          <h2 className="px-1 text-lg font-black tracking-tight text-zinc-900 dark:text-white">
            {bn ? "সাধারণ প্রশ্ন" : "Frequently asked questions"}
          </h2>
          <div className="mt-4 space-y-3">
            {FAQ.map((item) => (
              <details
                key={item.qEn}
                className="group rounded-3xl bg-zinc-50/80 ring-1 ring-zinc-100 dark:bg-zinc-800/50 dark:ring-zinc-800"
              >
                <summary className="cursor-pointer list-none px-5 py-4 text-sm font-black text-zinc-900 marker:hidden dark:text-white [&::-webkit-details-marker]:hidden">
                  {bn ? item.qBn : item.qEn}
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {bn ? item.aBn : item.aEn}
                </p>
              </details>
            ))}
          </div>
          <p className="px-1 pt-4 text-[11px] leading-relaxed text-zinc-400 dark:text-zinc-500">
            {bn
              ? "তথ্যসূত্র: DMTCL প্রকাশিত MRT Line-6 শিডিউল (প্রথম/শেষ ট্রেন) ও অফিসিয়াল ভাড়া তালিকা। কাউন্টডাউন শিডিউলভিত্তিক আনুমানিক — লাইভ GPS অবস্থান DMTCL প্রকাশ করে না।"
              : "Sources: DMTCL published MRT Line-6 schedule (first/last trains) and official fare chart. Countdowns are schedule-based estimates — DMTCL does not publish live GPS positions."}
          </p>
        </section>
      </div>
    </div>
  );
}
