// lib/hsiaFlights.ts
// Parser for the OFFICIAL Hazrat Shahjalal International Airport (HSIA)
// flight information board (https://www.hsia.gov.bd/flight-info).
//
// This is the only real, live flight-status source for Dhaka airport:
// the board is maintained by the airport authority and shows today's
// international departures/arrivals with revised times and
// Delayed / Cancelled / Earlier flags, terminal and gate.
//
// Nothing here is invented: if the official board cannot be fetched or
// parsed, callers must show an honest "unavailable" state instead of
// any fallback timetable.

export type FlightDirection = "departure" | "arrival";
export type FlightStatus = "scheduled" | "delayed" | "cancelled" | "earlier";

export interface LiveFlight {
  flightNumber: string; // e.g. "BG-531"
  airline: string; // as printed on the official board
  direction: FlightDirection;
  /** The other airport, exactly as named on the official board. */
  otherAirport: string;
  /** Scheduled time "HH:mm" (Asia/Dhaka) as printed on the board. */
  scheduledTime: string;
  /** Revised time "HH:mm" when the board shows one (delayed/earlier). */
  revisedTime: string | null;
  status: FlightStatus;
  /** Terminal label for departures, e.g. "Terminal-2". Null when absent. */
  terminal: string | null;
  /** Gate / boarding-bridge label as printed, e.g. "Gate-5" or "C6". */
  gate: string | null;
}

export const HSIA_FIDS_URL = "https://www.hsia.gov.bd/flight-info";
export const HSIA_DEPARTURES_URL =
  "https://www.hsia.gov.bd/flight-info/int-departures?generate=true";
export const HSIA_ARRIVALS_URL =
  "https://www.hsia.gov.bd/flight-info/int-arrivals?generate=true";
export const HSIA_DOMESTIC_DEPARTURES_URL =
  "https://www.hsia.gov.bd/flight-info/domestic-departures";
export const HSIA_DOMESTIC_ARRIVALS_URL =
  "https://www.hsia.gov.bd/flight-info/domestic-arrivals";

function decodeEntities(text: string): string {
  return text
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

/** Convert an HTML page to a single whitespace-collapsed text stream. */
export function htmlToText(html: string): string {
  const withoutScripts = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ");
  const text = withoutScripts.replace(/<[^>]+>/g, " ");
  return decodeEntities(text).replace(/\s+/g, " ").trim();
}

// One board entry in the text stream looks like:
//   BG-531 15 December 2026 Biman Bangladesh Airlines BG-531 00:01
//   (GMT+6) Dhaka King Abdulaziz International Airport Terminal-2
//   Terminal Gate-5 Entry Gate E Check in row
// Delayed / cancelled / earlier entries carry a status word and, when a
// revised time exists, two times: "OD-161 15 December 2026 Batik Air
// OD-161 Delayed 01:40 03:10 (GMT+6) Dhaka Kuala Lumpur ..."
// Arrivals end with a boarding-bridge label instead of terminal/gate:
//   "... Suvarnabhumi International Airport RB Boarding Bridge"
const ENTRY_RE =
  /\b([A-Z0-9]{2})-(\d{2,4})(?:\s+(?:Delayed|Cancelled|Earlier))?\s+\d{1,2}\s+[A-Z][a-z]+\s+\d{4}\s+([A-Z][A-Za-z&'’.\- ]{1,60}?)\s+\1-\2(?:\s+(Delayed|Cancelled|Earlier))?\s+(?:(\d{2}:\d{2})\s+)?(\d{2}:\d{2})\s*\(GMT\+6\)\s*,?\s*Dhaka\s*,?\s*(.+?)(?=\s+(?:Terminal-\d|No Data|RB\b|C\d{1,2}\b|Boarding Bridge))/g;

const TAIL_RE =
  /^\s*,?\s*(Terminal-\d|No Data|RB|C\d{1,2})?\b([^]*?)(?=\s+[A-Z0-9]{2}-\d{2,4}\s+[A-Z]|$)/;

export function parseHsiaBoard(
  html: string,
  direction: FlightDirection
): LiveFlight[] {
  const text = htmlToText(html);
  const flights: LiveFlight[] = [];
  const seen = new Set<string>();

  for (const match of text.matchAll(ENTRY_RE)) {
    const [
      full,
      code,
      number,
      airlineRaw,
      statusRaw,
      firstTime,
      secondTime,
      otherAirportRaw,
    ] = match;
    const flightNumber = `${code}-${number}`;
    const airline = airlineRaw.trim().replace(/\s+/g, " ");
    const otherAirport = otherAirportRaw.trim().replace(/,+$/, "");
    if (!airline || !otherAirport || otherAirport.length > 80) continue;

    const status: FlightStatus =
      statusRaw === "Delayed"
        ? "delayed"
        : statusRaw === "Cancelled"
          ? "cancelled"
          : statusRaw === "Earlier"
            ? "earlier"
            : "scheduled";

    // Two times on the board = scheduled then revised. One time = scheduled.
    const scheduledTime = firstTime ?? secondTime;
    const revisedTime = firstTime ? secondTime : null;

    // Terminal / gate live in the text right after the airport name.
    const tailStart = (match.index ?? 0) + full.length;
    const tail = text.slice(tailStart, tailStart + 120);
    const tailMatch = tail.match(TAIL_RE);
    let terminal: string | null = null;
    let gate: string | null = null;
    if (tailMatch) {
      const head = tailMatch[1];
      const rest = tailMatch[2] ?? "";
      if (head?.startsWith("Terminal-")) {
        terminal = head;
        const gateMatch = rest.match(/Gate-(\d{1,2})/);
        if (gateMatch) gate = `Gate-${gateMatch[1]}`;
      } else if (head === "RB" || (head && /^C\d{1,2}$/.test(head))) {
        gate = head;
      }
      // "No Data" on the board stays null — never guess a terminal/gate.
    }

    const key = `${flightNumber}|${scheduledTime}|${otherAirport}`;
    if (seen.has(key)) continue;
    seen.add(key);

    flights.push({
      flightNumber,
      airline,
      direction,
      otherAirport,
      scheduledTime,
      revisedTime,
      status,
      terminal,
      gate,
    });
  }

  flights.sort((a, b) =>
    (a.revisedTime ?? a.scheduledTime).localeCompare(
      b.revisedTime ?? b.scheduledTime
    )
  );
  return flights;
}
