// app/api/search-log/route.ts - Anonymous Missing Place / Query Search Logger
import { NextResponse } from "next/server";

interface SearchLogEntry {
  id: string;
  query: string;
  category?: string;
  timestamp: string;
  hasResults: boolean;
  resultsCount: number;
}

// In-memory ring buffer of recent search logs (persisted across warm serverless requests)
const MAX_LOGS = 200;
const searchLogs: SearchLogEntry[] = [];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { query, category, resultsCount = 0 } = body;

    if (!query || typeof query !== "string") {
      return NextResponse.json({ error: "Query is required" }, { status: 400 });
    }

    const cleanQuery = query.trim().slice(0, 100);
    if (!cleanQuery) {
      return NextResponse.json({ success: true });
    }

    const entry: SearchLogEntry = {
      id: `slog-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      query: cleanQuery,
      category: category ? String(category).slice(0, 50) : undefined,
      timestamp: new Date().toISOString(),
      hasResults: resultsCount > 0,
      resultsCount: Number(resultsCount) || 0,
    };

    // Maintain fixed-size ring buffer
    if (searchLogs.length >= MAX_LOGS) {
      searchLogs.shift();
    }
    searchLogs.push(entry);

    return NextResponse.json({ success: true, logged: true });
  } catch {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

export async function GET() {
  // Return the latest anonymous missing queries (without personal identifiers)
  return NextResponse.json({
    total: searchLogs.length,
    missingQueries: searchLogs.filter((l) => !l.hasResults).slice(-50),
    recentSearches: searchLogs.slice(-20),
  });
}
