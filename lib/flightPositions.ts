// lib/flightPositions.ts
// Real live aircraft positions from community ADS-B networks.
//
// Primary source: adsb.fi open data (https://adsb.fi) — public API,
// 1 request/second limit, attribution + link required, personal /
// non-commercial use per their terms.
// Fallback: adsb.lol (https://adsb.lol) — ODbL 1.0, attribution
// required, 500 requests/day/IP without a key.
//
// Honesty rules:
// - A position is shown only when an aircraft's broadcast callsign
//   exactly matches the HSIA board flight (ICAO callsign form).
// - Alphanumeric callsigns some airlines use (e.g. UAE89V for EK-585)
//   cannot be matched reliably, so those flights honestly show
//   "live position unavailable" instead of a guess.
// - Positions are never interpolated or simulated; each carries the
//   age of the last ADS-B message (seenPosSec).

export interface AircraftPosition {
  /** Broadcast callsign, e.g. "BBC392". */
  callsign: string;
  lat: number;
  lon: number;
  /** Barometric altitude in feet; null when on the ground/unknown. */
  altitudeFt: number | null;
  onGround: boolean;
  /** Ground speed in knots, as broadcast. */
  groundSpeedKt: number | null;
  /** Track over ground in degrees (0 = north). */
  trackDeg: number | null;
  /** Seconds since the last position message was received. */
  seenPosSec: number;
  registration: string | null;
  aircraftType: string | null;
}

export interface PositionsPayload {
  ok: boolean;
  /** Which ADS-B network actually answered. */
  source: "adsb.fi" | "adsb.lol" | null;
  sourceUrl: string | null;
  fetchedAt: string | null;
  aircraft: AircraftPosition[];
  error?: string;
}

/** IATA airline code (HSIA board) -> ICAO callsign prefix (ADS-B). */
export const IATA_TO_ICAO: Record<string, string> = {
  "3L": "ABY", // Air Arabia Abu Dhabi (shares Air Arabia callsign)
  "6E": "IGO", // IndiGo
  "8D": "EXV", // FitsAir
  AI: "AIC", // Air India
  BG: "BBC", // Biman Bangladesh
  BS: "UBG", // US-Bangla
  CA: "CCA", // Air China
  CX: "CPA", // Cathay Pacific
  CZ: "CSN", // China Southern
  EK: "UAE", // Emirates (often alphanumeric callsigns — may not match)
  ET: "ETH", // Ethiopian
  FZ: "FDB", // flydubai
  G9: "ABY", // Air Arabia
  GF: "GFA", // Gulf Air
  J9: "JZR", // Jazeera Airways
  KU: "KAC", // Kuwait Airways
  MH: "MAS", // Malaysia Airlines
  MU: "CES", // China Eastern
  OD: "MXD", // Batik Air Malaysia
  OV: "OMS", // SalamAir
  Q2: "DQA", // Maldivian
  QR: "QTR", // Qatar Airways (often alphanumeric — may not match)
  RX: "RGE", // Regent Airways
  SQ: "SIA", // Singapore Airlines
  SV: "SVA", // Saudia
  TG: "THA", // Thai Airways
  TK: "THY", // Turkish Airlines
  UL: "ALK", // SriLankan
  WY: "OMA", // Oman Air
};

/**
 * Candidate ADS-B callsigns for an HSIA board flight number such as
 * "BG-392" or "SV-0803" (board sometimes zero-pads the number).
 */
export function callsignCandidates(flightNumber: string): string[] {
  const match = flightNumber.match(/^([A-Z0-9]{2})-(\d{2,4})$/);
  if (!match) return [];
  const icao = IATA_TO_ICAO[match[1]];
  if (!icao) return [];
  const num = match[2];
  const trimmed = num.replace(/^0+/, "") || num;
  return Array.from(new Set([`${icao}${num}`, `${icao}${trimmed}`]));
}

/** Index aircraft by callsign for exact-match lookup. */
export function indexByCallsign(
  aircraft: AircraftPosition[]
): Map<string, AircraftPosition> {
  const map = new Map<string, AircraftPosition>();
  for (const a of aircraft) {
    const existing = map.get(a.callsign);
    if (!existing || a.seenPosSec < existing.seenPosSec) {
      map.set(a.callsign, a);
    }
  }
  return map;
}

export function matchPosition(
  flightNumber: string,
  byCallsign: Map<string, AircraftPosition>
): AircraftPosition | null {
  for (const candidate of callsignCandidates(flightNumber)) {
    const hit = byCallsign.get(candidate);
    if (hit) return hit;
  }
  return null;
}

/** Dhaka HSIA coordinates (for distance + map centre). */
export const DAC = { lat: 23.8433, lon: 90.3978 };

export function distanceFromDacKm(lat: number, lon: number): number {
  const R = 6371;
  const dLat = ((lat - DAC.lat) * Math.PI) / 180;
  const dLon = ((lon - DAC.lon) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((DAC.lat * Math.PI) / 180) *
      Math.cos((lat * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(a)));
}
