// app/api/share-market/route.ts - Real-Time Dhaka Stock Exchange (DSE) & CSE Telemetry API
import { NextResponse } from "next/server";
import { SHARE_MARKET_DATA, getDseMarketStatus } from "@/lib/citizenGovPulseData";

export const revalidate = 3600;

export async function GET() {
  const fallbackStatus = getDseMarketStatus();
  const now = new Date();

  let dsex = { ...SHARE_MARKET_DATA.dsex };
  let dse30 = { ...SHARE_MARKET_DATA.dse30 };
  let dses = { ...SHARE_MARKET_DATA.dses };
  let turnover = SHARE_MARKET_DATA.dailyTurnoverCrore;
  let totalTrades = 0;
  let totalVolume = 0;
  let tradeTime = "";
  let isLiveDse = false;
  let marketStatus = { ...fallbackStatus };
  let topGainers = SHARE_MARKET_DATA.topGainers;
  let topLosers = SHARE_MARKET_DATA.topLosers;

  try {
    const res = await fetch("https://www.dsebd.org/api/live/snapshot", {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      },
    });

    if (res.ok) {
      const json = await res.json();
      const m = json?.market;
      if (m && Array.isArray(m.indices)) {
        isLiveDse = true;
        // Live response received: start from empty mover lists so the static
        // snapshot's gainers/losers are never served as live data when the
        // snapshot itself carries no movers (e.g. pre-open).
        topGainers = [];
        topLosers = [];

        const findIdx = (key: string) => m.indices.find((i: any) => i.key === key);
        const liveDsex = findIdx("DSEX");
        const liveDs30 = findIdx("DS30");
        const liveDses = findIdx("DSES");

        if (liveDsex?.value) {
          dsex = {
            index: Number(Number(liveDsex.value).toFixed(2)),
            change: Number(Number(liveDsex.change || 0).toFixed(2)),
            changePercent: Number(Number(liveDsex.percent || 0).toFixed(2)),
          };
        }
        if (liveDs30?.value) {
          dse30 = {
            index: Number(Number(liveDs30.value).toFixed(2)),
            change: Number(Number(liveDs30.change || 0).toFixed(2)),
            changePercent: Number(Number(liveDs30.percent || 0).toFixed(2)),
          };
        }
        if (liveDses?.value) {
          dses = {
            index: Number(Number(liveDses.value).toFixed(2)),
            change: Number(Number(liveDses.change || 0).toFixed(2)),
            changePercent: Number(Number(liveDses.percent || 0).toFixed(2)),
          };
        }

        if (m.totals?.turnover != null) {
          // DSE snapshot reports turnover in Million BDT; 1 Crore = 10 Million
          turnover = Number((Number(m.totals.turnover) / 10).toFixed(2));
        }
        totalTrades = Number(m.totals?.trades || 0);
        totalVolume = Number(m.totals?.volume || 0);
        tradeTime = m.totals?.tradeTime || "";

        if (typeof m.session?.isOpen === "boolean") {
          marketStatus = {
            ...fallbackStatus,
            isOpen: m.session.isOpen,
            statusTextBn: m.session.isOpen ? "মার্কেট ওপেন (লাইভ ট্রেডিং)" : "মার্কেট ক্লোজড",
          };
        }

        const mapMover = (item: any, idx: number) => {
          const closePrice = Number(item.ltp || 0);
          const openPrice = Number(item.open || closePrice);
          return {
            id: `live-${item.code}-${idx}`,
            ticker: item.code,
            nameBn: item.code,
            closePrice,
            changePrice: Number((closePrice - openPrice).toFixed(2)),
            changePercent: Number(Number(item.percent || 0).toFixed(2)),
            volumeShares: item.volume ? Number(item.volume).toLocaleString("en-US") : "—",
            turnoverCrore: item.value ? Number((Number(item.value) / 10).toFixed(2)) : 0,
          };
        };

        if (Array.isArray(m.movers?.gainers) && m.movers.gainers.length > 0) {
          topGainers = m.movers.gainers.slice(0, 8).map(mapMover);
        }
        if (Array.isArray(m.movers?.losers) && m.movers.losers.length > 0) {
          topLosers = m.movers.losers.slice(0, 8).map(mapMover);
        }
      }
    }
  } catch (err) {
    console.warn("DSE live snapshot fetch failed, using fallback:", err);
  }

  return NextResponse.json(
    {
      success: true,
      isLiveDse,
      lastSync: now.toISOString(),
      tradeTime,
      marketStatus,
      overview: {
        ...SHARE_MARKET_DATA,
        dsex,
        dse30,
        dses,
        dailyTurnoverCrore: turnover,
        totalTrades,
        totalVolume,
        topGainers,
        topLosers,
        // When the live DSE snapshot responded, do not fill the fields it did
        // not provide (movers list, advance/decline counts) with the authored
        // static snapshot — that presented frozen sample data as today's live
        // market. Serve empty/zero instead; the static snapshot is only used
        // whole when the live fetch fails (isLiveDse: false).
        ...(isLiveDse
          ? {
              mostActive: [] as typeof SHARE_MARKET_DATA.mostActive,
              advancedCount: 0,
              declinedCount: 0,
              unchangedCount: 0,
              totalIssuesTraded: 0,
            }
          : {}),
      },
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=1800",
      },
    }
  );
}
