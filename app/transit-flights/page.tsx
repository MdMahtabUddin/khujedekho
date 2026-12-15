// app/transit-flights/page.tsx
// Dhaka (HSIA) live international flight board + real ADS-B positions.
//
// Data honesty:
// - Times/status/terminal/gate: HSIA official board via
//   /api/flights-live. The board publishes scheduled + revised times
//   (Delayed/Cancelled/Earlier) — it does NOT publish actual
//   departed/arrived times, so the UI labels revised times as the
//   board's updated time and never claims a flight has departed
//   unless a real ADS-B position confirms it is airborne.
// - Live position: community ADS-B (adsb.fi, fallback adsb.lol) via
//   /api/flights-positions, matched by exact broadcast callsign.
//   No match = honest "position unavailable", never a simulation.
"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import type { LiveFlight } from "@/lib/hsiaFlights";
import {
  AircraftPosition,
  PositionsPayload,
  distanceFromDacKm,
  indexByCallsign,
  matchPosition,
} from "@/lib/flightPositions";
import type { MapFlight } from "@/components/FlightLiveMap";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarClock,
  CircleAlert,
  Clock3,
  ExternalLink,
  Gauge,
  MapPin,
  Plane,
  PlaneLanding,
  PlaneTakeoff,
  Radar,
  RefreshCw,
  Search,
} from "lucide-react";

const FlightLiveMap = dynamic(() => import("@/components/FlightLiveMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[340px] w-full items-center justify-center rounded-[1.5rem] bg-sky-50 ring-1 ring-zinc-200 dark:bg-zinc-800 dark:ring-zinc-800 sm:h-[420px]">
      <Radar className="h-8 w-8 animate-pulse text-sky-500" />
    </div>
  ),
});

interface FlightsPayload {
  ok: boolean;
  sourceUrl: string;
  fetchedAt: string | null;
  departures: LiveFlight[];
  arrivals: LiveFlight[];
}

type Tab = "departure" | "arrival" | "domestic";
type StatusFilter = "all" | "delayed" | "cancelled" | "live";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const toBn = (value: string | number) =>
  String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
const num = (value: string | number, bn: boolean) =>
  bn ? toBn(value) : String(value);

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

/** "২ ঘণ্টা ১৫ মিনিট" / "35 min" for a positive minute count. */
function durationLabel(minutes: number, bn: boolean): string {
  const abs = Math.abs(Math.round(minutes));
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

const escapeHtml = (text: string) =>
  text.replace(/[&<>"]/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string
  );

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
  const [positions, setPositions] = useState<PositionsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [upcomingOnly, setUpcomingOnly] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [nowMinutes, setNowMinutes] = useState(() => dhakaNowMinutes());
  const mapSectionRef = useRef<HTMLElement>(null);

  const loadBoard = useCallback(async (fresh: boolean) => {
    if (fresh) setRefreshing(true);
    try {
      const res = await fetch(
        fresh ? "/api/flights-live?fresh=1" : "/api/flights-live",
        { cache: "no-store" }
      );
      setData((await res.json()) as FlightsPayload);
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

  const loadPositions = useCallback(async () => {
    try {
      const res = await fetch("/api/flights-positions", {
        cache: "no-store",
      });
      setPositions((await res.json()) as PositionsPayload);
    } catch {
      setPositions((prev) =>
        prev ?? {
          ok: false,
          source: null,
          sourceUrl: null,
          fetchedAt: null,
          aircraft: [],
        }
      );
    }
  }, []);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    void loadBoard(false);
    void loadPositions();
    /* eslint-enable react-hooks/set-state-in-effect */
    const boardTimer = setInterval(() => void loadBoard(false), 120_000);
    const posTimer = setInterval(() => void loadPositions(), 60_000);
    const clockTimer = setInterval(
      () => setNowMinutes(dhakaNowMinutes()),
      20_000
    );
    return () => {
      clearInterval(boardTimer);
      clearInterval(posTimer);
      clearInterval(clockTimer);
    };
  }, [loadBoard, loadPositions]);

  const byCallsign = useMemo(
    () => indexByCallsign(positions?.aircraft ?? []),
    [positions]
  );

  const positionFor = useCallback(
    (f: LiveFlight): AircraftPosition | null =>
      f.status === "cancelled"
        ? null
        : matchPosition(f.flightNumber, byCallsign),
    [byCallsign]
  );

  /** Every board flight (both directions) with a real ADS-B match. */
  const liveFlights = useMemo(() => {
    if (!data?.ok) return [];
    return [...data.departures, ...data.arrivals]
      .map((f) => ({ flight: f, position: positionFor(f) }))
      .filter(
        (x): x is { flight: LiveFlight; position: AircraftPosition } =>
          x.position !== null
      );
  }, [data, positionFor]);

  const airborneCount = liveFlights.filter((x) => !x.position.onGround).length;

  const flights = useMemo(() => {
    if (!data || tab === "domestic") return [];
    const list = tab === "departure" ? data.departures : data.arrivals;
    const q = search.trim().toLowerCase();
    return list.filter((f) => {
      if (statusFilter === "live") {
        if (!positionFor(f)) return false;
      } else if (statusFilter !== "all" && f.status !== statusFilter) {
        return false;
      }
      if (
        upcomingOnly &&
        !q &&
        statusFilter !== "live" &&
        toMinutes(f.revisedTime ?? f.scheduledTime) < nowMinutes - 60 &&
        !positionFor(f)
      )
        return false;
      if (!q) return true;
      return (
        f.flightNumber.toLowerCase().includes(q.replace(/\s+/g, "-")) ||
        f.flightNumber
          .toLowerCase()
          .replace("-", "")
          .includes(q.replace(/[\s-]+/g, "")) ||
        f.airline.toLowerCase().includes(q) ||
        f.otherAirport.toLowerCase().includes(q)
      );
    });
  }, [data, tab, search, statusFilter, upcomingOnly, nowMinutes, positionFor]);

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

  const positionsLabel = positions?.fetchedAt
    ? new Date(positions.fetchedAt).toLocaleTimeString(
        bn ? "bn-BD" : "en-US",
        { timeZone: "Asia/Dhaka", hour: "numeric", minute: "2-digit", second: "2-digit" }
      )
    : null;

  const todayLabel = new Date().toLocaleDateString(bn ? "bn-BD" : "en-GB", {
    timeZone: "Asia/Dhaka",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const clockLabel = new Date().toLocaleTimeString(bn ? "bn-BD" : "en-US", {
    timeZone: "Asia/Dhaka",
    hour: "numeric",
    minute: "2-digit",
  });

  const flightId = (f: LiveFlight) =>
    `${f.direction}-${f.flightNumber}-${f.scheduledTime}`;

  const mapFlights: MapFlight[] = useMemo(
    () =>
      liveFlights.map(({ flight: f, position: p }) => {
        const route =
          f.direction === "departure"
            ? `ঢাকা (DAC) → ${f.otherAirport}`
            : `${f.otherAirport} → ঢাকা (DAC)`;
        const alt =
          p.altitudeFt != null
            ? `${num(p.altitudeFt.toLocaleString("en-US"), bn)} ${bn ? "ফুট" : "ft"}`
            : bn
              ? "মাটিতে"
              : "On ground";
        const speed =
          p.groundSpeedKt != null
            ? `${num(Math.round(p.groundSpeedKt * 1.852), bn)} ${bn ? "কিমি/ঘণ্টা" : "km/h"}`
            : "—";
        return {
          id: flightId(f),
          flightNumber: f.flightNumber,
          label: `${f.flightNumber} ${route}`,
          lat: p.lat,
          lon: p.lon,
          trackDeg: p.trackDeg,
          onGround: p.onGround,
          popupHtml: `<div style="font-family:system-ui;min-width:190px">
            <div style="font-weight:800;font-size:14px;color:#0c2d48">${escapeHtml(f.flightNumber)} · ${escapeHtml(f.airline)}</div>
            <div style="font-size:12px;color:#475569;margin-top:2px">${escapeHtml(route)}</div>
            <div style="font-size:12px;color:#0c2d48;margin-top:6px">${bn ? "উচ্চতা" : "Altitude"}: <b>${alt}</b> · ${bn ? "গতি" : "Speed"}: <b>${speed}</b></div>
            <div style="font-size:11px;color:#64748b;margin-top:2px">${bn ? "ঢাকা থেকে প্রায়" : "About"} ${num(distanceFromDacKm(p.lat, p.lon), bn)} ${bn ? "কিমি" : "km from Dhaka"} · ${num(Math.round(p.seenPosSec), bn)}${bn ? " সেকেন্ড আগে হালনাগাদ" : "s ago"}</div>
          </div>`,
        };
      }),
    [liveFlights, bn]
  );

  const focusOnMap = (f: LiveFlight) => {
    setSelectedId(flightId(f));
    mapSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const statusChip = (f: LiveFlight, position: AircraftPosition | null) => {
    if (position && !position.onGround) {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-black text-white">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute h-full w-full animate-ping rounded-full bg-white opacity-70" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-white" />
          </span>
          {bn ? "আকাশে আছে" : "In the air"}
        </span>
      );
    }
    if (position?.onGround) {
      return (
        <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-bold text-zinc-700 ring-1 ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-700">
          {bn ? "বিমানবন্দরে আছে" : "At airport"}
        </span>
      );
    }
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
          <span className="inline-flex items-center rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-sky-700 ring-1 ring-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:ring-sky-800">
            {bn ? "নির্ধারিত" : "Scheduled"}
          </span>
        );
    }
  };

  /**
   * Honest relative-time line. The HSIA board has no actual
   * departed/arrived timestamps, so past times say "board time has
   * passed" — only an ADS-B match may say the flight is airborne.
   */
  const relativeLabel = (
    f: LiveFlight,
    position: AircraftPosition | null
  ): string => {
    if (f.status === "cancelled")
      return bn ? "আজ এই ফ্লাইটটি বাতিল" : "Cancelled today";
    const effective = toMinutes(f.revisedTime ?? f.scheduledTime);
    const diff = effective - nowMinutes;
    if (position && !position.onGround) {
      return f.direction === "departure"
        ? bn
          ? "ঢাকা ছেড়ে আকাশে — লাইভ অবস্থান ম্যাপে"
          : "Airborne after leaving Dhaka — live on the map"
        : bn
          ? "ঢাকার দিকে আসছে — লাইভ অবস্থান ম্যাপে"
          : "Inbound to Dhaka — live on the map";
    }
    if (diff > 0) {
      return f.direction === "departure"
        ? bn
          ? `ছাড়তে আর ${durationLabel(diff, bn)} বাকি`
          : `Departs in ${durationLabel(diff, bn)}`
        : bn
          ? `পৌঁছাতে আর ${durationLabel(diff, bn)} বাকি`
          : `Arrives in ${durationLabel(diff, bn)}`;
    }
    if (diff >= -15) {
      return f.direction === "departure"
        ? bn
          ? "বোর্ড অনুযায়ী এখন ছাড়ার সময়"
          : "Board departure time is now"
        : bn
          ? "বোর্ড অনুযায়ী এখন পৌঁছানোর সময়"
          : "Board arrival time is now";
    }
    return f.direction === "departure"
      ? bn
        ? `বোর্ডের ছাড়ার সময় ${durationLabel(diff, bn)} আগে পেরিয়েছে`
        : `Board departure time passed ${durationLabel(diff, bn)} ago`
      : bn
        ? `বোর্ডের পৌঁছানোর সময় ${durationLabel(diff, bn)} আগে পেরিয়েছে`
        : `Board arrival time passed ${durationLabel(diff, bn)} ago`;
  };

  /** Show "position unavailable" only when a position could be expected. */
  const expectsPosition = (f: LiveFlight): boolean => {
    if (f.status === "cancelled" || !positions?.ok) return false;
    const effective = toMinutes(f.revisedTime ?? f.scheduledTime);
    return f.direction === "departure"
      ? effective < nowMinutes && effective > nowMinutes - 8 * 60
      : effective > nowMinutes - 30 && effective < nowMinutes + 6 * 60;
  };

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
                <span className="relative flex h-2 w-2">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-300 opacity-70" />
                  <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {bn ? "লাইভ ফ্লাইট বোর্ড + লাইভ অবস্থান" : "Live board + live positions"}
              </span>
              <span className="text-xs font-semibold text-sky-100/90">
                {todayLabel} • {bn ? "ঢাকা" : "Dhaka"} {clockLabel}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">
              {bn
                ? "ঢাকা বিমানবন্দর ফ্লাইট — আজকের লাইভ অবস্থা"
                : "Dhaka Airport Flights — Live Today"}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sky-50/90">
              {bn
                ? "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দরের (DAC) আজকের আন্তর্জাতিক ফ্লাইট — কোনটা কখন ছাড়বে, কোনটা বিলম্বিত বা বাতিল, টার্মিনাল ও গেট সরাসরি HSIA অফিসিয়াল বোর্ড থেকে। আর আকাশে থাকা ফ্লাইটের আসল অবস্থান ADS-B লাইভ ম্যাপে। কোনো অনুমান করা তথ্য নেই।"
                : "Today's international flights at Hazrat Shahjalal International Airport (DAC) — departure and arrival times, delays, cancellations, terminal and gate straight from the official HSIA board, plus real ADS-B live positions on the map. Nothing estimated."}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  void loadBoard(true);
                  void loadPositions();
                }}
                disabled={refreshing}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-black text-sky-800 transition hover:bg-sky-50 disabled:opacity-60"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
                />
                {bn ? "এখনই রিফ্রেশ করুন" : "Refresh now"}
              </button>
              {fetchedLabel && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-100/90">
                  <Clock3 className="h-3.5 w-3.5" />
                  {bn
                    ? `বোর্ড হালনাগাদ: ${fetchedLabel}`
                    : `Board updated: ${fetchedLabel}`}
                </span>
              )}
              <a
                href="https://www.hsia.gov.bd/flight-info"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-white underline-offset-4 hover:underline"
              >
                {bn ? "অফিসিয়াল বোর্ড" : "Official board"}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {stats && data?.ok && (
              <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {[
                  {
                    label: bn ? "আজ ছাড়বে" : "Departures",
                    value: stats.departures,
                  },
                  { label: bn ? "আজ আসবে" : "Arrivals", value: stats.arrivals },
                  {
                    label: bn ? "এখন আকাশে (লাইভ)" : "In the air now",
                    value: airborneCount,
                  },
                  { label: bn ? "বিলম্বিত" : "Delayed", value: stats.delayed },
                  { label: bn ? "বাতিল" : "Cancelled", value: stats.cancelled },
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

        {/* Live map */}
        <section
          ref={mapSectionRef}
          className="rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-6"
        >
          <div className="flex flex-wrap items-end justify-between gap-2 px-1 pb-4">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-black tracking-tight text-zinc-900 dark:text-white">
                <Radar className="h-5 w-5 text-sky-600" />
                {bn ? "লাইভ ম্যাপ — ফ্লাইট এখন কোথায়" : "Live map — where flights are now"}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                {positions?.ok
                  ? bn
                    ? `আজকের বোর্ডের ${toBn(liveFlights.length)}টি ফ্লাইটের আসল ADS-B অবস্থান মিলেছে (${toBn(airborneCount)}টি আকাশে)। বিমানে ক্লিক করলে বিস্তারিত দেখবেন।`
                    : `${liveFlights.length} of today's board flights matched a real ADS-B position (${airborneCount} airborne). Tap a plane for details.`
                  : bn
                    ? "লাইভ অবস্থানের সোর্স থেকে এখন তথ্য আসছে না — ভুয়া অবস্থান দেখানো হয় না।"
                    : "The live-position source is unreachable right now — we never show a fake position."}
              </p>
            </div>
            {positionsLabel && positions?.ok && (
              <span className="text-[11px] font-semibold tabular-nums text-zinc-400">
                {bn ? `অবস্থান হালনাগাদ: ${positionsLabel}` : `Positions: ${positionsLabel}`}
              </span>
            )}
          </div>

          {positions?.ok && liveFlights.length > 0 ? (
            <FlightLiveMap
              flights={mapFlights}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          ) : (
            <div className="flex h-[220px] w-full flex-col items-center justify-center gap-2 rounded-[1.5rem] bg-sky-50 px-6 text-center ring-1 ring-zinc-200 dark:bg-zinc-800 dark:ring-zinc-800">
              <Plane className="h-8 w-8 text-sky-400" />
              <p className="max-w-md text-sm font-semibold text-zinc-600 dark:text-zinc-300">
                {positions === null
                  ? bn
                    ? "লাইভ অবস্থান আসছে…"
                    : "Loading live positions…"
                  : bn
                    ? "এই মুহূর্তে আজকের বোর্ডের কোনো ফ্লাইটের লাইভ অবস্থান পাওয়া যাচ্ছে না। কিছুক্ষণ পর আবার দেখুন।"
                    : "No live position is available for today's board flights right now. Check again in a bit."}
              </p>
            </div>
          )}

          <p className="px-1 pt-3 text-[11px] leading-relaxed text-zinc-400 dark:text-zinc-500">
            {bn ? (
              <>
                অবস্থান: বিমানের নিজের পাঠানো ADS-B সংকেত,{" "}
                <a
                  href="https://adsb.fi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-sky-700 hover:underline dark:text-sky-400"
                >
                  adsb.fi
                </a>{" "}
                কমিউনিটি নেটওয়ার্ক থেকে (ব্যাকআপ:{" "}
                <a
                  href="https://adsb.lol"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-sky-700 hover:underline dark:text-sky-400"
                >
                  adsb.lol
                </a>
                , ODbL)। সব ফ্লাইটে এই সংকেত পাওয়া যায় না — যেখানে পাওয়া
                যায় না, সেখানে অবস্থান দেখানো হয় না।
              </>
            ) : (
              <>
                Positions: aircraft ADS-B broadcasts via the{" "}
                <a
                  href="https://adsb.fi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-sky-700 hover:underline dark:text-sky-400"
                >
                  adsb.fi
                </a>{" "}
                community network (backup:{" "}
                <a
                  href="https://adsb.lol"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-sky-700 hover:underline dark:text-sky-400"
                >
                  adsb.lol
                </a>
                , ODbL). Not every flight is received — where there is no
                signal, no position is shown.
              </>
            )}
          </p>
        </section>

        {/* Board */}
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
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { key: "all", label: bn ? "সব" : "All" },
                      { key: "live", label: bn ? "লাইভ অবস্থান" : "Live position" },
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
                  ? "শুধু আসন্ন ও আকাশে থাকা ফ্লাইট দেখান"
                  : "Upcoming and airborne flights only"}
              </label>
            </>
          )}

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
                    className="h-20 animate-pulse rounded-2xl bg-zinc-100 dark:bg-zinc-800"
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
              <ul className="space-y-2.5">
                {flights.map((f) => {
                  const effective = f.revisedTime ?? f.scheduledTime;
                  const position = positionFor(f);
                  const airborne = position !== null && !position.onGround;
                  const past =
                    toMinutes(effective) < nowMinutes - 60 && !position;
                  const delayMinutes = f.revisedTime
                    ? toMinutes(f.revisedTime) - toMinutes(f.scheduledTime)
                    : 0;
                  return (
                    <li
                      key={flightId(f)}
                      className={`rounded-3xl bg-zinc-50/80 p-4 ring-1 transition sm:p-5 ${
                        airborne
                          ? "bg-emerald-50/60 ring-emerald-200 dark:bg-emerald-950/20 dark:ring-emerald-900"
                          : "ring-zinc-100 dark:bg-zinc-800/50 dark:ring-zinc-800"
                      } ${past ? "opacity-50" : ""}`}
                    >
                      <div className="flex items-start gap-3 sm:gap-5">
                        {/* Time block */}
                        <div className="w-[78px] shrink-0 sm:w-[118px]">
                          <p className="text-base font-black tabular-nums leading-tight text-zinc-900 dark:text-white sm:text-xl">
                            {formatTime(effective, lang)}
                          </p>
                          {f.revisedTime ? (
                            <p className="mt-0.5 text-[11px] font-semibold tabular-nums text-zinc-400">
                              <span className="line-through">
                                {formatTime(f.scheduledTime, lang)}
                              </span>{" "}
                              <span
                                className={
                                  delayMinutes > 0
                                    ? "font-black text-amber-600 dark:text-amber-400"
                                    : "font-black text-violet-600 dark:text-violet-400"
                                }
                              >
                                {delayMinutes > 0 ? "+" : "−"}
                                {durationLabel(delayMinutes, bn)}
                              </span>
                            </p>
                          ) : (
                            <p className="mt-0.5 text-[11px] font-semibold text-zinc-400">
                              {bn ? "নির্ধারিত সময়" : "Scheduled"}
                            </p>
                          )}
                          <p className="mt-1.5 text-[11px] font-bold leading-snug text-sky-700 dark:text-sky-400">
                            {relativeLabel(f, position)}
                          </p>
                        </div>

                        {/* Route timeline */}
                        <div className="min-w-0 flex-1">
                          <div className="mb-2 sm:hidden">
                            {statusChip(f, position)}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="shrink-0 text-xs font-black tracking-wide text-zinc-900 dark:text-white">
                              {f.direction === "departure" ? "DAC" : "···"}
                            </span>
                            <span className="relative h-px flex-1 bg-zinc-300 dark:bg-zinc-700">
                              <span className="absolute -left-0.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-sky-600" />
                              <Plane
                                className={`absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 ${
                                  airborne
                                    ? "text-emerald-600"
                                    : "text-zinc-400"
                                } ${f.direction === "arrival" ? "rotate-[135deg]" : "rotate-45"}`}
                              />
                              <span className="absolute -right-0.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-zinc-400" />
                            </span>
                            <span className="shrink-0 text-xs font-black tracking-wide text-zinc-900 dark:text-white">
                              {f.direction === "arrival" ? "DAC" : "···"}
                            </span>
                          </div>
                          <p className="mt-2 text-sm font-bold leading-snug text-zinc-900 dark:text-white sm:truncate sm:text-[15px]">
                            {f.direction === "departure"
                              ? bn
                                ? `ঢাকা → ${f.otherAirport}`
                                : `Dhaka → ${f.otherAirport}`
                              : bn
                                ? `${f.otherAirport} → ঢাকা`
                                : `${f.otherAirport} → Dhaka`}
                          </p>
                          <p className="text-xs font-medium leading-relaxed text-zinc-500 dark:text-zinc-400 sm:truncate">
                            {f.airline} • {f.flightNumber}
                            {f.terminal
                              ? ` • ${bn ? toBn(f.terminal.replace("Terminal", "টার্মিনাল")) : f.terminal}`
                              : ""}
                            {f.gate
                              ? ` • ${bn ? toBn(f.gate.replace("Gate", "গেট")) : f.gate}`
                              : ""}
                          </p>

                          {/* Live position strip */}
                          {position ? (
                            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="h-3.5 w-3.5" />
                                {bn
                                  ? `ঢাকা থেকে প্রায় ${toBn(distanceFromDacKm(position.lat, position.lon))} কিমি`
                                  : `~${distanceFromDacKm(position.lat, position.lon)} km from Dhaka`}
                              </span>
                              {position.altitudeFt != null && (
                                <span>
                                  {bn ? "উচ্চতা" : "Alt"}{" "}
                                  {num(
                                    position.altitudeFt.toLocaleString("en-US"),
                                    bn
                                  )}{" "}
                                  {bn ? "ফুট" : "ft"}
                                </span>
                              )}
                              {position.groundSpeedKt != null && (
                                <span className="inline-flex items-center gap-1">
                                  <Gauge className="h-3.5 w-3.5" />
                                  {num(
                                    Math.round(position.groundSpeedKt * 1.852),
                                    bn
                                  )}{" "}
                                  {bn ? "কিমি/ঘণ্টা" : "km/h"}
                                </span>
                              )}
                              <span className="font-semibold text-emerald-600/80 dark:text-emerald-400/80">
                                {num(Math.round(position.seenPosSec), bn)}
                                {bn ? " সেকেন্ড আগে হালনাগাদ" : "s ago"}
                              </span>
                              <button
                                onClick={() => focusOnMap(f)}
                                className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-black text-white transition hover:bg-emerald-700"
                              >
                                <Radar className="h-3 w-3" />
                                {bn ? "ম্যাপে দেখুন" : "Show on map"}
                              </button>
                            </div>
                          ) : expectsPosition(f) ? (
                            <p className="mt-2.5 text-[11px] font-semibold text-zinc-400 dark:text-zinc-500">
                              {bn
                                ? "লাইভ অবস্থান পাওয়া যাচ্ছে না (ADS-B সংকেত মেলেনি)"
                                : "Live position unavailable (no ADS-B match)"}
                            </p>
                          ) : null}
                        </div>

                        <div className="hidden shrink-0 sm:block">
                          {statusChip(f, position)}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {tab !== "domestic" && data?.ok && (
            <p className="mt-4 text-[11px] leading-relaxed text-zinc-400 dark:text-zinc-500">
              {bn
                ? "সময় ও অবস্থা: HSIA অফিসিয়াল ফ্লাইট বোর্ড (hsia.gov.bd), প্রতি ২ মিনিটে হালনাগাদ। বোর্ডে আসল ছাড়া/পৌঁছানোর সময় প্রকাশ হয় না — বিলম্ব হলে বোর্ডের হালনাগাদ সময় দেখানো হয়। লাইভ অবস্থান ADS-B সংকেত থেকে, প্রতি ১ মিনিটে হালনাগাদ। গেট/টার্মিনাল বদলাতে পারে — বিমানবন্দরে ডিসপ্লে বোর্ডে যাচাই করুন।"
                : "Times and status: official HSIA board (hsia.gov.bd), refreshed every 2 minutes. The board does not publish actual departure/arrival times — delayed flights show the board's revised time. Live positions come from ADS-B, refreshed every minute. Gates/terminals can change — re-check airport displays."}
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
                বিমানবন্দরের হটলাইন:{" "}
                <a href="tel:13600" className="font-bold text-sky-700 hover:underline dark:text-sky-400">
                  ১৩৬০০
                </a>{" "}
                / ০৯৬১৪-০১৩৬০০ (২৪/৭)।
              </>
            ) : (
              <>
                Airport hotline:{" "}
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
                q: bn ? "এই তথ্য কতটা লাইভ?" : "How live is this information?",
                a: bn
                  ? "আন্তর্জাতিক ছাড়া/আসার তালিকা সরাসরি HSIA অফিসিয়াল বোর্ড থেকে আসে এবং প্রতি ২ মিনিটে হালনাগাদ হয়। লাইভ অবস্থান বিমানের ADS-B সংকেত থেকে আসে, প্রতি ১ মিনিটে হালনাগাদ হয়।"
                  : "The international board comes directly from the official HSIA board and refreshes every 2 minutes. Live positions come from aircraft ADS-B broadcasts and refresh every minute.",
              },
              {
                q: bn
                  ? "ফ্লাইট কখন ছেড়েছে, সেটা জানবো কীভাবে?"
                  : "How do I know when a flight actually departed?",
                a: bn
                  ? "HSIA বোর্ডে আসল ছাড়া/পৌঁছানোর সময় প্রকাশ হয় না — শুধু নির্ধারিত সময় ও বিলম্ব হলে হালনাগাদ সময় থাকে। তাই এখানে বোর্ডের সময় ও কতক্ষণ বাকি/পেরিয়েছে তা দেখানো হয়। ফ্লাইট আকাশে থাকলে লাইভ অবস্থানেই বোঝা যাবে সেটি ছেড়েছে।"
                  : "The HSIA board does not publish actual departure/arrival times — only scheduled times and revised times when delayed. So we show the board time and how long is left or has passed. If a flight is airborne, its live position confirms it has departed.",
              },
              {
                q: bn
                  ? "সব ফ্লাইটের লাইভ অবস্থান দেখা যায় না কেন?"
                  : "Why don't all flights show a live position?",
                a: bn
                  ? "লাইভ অবস্থান আসে বিমানের ADS-B সংকেত থেকে, যা মাটির রিসিভার ধরতে পারলেই পাওয়া যায়। দূরের আকাশে বা রিসিভার কম থাকা এলাকায় সংকেত মেলে না, আবার কিছু এয়ারলাইন্স আলাদা কলসাইন ব্যবহার করে। যেখানে নিশ্চিত মিল নেই, সেখানে আমরা অনুমান করা অবস্থান দেখাই না।"
                  : "Live positions come from aircraft ADS-B broadcasts picked up by ground receivers. Far away or in areas with few receivers there may be no signal, and some airlines use different callsigns. Where there is no certain match, we show no guessed position.",
              },
              {
                q: bn ? "আমার ফ্লাইট তালিকায় নেই কেন?" : "Why is my flight not listed?",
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
