// app/api/flights-positions/route.ts
// Real live aircraft positions (ADS-B) around Bangladesh and the main
// Dhaka flight corridors, for matching against the HSIA board.
//
// Sources (both community ADS-B networks, attribution shown in UI):
// - Primary: adsb.fi open data — 1 req/second public limit, so the
//   four area queries run sequentially ~1.1s apart and the result is
//   cached in memory for 45 seconds.
// - Fallback: adsb.lol (ODbL) — only when adsb.fi fails, to respect
//   its 500 requests/day/IP unkeyed quota.
//
// Nothing is simulated: aircraft without a fresh ADS-B position
// (seen_pos > 120s) are dropped, and an unreachable source returns
// ok:false with an empty list.

import { NextResponse } from "next/server";
import type { AircraftPosition, PositionsPayload } from "@/lib/flightPositions";

export const dynamic = "force-dynamic";
export const revalidate = 0;

// 250 NM radius is the API maximum. Centres cover Dhaka, the western
// corridor over India (Gulf/Europe/Kolkata flights), the south-east
// (Bangkok/KL/Singapore approaches) and the Bay of Bengal.
const CENTRES: Array<[number, number]> = [
  [23.8433, 90.3978], // Dhaka HSIA
  [23.5, 86.0], // West: Kolkata–Patna corridor
  [21.0, 92.5], // South-east: Chattogram–Myanmar coast
  [17.5, 89.0], // South: Bay of Bengal
];

const CACHE_TTL_MS = 45 * 1000;
const MAX_SEEN_POS_SEC = 120;
let cached: { payload: PositionsPayload; at: number } | null = null;
let inFlight: Promise<PositionsPayload> | null = null;

interface RawAircraft {
  hex?: string;
  flight?: string;
  lat?: number;
  lon?: number;
  alt_baro?: number | "ground";
  gs?: number;
  track?: number;
  seen_pos?: number;
  r?: string;
  t?: string;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function fetchArea(url: string): Promise<RawAircraft[]> {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "KhujeDekho/1.0 (+https://khujedekho.xyz/transit-flights) live flight positions",
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(12000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`ADS-B HTTP ${res.status}`);
  const json = (await res.json()) as { ac?: RawAircraft[] };
  return json.ac ?? [];
}

function normalise(raw: RawAircraft[]): AircraftPosition[] {
  const byHex = new Map<string, AircraftPosition>();
  for (const a of raw) {
    const callsign = (a.flight ?? "").trim();
    if (!callsign || a.lat == null || a.lon == null) continue;
    const seenPosSec = a.seen_pos ?? 9999;
    if (seenPosSec > MAX_SEEN_POS_SEC) continue;
    const onGround = a.alt_baro === "ground";
    const position: AircraftPosition = {
      callsign,
      lat: a.lat,
      lon: a.lon,
      altitudeFt: typeof a.alt_baro === "number" ? a.alt_baro : null,
      onGround,
      groundSpeedKt: typeof a.gs === "number" ? a.gs : null,
      trackDeg: typeof a.track === "number" ? a.track : null,
      seenPosSec,
      registration: a.r ?? null,
      aircraftType: a.t ?? null,
    };
    const key = a.hex ?? callsign;
    const existing = byHex.get(key);
    if (!existing || seenPosSec < existing.seenPosSec) {
      byHex.set(key, position);
    }
  }
  return Array.from(byHex.values());
}

async function loadFromAdsbFi(): Promise<AircraftPosition[]> {
  const all: RawAircraft[] = [];
  let failures = 0;
  for (let i = 0; i < CENTRES.length; i++) {
    const [lat, lon] = CENTRES[i];
    try {
      all.push(
        ...(await fetchArea(
          `https://opendata.adsb.fi/api/v3/lat/${lat}/lon/${lon}/dist/250`
        ))
      );
    } catch {
      failures++;
    }
    // adsb.fi public limit: 1 request/second.
    if (i < CENTRES.length - 1) await sleep(1100);
  }
  if (failures === CENTRES.length) throw new Error("adsb.fi unreachable");
  return normalise(all);
}

async function loadFromAdsbLol(): Promise<AircraftPosition[]> {
  // Two centres only — adsb.lol unkeyed quota is 500 requests/day/IP.
  const all: RawAircraft[] = [];
  let failures = 0;
  for (const [lat, lon] of CENTRES.slice(0, 2)) {
    try {
      all.push(
        ...(await fetchArea(
          `https://api.adsb.lol/v2/lat/${lat}/lon/${lon}/dist/250`
        ))
      );
    } catch {
      failures++;
    }
    await sleep(600);
  }
  if (failures === 2) throw new Error("adsb.lol unreachable");
  return normalise(all);
}

async function loadPositions(): Promise<PositionsPayload> {
  try {
    const aircraft = await loadFromAdsbFi();
    return {
      ok: true,
      source: "adsb.fi",
      sourceUrl: "https://adsb.fi",
      fetchedAt: new Date().toISOString(),
      aircraft,
    };
  } catch {
    try {
      const aircraft = await loadFromAdsbLol();
      return {
        ok: true,
        source: "adsb.lol",
        sourceUrl: "https://adsb.lol",
        fetchedAt: new Date().toISOString(),
        aircraft,
      };
    } catch {
      return {
        ok: false,
        source: null,
        sourceUrl: null,
        fetchedAt: null,
        aircraft: [],
        error: "adsb-unavailable",
      };
    }
  }
}

export async function GET() {
  const now = Date.now();
  if (cached && now - cached.at < CACHE_TTL_MS) {
    return NextResponse.json(cached.payload, {
      headers: { "Cache-Control": "public, s-maxage=45, stale-while-revalidate=120" },
    });
  }
  if (!inFlight) {
    inFlight = loadPositions().finally(() => {
      inFlight = null;
    });
  }
  const payload = await inFlight;
  if (payload.ok) {
    cached = { payload, at: now };
  } else if (cached) {
    // Last real snapshot with its honest fetchedAt beats nothing.
    return NextResponse.json(cached.payload, {
      headers: { "Cache-Control": "public, s-maxage=30" },
    });
  }
  return NextResponse.json(payload, {
    status: payload.ok ? 200 : 502,
    headers: {
      "Cache-Control": payload.ok
        ? "public, s-maxage=45, stale-while-revalidate=120"
        : "no-store",
    },
  });
}
