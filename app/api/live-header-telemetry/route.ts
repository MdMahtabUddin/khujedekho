// app/api/live-header-telemetry/route.ts
import { NextResponse } from "next/server";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

export const revalidate = 3600;

function formatPrayerTime(time24: string): { bn: string; en: string } {
  if (!time24) return { bn: "", en: "" };
  const [hStr, mStr] = time24.split(":");
  let h = parseInt(hStr, 10);
  const m = parseInt(mStr, 10);
  const isPm = h >= 12;
  if (h > 12) h -= 12;
  if (h === 0) h = 12;
  const period = isPm ? "PM" : "AM";
  const mFormatted = m < 10 ? `0${m}` : `${m}`;
  return {
    bn: `${toBnDigit(h)}:${toBnDigit(mFormatted)} ${period}`,
    en: `${h}:${mFormatted} ${period}`,
  };
}

function getWeatherDescription(code: number): { textBn: string; textEn: string; icon: string } {
  switch (code) {
    case 0:
      return { textBn: "পরিষ্কার আকাশ", textEn: "Clear Sky", icon: "☀️" };
    case 1:
      return { textBn: "রৌদ্রোজ্জ্বল", textEn: "Sunny", icon: "🌤️" };
    case 2:
      return { textBn: "আংশিক মেঘলা", textEn: "Partly Cloudy", icon: "⛅" };
    case 3:
      return { textBn: "মেঘলা আকাশ", textEn: "Overcast", icon: "☁️" };
    case 45:
    case 48:
      return { textBn: "কুয়াশাচ্ছন্ন", textEn: "Foggy", icon: "🌫️" };
    case 51:
    case 53:
    case 55:
      return { textBn: "হালকা গুঁড়ি বৃষ্টি", textEn: "Light Drizzle", icon: "🌦️" };
    case 61:
    case 63:
    case 65:
      return { textBn: "বৃষ্টি হচ্ছে", textEn: "Rainy", icon: "🌧️" };
    case 80:
    case 81:
    case 82:
      return { textBn: "বর্ষণমুখর", textEn: "Showers", icon: "🌧️" };
    case 95:
    case 96:
    case 99:
      return { textBn: "বজ্রসহ বৃষ্টি", textEn: "Thunderstorm", icon: "⛈️" };
    default:
      return { textBn: "স্বাভাবিক আবহাওয়া", textEn: "Pleasant", icon: "🌤️" };
  }
}

export async function GET() {
  // Fallback carries NO invented reading: null temp, honest source/isLive.
  // (Previously a hardcoded 28°C "পরিষ্কার আকাশ" was labelled "Open-Meteo Live".)
  let weatherData: {
    locationBn: string;
    locationEn: string;
    tempC: number | null;
    tempBn: string;
    tempEn: string;
    conditionBn: string;
    conditionEn: string;
    icon: string;
    source: string;
    isLive: boolean;
  } = {
    locationBn: "ঢাকা",
    locationEn: "Dhaka",
    tempC: null,
    tempBn: "—",
    tempEn: "—",
    conditionBn: "তথ্য পাওয়া যায়নি",
    conditionEn: "Unavailable",
    icon: "🌤️",
    source: "fallback",
    isLive: false,
  };

  let prayerData = {
    locationBn: "ঢাকা",
    locationEn: "Dhaka",
    nextPrayerNameBn: "—",
    nextPrayerNameEn: "—",
    nextPrayerTimeBn: "—",
    nextPrayerTimeEn: "—",
    displaySummaryBn: "নামাজের সময়ের তথ্য পাওয়া যায়নি",
    displaySummaryEn: "Prayer time unavailable",
    source: "fallback",
    isLive: false,
  };

  // 1. Fetch live Open-Meteo Weather for Dhaka
  try {
    const weatherRes = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=23.8103&longitude=90.4125&current=temperature_2m,weather_code",
      {
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(3500),
      }
    );
    if (weatherRes.ok) {
      const wJson = await weatherRes.json();
      if (wJson?.current?.temperature_2m !== undefined) {
        const rawTemp = Math.round(wJson.current.temperature_2m);
        const wCode = wJson.current.weather_code ?? 1;
        const condition = getWeatherDescription(wCode);
        weatherData = {
          locationBn: "ঢাকা",
          locationEn: "Dhaka",
          tempC: rawTemp,
          tempBn: `${toBnDigit(rawTemp)}°C`,
          tempEn: `${rawTemp}°C`,
          conditionBn: condition.textBn,
          conditionEn: condition.textEn,
          icon: condition.icon,
          source: "Open-Meteo",
          isLive: true,
        };
      }
    }
  } catch (err) {
    console.warn("Weather API fetch warning, fallback active:", err);
  }

  // 2. Fetch live Prayer Timings from Aladhan API (Method 1: University of Islamic Sciences, Karachi)
  try {
    const prayerRes = await fetch(
      "https://api.aladhan.com/v1/timingsByCity?city=Dhaka&country=Bangladesh&method=1",
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3500),
      }
    );
    if (prayerRes.ok) {
      const pJson = await prayerRes.json();
        const timings = pJson?.data?.timings;
        if (timings?.Fajr && timings?.Dhuhr && timings?.Asr && timings?.Maghrib && timings?.Isha) {
        const fajr = formatPrayerTime(timings.Fajr);
        const dhuhr = formatPrayerTime(timings.Dhuhr);
        const asr = formatPrayerTime(timings.Asr);
        const maghrib = formatPrayerTime(timings.Maghrib);
        const isha = formatPrayerTime(timings.Isha);

        // Calculate next prayer based on current Dhaka time (UTC+6)
        const now = new Date();
        const dhakaMins = ((now.getUTCHours() + 6) % 24) * 60 + now.getUTCMinutes();

        const parseToMins = (tStr: string) => {
          const [h, m] = (tStr || "00:00").split(":").map(Number);
          return h * 60 + m;
        };

        const fM = parseToMins(timings.Fajr);
        const dM = parseToMins(timings.Dhuhr);
        const aM = parseToMins(timings.Asr);
        const mM = parseToMins(timings.Maghrib);
        const iM = parseToMins(timings.Isha);

        let nextNameBn = "ফজর";
        let nextNameEn = "Fajr";
        let nextTimeBn = fajr.bn;
        let nextTimeEn = fajr.en;

        if (dhakaMins < fM) {
          nextNameBn = "ফজর";
          nextNameEn = "Fajr";
          nextTimeBn = fajr.bn;
          nextTimeEn = fajr.en;
        } else if (dhakaMins < dM) {
          nextNameBn = "যোহর";
          nextNameEn = "Dhuhr";
          nextTimeBn = dhuhr.bn;
          nextTimeEn = dhuhr.en;
        } else if (dhakaMins < aM) {
          nextNameBn = "আসর";
          nextNameEn = "Asr";
          nextTimeBn = asr.bn;
          nextTimeEn = asr.en;
        } else if (dhakaMins < mM) {
          nextNameBn = "মাগরিব";
          nextNameEn = "Maghrib";
          nextTimeBn = maghrib.bn;
          nextTimeEn = maghrib.en;
        } else if (dhakaMins < iM) {
          nextNameBn = "এশা";
          nextNameEn = "Isha";
          nextTimeBn = isha.bn;
          nextTimeEn = isha.en;
        } else {
          nextNameBn = "ফজর";
          nextNameEn = "Fajr";
          nextTimeBn = fajr.bn;
          nextTimeEn = fajr.en;
        }

        prayerData = {
          locationBn: "ঢাকা",
          locationEn: "Dhaka",
          nextPrayerNameBn: nextNameBn,
          nextPrayerNameEn: nextNameEn,
          nextPrayerTimeBn: nextTimeBn,
          nextPrayerTimeEn: nextTimeEn,
          displaySummaryBn: `পরবর্তী নামাজ: ${nextNameBn} ${nextTimeBn}`,
          displaySummaryEn: `Next Prayer: ${nextNameEn} ${nextTimeEn}`,
          source: "Aladhan API (Karachi Method)",
          isLive: true,
        };
      }
    }
  } catch (err) {
    console.warn("Prayer API fetch warning, fallback active:", err);
  }

  const nowUtc = new Date();
  const bstDate = new Date(nowUtc.getTime() + 6 * 60 * 60 * 1000);
  const bstH = bstDate.getUTCHours();
  const bstM = bstDate.getUTCMinutes();
  const h12 = bstH > 12 ? bstH - 12 : bstH === 0 ? 12 : bstH;
  const ampm = bstH >= 12 ? "PM" : "AM";
  const mPadded = bstM < 10 ? `0${bstM}` : `${bstM}`;
  const currentTimeBstBn = `${toBnDigit(h12)}:${toBnDigit(mPadded)} ${ampm}`;
  const currentTimeBstEn = `${h12}:${mPadded} ${ampm}`;

  return NextResponse.json(
    {
      weather: weatherData,
      prayer: prayerData,
      currentTimeBstBn,
      currentTimeBstEn,
      updatedAt: nowUtc.toISOString(),
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=1800",
      },
    }
  );
}
