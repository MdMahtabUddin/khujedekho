// app/api/bd-open-data/route.ts - Live Bangladesh Open Data Aggregator (DGHS, AQI, FFWC/Flood, BMD, BBS/WorldBank Economics, District/Upazila, BPPA Tender)
import { NextResponse } from "next/server";
import { nationalSpecializedHospitals } from "@/lib/nationalHospitalsData";

export const revalidate = 3600;

const DIV_COORDS = [
  { id: "dhaka", nameBn: "ঢাকা", lat: 23.8103, lon: 90.4125 },
  { id: "chattogram", nameBn: "চট্টগ্রাম", lat: 22.3569, lon: 91.7832 },
  { id: "sylhet", nameBn: "সিলেট", lat: 24.8949, lon: 91.8687 },
  { id: "rajshahi", nameBn: "রাজশাহী", lat: 24.3636, lon: 88.6241 },
  { id: "khulna", nameBn: "খুলনা", lat: 22.8456, lon: 89.5403 },
  { id: "barishal", nameBn: "বরিশাল", lat: 22.701, lon: 90.3535 },
  { id: "rangpur", nameBn: "রংপুর", lat: 25.7439, lon: 89.2752 },
  { id: "mymensingh", nameBn: "ময়মনসিংহ", lat: 24.7471, lon: 90.4203 },
];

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
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(3000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function fetchLiveBppaNotices(): Promise<{ online: boolean; notices: { title: string; url: string }[] }> {
  try {
    const res = await fetch("https://bppa.gov.bd", {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4500),
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });
    if (!res.ok) return { online: false, notices: [] };
    const html = await res.text();
    const seen = new Set<string>();
    const notices: { title: string; url: string }[] = [];
    const regex = /<a[^>]+href=["'](\/media-communication\/news-[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
    let m: RegExpExecArray | null;
    while ((m = regex.exec(html)) !== null) {
      const title = m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      const url = `https://bppa.gov.bd${m[1]}`;
      if (title.length > 10 && !seen.has(url)) {
        seen.add(url);
        notices.push({ title, url });
      }
      if (notices.length >= 6) break;
    }
    return { online: true, notices };
  } catch {
    return { online: false, notices: [] };
  }
}

async function fetchLiveDghsUpdates(): Promise<{
  online: boolean;
  eAppointmentOnline: boolean;
  systems: { title: string; url: string }[];
}> {
  const [dghsRes, eAppOnline] = await Promise.all([
    fetch("https://dghs.gov.bd", {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4500),
    }).catch(() => null),
    checkStatus("https://eappointment.dghs.gov.bd/"),
  ]);

  if (!dghsRes || !dghsRes.ok) {
    return { online: false, eAppointmentOnline: eAppOnline, systems: [] };
  }

  try {
    const html = await dghsRes.text();
    const seen = new Set<string>();
    const systems: { title: string; url: string }[] = [];
    const regex = /<a[^>]+href=["'](https?:\/\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
    let m: RegExpExecArray | null;
    while ((m = regex.exec(html)) !== null) {
      const url = m[1];
      const title = m[2].replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
      if (
        title.length > 12 &&
        (url.includes("dghs.gov.bd") || url.includes("mohfw.gov.bd")) &&
        !seen.has(url)
      ) {
        seen.add(url);
        systems.push({ title, url });
      }
      if (systems.length >= 6) break;
    }
    return { online: true, eAppointmentOnline: eAppOnline, systems };
  } catch {
    // DGHS page fetch/parse failed — do not claim the portal is online.
    return { online: false, eAppointmentOnline: eAppOnline, systems: [] };
  }
}

async function fetchWorldBankIndicator(indicator: string): Promise<{ value: number | null; year: string | null }> {
  try {
    const res = await fetch(
      `https://api.worldbank.org/v2/country/BGD/indicator/${indicator}?format=json&per_page=5`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(4500) }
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
  const lats = DIV_COORDS.map((c) => c.lat).join(",");
  const lons = DIV_COORDS.map((c) => c.lon).join(",");

  const [
    dghsLive,
    bmdOnline,
    ffwcOnline,
    bppaLive,
    eprocureOnline,
    multiAqiRes,
    multiWeatherRes,
    floodResults,
    gdpGrowth,
    inflation,
    gdpPerCapita,
    population,
    geoRes,
  ] = await Promise.all([
    fetchLiveDghsUpdates(),
    checkStatus("https://bmd.gov.bd"),
    checkStatus("https://www.ffwc.gov.bd"),
    fetchLiveBppaNotices(),
    checkStatus("https://www.eprocure.gov.bd"),
    fetch(
      `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lats}&longitude=${lons}&current=us_aqi,pm2_5,pm10&timezone=Asia/Dhaka`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(4500) }
    )
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null),
    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=Asia/Dhaka`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(4500) }
    )
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null),
    Promise.all(
      RIVER_BASINS.map(async (basin) => {
        try {
          const r = await fetch(
            `https://flood-api.open-meteo.com/v1/flood?latitude=${basin.lat}&longitude=${basin.lon}&daily=river_discharge&forecast_days=3`,
            { next: { revalidate: 3600 }, signal: AbortSignal.timeout(4000) }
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
      next: { revalidate: 3600 },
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

  const aqiList = Array.isArray(multiAqiRes) ? multiAqiRes : multiAqiRes ? [multiAqiRes] : [];
  const weatherList = Array.isArray(multiWeatherRes)
    ? multiWeatherRes
    : multiWeatherRes
    ? [multiWeatherRes]
    : [];

  const divisionAqi = DIV_COORDS.map((c, idx) => ({
    id: c.id,
    nameBn: c.nameBn,
    aqi: aqiList[idx]?.current?.us_aqi ?? null,
    pm25: aqiList[idx]?.current?.pm2_5 ?? null,
    pm10: aqiList[idx]?.current?.pm10 ?? null,
    tempC: weatherList[idx]?.current?.temperature_2m ?? null,
    humidity: weatherList[idx]?.current?.relative_humidity_2m ?? null,
    windKmh: weatherList[idx]?.current?.wind_speed_10m ?? null,
  }));

  const dhakaAqiItem = divisionAqi[0];

  // BST OPD counter check (Sun-Thu 08:00-14:30)
  const bst = new Date(Date.now() + 6 * 60 * 60 * 1000);
  const bstDay = bst.getUTCDay();
  const bstMins = bst.getUTCHours() * 60 + bst.getUTCMinutes();
  const isOpdOpen = bstDay !== 5 && bstDay !== 6 && bstMins >= 480 && bstMins <= 870;

  return NextResponse.json(
    {
      success: true,
      updatedAt: new Date().toISOString(),
      dghs: {
        portalOnline: dghsLive.online,
        eAppointmentOnline: dghsLive.eAppointmentOnline,
        trackedHospitals: nationalSpecializedHospitals.length,
        isOpdOpen,
        opdHoursBn: "রবি–বৃহঃ সকাল ৮:০০ – দুপুর ২:৩০ (৳১০ টিকিট)",
        emergencyStatusBn: "২৪/৭ জরুরি বিভাগ ও ভর্তি চালু",
        hotline: "16263",
        controlRoom: "02-223385935",
        portalUrl: "https://dghs.gov.bd",
        dashboardUrl: "https://dashboard.dghs.gov.bd",
        facilityRegistryUrl: "https://facilityregistry.dghs.gov.bd",
        liveSystems: dghsLive.systems,
      },
      aqiBmd: {
        bmdPortalOnline: bmdOnline,
        dhakaAqi: dhakaAqiItem?.aqi ?? null,
        pm25: dhakaAqiItem?.pm25 ?? null,
        pm10: dhakaAqiItem?.pm10 ?? null,
        tempC: dhakaAqiItem?.tempC ?? null,
        humidity: dhakaAqiItem?.humidity ?? null,
        windKmh: dhakaAqiItem?.windKmh ?? null,
        bmdUrl: "https://bmd.gov.bd",
        divisions: divisionAqi,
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
        bppaOnline: bppaLive.online,
        eprocureOnline,
        bppaUrl: "https://bppa.gov.bd",
        eprocureUrl: "https://www.eprocure.gov.bd",
        liveNotices: bppaLive.notices,
      },
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=1800",
      },
    }
  );
}
