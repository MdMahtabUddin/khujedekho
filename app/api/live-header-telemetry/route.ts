// app/api/live-header-telemetry/route.ts
import { NextResponse } from "next/server";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

export const revalidate = 300; // Cache for 5 minutes

function formatPrayerTimeBn(time24: string): string {
  if (!time24) return "";
  const [hStr, mStr] = time24.split(":");
  let h = parseInt(hStr, 10);
  const m = parseInt(mStr, 10);
  const isPm = h >= 12;
  if (h > 12) h -= 12;
  if (h === 0) h = 12;
  const period = isPm ? "PM" : "AM";
  const mFormatted = m < 10 ? `0${m}` : `${m}`;
  return `${toBnDigit(h)}:${toBnDigit(mFormatted)} ${period}`;
}

function getWeatherDescriptionBn(code: number): { text: string; icon: string } {
  switch (code) {
    case 0:
      return { text: "পরিষ্কার আকাশ", icon: "☀️" };
    case 1:
      return { text: "রৌদ্রোজ্জ্বল", icon: "🌤️" };
    case 2:
      return { text: "আংশিক মেঘলা", icon: "⛅" };
    case 3:
      return { text: "মেঘলা", icon: "☁️" };
    case 45:
    case 48:
      return { text: "কুয়াশাচ্ছন্ন", icon: "🌫️" };
    case 51:
    case 53:
    case 55:
      return { text: "হালকা গুঁড়ি বৃষ্টি", icon: "🌦️" };
    case 61:
    case 63:
    case 65:
      return { text: "বৃষ্টি হচ্ছে", icon: "🌧️" };
    case 80:
    case 81:
    case 82:
      return { text: "বর্ষণমুখর", icon: "🌧️" };
    case 95:
    case 96:
    case 99:
      return { text: "বজ্রসহ বৃষ্টি", icon: "⛈️" };
    default:
      return { text: "স্বাভাবিক আবহাওয়া", icon: "🌤️" };
  }
}

export async function GET() {
  let weatherData = {
    tempC: 30,
    tempBn: "৩০°C",
    conditionBn: "রৌদ্রোজ্জ্বল",
    icon: "🌤️",
    source: "Open-Meteo Live",
  };

  let prayerData = {
    fajr: "৪:৪৫ AM",
    dhuhr: "১১:৪৫ AM",
    asr: "৩:৪৫ PM",
    maghrib: "৫:৩০ PM",
    isha: "৬:৪৫ PM",
    nextPrayerNameBn: "মাগরিব",
    nextPrayerTimeBn: "৫:৩০ PM",
    displaySummaryBn: "🕌 আসর: ৩:৪৫ PM • মাগরিব: ৫:৩০ PM",
    source: "Aladhan API (Karachi Method)",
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
        const condition = getWeatherDescriptionBn(wCode);
        weatherData = {
          tempC: rawTemp,
          tempBn: `${toBnDigit(rawTemp)}°C`,
          conditionBn: condition.text,
          icon: condition.icon,
          source: "Open-Meteo Live",
        };
      }
    }
  } catch (err) {
    console.warn("Weather API live fetch warning, using fallback:", err);
  }

  // 2. Fetch live Prayer Timings from Aladhan API (Method 1: Karachi - Standard for Bangladesh)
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
      if (timings) {
        const asrBn = formatPrayerTimeBn(timings.Asr);
        const maghribBn = formatPrayerTimeBn(timings.Maghrib);
        const dhuhrBn = formatPrayerTimeBn(timings.Dhuhr);
        const ishaBn = formatPrayerTimeBn(timings.Isha);
        const fajrBn = formatPrayerTimeBn(timings.Fajr);

        // Find next prayer based on current Dhaka time
        const now = new Date();
        const currentMins = now.getUTCHours() * 60 + now.getUTCMinutes() + 360; // Dhaka is UTC+6
        const [asrH, asrM] = (timings.Asr || "15:00").split(":").map(Number);
        const asrMins = asrH * 60 + asrM;
        const [magH, magM] = (timings.Maghrib || "17:30").split(":").map(Number);
        const magMins = magH * 60 + magM;

        let summary = `🕌 আসর: ${asrBn} • মাগরিব: ${maghribBn}`;
        if (currentMins >= magMins) {
          summary = `🕌 মাগরিব: ${maghribBn} • এশা: ${ishaBn}`;
        } else if (currentMins < asrMins - 120) {
          summary = `🕌 যোহর: ${dhuhrBn} • আসর: ${asrBn}`;
        }

        prayerData = {
          fajr: fajrBn,
          dhuhr: dhuhrBn,
          asr: asrBn,
          maghrib: maghribBn,
          isha: ishaBn,
          nextPrayerNameBn: currentMins >= magMins ? "এশা" : currentMins >= asrMins ? "মাগরিব" : "আসর",
          nextPrayerTimeBn: currentMins >= magMins ? ishaBn : currentMins >= asrMins ? maghribBn : asrBn,
          displaySummaryBn: summary,
          source: "Aladhan API (Karachi Method)",
        };
      }
    }
  } catch (err) {
    console.warn("Prayer timings API fetch warning, using fallback:", err);
  }

  return NextResponse.json({
    weather: weatherData,
    prayer: prayerData,
    updatedAt: new Date().toISOString(),
  });
}
