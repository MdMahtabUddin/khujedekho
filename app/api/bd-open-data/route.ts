// app/api/bd-open-data/route.ts - Live Bangladesh Open Data Aggregator (AQI, FFWC/Flood, BMD, BBS/WorldBank Economics, District/Upazila, BPPA Tender)
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const RIVER_BASINS = [
  { id: "dhaka", nameBn: "ঢাকা (বুড়িগঙ্গা/শীতলক্ষ্যা)", lat: 23.7104, lon: 90.4074 },
  { id: "sylhet", nameBn: "সিলেট (সুরমা/কুশিয়ারা)", lat: 24.8949, lon: 91.8687 },
  { id: "rajshahi", nameBn: "রাজশাহী (পদ্মা)", lat: 24.3636, lon: 88.6241 },
  { id: "rangpur", nameBn: "রংপুর (তিস্তা/ব্রহ্মপুত্র)", lat: 25.7439, lon: 89.2752 },
];

async function checkStatus(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: "HEAD",
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function fetchWorldBankIndicator(indicator: string): Promise<{ value: number | null; year: string | null }> {
  try {
    const res = await fetch(
      `https://api.worldbank.org/v2/country/BGD/indicator/${indicator}?format=json&per_page=5`,
      { cache: "no-store", signal: AbortSignal.timeout(4500) }
    );
    if (!res.ok) return { value: null, year: null };
    const json = await res.json();
    const rows = Array.isArray(json?.[1]) ? json[1] : [];
    const latest = rows.find((r: any) => r?.value !== null && r?.value !== undefined);
    return {
      value: latest ? Number(latest.value) : null,
      year: latest?.date ? String(latest.date) : null,
    };
  } catch {
    return { value: null, year: null };
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const division = (searchParams.get("division") || "dhaka").toLowerCase();

  // Run all live upstream requests in parallel
  const [
    bmdOnline,
    ffwcOnline,
    bppaOnline,
    eprocureOnline,
    dhakaAqiRes,
    dhakaWeatherRes,
    floodResults,
    gdpGrowth,
    inflation,
    gdpPerCapita,
    population,
    geoRes,
  ] = await Promise.all([
    checkStatus("https://bmd.gov.bd"),
    checkStatus("https://www.ffwc.gov.bd"),
    checkStatus("https://bppa.gov.bd"),
    checkStatus("https://www.eprocure.gov.bd"),
    fetch(
      "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=23.8103&longitude=90.4125&current=us_aqi,pm2_5,pm10&timezone=Asia/Dhaka",
      { cache: "no-store", signal: AbortSignal.timeout(4000) }
    )
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null),
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=23.8103&longitude=90.4125&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=Asia/Dhaka",
      { cache: "no-store", signal: AbortSignal.timeout(4000) }
    )
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null),
    Promise.all(
      RIVER_BASINS.map(async (basin) => {
        try {
          const r = await fetch(
            `https://flood-api.open-meteo.com/v1/flood?latitude=${basin.lat}&longitude=${basin.lon}&daily=river_discharge&forecast_days=3`,
            { cache: "no-store", signal: AbortSignal.timeout(4000) }
          );
          if (!r.ok) return { ...basin, todayDischarge: null, forecast: [] as number[] };
          const j = await r.json();
          const vals: number[] = Array.isArray(j?.daily?.river_discharge) ? j.daily.river_discharge : [];
          return {
            ...basin,
            todayDischarge: vals[0] ?? null,
            forecast: vals,
          };
        } catch {
          return { ...basin, todayDischarge: null, forecast: [] as number[] };
        }
      })
    ),
    fetchWorldBankIndicator("NY.GDP.MKTP.KD.ZG"),
    fetchWorldBankIndicator("FP.CPI.TOTL.ZG"),
    fetchWorldBankIndicator("NY.GDP.PCAP.CD"),
    fetchWorldBankIndicator("SP.POP.TOTL"),
    fetch(`https://bdapis.com/api/v1.2/division/${encodeURIComponent(division)}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(4500),
    })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null),
  ]);

  const districts = Array.isArray(geoRes?.data)
    ? geoRes.data.map((d: any) => ({
        district: d.district,
        districtbn: d.districtbn || d.district,
        upazillas: Array.isArray(d.upazilla) ? d.upazilla : [],
      }))
    : [];

  return NextResponse.json(
    {
      success: true,
      updatedAt: new Date().toISOString(),
      aqiBmd: {
        bmdPortalOnline: bmdOnline,
        dhakaAqi: dhakaAqiRes?.current?.us_aqi ?? null,
        pm25: dhakaAqiRes?.current?.pm2_5 ?? null,
        pm10: dhakaAqiRes?.current?.pm10 ?? null,
        tempC: dhakaWeatherRes?.current?.temperature_2m ?? null,
        humidity: dhakaWeatherRes?.current?.relative_humidity_2m ?? null,
        windKmh: dhakaWeatherRes?.current?.wind_speed_10m ?? null,
        bmdUrl: "https://bmd.gov.bd",
      },
      ffwc: {
        ffwcPortalOnline: ffwcOnline,
        ffwcUrl: "https://www.ffwc.gov.bd",
        basins: floodResults,
      },
      economics: {
        source: "BBS / World Bank Open Data API (BGD)",
        bbsUrl: "https://bbs.gov.bd",
        gdpGrowthPct: gdpGrowth,
        inflationPct: inflation,
        gdpPerCapitaUsd: gdpPerCapita,
        population,
      },
      geo: {
        source: "bdapis.com v1.2 Open Data",
        division,
        districtCount: districts.length,
        districts,
      },
      tender: {
        bppaOnline,
        eprocureOnline,
        bppaUrl: "https://bppa.gov.bd",
        eprocureUrl: "https://www.eprocure.gov.bd",
      },
    },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    }
  );
}
