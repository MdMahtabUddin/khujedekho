// app/api/weather-aqi/route.ts - Bangladesh 8 divisions weather & AQI (Open-Meteo).
// On upstream failure values are null with isLive=false — no default
// temperature/AQI is ever presented as a real reading.
import { NextResponse } from "next/server";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

export const revalidate = 3600;

export interface LiveCityAqiWeather {
  cityId: string;
  nameBn: string;
  nameEn: string;
  divisionBn: string;
  lat: number;
  lon: number;
  tempC: number | null;
  tempBn: string;
  feelsLikeC: number | null;
  feelsLikeBn: string;
  humidity: number | null;
  windSpeedKm: number | null;
  weatherCode: number | null;
  conditionBn: string;
  conditionIcon: string;
  aqi: number | null;
  aqiBn: string;
  pm25: number | null;
  pm10: number | null;
  aqiStatusBn: string;
  aqiColorClass: string;
  healthAdvisoryBn: string;
  maskRecommended: boolean;
  outdoorSafe: boolean;
  waterloggingRiskBn: string;
  isLive: boolean;
  source: string;
}

const CITIES = [
  { cityId: "dhaka", nameBn: "ঢাকা", nameEn: "Dhaka", divisionBn: "ঢাকা বিভাগ", lat: 23.8103, lon: 90.4125 },
  { cityId: "chattogram", nameBn: "চট্টগ্রাম", nameEn: "Chattogram", divisionBn: "চট্টগ্রাম বিভাগ", lat: 22.3569, lon: 91.7832 },
  { cityId: "sylhet", nameBn: "সিলেট", nameEn: "Sylhet", divisionBn: "সিলেট বিভাগ", lat: 24.8949, lon: 91.8687 },
  { cityId: "rajshahi", nameBn: "রাজশাহী", nameEn: "Rajshahi", divisionBn: "রাজশাহী বিভাগ", lat: 24.3636, lon: 88.6241 },
  { cityId: "khulna", nameBn: "খুলনা", nameEn: "Khulna", divisionBn: "খুলনা বিভাগ", lat: 22.8456, lon: 89.5403 },
  { cityId: "barishal", nameBn: "বরিশাল", nameEn: "Barishal", divisionBn: "বরিশাল বিভাগ", lat: 22.7010, lon: 90.3535 },
  { cityId: "rangpur", nameBn: "রংপুর", nameEn: "Rangpur", divisionBn: "রংপুর বিভাগ", lat: 25.7439, lon: 89.2752 },
  { cityId: "mymensingh", nameBn: "ময়মনসিংহ", nameEn: "Mymensingh", divisionBn: "ময়মনসিংহ বিভাগ", lat: 24.7471, lon: 90.4203 },
];

function getWmoCondition(code: number): { textBn: string; icon: string } {
  switch (code) {
    case 0:
      return { textBn: "পরিষ্কার আকাশ", icon: "☀️" };
    case 1:
      return { textBn: "রৌদ্রোজ্জ্বল", icon: "🌤️" };
    case 2:
      return { textBn: "আংশিক মেঘলা", icon: "⛅" };
    case 3:
      return { textBn: "মেঘলা আকাশ", icon: "☁️" };
    case 45:
    case 48:
      return { textBn: "ঘন কুয়াশা", icon: "🌫️" };
    case 51:
    case 53:
    case 55:
      return { textBn: "হালকা গুঁড়ি বৃষ্টি", icon: "🌦️" };
    case 61:
    case 63:
    case 65:
      return { textBn: "বৃষ্টি হচ্ছে", icon: "🌧️" };
    case 80:
    case 81:
    case 82:
      return { textBn: "বর্ষণমুখর আবহাওয়া", icon: "🌧️" };
    case 95:
    case 96:
    case 99:
      return { textBn: "বজ্রসহ ভারি বৃষ্টি", icon: "⛈️" };
    default:
      return { textBn: "স্বাভাবিক আবহাওয়া", icon: "🌤️" };
  }
}

function getAqiMeta(aqi: number): {
  statusBn: string;
  colorClass: string;
  healthAdvisoryBn: string;
  maskRecommended: boolean;
  outdoorSafe: boolean;
} {
  if (aqi <= 50) {
    return {
      statusBn: "ভালো (Good)",
      colorClass: "bg-emerald-500 text-white border-emerald-600",
      healthAdvisoryBn: "বায়ুর মান চমৎকার। সকল নাগরিকের জন্য উন্মুক্ত স্থানে স্বাভাবিক চলাচল নিরাপদ।",
      maskRecommended: false,
      outdoorSafe: true,
    };
  } else if (aqi <= 100) {
    return {
      statusBn: "সহনীয় (Moderate)",
      colorClass: "bg-lime-500 text-zinc-950 border-lime-600",
      healthAdvisoryBn: "বায়ুর মান গ্রহণযোগ্য। অতি সংবেদনশীল ব্যক্তি ছাড়া সাধারণ মানুষ স্বাভাবিকভাবে চলাফেরা করতে পারেন।",
      maskRecommended: false,
      outdoorSafe: true,
    };
  } else if (aqi <= 150) {
    return {
      statusBn: "সংবেদনশীলদের জন্য অস্বাস্থ্যকর (Unhealthy for Sensitive)",
      colorClass: "bg-amber-500 text-white border-amber-600",
      healthAdvisoryBn: "শিশু, বয়োবৃদ্ধ ও শ্বাসকষ্টের রোগীরা বাইরে যাওয়ার সময় সতর্ক থাকুন বা মাস্ক ব্যবহার করুন।",
      maskRecommended: true,
      outdoorSafe: false,
    };
  } else if (aqi <= 200) {
    return {
      statusBn: "অস্বাস্থ্যকর (Unhealthy)",
      colorClass: "bg-rose-500 text-white border-rose-600",
      healthAdvisoryBn: "বাতাসে ক্ষতিকর কণার উপস্থিতি বেশি। বাইরে বের হলে অবশ্যই ভালো মানের মাস্ক পরিধান করুন।",
      maskRecommended: true,
      outdoorSafe: false,
    };
  } else if (aqi <= 300) {
    return {
      statusBn: "খুবই অস্বাস্থ্যকর (Very Unhealthy)",
      colorClass: "bg-purple-600 text-white border-purple-700",
      healthAdvisoryBn: "জরুরি স্বাস্থ্য সতর্কতা। শিশু ও শ্বাসকষ্টের রোগীদের ঘরের ভেতরে অবস্থান করার পরামর্শ দেওয়া হচ্ছে।",
      maskRecommended: true,
      outdoorSafe: false,
    };
  } else {
    return {
      statusBn: "বিপজ্জনক (Hazardous)",
      colorClass: "bg-rose-950 text-white border-rose-900",
      healthAdvisoryBn: "চরম স্বাস্থ্য ঝুঁকি। উন্মুক্ত স্থানে দীর্ঘক্ষণ অবস্থান পরিহার করুন। ঘরের দরজা-জানালা বন্ধ রাখুন।",
      maskRecommended: true,
      outdoorSafe: false,
    };
  }
}

async function fetchCityData(city: (typeof CITIES)[0]): Promise<LiveCityAqiWeather> {
  // Null until a real upstream value arrives — never seed with defaults.
  let tempC: number | null = null;
  let feelsLikeC: number | null = null;
  let humidity: number | null = null;
  let windSpeedKm: number | null = null;
  let weatherCode: number | null = null;
  let aqi: number | null = null;
  let pm25: number | null = null;
  let pm10: number | null = null;
  let weatherLive = false;
  let aqiLive = false;

  const [wRes, aRes] = await Promise.allSettled([
    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(3500) }
    ),
    fetch(
      `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${city.lat}&longitude=${city.lon}&current=us_aqi,pm2_5,pm10`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(3500) }
    ),
  ]);

  if (wRes.status === "fulfilled" && wRes.value.ok) {
    try {
      const cur = (await wRes.value.json())?.current;
      if (cur?.temperature_2m !== undefined && cur?.temperature_2m !== null) {
        tempC = Math.round(cur.temperature_2m);
        // Real apparent temperature from upstream (was invented as temp+2).
        feelsLikeC =
          cur.apparent_temperature !== undefined && cur.apparent_temperature !== null
            ? Math.round(cur.apparent_temperature)
            : null;
        humidity =
          cur.relative_humidity_2m != null ? Math.round(cur.relative_humidity_2m) : null;
        windSpeedKm = cur.wind_speed_10m != null ? Math.round(cur.wind_speed_10m) : null;
        weatherCode = cur.weather_code ?? null;
        weatherLive = true;
      }
    } catch (err) {
      console.warn(`Weather parse warning for ${city.nameEn}:`, err);
    }
  }

  if (aRes.status === "fulfilled" && aRes.value.ok) {
    try {
      const cur = (await aRes.value.json())?.current;
      if (cur?.us_aqi !== undefined && cur?.us_aqi !== null) {
        aqi = Math.round(cur.us_aqi);
        pm25 = cur.pm2_5 != null ? Number(Number(cur.pm2_5).toFixed(1)) : null;
        pm10 = cur.pm10 != null ? Number(Number(cur.pm10).toFixed(1)) : null;
        aqiLive = true;
      }
    } catch (err) {
      console.warn(`AQI parse warning for ${city.nameEn}:`, err);
    }
  }

  const isLive = weatherLive && aqiLive;
  const cond =
    weatherCode !== null
      ? getWmoCondition(weatherCode)
      : { textBn: "তথ্য পাওয়া যায়নি", icon: "🌤️" };
  const aqiMeta =
    aqi !== null
      ? getAqiMeta(aqi)
      : {
          statusBn: "তথ্য পাওয়া যায়নি",
          colorClass: "bg-zinc-500 text-white border-zinc-600",
          healthAdvisoryBn: "এই মুহূর্তে বায়ুমানের তথ্য পাওয়া যাচ্ছে না। কিছুক্ষণ পরে আবার দেখুন।",
          maskRecommended: false,
          outdoorSafe: false,
        };

  // Waterlogging risk only from a real rain condition code.
  let waterloggingRiskBn =
    weatherCode === null
      ? "তথ্য পাওয়া যায়নি"
      : "স্বাভাবিক (কোনো জলাবদ্ধতা নেই)";
  if (weatherCode !== null && weatherCode >= 80) {
    waterloggingRiskBn = "উচ্চ সতর্কতা (ভারি বৃষ্টিতে নিম্নাঞ্চল প্লাবিত হওয়ার ঝুঁকি)";
  } else if (weatherCode !== null && weatherCode >= 61) {
    waterloggingRiskBn = "মাঝারি ঝুঁকি (কতিপয় প্রধান সড়কে ধীরগতি)";
  }

  return {
    cityId: city.cityId,
    nameBn: city.nameBn,
    nameEn: city.nameEn,
    divisionBn: city.divisionBn,
    lat: city.lat,
    lon: city.lon,
    tempC,
    tempBn: tempC !== null ? `${toBnDigit(tempC)}°C` : "—",
    feelsLikeC,
    feelsLikeBn: feelsLikeC !== null ? `${toBnDigit(feelsLikeC)}°C` : "—",
    humidity,
    windSpeedKm,
    weatherCode,
    conditionBn: cond.textBn,
    conditionIcon: cond.icon,
    aqi,
    aqiBn: aqi !== null ? toBnDigit(aqi) : "—",
    pm25,
    pm10,
    aqiStatusBn: aqiMeta.statusBn,
    aqiColorClass: aqiMeta.colorClass,
    healthAdvisoryBn: aqiMeta.healthAdvisoryBn,
    maskRecommended: aqiMeta.maskRecommended,
    outdoorSafe: aqiMeta.outdoorSafe,
    waterloggingRiskBn,
    isLive,
    source: isLive ? "Open-Meteo" : "fallback",
  };
}

export async function GET() {
  const citiesData = await Promise.all(CITIES.map((c) => fetchCityData(c)));

  const now = new Date();
  const dhakaTimeStr = now.toLocaleTimeString("bn-BD", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const allLive = citiesData.every((c) => c.isLive);
  return NextResponse.json({
    success: true,
    isLive: allLive,
    source: allLive ? "Open-Meteo" : "fallback",
    syncedAt: now.toISOString(),
    displayTimeBn: `আজ ${dhakaTimeStr}`,
    cities: citiesData,
  });
}
