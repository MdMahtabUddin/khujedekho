// app/transit-flights/page.tsx
// Dhaka (HSIA) live international flight board + domestic airline
// status gateway. International data comes from the airport
// authority's official board via /api/flights-live — no invented
// timetable, no estimated status, no fake live position.
"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import type { LiveFlight } from "@/lib/hsiaFlights";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarClock,
  CircleAlert,
  Clock3,
  ExternalLink,
  PlaneLanding,
  PlaneTakeoff,
  RefreshCw,
  Search,
} from "lucide-react";

interface FlightsPayload {
  ok: boolean;
  sourceUrl: string;
  fetchedAt: string | null;
  departures: LiveFlight[];
  arrivals: LiveFlight[];
}

type Tab = "departure" | "arrival" | "domestic";
type StatusFilter = "all" | "delayed" | "cancelled";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const toBn = (value: string | number) =>
  String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);

function formatTime(hhmm: string, lang: "bn" | "en"): string {
  const [hRaw, mRaw] = hhmm.split(":");
  const h = Number(hRaw);
  const period =
    h < 4
      ? lang === "bn"
        ? "রাত"
        : "AM"
      : h < 6
        ? lang === "bn"
          ? "ভোর"
          : "AM"
        : h < 12
          ? lang === "bn"
            ? "সকাল"
            : "AM"
          : h < 15
            ? lang === "bn"
              ? "দুপুর"
              : "PM"
            : h < 18
              ? lang === "bn"
                ? "বিকাল"
                : "PM"
              : h < 20
                ? lang === "bn"
                  ? "সন্ধ্যা"
                  : "PM"
                : lang === "bn"
                  ? "রাত"
                  : "PM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  const time = `${hour12}:${mRaw}`;
  return lang === "bn" ? `${period} ${toBn(time)}` : `${time} ${period}`;
}

function dhakaNowMinutes(): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? "0") % 24;
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  return h * 60 + m;
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

const AIRLINE_GATEWAYS = [
  {
    code: "BG",
    nameBn: "বিমান বাংলাদেশ এয়ারলাইন্স",
    nameEn: "Biman Bangladesh Airlines",
    noteBn: "অফিসিয়াল সাইটে Flight Status ট্যাব",
    noteEn: "Flight Status tab on the official site",
    url: "https://www.biman-airlines.com/#flight-status",
    hotline: "13636",
  },
  {
    code: "BS",
    nameBn: "ইউএস-বাংলা এয়ারলাইন্স",
    nameEn: "US-Bangla Airlines",
    noteBn: "অফিসিয়াল সাইটে বুকিং ও ফ্লাইট তথ্য",
    noteEn: "Booking and flight info on the official site",
    url: "https://usbair.com",
    hotline: "13605",
  },
  {
    code: "VQ",
    nameBn: "নভোএয়ার",
    nameEn: "NOVOAIR",
    noteBn: "অফিসিয়াল সাইট ও অ্যাপে ফ্লাইট স্ট্যাটাস",
    noteEn: "Flight status on the official site and app",
    url: "https://www.flynovoair.com",
    hotline: "13603",
  },
  {
    code: "2A",
    nameBn: "এয়ার অ্যাস্ট্রা",
    nameEn: "Air Astra",
    noteBn: "অফিসিয়াল সাইটে বুকিং ও ফ্লাইট তথ্য",
    noteEn: "Booking and flight info on the official site",
    url: "https://airastra.com",
    hotline: "13607",
  },
];

export default function FlightsPage() {
  const { lang } = useLanguage();
  const bn = lang === "bn";
  const [tab, setTab] = useState<Tab>("departure");
  const [data, setData] = useState<FlightsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [upcomingOnly, setUpcomingOnly] = useState(true);
  const [nowMinutes, setNowMinutes] = useState(() => dhakaNowMinutes());

  const load = useCallback(async (fresh: boolean) => {
    if (fresh) setRefreshing(true);
    try {
      const res = await fetch(
        fresh ? "/api/flights-live?fresh=1" : "/api/flights-live",
        { cache: "no-store" }
      );
      const json = (await res.json()) as FlightsPayload;
      setData(json);
    } catch {
      setData((prev) =>
        prev ?? {
          ok: false,
          sourceUrl: "https://www.hsia.gov.bd/flight-info",
          fetchedAt: null,
          departures: [],
          arrivals: [],
        }
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
      setNowMinutes(dhakaNowMinutes());
    }
  }, []);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    void load(false);
    /* eslint-enable react-hooks/set-state-in-effect */
    const timer = setInterval(() => void load(false), 120_000);
    return () => clearInterval(timer);
  }, [load]);

  const flights = useMemo(() => {
    if (!data || tab === "domestic") return [];
    const list = tab === "departure" ? data.departures : data.arrivals;
    const q = search.trim().toLowerCase();
    return list.filter((f) => {
      if (statusFilter !== "all" && f.status !== statusFilter) return false;
      if (
        upcomingOnly &&
        !q &&
        toMinutes(f.revisedTime ?? f.scheduledTime) < nowMinutes - 60
      )
        return false;
      if (!q) return true;
      return (
        f.flightNumber.toLowerCase().includes(q.replace(/\s+/g, "-")) ||
        f.flightNumber.toLowerCase().replace("-", "").includes(q.replace(/[\s-]+/g, "")) ||
        f.airline.toLowerCase().includes(q) ||
        f.otherAirport.toLowerCase().includes(q)
      );
    });
  }, [data, tab, search, statusFilter, upcomingOnly, nowMinutes]);

  const stats = useMemo(() => {
    if (!data) return null;
    const all = [...data.departures, ...data.arrivals];
    return {
      departures: data.departures.length,
      arrivals: data.arrivals.length,
      delayed: all.filter((f) => f.status === "delayed").length,
      cancelled: all.filter((f) => f.status === "cancelled").length,
    };
  }, [data]);

  const fetchedLabel = data?.fetchedAt
    ? new Date(data.fetchedAt).toLocaleTimeString(bn ? "bn-BD" : "en-US", {
        timeZone: "Asia/Dhaka",
        hour: "numeric",
        minute: "2-digit",
      })
    : null;

  const todayLabel = new Date().toLocaleDateString(bn ? "bn-BD" : "en-GB", {
    timeZone: "Asia/Dhaka",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const statusChip = (f: LiveFlight) => {
    switch (f.status) {
      case "delayed":
        return (
          <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-700 ring-1 ring-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-800">
            {bn ? "বিলম্বিত" : "Delayed"}
          </span>
        );
      case "cancelled":
        return (
          <span className="inline-flex items-center rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-700 ring-1 ring-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-800">
            {bn ? "বাতিল" : "Cancelled"}
          </span>
        );
      case "earlier":
        return (
          <span className="inline-flex items-center rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-bold text-violet-700 ring-1 ring-violet-200 dark:bg-violet-950/50 dark:text-violet-300 dark:ring-violet-800">
            {bn ? "আগে ছাড়বে" : "Earlier"}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800">
            {bn ? "নির্ধারিত" : "Scheduled"}
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f7fafc] px-4 py-8 dark:bg-zinc-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <Link
          href="/transit"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:underline dark:text-sky-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {bn ? "সফরনামা • Safarnama-তে ফিরুন" : "Back to Safarnama"}
        </Link>

        {/* Hero */}
        <header className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-[11px] font-black text-sky-700 ring-1 ring-sky-100 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-900">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-600" />
              </span>
              {bn
                ? "HSIA অফিসিয়াল বোর্ড থেকে লাইভ"
                : "Live from the official HSIA board"}
            </span>
            <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              {todayLabel}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            {bn
              ? "ঢাকা বিমানবন্দর ফ্লাইট — আজকের লাইভ অবস্থা"
              : "Dhaka Airport Flights — Live Today"}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {bn
              ? "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দরের (DAC) আজকের আন্তর্জাতিক ফ্লাইটের ছাড়া ও আসার সময়, বিলম্ব, বাতিল, টার্মিনাল ও গেট — সরাসরি বিমানবন্দর কর্তৃপক্ষের অফিসিয়াল ফ্লাইট বোর্ড (hsia.gov.bd) থেকে, প্রতি ২ মিনিটে হালনাগাদ। এখানে কোনো অনুমান করা শিডিউল নেই।"
              : "Today's international departures and arrivals at Hazrat Shahjalal International Airport (DAC) — times, delays, cancellations, terminal and gate — straight from the airport authority's official board (hsia.gov.bd), refreshed every 2 minutes. No estimated timetable."}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={() => void load(true)}
              disabled={refreshing}
              className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-sky-700 disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              {bn ? "এখনই রিফ্রেশ করুন" : "Refresh now"}
            </button>
            {fetchedLabel && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                <Clock3 className="h-3.5 w-3.5" />
                {bn
                  ? `সর্বশেষ হালনাগাদ: ${fetchedLabel} (বাংলাদেশ সময়)`
                  : `Last updated: ${fetchedLabel} (Bangladesh time)`}
              </span>
            )}
            <a
              href="https://www.hsia.gov.bd/flight-info"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:underline dark:text-sky-400"
            >
              {bn ? "অফিসিয়াল বোর্ড" : "Official board"}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {stats && data?.ok && (
            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                {
                  label: bn ? "আজ ছাড়বে (আন্তর্জাতিক)" : "Departures today",
                  value: stats.departures,
                },
                {
                  label: bn ? "আজ আসবে (আন্তর্জাতিক)" : "Arrivals today",
                  value: stats.arrivals,
                },
                {
                  label: bn ? "বিলম্বিত" : "Delayed",
                  value: stats.delayed,
                },
                {
                  label: bn ? "বাতিল" : "Cancelled",
                  value: stats.cancelled,
                },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl bg-zinc-50 px-4 py-3 ring-1 ring-zinc-100 dark:bg-zinc-800/60 dark:ring-zinc-800"
                >
                  <dd className="text-2xl font-black text-zinc-900 dark:text-white">
                    {bn ? toBn(s.value) : s.value}
                  </dd>
                  <dt className="mt-0.5 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          )}
        </header>

        {/* Tabs + filters */}
        <section className="rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-6">
          <div
            role="tablist"
            aria-label={bn ? "ফ্লাইটের ধরন" : "Flight type"}
            className="grid grid-cols-3 gap-1 rounded-full bg-zinc-100 p-1 dark:bg-zinc-800"
          >
            {(
              [
                {
                  key: "departure",
                  icon: PlaneTakeoff,
                  label: bn ? "ছাড়বে" : "Departures",
                },
                {
                  key: "arrival",
                  icon: PlaneLanding,
                  label: bn ? "আসবে" : "Arrivals",
                },
                {
                  key: "domestic",
                  icon: CalendarClock,
                  label: bn ? "অভ্যন্তরীণ" : "Domestic",
                },
              ] as const
            ).map(({ key, icon: Icon, label }) => (
              <button
                key={key}
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-xs font-black transition sm:text-sm ${
                  tab === key
                    ? "bg-sky-600 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>

          {tab !== "domestic" && (
            <>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <label className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={
                      bn
                        ? "ফ্লাইট নম্বর, এয়ারলাইন্স বা গন্তব্য খুঁজুন (যেমন BG-531)"
                        : "Search flight no, airline or destination (e.g. BG-531)"
                    }
                    className="w-full rounded-full bg-zinc-50 py-2.5 pl-10 pr-4 text-sm font-medium text-zinc-900 ring-1 ring-zinc-200 outline-none placeholder:text-zinc-400 focus:ring-2 focus:ring-sky-500 dark:bg-zinc-800 dark:text-white dark:ring-zinc-700"
                  />
                </label>
                <div className="flex items-center gap-1.5">
                  {(
                    [
                      { key: "all", label: bn ? "সব" : "All" },
                      { key: "delayed", label: bn ? "বিলম্বিত" : "Delayed" },
                      { key: "cancelled", label: bn ? "বাতিল" : "Cancelled" },
                    ] as const
                  ).map(({ key, label }) => (
                    <button
                      key={key}
                      onClick={() => setStatusFilter(key)}
                      className={`rounded-full px-3.5 py-2 text-xs font-bold ring-1 transition ${
                        statusFilter === key
                          ? "bg-zinc-900 text-white ring-zinc-900 dark:bg-white dark:text-zinc-900 dark:ring-white"
                          : "bg-white text-zinc-600 ring-zinc-200 hover:ring-zinc-300 dark:bg-zinc-900 dark:text-zinc-300 dark:ring-zinc-700"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                <input
                  type="checkbox"
                  checked={upcomingOnly}
                  onChange={(e) => setUpcomingOnly(e.target.checked)}
                  className="h-4 w-4 rounded accent-sky-600"
                />
                {bn
                  ? "শুধু আসন্ন ফ্লাইট দেখান (গত ১ ঘণ্টা থেকে)"
                  : "Upcoming flights only (from 1 hour ago)"}
              </label>
            </>
          )}

          {/* Board */}
          <div className="mt-4">
            {tab === "domestic" ? (
              <div className="rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100 dark:bg-sky-950/40 dark:ring-sky-900">
                <h2 className="text-sm font-black text-zinc-900 dark:text-white">
                  {bn
                    ? "অভ্যন্তরীণ ফ্লাইটের লাইভ বোর্ড এখনো অফিসিয়ালি চালু হয়নি"
                    : "No official live board for domestic flights yet"}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {bn
                    ? "HSIA-এর অফিসিয়াল সাইটে অভ্যন্তরীণ ছাড়া/আসার বোর্ড আছে, কিন্তু সেখানে এখনো কোনো ফ্লাইটের তথ্য প্রকাশ হয় না। তাই এখানে অনুমান করা সময় দেখানো হয় না — নিজের ফ্লাইটের আসল অবস্থা নিচের এয়ারলাইন্সের অফিসিয়াল সাইট বা হটলাইনে যাচাই করুন।"
                    : "The HSIA site has domestic departure/arrival boards, but no flight data is published there yet. So we show no guessed times — check your flight on the airline's official site or hotline below."}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href="https://www.hsia.gov.bd/flight-info/domestic-departures"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-sky-700 ring-1 ring-sky-200 hover:ring-sky-300 dark:bg-zinc-900 dark:text-sky-300 dark:ring-sky-800"
                  >
                    {bn ? "HSIA অভ্যন্তরীণ ছাড়ার বোর্ড" : "HSIA domestic departures"}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://www.hsia.gov.bd/flight-info/domestic-arrivals"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-sky-700 ring-1 ring-sky-200 hover:ring-sky-300 dark:bg-zinc-900 dark:text-sky-300 dark:ring-sky-800"
                  >
                    {bn ? "HSIA অভ্যন্তরীণ আসার বোর্ড" : "HSIA domestic arrivals"}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ) : loading ? (
              <div className="space-y-2" aria-busy="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-16 animate-pulse rounded-2xl bg-zinc-100 dark:bg-zinc-800"
                  />
                ))}
                <p className="pt-1 text-center text-xs font-semibold text-zinc-500">
                  {bn
                    ? "অফিসিয়াল বোর্ড থেকে লাইভ তথ্য আসছে…"
                    : "Loading live data from the official board…"}
                </p>
              </div>
            ) : !data?.ok ? (
              <div className="rounded-2xl bg-amber-50 p-5 text-center ring-1 ring-amber-100 dark:bg-amber-950/40 dark:ring-amber-900">
                <CircleAlert className="mx-auto h-6 w-6 text-amber-600" />
                <p className="mt-2 text-sm font-black text-zinc-900 dark:text-white">
                  {bn
                    ? "অফিসিয়াল বোর্ড থেকে এখন তথ্য আসছে না"
                    : "The official board is unreachable right now"}
                </p>
                <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {bn
                    ? "ভুল বা অনুমান করা তথ্য দেখানোর বদলে আমরা খালি রাখছি। সরাসরি অফিসিয়াল বোর্ডে দেখুন, অথবা কিছুক্ষণ পর আবার রিফ্রেশ করুন।"
                    : "Rather than show wrong or guessed data, we leave this empty. Check the official board directly, or refresh in a bit."}
                </p>
                <a
                  href="https://www.hsia.gov.bd/flight-info"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-700"
                >
                  {bn ? "অফিসিয়াল বোর্ড খুলুন" : "Open official board"}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : flights.length === 0 ? (
              <p className="rounded-2xl bg-zinc-50 p-6 text-center text-sm font-semibold text-zinc-500 ring-1 ring-zinc-100 dark:bg-zinc-800/60 dark:ring-zinc-800">
                {bn
                  ? "এই ফিল্টারে কোনো ফ্লাইট নেই। সার্চ বা ফিল্টার বদলে দেখুন।"
                  : "No flights match this filter. Try a different search."}
              </p>
            ) : (
              <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {flights.map((f) => {
                  const effective = f.revisedTime ?? f.scheduledTime;
                  const past = toMinutes(effective) < nowMinutes - 60;
                  return (
                    <li
                      key={`${f.flightNumber}-${f.scheduledTime}-${f.otherAirport}`}
                      className={`flex items-center gap-3 py-3.5 sm:gap-4 ${
                        past ? "opacity-45" : ""
                      }`}
                    >
                      <div className="w-[86px] shrink-0 sm:w-[104px]">
                        <p className="text-sm font-black tabular-nums text-zinc-900 dark:text-white sm:text-base">
                          {formatTime(effective, lang)}
                        </p>
                        {f.revisedTime && (
                          <p className="text-[11px] font-semibold tabular-nums text-zinc-400 line-through">
                            {formatTime(f.scheduledTime, lang)}
                          </p>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-zinc-900 dark:text-white">
                          {f.otherAirport}
                        </p>
                        <p className="truncate text-xs font-medium text-zinc-500 dark:text-zinc-400">
                          {f.airline} • {f.flightNumber}
                          {f.terminal
                            ? ` • ${bn ? toBn(f.terminal.replace("Terminal", "টার্মিনাল")) : f.terminal}`
                            : ""}
                          {f.gate
                            ? ` • ${bn ? toBn(f.gate.replace("Gate", "গেট")) : f.gate}`
                            : ""}
                        </p>
                      </div>

                      <div className="shrink-0">{statusChip(f)}</div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {tab !== "domestic" && data?.ok && (
            <p className="mt-4 text-[11px] leading-relaxed text-zinc-400 dark:text-zinc-500">
              {bn
                ? "তথ্য: HSIA অফিসিয়াল ফ্লাইট বোর্ড (hsia.gov.bd)। সময় বাংলাদেশ সময় অনুযায়ী। গেট/টার্মিনাল বদলাতে পারে — বিমানবন্দরে পৌঁছে ডিসপ্লে বোর্ডে আবার যাচাই করুন।"
                : "Source: official HSIA flight board (hsia.gov.bd). Times are Bangladesh time. Gates/terminals can change — re-check the airport displays on arrival."}
            </p>
          )}
        </section>

        {/* Airline gateways */}
        <section className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-8">
          <h2 className="text-lg font-black tracking-tight text-zinc-900 dark:text-white">
            {bn
              ? "এয়ারলাইন্সের অফিসিয়াল ফ্লাইট স্ট্যাটাস"
              : "Airline official flight status"}
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {bn
              ? "অভ্যন্তরীণ ফ্লাইট ও নিজের বুকিংয়ের সবচেয়ে নির্ভরযোগ্য তথ্য এয়ারলাইন্সের নিজের সাইটেই পাবেন।"
              : "For domestic flights and your own booking, the airline's own site is the most reliable source."}
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {AIRLINE_GATEWAYS.map((a) => (
              <a
                key={a.code}
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100 transition hover:bg-sky-50 hover:ring-sky-200 dark:bg-zinc-800/60 dark:ring-zinc-800 dark:hover:bg-sky-950/40 dark:hover:ring-sky-900"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-sm font-black text-white">
                  {a.code}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-black text-zinc-900 dark:text-white">
                    {bn ? a.nameBn : a.nameEn}
                  </span>
                  <span className="block truncate text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {bn ? a.noteBn : a.noteEn} •{" "}
                    {bn ? `হটলাইন ${toBn(a.hotline)}` : `Hotline ${a.hotline}`}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:text-sky-600" />
              </a>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            {bn ? (
              <>
                আকাশে থাকা ফ্লাইটের লাইভ অবস্থান দেখতে{" "}
                <a
                  href="https://www.flightradar24.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-sky-700 hover:underline dark:text-sky-400"
                >
                  Flightradar24
                </a>{" "}
                -এ ফ্লাইট নম্বর দিয়ে খুঁজুন। বিমানবন্দরের হটলাইন:{" "}
                <a href="tel:13600" className="font-bold text-sky-700 hover:underline dark:text-sky-400">
                  ১৩৬০০
                </a>{" "}
                / ০৯৬১৪-০১৩৬০০ (২৪/৭)।
              </>
            ) : (
              <>
                Track a flight in the air by number on{" "}
                <a
                  href="https://www.flightradar24.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-sky-700 hover:underline dark:text-sky-400"
                >
                  Flightradar24
                </a>
                . Airport hotline:{" "}
                <a href="tel:13600" className="font-bold text-sky-700 hover:underline dark:text-sky-400">
                  13600
                </a>{" "}
                / 09614-013600 (24/7).
              </>
            )}
          </p>
        </section>

        {/* Airport essentials + FAQ */}
        <section className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-8">
          <h2 className="text-lg font-black tracking-tight text-zinc-900 dark:text-white">
            {bn ? "বিমানবন্দরে যাওয়ার আগে" : "Before you go to the airport"}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              {
                title: bn ? "টার্মিনাল" : "Terminals",
                body: bn
                  ? "ঢাকায় আন্তর্জাতিক ফ্লাইট টার্মিনাল ১ ও ২ থেকে, অভ্যন্তরীণ ফ্লাইট আলাদা অভ্যন্তরীণ টার্মিনাল থেকে ছাড়ে। আপনার টার্মিনাল উপরের বোর্ডে বা টিকিটে দেখুন।"
                  : "International flights use Terminals 1 and 2; domestic flights use the separate domestic terminal. Check the board above or your ticket.",
              },
              {
                title: bn ? "কখন পৌঁছাবেন" : "When to arrive",
                body: bn
                  ? "আন্তর্জাতিক ফ্লাইটে ছাড়ার অন্তত ৩ ঘণ্টা আগে, অভ্যন্তরীণ ফ্লাইটে অন্তত দেড়–২ ঘণ্টা আগে বিমানবন্দরে পৌঁছানো নিরাপদ। চেক-ইন বন্ধের সময় এয়ারলাইন্স অনুযায়ী আলাদা।"
                  : "Arrive at least 3 hours before international flights and 1.5–2 hours before domestic ones. Check-in closing times vary by airline.",
              },
              {
                title: bn ? "অন্য বিমানবন্দর" : "Other airports",
                body: bn
                  ? "চট্টগ্রাম (CGP) ও সিলেট (ZYL) আন্তর্জাতিক বিমানবন্দরের জন্য এখনো অফিসিয়াল লাইভ বোর্ড নেই — সেসব ফ্লাইটের অবস্থা এয়ারলাইন্সের সাইট/হটলাইনে যাচাই করুন।"
                  : "Chattogram (CGP) and Sylhet (ZYL) have no official live board yet — check those flights on the airline site or hotline.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100 dark:bg-zinc-800/60 dark:ring-zinc-800"
              >
                <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {card.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-2">
            {[
              {
                q: bn
                  ? "এই তথ্য কতটা লাইভ?"
                  : "How live is this information?",
                a: bn
                  ? "আন্তর্জাতিক ছাড়া/আসার তালিকা সরাসরি HSIA অফিসিয়াল বোর্ড থেকে আসে এবং প্রতি ২ মিনিটে হালনাগাদ হয়। বোর্ডে বিলম্ব বা বাতিল ঘোষণা হলেই এখানে দেখা যাবে।"
                  : "The international board comes directly from the official HSIA board and refreshes every 2 minutes. Delays and cancellations appear here as soon as the board announces them.",
              },
              {
                q: bn
                  ? "আমার ফ্লাইট তালিকায় নেই কেন?"
                  : "Why is my flight not listed?",
                a: bn
                  ? "এই বোর্ডে শুধু আজকের আন্তর্জাতিক ফ্লাইট থাকে। অভ্যন্তরীণ ফ্লাইট, আগামীকালের ফ্লাইট বা চট্টগ্রাম/সিলেটের ফ্লাইট এখানে থাকবে না — এয়ারলাইন্সের সাইটে দেখুন।"
                  : "This board lists only today's international flights at Dhaka. Domestic, tomorrow's, and Chattogram/Sylhet flights are not here — check the airline site.",
              },
              {
                q: bn
                  ? "ফ্লাইট বাতিল বা বিলম্ব হলে কী করবো?"
                  : "What if my flight is cancelled or delayed?",
                a: bn
                  ? "সবার আগে এয়ারলাইন্সের হটলাইন বা অফিসিয়াল সাইটে যোগাযোগ করুন — রি-বুকিং ও রিফান্ডের সিদ্ধান্ত এয়ারলাইন্সই দেয়। বিমানবন্দরের তথ্যের জন্য হটলাইন ১৩৬০০।"
                  : "Contact the airline hotline or official site first — rebooking and refunds are the airline's decision. Airport information hotline: 13600.",
              },
            ].map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl bg-zinc-50 px-4 py-3 ring-1 ring-zinc-100 dark:bg-zinc-800/60 dark:ring-zinc-800"
              >
                <summary className="cursor-pointer list-none text-sm font-bold text-zinc-900 marker:hidden dark:text-white [&::-webkit-details-marker]:hidden">
                  {item.q}
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
