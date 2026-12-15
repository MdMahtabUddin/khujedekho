// app/transit-trains/page.tsx
// Bangladesh Railway intercity trains — schedule board (Safarnama).
//
// Data honesty:
// - Times/fares/stoppages: BANGLADESH_INTERCITY_TRAINS timetable
//   (TT-54 schedule, verified 2026-12-11). Bangladesh Railway has NO
//   public live GPS feed, so this page never shows a current
//   station, segment, speed, delay or live position.
// - "Departed X ago / departs in X" is computed from the timetable
//   against the current Bangladesh time and is always labelled
//   শিডিউলভিত্তিক (schedule-based) — a train may in reality be late.
// - Real location: official SMS — TR <train number> to 16318 —
//   plus helpline 131 and eticket.railway.gov.bd for seats/tickets.
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  BANGLADESH_INTERCITY_TRAINS,
  type LiveTrain,
} from "@/lib/trainLiveTracking";
import {
  ArrowLeft,
  ArrowRight,
  CalendarX,
  ChevronDown,
  CircleAlert,
  Clock3,
  ExternalLink,
  MessageSquare,
  Phone,
  Route,
  Search,
  Ticket,
  Train,
  X,
} from "lucide-react";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const toBn = (value: string | number) =>
  String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
const toEnDigits = (value: string) =>
  value.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
const num = (value: string | number, bn: boolean) =>
  bn ? toBn(value) : String(value);

/** Sunday-first weekday names, matching the timetable's off-day text. */
const DAY_BN = [
  "রবিবার",
  "সোমবার",
  "মঙ্গলবার",
  "বুধবার",
  "বৃহস্পতিবার",
  "শুক্রবার",
  "শনিবার",
];
const DAY_EN = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** "সকাল ৭:০০" / "7:00 AM" from a 24h "HH:mm" timetable time. */
function formatTime(hhmm: string, bn: boolean): string {
  const [hRaw, mRaw] = hhmm.split(":");
  const h = Number(hRaw);
  const period = bn
    ? h < 4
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
                : "রাত"
    : h < 12
      ? "AM"
      : "PM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  const time = `${hour12}:${mRaw}`;
  return bn ? `${period} ${toBn(time)}` : `${time} ${period}`;
}

/** "২ ঘণ্টা ১৫ মিনিট" / "35 min" for a positive minute count. */
function durationLabel(minutes: number, bn: boolean): string {
  const abs = Math.max(0, Math.round(minutes));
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

interface DhakaNow {
  minutes: number;
  seconds: number;
  /** 0 = Sunday … 6 = Saturday, in Asia/Dhaka. */
  dayIndex: number;
}

function dhakaNow(): DhakaNow {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(now);
  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? "0");
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    weekday: "long",
  }).format(now);
  return {
    minutes: (get("hour") % 24) * 60 + get("minute"),
    seconds: get("second"),
    dayIndex: Math.max(0, DAY_EN.indexOf(weekday)),
  };
}

const isOffOn = (train: LiveTrain, dayIndex: number) =>
  train.offDayBn !== "নেই (দৈনিক)" &&
  train.offDayBn.includes(DAY_BN[((dayIndex % 7) + 7) % 7]);

type SchedKind = "departed" | "upcoming" | "completed" | "off";

interface SchedState {
  kind: SchedKind;
  /** Minutes since scheduled departure (departed) or until it (upcoming/off). */
  relMin: number;
  /** Minutes until scheduled arrival, when departed. */
  arrInMin?: number;
  /** Minutes since scheduled arrival, when completed. */
  arrivedAgoMin?: number;
  /** The relevant departure is tomorrow (or later). */
  nextDay?: boolean;
}

/**
 * Schedule-only state of a train right now. Handles overnight runs
 * (departed yesterday, still within the timetable journey) and
 * weekly off-days. This is timetable arithmetic, NOT live tracking.
 */
function scheduleState(train: LiveTrain, now: DhakaNow): SchedState {
  const dep = toMinutes(train.departureTime);
  const dur = train.totalDurationMin;

  for (const offset of [-1440, 0]) {
    const start = dep + offset;
    if (
      start <= now.minutes &&
      now.minutes < start + dur &&
      !isOffOn(train, now.dayIndex + offset / 1440)
    ) {
      return {
        kind: "departed",
        relMin: now.minutes - start,
        arrInMin: start + dur - now.minutes,
      };
    }
  }

  if (isOffOn(train, now.dayIndex)) {
    for (let k = 1; k <= 7; k++) {
      if (!isOffOn(train, now.dayIndex + k)) {
        return {
          kind: "off",
          relMin: dep + 1440 * k - now.minutes,
          nextDay: k === 1,
        };
      }
    }
  }

  if (now.minutes < dep) {
    return { kind: "upcoming", relMin: dep - now.minutes };
  }

  return {
    kind: "completed",
    relMin: dep + 1440 - now.minutes,
    arrivedAgoMin: now.minutes - (dep + dur),
    nextDay: true,
  };
}

/** Official SMS deep link: TR <train number in English digits> → 16318. */
const smsHref = (train: LiveTrain) =>
  `sms:16318?&body=${encodeURIComponent(`TR ${toEnDigits(train.trainNo)}`)}`;

type TimeFilter = "all" | "morning" | "afternoon" | "night";
type ZoneFilter = "all" | "eastern" | "western";
type StatusFilter = "all" | "upcoming" | "departed" | "off";
type SortBy = "dep_time" | "duration";

const DESTINATIONS = [
  { id: "all", nameBn: "সব গন্তব্য", nameEn: "All destinations" },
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
];

/** Visible FAQ — kept identical (Bangla) to the FAQPage schema in layout.tsx. */
const FAQS = [
  {
    qBn: "ট্রেন এখন কোথায় আছে — আসল অবস্থান কীভাবে জানব?",
    aBn: "বাংলাদেশ রেলওয়ের কোনো পাবলিক লাইভ GPS নেই, তাই এই পেজের অবস্থা শিডিউলভিত্তিক। আসল অবস্থান জানতে মোবাইলের মেসেজে TR লিখে স্পেস দিয়ে ট্রেন নম্বর (ইংরেজি অঙ্কে) পাঠান 16318 নম্বরে — যেমন TR 788। ফিরতি SMS-এ ট্রেনের সর্বশেষ অবস্থান জানানো হয় (SMS চার্জ প্রযোজ্য হতে পারে)।",
    qEn: "Where is the train now — how do I get its real location?",
    aEn: "Bangladesh Railway has no public live GPS, so the status on this page is schedule-based. For the real location, text TR followed by a space and the train number (in English digits) to 16318 — for example TR 788. The reply SMS reports the train's latest location (SMS charges may apply).",
  },
  {
    qBn: "বাংলাদেশ রেলওয়ের অনলাইন ট্রেনের টিকিট কীভাবে কাটব?",
    aBn: "বাংলাদেশ রেলওয়ের অফিশিয়াল পোর্টাল eticket.railway.gov.bd অথবা 'Rail Sheba' মোবাইল অ্যাপের মাধ্যমে জাতীয় পরিচয়পত্র (NID) দিয়ে রেজিস্ট্রেশন করে সহজেই ট্রেনের টিকিট বুক করা যায়।",
    qEn: "How do I buy a Bangladesh Railway ticket online?",
    aEn: "Register with your National ID (NID) on the official portal eticket.railway.gov.bd or the Rail Sheba mobile app to book train tickets online.",
  },
  {
    qBn: "ঢাকা টু কক্সবাজার এক্সপ্রেস ও পর্যটক এক্সপ্রেস ট্রেনের সময়সূচী কী?",
    aBn: "কক্সবাজার এক্সপ্রেস (৮১৪) ঢাকা কমলাপুর থেকে রাত ১১টায় ছেড়ে সকাল ৭টা ২০ মিনিটে কক্সবাজার পৌঁছায়; শোভন চেয়ার ভাড়া ৭৫৪ টাকা, স্নিগ্ধা ১,৪৪৩ টাকা। পর্যটক এক্সপ্রেস (৮১৬) সকাল ৬টা ১৫ মিনিটে ছেড়ে দুপুর ২টা ৪০ মিনিটে পৌঁছায়; শোভন চেয়ার ৬৯৫ টাকা, স্নিগ্ধা ১,৩২৫ টাকা। দুটি ট্রেনেরই সাপ্তাহিক বন্ধের দিন আছে — উপরের তালিকায় দেখুন।",
    qEn: "What are the Dhaka–Cox's Bazar train times?",
    aEn: "Cox's Bazar Express (814) leaves Dhaka Kamalapur at 11:00 PM and arrives at 7:20 AM; Shovon Chair fare 754 taka, Snigdha 1,443 taka. Parjotok Express (816) leaves at 6:15 AM and arrives at 2:40 PM; Shovon Chair 695 taka, Snigdha 1,325 taka. Both have a weekly off-day — see the list above.",
  },
  {
    qBn: "বাংলাদেশ রেলওয়ে কাস্টমার কেয়ার ও টিকিট হেল্পলাইন নম্বর কত?",
    aBn: "যেকোনো মোবাইল অপারেটর থেকে বাংলাদেশ রেলওয়ের কেন্দ্রীয় হটলাইন ১৩১ (131) ডায়াল করে ট্রেনের শিডিউল ও টিকিট সম্পর্কিত সহায়তা পাওয়া যায়।",
    qEn: "What is the Bangladesh Railway helpline number?",
    aEn: "Dial the central hotline 131 from any mobile operator for train schedule and ticket assistance.",
  },
];

export default function TrainsSchedulePage() {
  const { lang } = useLanguage();
  const bn = lang === "bn";
  const [now, setNow] = useState<DhakaNow | null>(null);
  const [search, setSearch] = useState("");
  const [selectedDest, setSelectedDest] = useState("all");
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("all");
  const [zoneFilter, setZoneFilter] = useState<ZoneFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortBy, setSortBy] = useState<SortBy>("dep_time");
  const [selectedTrain, setSelectedTrain] = useState<LiveTrain | null>(null);

  useEffect(() => {
    const tick = () => setNow(dhakaNow());
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!selectedTrain) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedTrain(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedTrain]);

  const stateOf = (train: LiveTrain): SchedState | null =>
    now ? scheduleState(train, now) : null;

  const stats = useMemo(() => {
    if (!now) return null;
    let runningToday = 0;
    let departed = 0;
    let upcomingToday = 0;
    for (const train of BANGLADESH_INTERCITY_TRAINS) {
      if (!isOffOn(train, now.dayIndex)) runningToday++;
      const s = scheduleState(train, now);
      if (s.kind === "departed") departed++;
      if (s.kind === "upcoming") upcomingToday++;
    }
    return {
      total: BANGLADESH_INTERCITY_TRAINS.length,
      runningToday,
      departed,
      upcomingToday,
    };
  }, [now]);

  /** Next 3 scheduled departures (today or tomorrow), off-days skipped. */
  const nextDepartures = useMemo(() => {
    if (!now) return [];
    const items: { train: LiveTrain; inSec: number; tomorrow: boolean }[] =
      [];
    for (const train of BANGLADESH_INTERCITY_TRAINS) {
      const dep = toMinutes(train.departureTime);
      for (let k = 0; k <= 2; k++) {
        const start = dep + 1440 * k;
        if (start > now.minutes && !isOffOn(train, now.dayIndex + k)) {
          items.push({
            train,
            inSec: (start - now.minutes) * 60 - now.seconds,
            tomorrow: k > 0,
          });
          break;
        }
      }
    }
    return items.sort((a, b) => a.inSec - b.inSec).slice(0, 3);
  }, [now]);

  const filteredTrains = useMemo(() => {
    const q = search.trim().toLowerCase();
    const qDigits = toEnDigits(q);
    const list = BANGLADESH_INTERCITY_TRAINS.filter((t) => {
      if (
        selectedDest !== "all" &&
        !t.destinationBn.includes(selectedDest) &&
        !t.originBn.includes(selectedDest)
      )
        return false;
      if (zoneFilter === "eastern" && t.zone !== "পূর্বাঞ্চল") return false;
      if (zoneFilter === "western" && t.zone !== "পশ্চিমাঞ্চল") return false;
      const h = Math.floor(toMinutes(t.departureTime) / 60);
      if (timeFilter === "morning" && (h < 6 || h >= 12)) return false;
      if (timeFilter === "afternoon" && (h < 12 || h >= 18)) return false;
      if (timeFilter === "night" && h >= 6 && h < 18) return false;
      if (statusFilter !== "all" && now) {
        if (scheduleState(t, now).kind !== statusFilter) return false;
      }
      if (q) {
        const match =
          t.nameBn.toLowerCase().includes(q) ||
          t.nameEn.toLowerCase().includes(q) ||
          toEnDigits(t.trainNo).includes(qDigits) ||
          t.destinationBn.toLowerCase().includes(q) ||
          t.destinationEn.toLowerCase().includes(q) ||
          t.originBn.toLowerCase().includes(q) ||
          t.originEn.toLowerCase().includes(q) ||
          t.stations.some(
            (s) =>
              s.stationNameBn.toLowerCase().includes(q) ||
              s.stationNameEn.toLowerCase().includes(q)
          );
        if (!match) return false;
      }
      return true;
    });
    return [...list].sort((a, b) =>
      sortBy === "duration"
        ? a.totalDurationMin - b.totalDurationMin
        : a.departureTime.localeCompare(b.departureTime)
    );
  }, [selectedDest, zoneFilter, timeFilter, statusFilter, search, sortBy, now]);

  const todayLabel = new Date().toLocaleDateString(bn ? "bn-BD" : "en-GB", {
    timeZone: "Asia/Dhaka",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const clockLabel = now
    ? (() => {
        const h24 = Math.floor(now.minutes / 60);
        const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
        const base = `${h12}:${String(now.minutes % 60).padStart(2, "0")}:${String(
          now.seconds
        ).padStart(2, "0")}`;
        return bn
          ? `${formatTime(
              `${String(h24).padStart(2, "0")}:00`,
              bn
            ).split(" ")[0]} ${toBn(base)}`
          : `${base} ${h24 < 12 ? "AM" : "PM"}`;
      })()
    : "—";

  const statusPill = (s: SchedState | null) => {
    if (!s)
      return (
        <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-bold text-zinc-600 ring-1 ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700">
          {bn ? "শিডিউলভিত্তিক" : "Schedule-based"}
        </span>
      );
    const styles: Record<SchedKind, string> = {
      departed:
        "bg-sky-600 text-white ring-sky-600",
      upcoming:
        "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800",
      completed:
        "bg-zinc-100 text-zinc-600 ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700",
      off: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-800",
    };
    const labels: Record<SchedKind, string> = {
      departed: bn ? "শিডিউল অনুযায়ী ছেড়েছে" : "Departed (schedule)",
      upcoming: bn ? "ছাড়বে" : "Upcoming",
      completed: bn ? "শিডিউল অনুযায়ী পৌঁছেছে" : "Arrived (schedule)",
      off: bn ? "আজ বন্ধ" : "Off today",
    };
    return (
      <span
        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${styles[s.kind]}`}
      >
        {s.kind === "departed" && (
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute h-full w-full animate-ping rounded-full bg-white opacity-70" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-white" />
          </span>
        )}
        {labels[s.kind]}
      </span>
    );
  };

  /** Honest schedule-relative line — never claims a real position. */
  const relativeLine = (train: LiveTrain, s: SchedState | null): string => {
    if (!s)
      return bn
        ? `শিডিউল: ছাড়ে ${formatTime(train.departureTime, bn)}, পৌঁছায় ${formatTime(train.arrivalTime, bn)}`
        : `Schedule: departs ${formatTime(train.departureTime, bn)}, arrives ${formatTime(train.arrivalTime, bn)}`;
    switch (s.kind) {
      case "departed":
        return bn
          ? `শিডিউল অনুযায়ী ছেড়েছে ${durationLabel(s.relMin, bn)} আগে • পৌঁছানোর শিডিউল ${formatTime(train.arrivalTime, bn)} (আর ${durationLabel(s.arrInMin ?? 0, bn)})`
          : `Left ${durationLabel(s.relMin, bn)} ago by schedule • scheduled arrival ${formatTime(train.arrivalTime, bn)} (in ${durationLabel(s.arrInMin ?? 0, bn)})`;
      case "upcoming":
        return bn
          ? `ছাড়তে বাকি ${durationLabel(s.relMin, bn)} — শিডিউল অনুযায়ী ${formatTime(train.departureTime, bn)}`
          : `Departs in ${durationLabel(s.relMin, bn)} — scheduled ${formatTime(train.departureTime, bn)}`;
      case "completed": {
        const offTomorrow = now ? isOffOn(train, now.dayIndex + 1) : false;
        return bn
          ? `শিডিউল অনুযায়ী পৌঁছেছে ${durationLabel(s.arrivedAgoMin ?? 0, bn)} আগে • পরের যাত্রা ${offTomorrow ? "আগামীকাল বন্ধ, তার পরের দিন" : "আগামীকাল"} ${formatTime(train.departureTime, bn)}`
          : `Arrived ${durationLabel(s.arrivedAgoMin ?? 0, bn)} ago by schedule • next run ${offTomorrow ? "day after tomorrow (off tomorrow)" : "tomorrow"} ${formatTime(train.departureTime, bn)}`;
      }
      case "off":
        return bn
          ? `আজ সাপ্তাহিক বন্ধ (${train.offDayBn}) • পরের যাত্রা ${s.nextDay ? "আগামীকাল" : `${durationLabel(s.relMin, bn)} পর`} ${formatTime(train.departureTime, bn)}`
          : `Weekly off today (${train.offDayEn}) • next run ${s.nextDay ? "tomorrow" : `in ${durationLabel(s.relMin, bn)}`} ${formatTime(train.departureTime, bn)}`;
    }
  };

  const smsButton = (train: LiveTrain, className: string) => (
    <a href={smsHref(train)} className={className}>
      <MessageSquare className="h-3.5 w-3.5 shrink-0" />
      <span className="truncate">
        {bn
          ? `আসল অবস্থান: TR ${toEnDigits(train.trainNo)} → 16318`
          : `Real location: TR ${toEnDigits(train.trainNo)} → 16318`}
      </span>
    </a>
  );

  const segBtn = (active: boolean) =>
    `rounded-full px-3 py-1.5 text-xs font-bold transition ${
      active
        ? "bg-sky-600 text-white shadow-sm"
        : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
    }`;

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
          <Train
            aria-hidden
            className="pointer-events-none absolute -bottom-6 right-4 h-36 w-36 text-white/10 sm:h-44 sm:w-44"
          />
          <div className="relative">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-black ring-1 ring-white/25 backdrop-blur">
                <Clock3 className="h-3.5 w-3.5" />
                {bn ? "শিডিউলভিত্তিক অবস্থা" : "Schedule-based status"}
              </span>
              <span className="text-xs font-semibold tabular-nums text-sky-100/90">
                {todayLabel} • {bn ? "বাংলাদেশ সময়" : "Bangladesh time"}{" "}
                {clockLabel}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">
              {bn
                ? "আন্তঃনগর ট্রেন — আজকের শিডিউল"
                : "Intercity Trains — Today's Schedule"}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sky-50/90">
              {bn
                ? `বাংলাদেশ রেলওয়ের ${num(BANGLADESH_INTERCITY_TRAINS.length, bn)}টি আন্তঃনগর ট্রেনের ছাড়া ও পৌঁছানোর শিডিউল, স্টপেজ, ভাড়া ও সাপ্তাহিক বন্ধের দিন। কোন ট্রেন শিডিউল অনুযায়ী ছেড়েছে আর কোনটা ছাড়তে বাকি — তা এখনকার সময়ের সঙ্গে মিলিয়ে দেখানো হয়। রেলওয়ের কোনো পাবলিক লাইভ GPS নেই, তাই আসল অবস্থানের জন্য অফিসিয়াল SMS পদ্ধতি দেওয়া আছে।`
                : `Departure and arrival schedules, stoppages, fares and weekly off-days for ${BANGLADESH_INTERCITY_TRAINS.length} Bangladesh Railway intercity trains, matched against the current time. The railway has no public live GPS, so the official SMS method for the real location is given for every train.`}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="https://eticket.railway.gov.bd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-black text-sky-800 transition hover:bg-sky-50"
              >
                <Ticket className="h-3.5 w-3.5" />
                {bn ? "ই-টিকিট ও আসন যাচাই" : "E-ticket & seats"}
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="tel:131"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-black ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20"
              >
                <Phone className="h-3.5 w-3.5" />
                {bn ? "হেল্পলাইন ১৩১" : "Helpline 131"}
              </a>
              <span className="text-[11px] font-semibold text-sky-100/80">
                {bn
                  ? "সর্বশেষ যাচাই: ১১ ডিসেম্বর ২০২৬ (TT-54)"
                  : "Last verified: 11 Dec 2026 (TT-54)"}
              </span>
            </div>

            {stats && (
              <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  {
                    label: bn ? "মোট আন্তঃনগর ট্রেন" : "Intercity trains",
                    value: stats.total,
                  },
                  {
                    label: bn ? "আজ চলবে" : "Running today",
                    value: stats.runningToday,
                  },
                  {
                    label: bn
                      ? "শিডিউল অনুযায়ী পথে"
                      : "En route by schedule",
                    value: stats.departed,
                  },
                  {
                    label: bn ? "আজ ছাড়তে বাকি" : "Yet to depart today",
                    value: stats.upcomingToday,
                  },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/20 backdrop-blur"
                  >
                    <dd className="text-2xl font-black tabular-nums">
                      {num(s.value, bn)}
                    </dd>
                    <dt className="mt-0.5 text-[11px] font-semibold text-sky-100/90">
                      {s.label}
                    </dt>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </header>

        {/* Honesty + real location */}
        <section className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-black tracking-tight text-zinc-900 dark:text-white">
            <CircleAlert className="h-5 w-5 shrink-0 text-sky-600" />
            {bn
              ? "আসল অবস্থান জানতে অফিসিয়াল SMS"
              : "Real location via official SMS"}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {bn ? (
              <>
                বাংলাদেশ রেলওয়ের কোনো পাবলিক লাইভ GPS নেই — তাই এই পেজে
                বর্তমান স্টেশন, গতি বা বিলম্ব দেখানো হয় না; অবস্থা
                শিডিউলভিত্তিক, ট্রেন বাস্তবে দেরি করতে পারে। আসল অবস্থান
                জানতে মেসেজে লিখুন{" "}
                <strong className="font-black text-zinc-900 dark:text-white">
                  TR &lt;ট্রেন নম্বর&gt;
                </strong>{" "}
                (ইংরেজি অঙ্কে, যেমন TR 788) আর পাঠান{" "}
                <strong className="font-black text-zinc-900 dark:text-white">
                  16318
                </strong>{" "}
                নম্বরে। ফিরতি SMS-এ সর্বশেষ অবস্থান আসবে (SMS চার্জ
                প্রযোজ্য হতে পারে)। প্রতিটি ট্রেনের কার্ডে এক ট্যাপে SMS
                পাঠানোর বোতাম আছে।
              </>
            ) : (
              <>
                Bangladesh Railway has no public live GPS — so this page
                shows no current station, speed or delay; status is
                schedule-based and a train may really be late. For the
                real location, text{" "}
                <strong className="font-black text-zinc-900 dark:text-white">
                  TR &lt;train number&gt;
                </strong>{" "}
                (English digits, e.g. TR 788) to{" "}
                <strong className="font-black text-zinc-900 dark:text-white">
                  16318
                </strong>
                . The reply SMS gives the latest location (SMS charges may
                apply). Every train card has a one-tap SMS button.
              </>
            )}
          </p>
        </section>

        {/* Next departures */}
        {nextDepartures.length > 0 && (
          <section className="space-y-3">
            <div className="flex flex-wrap items-end justify-between gap-2 px-1">
              <h2 className="text-lg font-black tracking-tight text-zinc-900 dark:text-white">
                {bn ? "পরবর্তী ৩টি ছাড়বে" : "Next 3 departures"}
              </h2>
              <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                {bn
                  ? "শিডিউল অনুযায়ী কাউন্টডাউন"
                  : "Countdown by schedule"}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {nextDepartures.map(({ train, inSec, tomorrow }, idx) => {
                const h = Math.floor(inSec / 3600);
                const m = Math.floor((inSec % 3600) / 60);
                const sec = inSec % 60;
                return (
                  <article
                    key={train.id}
                    className="flex flex-col justify-between gap-3 rounded-[1.5rem] bg-white p-4 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
                          <span className="text-sky-700 dark:text-sky-400">
                            #{num(idx + 1, bn)}
                          </span>{" "}
                          • {bn ? "ট্রেন" : "Train"}{" "}
                          {num(toEnDigits(train.trainNo), bn)} •{" "}
                          {bn ? train.zone : train.zoneEn}
                        </p>
                        <h3 className="mt-0.5 truncate text-sm font-black text-zinc-900 dark:text-white">
                          {bn ? train.nameBn : train.nameEn}
                        </h3>
                      </div>
                      <span className="shrink-0 rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-bold tabular-nums text-sky-700 ring-1 ring-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:ring-sky-800">
                        {tomorrow ? (bn ? "আগামীকাল " : "Tomorrow ") : ""}
                        {formatTime(train.departureTime, bn)}
                      </span>
                    </div>
                    <p className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-300">
                      <span className="truncate">
                        {bn ? train.originBn : train.originEn}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-sky-600" />
                      <span className="truncate font-bold text-zinc-900 dark:text-white">
                        {bn ? train.destinationBn : train.destinationEn}
                      </span>
                    </p>
                    <div className="flex items-center justify-between gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800">
                      <span className="text-lg font-black tabular-nums tracking-tight text-sky-700 dark:text-sky-400">
                        {num(String(h).padStart(2, "0"), bn)}:
                        {num(String(m).padStart(2, "0"), bn)}:
                        {num(String(sec).padStart(2, "0"), bn)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedTrain(train)}
                        className="text-xs font-black text-sky-700 hover:underline dark:text-sky-400"
                      >
                        {bn ? "স্টপেজ ও ভাড়া" : "Stops & fare"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Search & filters */}
        <section className="space-y-3.5 rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-5">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                bn
                  ? "ট্রেনের নাম, নম্বর বা স্টেশন লিখুন (যেমন: সোনার বাংলা, 788, কক্সবাজার)…"
                  : "Search train name, number or station…"
              }
              className="h-11 w-full rounded-full border border-zinc-200 bg-zinc-50/70 pl-10 pr-10 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/25 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-white"
            />
            {search && (
              <button
                type="button"
                aria-label={bn ? "খোঁজা মুছুন" : "Clear search"}
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-full bg-zinc-100 p-1 dark:bg-zinc-800">
              {(
                [
                  { id: "all", bn: "সব অবস্থা", en: "All" },
                  { id: "upcoming", bn: "ছাড়বে", en: "Upcoming" },
                  {
                    id: "departed",
                    bn: "শিডিউল অনুযায়ী ছেড়েছে",
                    en: "Departed (schedule)",
                  },
                  { id: "off", bn: "আজ বন্ধ", en: "Off today" },
                ] as { id: StatusFilter; bn: string; en: string }[]
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStatusFilter(f.id)}
                  className={segBtn(statusFilter === f.id)}
                >
                  {bn ? f.bn : f.en}
                </button>
              ))}
            </div>
            <div className="inline-flex rounded-full bg-zinc-100 p-1 dark:bg-zinc-800">
              {(
                [
                  { id: "all", bn: "সব সময়", en: "Any time" },
                  { id: "morning", bn: "সকাল", en: "Morning" },
                  { id: "afternoon", bn: "দুপুর–বিকাল", en: "Day" },
                  { id: "night", bn: "রাত", en: "Night" },
                ] as { id: TimeFilter; bn: string; en: string }[]
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setTimeFilter(f.id)}
                  className={segBtn(timeFilter === f.id)}
                >
                  {bn ? f.bn : f.en}
                </button>
              ))}
            </div>
            <div className="inline-flex rounded-full bg-zinc-100 p-1 dark:bg-zinc-800">
              {(
                [
                  { id: "all", bn: "সব জোন", en: "All zones" },
                  { id: "eastern", bn: "পূর্বাঞ্চল", en: "Eastern" },
                  { id: "western", bn: "পশ্চিমাঞ্চল", en: "Western" },
                ] as { id: ZoneFilter; bn: string; en: string }[]
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setZoneFilter(f.id)}
                  className={segBtn(zoneFilter === f.id)}
                >
                  {bn ? f.bn : f.en}
                </button>
              ))}
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortBy)}
              aria-label={bn ? "সাজানোর ধরন" : "Sort by"}
              className="h-9 rounded-full border border-zinc-200 bg-zinc-50 px-3 text-xs font-bold text-zinc-700 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
            >
              <option value="dep_time">
                {bn ? "ছাড়ার সময় অনুযায়ী" : "Departure time"}
              </option>
              <option value="duration">
                {bn ? "কম যাত্রাকাল আগে" : "Fastest first"}
              </option>
            </select>
          </div>

          <div className="scrollbar-none flex items-center gap-1.5 overflow-x-auto border-t border-zinc-100 pt-3 dark:border-zinc-800">
            {DESTINATIONS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDest(d.id)}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  selectedDest === d.id
                    ? "bg-[#073a5e] text-white dark:bg-sky-600"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                }`}
              >
                {bn ? d.nameBn : d.nameEn}
                {d.id === "all" &&
                  ` (${num(BANGLADESH_INTERCITY_TRAINS.length, bn)})`}
              </button>
            ))}
          </div>
        </section>

        {/* Train list */}
        <section className="space-y-3">
          <p className="px-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            {bn
              ? `${num(filteredTrains.length, bn)}টি ট্রেন পাওয়া গেছে • অবস্থা শিডিউলভিত্তিক`
              : `${filteredTrains.length} trains found • status is schedule-based`}
          </p>

          {filteredTrains.length === 0 ? (
            <div className="flex flex-col items-center gap-2 rounded-[2rem] bg-white px-6 py-14 text-center shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800">
              <Train className="h-8 w-8 text-sky-400" />
              <p className="max-w-md text-sm font-semibold text-zinc-600 dark:text-zinc-300">
                {bn
                  ? "এই খোঁজা ও ফিল্টারে কোনো ট্রেন মেলেনি। ফিল্টার বদলে আবার দেখুন।"
                  : "No train matches this search and filters. Try changing them."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedDest("all");
                  setTimeFilter("all");
                  setZoneFilter("all");
                  setStatusFilter("all");
                }}
                className="mt-1 rounded-full bg-sky-600 px-4 py-2 text-xs font-black text-white transition hover:bg-sky-700"
              >
                {bn ? "সব ফিল্টার মুছুন" : "Clear all filters"}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredTrains.map((train) => {
                const s = stateOf(train);
                return (
                  <article
                    key={train.id}
                    className="flex flex-col justify-between gap-4 rounded-[1.5rem] bg-white p-5 shadow-sm ring-1 ring-zinc-200/70 transition hover:ring-sky-300 dark:bg-zinc-900 dark:ring-zinc-800 dark:hover:ring-sky-800"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-black tracking-tight text-zinc-900 dark:text-white">
                          {bn ? train.nameBn : train.nameEn}
                        </h3>
                        <p className="mt-0.5 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                          {bn ? "ট্রেন" : "Train"}{" "}
                          {num(toEnDigits(train.trainNo), bn)} •{" "}
                          {bn ? train.zone : train.zoneEn} •{" "}
                          {bn ? train.typeBn : train.typeEn}
                        </p>
                      </div>
                      {statusPill(s)}
                    </div>

                    {/* Schedule timeline */}
                    <div>
                      <div className="flex items-end justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-lg font-black tabular-nums tracking-tight text-zinc-900 dark:text-white">
                            {formatTime(train.departureTime, bn)}
                          </p>
                          <p className="truncate text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                            {bn ? train.originBn : train.originEn}
                          </p>
                        </div>
                        <div className="min-w-0 flex-1 px-1 pb-1 text-center">
                          <p className="text-[10px] font-bold tabular-nums text-zinc-400">
                            {durationLabel(train.totalDurationMin, bn)}
                          </p>
                          <div className="relative mt-1.5 flex items-center">
                            <span className="h-2 w-2 shrink-0 rounded-full border-2 border-sky-600 bg-white dark:bg-zinc-900" />
                            <span className="h-0.5 flex-1 bg-gradient-to-r from-sky-600 to-sky-300" />
                            <Train className="mx-1 h-4 w-4 shrink-0 text-sky-600" />
                            <span className="h-0.5 flex-1 bg-gradient-to-r from-sky-300 to-sky-600" />
                            <span className="h-2 w-2 shrink-0 rounded-full bg-sky-600" />
                          </div>
                          <p className="mt-1 text-[10px] font-semibold text-zinc-400">
                            {bn
                              ? `${num(train.stations.length, bn)}টি স্টপেজ`
                              : `${train.stations.length} stops`}
                          </p>
                        </div>
                        <div className="min-w-0 text-right">
                          <p className="text-lg font-black tabular-nums tracking-tight text-zinc-900 dark:text-white">
                            {formatTime(train.arrivalTime, bn)}
                          </p>
                          <p className="truncate text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                            {bn ? train.destinationBn : train.destinationEn}
                          </p>
                        </div>
                      </div>

                      <p className="mt-3 flex items-start gap-1.5 rounded-xl bg-sky-50 px-3 py-2 text-[11px] font-semibold leading-relaxed text-sky-800 ring-1 ring-sky-100 dark:bg-sky-950/40 dark:text-sky-200 dark:ring-sky-900">
                        <Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{relativeLine(train, s)}</span>
                      </p>

                      <p className="mt-2.5 flex items-center gap-1.5 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                        <CalendarX className="h-3.5 w-3.5 shrink-0" />
                        {bn
                          ? `সাপ্তাহিক বন্ধ: ${train.offDayBn} • শোভন চেয়ার ৳${num(train.fare.shovonChair, bn)} থেকে`
                          : `Weekly off: ${train.offDayEn} • Shovon Chair from ৳${train.fare.shovonChair}`}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedTrain(train)}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#073a5e] px-3 text-xs font-black text-white transition hover:bg-[#06263f] dark:bg-sky-600 dark:hover:bg-sky-500"
                      >
                        <Route className="h-3.5 w-3.5 shrink-0" />
                        {bn ? "স্টপেজ ও ভাড়া" : "Stops & fare"}
                      </button>
                      {smsButton(
                        train,
                        "inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-zinc-100 px-3 text-xs font-black text-zinc-800 ring-1 ring-zinc-200 transition hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:ring-zinc-700 dark:hover:bg-zinc-700"
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* FAQ — visible copy matches the FAQPage schema in layout.tsx */}
        <section className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-6">
          <h2 className="text-lg font-black tracking-tight text-zinc-900 dark:text-white">
            {bn ? "সাধারণ জিজ্ঞাসা" : "Frequently asked questions"}
          </h2>
          <div className="mt-3 divide-y divide-zinc-100 dark:divide-zinc-800">
            {FAQS.map((f) => (
              <details key={f.qBn} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-2.5 text-sm font-bold text-zinc-900 marker:hidden dark:text-white [&::-webkit-details-marker]:hidden">
                  {bn ? f.qBn : f.qEn}
                  <ChevronDown className="h-4 w-4 shrink-0 text-sky-600 transition group-open:rotate-180" />
                </summary>
                <p className="pb-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {bn ? f.aBn : f.aEn}
                </p>
              </details>
            ))}
          </div>
          <p className="mt-3 border-t border-zinc-100 pt-3 text-[11px] leading-relaxed text-zinc-400 dark:border-zinc-800 dark:text-zinc-500">
            {bn
              ? "সময়সূচি ও ভাড়া TT-54 শিডিউল অনুযায়ী, সর্বশেষ যাচাই ১১ ডিসেম্বর ২০২৬। আসন প্রাপ্যতা এখানে দেখানো হয় না — টিকিটের আগে eticket.railway.gov.bd-তে যাচাই করুন। শিডিউল বদলাতে পারে; যাত্রার আগে হেল্পলাইন ১৩১-এ নিশ্চিত হয়ে নিন।"
              : "Times and fares follow the TT-54 schedule, last verified 11 Dec 2026. Seat availability is not shown here — check eticket.railway.gov.bd before booking. Schedules can change; confirm on helpline 131 before travelling."}
          </p>
        </section>
      </div>

      {/* Train detail modal */}
      {selectedTrain && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={bn ? selectedTrain.nameBn : selectedTrain.nameEn}
          onClick={() => setSelectedTrain(null)}
          className="fixed inset-0 z-50 flex items-end justify-center overflow-y-auto bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative my-0 w-full max-w-2xl overflow-hidden rounded-t-[2rem] bg-white shadow-2xl dark:bg-zinc-900 sm:my-6 sm:rounded-[2rem]"
          >
            <div className="relative overflow-hidden bg-gradient-to-br from-[#06263f] via-[#073a5e] to-[#0284c7] p-5 text-white sm:p-6">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-sky-400/20 blur-3xl"
              />
              <div className="relative flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-black tracking-tight">
                      {bn ? selectedTrain.nameBn : selectedTrain.nameEn}
                    </h3>
                    {statusPill(stateOf(selectedTrain))}
                  </div>
                  <p className="mt-1 text-xs font-semibold text-sky-100/90">
                    {bn ? "ট্রেন" : "Train"}{" "}
                    {num(toEnDigits(selectedTrain.trainNo), bn)} •{" "}
                    {bn ? selectedTrain.zone : selectedTrain.zoneEn} •{" "}
                    {bn ? selectedTrain.typeBn : selectedTrain.typeEn} •{" "}
                    {bn ? selectedTrain.routeType : selectedTrain.routeTypeEn}
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-sm font-bold">
                    <span>{bn ? selectedTrain.originBn : selectedTrain.originEn}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                    <span>
                      {bn
                        ? selectedTrain.destinationBn
                        : selectedTrain.destinationEn}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={bn ? "বন্ধ করুন" : "Close"}
                  onClick={() => setSelectedTrain(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="max-h-[72vh] space-y-5 overflow-y-auto p-5 sm:p-6">
              <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  {
                    label: bn ? "ছাড়ার শিডিউল" : "Scheduled departure",
                    value: formatTime(selectedTrain.departureTime, bn),
                  },
                  {
                    label: bn ? "পৌঁছানোর শিডিউল" : "Scheduled arrival",
                    value: formatTime(selectedTrain.arrivalTime, bn),
                  },
                  {
                    label: bn ? "যাত্রাকাল (শিডিউল)" : "Journey time",
                    value: durationLabel(selectedTrain.totalDurationMin, bn),
                  },
                  {
                    label: bn ? "সাপ্তাহিক বন্ধ" : "Weekly off",
                    value: bn ? selectedTrain.offDayBn : selectedTrain.offDayEn,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-zinc-50 px-3.5 py-3 ring-1 ring-zinc-200/70 dark:bg-zinc-800/60 dark:ring-zinc-800"
                  >
                    <dt className="text-[10.5px] font-semibold text-zinc-500 dark:text-zinc-400">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-black tabular-nums text-zinc-900 dark:text-white">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="flex items-start gap-1.5 rounded-2xl bg-sky-50 px-3.5 py-3 text-xs font-semibold leading-relaxed text-sky-800 ring-1 ring-sky-100 dark:bg-sky-950/40 dark:text-sky-200 dark:ring-sky-900">
                <Clock3 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {relativeLine(selectedTrain, stateOf(selectedTrain))}
                  {bn
                    ? "। এটি শিডিউলভিত্তিক — আসল অবস্থান SMS-এ জানুন।"
                    : ". This is schedule-based — get the real location by SMS."}
                </span>
              </p>

              {/* Stoppage timeline — scheduled times only, no live position */}
              <div>
                <h4 className="text-sm font-black tracking-tight text-zinc-900 dark:text-white">
                  {bn
                    ? "স্টপেজ সময়সূচি (শিডিউলভিত্তিক)"
                    : "Stoppage timetable (schedule-based)"}
                </h4>
                <ol className="relative ml-2 mt-3 space-y-0 border-l-2 border-sky-100 dark:border-sky-900">
                  {selectedTrain.stations.map((station, idx) => {
                    const isFirst = idx === 0;
                    const isLast = idx === selectedTrain.stations.length - 1;
                    return (
                      <li key={`${station.stationCode}-${idx}`} className="relative pb-4 pl-6 last:pb-1">
                        <span
                          className={`absolute -left-[7px] top-1 h-3 w-3 rounded-full ring-4 ring-white dark:ring-zinc-900 ${
                            isFirst || isLast
                              ? "bg-sky-600"
                              : "border-2 border-sky-400 bg-white dark:bg-zinc-900"
                          }`}
                        />
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-zinc-900 dark:text-white">
                              {bn
                                ? station.stationNameBn
                                : station.stationNameEn}{" "}
                              <span className="text-[10px] font-semibold text-zinc-400">
                                ({station.stationCode})
                              </span>
                            </p>
                            <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                              {num(station.distanceKm, bn)}{" "}
                              {bn ? "কিমি" : "km"} •{" "}
                              {bn
                                ? "প্ল্যাটফর্ম স্টেশনে যাচাই করুন"
                                : "Check platform at the station"}
                            </p>
                          </div>
                          <p className="shrink-0 text-right text-xs font-bold tabular-nums text-zinc-700 dark:text-zinc-200">
                            {isFirst ? (
                              <>
                                <span className="block text-[10px] font-semibold text-zinc-400">
                                  {bn ? "ছাড়ে" : "Departs"}
                                </span>
                                {bn
                                  ? station.scheduledDeparture
                                  : toEnDigits(station.scheduledDeparture)}
                              </>
                            ) : isLast ? (
                              <>
                                <span className="block text-[10px] font-semibold text-zinc-400">
                                  {bn ? "পৌঁছায়" : "Arrives"}
                                </span>
                                {bn
                                  ? station.scheduledArrival
                                  : toEnDigits(station.scheduledArrival)}
                              </>
                            ) : (
                              <>
                                {bn
                                  ? station.scheduledArrival
                                  : toEnDigits(station.scheduledArrival)}{" "}
                                –{" "}
                                {bn
                                  ? station.scheduledDeparture
                                  : toEnDigits(station.scheduledDeparture)}
                              </>
                            )}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Fares */}
              <div>
                <div className="flex flex-wrap items-end justify-between gap-1">
                  <h4 className="text-sm font-black tracking-tight text-zinc-900 dark:text-white">
                    {bn ? "আসনভেদে ভাড়া" : "Fares by class"}
                  </h4>
                  <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                    {bn
                      ? "চূড়ান্ত ভাড়া ই-টিকিটে যাচাই করুন"
                      : "Verify the final fare on e-ticket"}
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {[
                    {
                      label: bn ? "শোভন চেয়ার" : "Shovon Chair",
                      val: selectedTrain.fare.shovonChair,
                    },
                    {
                      label: bn ? "স্নিগ্ধা" : "Snigdha",
                      val: selectedTrain.fare.snigdha,
                    },
                    {
                      label: bn ? "এসি সিট" : "AC Seat",
                      val: selectedTrain.fare.acSeat,
                    },
                    {
                      label: bn ? "এসি বার্থ" : "AC Berth",
                      val: selectedTrain.fare.acBerth,
                    },
                  ].map((f) => (
                    <div
                      key={f.label}
                      className="rounded-2xl bg-zinc-50 px-3.5 py-3 ring-1 ring-zinc-200/70 dark:bg-zinc-800/60 dark:ring-zinc-800"
                    >
                      <p className="text-[10.5px] font-semibold text-zinc-500 dark:text-zinc-400">
                        {f.label}
                      </p>
                      <p className="mt-0.5 text-base font-black tabular-nums text-zinc-900 dark:text-white">
                        {f.val ? `৳${num(f.val.toLocaleString("en-US"), bn)}` : "—"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-zinc-100 bg-zinc-50/70 px-5 py-4 dark:border-zinc-800 dark:bg-zinc-900 sm:flex-row sm:px-6">
              {smsButton(
                selectedTrain,
                "inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-sky-600 px-4 text-xs font-black text-white transition hover:bg-sky-700"
              )}
              <a
                href="https://eticket.railway.gov.bd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#073a5e] px-4 text-xs font-black text-white transition hover:bg-[#06263f] dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
              >
                <Ticket className="h-4 w-4 shrink-0" />
                {bn ? "আসন যাচাই ও টিকিট" : "Check seats & ticket"}
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
              <a
                href="tel:131"
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-zinc-100 px-4 text-xs font-black text-zinc-800 ring-1 ring-zinc-200 transition hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:ring-zinc-700"
              >
                <Phone className="h-4 w-4 shrink-0" />
                {bn ? "হেল্পলাইন ১৩১" : "Helpline 131"}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
