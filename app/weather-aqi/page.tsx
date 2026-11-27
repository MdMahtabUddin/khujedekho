// app/weather-aqi/page.tsx - Bangladesh Real-Time Air Quality (AQI), Weather & Waterlogging Live Portal
"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  BANGLADESH_CITIES_AQI,
  DHAKA_WATERLOGGING_HOTSPOTS,
} from "@/lib/weatherAqiData";
import {
  Wind,
  ArrowLeft,
  CloudRain,
  Sun,
  ShieldAlert,
  AlertTriangle,
  Compass,
  MapPin,
  CheckCircle2,
  Activity,
  Droplets,
  Thermometer,
  Eye,
  Umbrella,
  RefreshCw,
  Radio,
} from "lucide-react";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

interface LiveCityWeatherPayload {
  cityId: string;
  nameBn: string;
  nameEn: string;
  divisionBn: string;
  lat: number;
  lon: number;
  tempC: number;
  tempBn: string;
  feelsLikeC: number;
  feelsLikeBn: string;
  humidity: number;
  windSpeedKm: number;
  weatherCode: number;
  conditionBn: string;
  conditionIcon: string;
  aqi: number;
  aqiBn: string;
  pm25: number;
  pm10: number;
  aqiStatusBn: string;
  aqiColorClass: string;
  healthAdvisoryBn: string;
  maskRecommended: boolean;
  outdoorSafe: boolean;
  waterloggingRiskBn: string;
}

export default function WeatherAqiPage() {
  const { lang } = useLanguage();
  const [selectedCityId, setSelectedCityId] = useState<string>("dhaka");
  const [liveCities, setLiveCities] = useState<LiveCityWeatherPayload[]>([]);
  const [displayTime, setDisplayTime] = useState<string>("লাইভ সিঙ্ক হচ্ছে...");
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const fetchLiveWeatherAqi = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch("/api/weather-aqi", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.cities && json.cities.length > 0) {
          setLiveCities(json.cities);
          setDisplayTime(json.displayTimeBn || "লাইভ সেন্সর ডাটা");
        }
      }
    } catch (err) {
      console.warn("Failed to load /api/weather-aqi:", err);
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveWeatherAqi();
    const timer = setInterval(fetchLiveWeatherAqi, 60 * 60 * 1000);
    return () => clearInterval(timer);
  }, [fetchLiveWeatherAqi]);

  // Find active city from live list, or fallback to static item
  const activeLiveCity = liveCities.find((c) => c.cityId === selectedCityId);
  const fallbackStaticCity =
    BANGLADESH_CITIES_AQI.find((c) => c.cityId === selectedCityId) || BANGLADESH_CITIES_AQI[0];

  // Harmonized Active City View Model
  const activeCity = {
    cityId: activeLiveCity?.cityId || fallbackStaticCity.cityId,
    cityNameBn: activeLiveCity?.nameBn || fallbackStaticCity.cityNameBn,
    divisionBn: activeLiveCity?.divisionBn || "বিভাগীয় শহর",
    aqiScore: activeLiveCity ? activeLiveCity.aqiBn : fallbackStaticCity.aqiScore,
    aqiRaw: activeLiveCity ? activeLiveCity.aqi : 85,
    aqiStatusBn: activeLiveCity?.aqiStatusBn || fallbackStaticCity.aqiStatusBn,
    aqiColorClass: activeLiveCity?.aqiColorClass || fallbackStaticCity.aqiColorClass,
    pm25Concentration: activeLiveCity ? `${toBnDigit(activeLiveCity.pm25)} µg/m³` : fallbackStaticCity.pm25Concentration,
    pm10Concentration: activeLiveCity ? `${toBnDigit(activeLiveCity.pm10)} µg/m³` : "২২.০ µg/m³",
    temperatureCelsius: activeLiveCity ? activeLiveCity.tempBn : `${fallbackStaticCity.temperatureCelsius}°C`,
    feelsLikeCelsius: activeLiveCity ? activeLiveCity.feelsLikeBn : `${fallbackStaticCity.feelsLikeCelsius}°C`,
    weatherConditionBn: activeLiveCity?.conditionBn || fallbackStaticCity.weatherConditionBn,
    conditionIcon: activeLiveCity?.conditionIcon || "🌤️",
    humidityPercent: activeLiveCity ? toBnDigit(activeLiveCity.humidity) : fallbackStaticCity.humidityPercent,
    windSpeedKmph: activeLiveCity ? toBnDigit(activeLiveCity.windSpeedKm) : fallbackStaticCity.windSpeedKmph,
    maskRecommended: activeLiveCity !== undefined ? activeLiveCity.maskRecommended : fallbackStaticCity.maskRecommended,
    healthAdvisoryBn: activeLiveCity?.healthAdvisoryBn || fallbackStaticCity.healthAdvisoryBn,
    waterloggingRiskBn: activeLiveCity?.waterloggingRiskBn || "স্বাভাবিক (কোনো জলাবদ্ধতা নেই)",
  };

  const cityTabs: { cityId: string; nameBn: string }[] = (
    liveCities.length > 0
      ? liveCities.map((c) => ({ cityId: c.cityId, nameBn: c.nameBn }))
      : BANGLADESH_CITIES_AQI.map((c) => ({ cityId: c.cityId, nameBn: c.cityNameBn }))
  );

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-20 font-sans">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-sky-50 px-3.5 py-1 text-xs font-black text-sky-900 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
                </span>
                <span>পরিবেশ অধিদপ্তর ও ওপেন-মেটিও সেন্সর লাইভ ফিড</span>
              </div>

              {/* Live Sync Timestamp Pill & Refresh Button */}
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                <Radio className="h-3 w-3 text-emerald-600 animate-pulse" />
                <span>{displayTime}</span>
                <button
                  type="button"
                  onClick={fetchLiveWeatherAqi}
                  title="লাইভ সেন্সর ডাটা রিফ্রেশ করুন"
                  className={`ml-1 p-0.5 rounded-full hover:bg-emerald-200/50 dark:hover:bg-emerald-900 transition-transform ${
                    isRefreshing ? "animate-spin" : ""
                  }`}
                >
                  <RefreshCw className="h-3 w-3 text-emerald-700 dark:text-emerald-300" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-indigo-700 text-white shadow-md shadow-sky-600/20">
                <Wind className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <span>বাংলাদেশ লাইভ বায়ুমান (AQI) ও আবহাওয়া</span>
                  <span className="text-xs bg-sky-600 text-white px-2.5 py-0.5 rounded-full font-bold">
                    LIVE
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                  ৮টি বিভাগের রিয়েল-টাইম এয়ার কোয়ালিটি ইনডেক্স, তাপমাত্রা এবং ড্রেনেজ সতর্কতা মনিটর।
                </p>
              </div>
            </div>

            {/* City Selector Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none self-start sm:self-auto">
              {cityTabs.map((city) => (
                <button
                  key={city.cityId}
                  onClick={() => setSelectedCityId(city.cityId)}
                  className={`rounded-2xl px-3.5 py-1.5 text-xs font-black transition-all cursor-pointer ${
                    selectedCityId === city.cityId
                      ? "bg-sky-600 text-white shadow-md shadow-sky-600/20"
                      : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  📍 {city.nameBn}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ============================================================== */}
        {/* HERO AQI GAUGE & METRICS CARD */}
        {/* ============================================================== */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-5">
            <div>
              <span className="text-[10px] font-black uppercase text-sky-600 tracking-wider">
                {activeCity.cityNameBn} শহর • রিয়েল-টাইম বায়ুমান সেন্সর
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100 mt-1">
                এয়ার কোয়ালিটি ইনডেক্স (AQI): {activeCity.aqiScore}
              </h2>
              <div className="mt-2 inline-flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-black ${activeCity.aqiColorClass}`}
                >
                  <span className="h-2 w-2 rounded-full bg-current animate-ping" />
                  <span>{activeCity.aqiStatusBn}</span>
                </span>
                <span className="text-xs text-zinc-500 font-semibold">
                  PM2.5: {activeCity.pm25Concentration}
                </span>
                <span className="text-xs text-zinc-400 font-normal">
                  • PM10: {activeCity.pm10Concentration}
                </span>
              </div>
            </div>

            {/* Temperature Big Box */}
            <div className="flex items-center gap-4 bg-sky-50 dark:bg-sky-950/40 p-4 rounded-3xl border border-sky-100 dark:border-sky-900 self-start md:self-auto">
              <span className="text-4xl">{activeCity.conditionIcon}</span>
              <div>
                <span className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-zinc-100 font-mono">
                  {activeCity.temperatureCelsius}
                </span>
                <span className="text-[11px] text-zinc-500 block">
                  অনুভূত: {activeCity.feelsLikeCelsius} • {activeCity.weatherConditionBn}
                </span>
              </div>
            </div>
          </div>

          {/* Environmental Metrics 4 Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-4 border border-zinc-100 dark:border-zinc-800 text-center">
              <Droplets className="h-5 w-5 text-sky-600 mx-auto mb-1" />
              <span className="text-[10px] text-zinc-400 block">আর্দ্রতা (Humidity)</span>
              <span className="text-xl font-black text-zinc-900 dark:text-zinc-100 font-mono">
                {activeCity.humidityPercent}%
              </span>
            </div>

            <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-4 border border-zinc-100 dark:border-zinc-800 text-center">
              <Wind className="h-5 w-5 text-teal-600 mx-auto mb-1" />
              <span className="text-[10px] text-zinc-400 block">বাতাসের গতি</span>
              <span className="text-xl font-black text-zinc-900 dark:text-zinc-100 font-mono">
                {activeCity.windSpeedKmph} কিমি/ঘণ্টা
              </span>
            </div>

            <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-4 border border-zinc-100 dark:border-zinc-800 text-center">
              <CloudRain className="h-5 w-5 text-indigo-600 mx-auto mb-1" />
              <span className="text-[10px] text-zinc-400 block">আবহাওয়ার পরিস্থিতি</span>
              <span className="text-sm font-black text-zinc-900 dark:text-zinc-100 block mt-1">
                {activeCity.weatherConditionBn}
              </span>
            </div>

            <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-4 border border-zinc-100 dark:border-zinc-800 text-center">
              <Activity className="h-5 w-5 text-indigo-600 mx-auto mb-1" />
              <span className="text-[10px] text-zinc-400 block">মাস্ক পরিধান</span>
              <span className={`text-base font-black block mt-0.5 ${activeCity.maskRecommended ? "text-rose-600" : "text-emerald-600"}`}>
                {activeCity.maskRecommended ? "জরুরি প্রয়োজন" : "স্বাভাবিক"}
              </span>
            </div>
          </div>

          {/* Health Advisory Callout */}
          <div className="rounded-2xl bg-linear-to-r from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-indigo-950/20 p-4 border border-purple-200 dark:border-purple-900 flex items-start gap-3 text-xs">
            <ShieldAlert className="h-5 w-5 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-purple-900 dark:text-purple-300 font-bold block mb-0.5">
                নাগরিক স্বাস্থ্য ও প্রতিরোধ পরামর্শ:
              </strong>
              <p className="text-purple-800/90 dark:text-purple-300/80 leading-relaxed">
                {activeCity.healthAdvisoryBn}
              </p>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* WATERLOGGING & DRAINAGE HOTSPOTS (জলাবদ্ধতা পয়েন্ট) */}
        {/* ============================================================== */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div>
              <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <CloudRain className="h-5 w-5 text-sky-600" />
                <span>বৃষ্টি ও ড্রেনেজ পয়েন্ট মনিটর (Waterlogging Alert)</span>
              </h3>
              <p className="text-xs text-zinc-500">
                ভারী বর্ষণের সময় শহরের কোন কোন পয়েন্টে পানি জমে এবং বিকল্প বাইপাস রুট।
              </p>
            </div>
            <span className="text-xs text-emerald-600 font-bold">
              🟢 {activeCity.waterloggingRiskBn}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {DHAKA_WATERLOGGING_HOTSPOTS.map((hotspot) => (
              <div
                key={hotspot.spotId}
                className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                      {hotspot.locationBn}
                    </h4>
                    <span className="text-[11px] text-zinc-500">{hotspot.areaBn}, {hotspot.cityBn}</span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-black ${hotspot.waterLevelColor}`}
                  >
                    <span>{hotspot.waterLevelState}</span>
                  </span>
                </div>

                <div className="text-xs text-zinc-600 dark:text-zinc-300">
                  পানি নিষ্কাশন স্ট্যাটাস: <strong>{hotspot.estimatedDrainageHoursBn}</strong>
                </div>

                <div className="text-[11px] text-sky-800 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/40 p-2.5 rounded-xl border border-sky-100 dark:border-sky-900">
                  🚗 <strong>বিকল্প বাইপাস:</strong> {hotspot.alternateBypassRouteBn}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
