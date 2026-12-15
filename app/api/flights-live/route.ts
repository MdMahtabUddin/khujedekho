// app/api/flights-live/route.ts
// Live international departures/arrivals for Hazrat Shahjalal
// International Airport (DAC), read from the airport authority's
// official flight information board (hsia.gov.bd/flight-info).
//
// Honesty rules:
// - Data comes only from the official board; nothing is estimated.
// - A short in-memory cache (2 minutes) avoids hammering the gov site;
//   the response always carries fetchedAt so the UI can show its age.
// - If the board is unreachable or unparseable, we return ok:false
//   with empty lists — never a fabricated timetable.

import { NextResponse } from "next/server";
import {
  HSIA_ARRIVALS_URL,
  HSIA_DEPARTURES_URL,
  HSIA_FIDS_URL,
  LiveFlight,
  parseHsiaBoard,
} from "@/lib/hsiaFlights";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface FlightsPayload {
  ok: boolean;
  source: string;
  sourceUrl: string;
  fetchedAt: string | null;
  departures: LiveFlight[];
  arrivals: LiveFlight[];
  error?: string;
}

const CACHE_TTL_MS = 2 * 60 * 1000;
let cached: { payload: FlightsPayload; at: number } | null = null;
let inFlight: Promise<FlightsPayload> | null = null;

async function fetchBoard(url: string): Promise<string> {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "KhujeDekho/1.0 (+https://khujedekho.xyz/transit-flights) flight-status reader",
      Accept: "text/html",
    },
    signal: AbortSignal.timeout(15000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`HSIA board HTTP ${res.status}`);
  return res.text();
}

async function loadFlights(): Promise<FlightsPayload> {
  const [depResult, arrResult] = await Promise.allSettled([
    fetchBoard(HSIA_DEPARTURES_URL),
    fetchBoard(HSIA_ARRIVALS_URL),
  ]);

  const departures =
    depResult.status === "fulfilled"
      ? parseHsiaBoard(depResult.value, "departure")
      : [];
  const arrivals =
    arrResult.status === "fulfilled"
      ? parseHsiaBoard(arrResult.value, "arrival")
      : [];

  if (departures.length === 0 && arrivals.length === 0) {
    return {
      ok: false,
      source: "HSIA official flight information board",
      sourceUrl: HSIA_FIDS_URL,
      fetchedAt: null,
      departures: [],
      arrivals: [],
      error: "official-board-unavailable",
    };
  }

  return {
    ok: true,
    source: "HSIA official flight information board",
    sourceUrl: HSIA_FIDS_URL,
    fetchedAt: new Date().toISOString(),
    departures,
    arrivals,
  };
}

export async function GET(request: Request) {
  const fresh = new URL(request.url).searchParams.get("fresh") === "1";
  const now = Date.now();

  if (!fresh && cached && now - cached.at < CACHE_TTL_MS) {
    return NextResponse.json(cached.payload, {
      headers: {
        "Cache-Control":
          "public, s-maxage=120, stale-while-revalidate=300",
      },
    });
  }

  if (!inFlight) {
    inFlight = loadFlights().finally(() => {
      inFlight = null;
    });
  }
  const payload = await inFlight;

  if (payload.ok) {
    cached = { payload, at: now };
  } else if (cached) {
    // Serve the last good board with its real fetchedAt rather than
    // pretending fresh data exists.
    return NextResponse.json(cached.payload, {
      headers: { "Cache-Control": "public, s-maxage=60" },
    });
  }

  return NextResponse.json(payload, {
    status: payload.ok ? 200 : 502,
    headers: {
      "Cache-Control": payload.ok
        ? "public, s-maxage=120, stale-while-revalidate=300"
        : "no-store",
    },
  });
}
