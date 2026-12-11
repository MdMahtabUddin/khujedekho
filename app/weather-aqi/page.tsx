// app/weather-aqi/page.tsx - Bangladesh air quality (AQI) & weather; static fallback is labelled as last-known data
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
  isLive?: boolean;
}

export default function WeatherAqiPage() {
  const { lang } = useLanguage();
  const [selectedCityId, setSelectedCityId] = useState<string>("dhaka");
  const [liveCities, setLiveCities] = useState<LiveCityWeatherPayload[]>([]);
  const [displayTime, setDisplayTime] = useState<string>("তথ্য লোড হচ্ছে...");
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  // null = API has not told us yet / flag absent (backward compatible)
  const [apiIsLive, setApiIsLive] = useState<boolean | null>(null);

  const fetchLiveWeatherAqi = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch("/api/weather-aqi", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.cities && json.cities.length > 0) {
          setLiveCities(json.cities);
          setDisplayTime(json.displayTimeBn || "সর্বশেষ পাওয়া তথ্য");
          if (typeof json.isLive === "boolean") {
            setApiIsLive(json.isLive);
          } else if (typeof json.cities[0]?.isLive === "boolean") {
            setApiIsLive(json.cities[0].isLive);
          }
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
  // Static fallback (or API reporting not-live) must not be presented as live.
  const showingLastKnownData = !activeLiveCity || apiIsLive === false || activeLiveCity.isLive === false;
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
    pm25Concentration: activeLiveCity?.pm25 != null ? `${toBnDigit(activeLiveCity.pm25)} µg/m³` : "—",
    pm10Concentration: activeLiveCity?.pm10 != null ? `${toBnDigit(activeLiveCity.pm10)} µg/m³` : "—",
    temperatureCelsius: activeLiveCity ? activeLiveCity.tempBn : `${fallbackStaticCity.temperatureCelsius}°C`,
    feelsLikeCelsius: activeLiveCity ? activeLiveCity.feelsLikeBn : `${fallbackStaticCity.feelsLikeCelsius}°C`,
    weatherConditionBn: activeLiveCity?.conditionBn || fallbackStaticCity.weatherConditionBn,
    conditionIcon: activeLiveCity?.conditionIcon || "🌤️",
    humidityPercent: activeLiveCity?.humidity != null ? toBnDigit(activeLiveCity.humidity) : "—",
    windSpeedKmph: activeLiveCity?.windSpeedKm != null ? toBnDigit(activeLiveCity.windSpeedKm) : "—",
    maskRecommended: activeLiveCity !== undefined ? activeLiveCity.maskRecommended : fallbackStaticCity.maskRecommended,
    healthAdvisoryBn: activeLiveCity?.healthAdvisoryBn || fallbackStaticCity.healthAdvisoryBn,
    waterloggingRiskBn: activeLiveCity?.waterloggingRiskBn || "স্বাভাবিক (কোনো জলাবদ্ধতা নেই)",
  };

  const cityTabs: { cityId: string; nameBn: string }[] = (
    liveCities.length > 0
      ? liveCities.map((c) => ({ cityId: c.cityId, nameBn: c.nameBn }))
      : BANGLADESH_CITIES_AQI.map((c) => ({ cityId: c.cityId, nameBn: c.cityNameBn }))
  );

  const aqiGaugePct = Math.min(100, Math.max(4, Math.round((activeCity.aqiRaw / 350) * 100)));

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-20 font-sans">
      {/* Clean International Meteorological Header */}
      <header className="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
            </Link>

            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-sky-50/70 px-3 py-1 text-xs font-semibold text-sky-800 dark:border-sky-900/60 dark:bg-sky-950/40 dark:text-sky-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{displayTime}</span>
              <button
                type="button"
                onClick={fetchLiveWeatherAqi}
                title="আবহাওয়ার তথ্য রিফ্রেশ করুন"
                className={`ml-0.5 p-0.5 rounded-full hover:bg-sky-200/50 dark:hover:bg-sky-900 transition-transform cursor-pointer ${
                  isRefreshing ? "animate-spin" : ""
                }`}
              >
                <RefreshCw className="h-3 w-3 text-sky-700 dark:text-sky-300" />
              </button>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-indigo-600 text-white shadow-sm">
              <Wind className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-100">
                বাংলাদেশ বায়ুমান (AQI) ও আবহাওয়া
              </h1>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                ৮টি বিভাগীয় শহরের এয়ার কোয়ালিটি ইনডেক্স, তাপমাত্রা এবং ড্রেনেজ সতর্কতা।
              </p>
            </div>
          </div>

          {/* Dedicated Clean City Selector Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {cityTabs.map((city) => (
              <button
                key={city.cityId}
                onClick={() => setSelectedCityId(city.cityId)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  selectedCityId === city.cityId
                    ? "bg-sky-600 text-white shadow-xs"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                }`}
              >
                {city.nameBn}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {showingLastKnownData && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
            সর্বশেষ পাওয়া তথ্য দেখানো হচ্ছে — এটি এই মুহূর্তের লাইভ সেন্সর ডাটা নাও হতে পারে।
          </div>
        )}
        {/* HERO AQI GAUGE & METRICS CARD */}
        <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-8 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-zinc-100 dark:border-zinc-800 pb-6">
            <div className="space-y-2 flex-1">
              <span className="text-[11px] font-bold uppercase text-sky-600 dark:text-sky-400 tracking-wider">
                {activeCity.cityNameBn} • {showingLastKnownData ? "সর্বশেষ পাওয়া তথ্য" : "বায়ুমান"}
              </span>
              <div className="flex flex-wrap items-baseline gap-3">
                <h2 className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-zinc-100 font-mono">
                  AQI {activeCity.aqiScore}
                </h2>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${activeCity.aqiColorClass}`}
                >
                  {activeCity.aqiStatusBn}
                </span>
              </div>
              <p className="text-xs text-zinc-500 font-medium">
                PM2.5: <strong className="text-zinc-700 dark:text-zinc-300">{activeCity.pm25Concentration}</strong> • PM10:{" "}
                <strong className="text-zinc-700 dark:text-zinc-300">{activeCity.pm10Concentration}</strong>
              </p>

              {/* International AQI Scale Bar */}
              <div className="pt-2 max-w-md">
                <div className="relative h-2 w-full rounded-full bg-gradient-to-r from-emerald-500 via-amber-400 via-orange-500 to-rose-600">
                  <div
                    className="absolute top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-white border-2 border-zinc-900 dark:border-white shadow-sm transition-all duration-300"
                    style={{ left: `calc(${aqiGaugePct}% - 8px)` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-semibold text-zinc-400 mt-1.5">
                  <span>ভালো (0-50)</span>
                  <span>মাঝারি (100)</span>
                  <span>অস্বাস্থ্যকর (200)</span>
                  <span>ঝুঁকিপূর্ণ (300+)</span>
                </div>
              </div>
            </div>

            {/* Temperature Box */}
            <div className="flex items-center gap-4 bg-sky-50/70 dark:bg-sky-950/30 px-5 py-4 rounded-2xl border border-sky-200/60 dark:border-sky-900/50 self-start md:self-auto">
              <span className="text-4xl">{activeCity.conditionIcon}</span>
              <div>
                <span className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-zinc-100 font-mono">
                  {activeCity.temperatureCelsius}
                </span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400 block mt-0.5">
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
          <div className="rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 p-4 border border-indigo-200/80 dark:border-indigo-900/60 flex items-start gap-3 text-xs">
            <ShieldAlert className="h-5 w-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-indigo-950 dark:text-indigo-200 font-bold block mb-0.5">
                নাগরিক স্বাস্থ্য ও প্রতিরোধ পরামর্শ:
              </strong>
              <p className="text-indigo-900/85 dark:text-indigo-300/85 leading-relaxed">
                {activeCity.healthAdvisoryBn}
              </p>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* WATERLOGGING & DRAINAGE HOTSPOTS (জলাবদ্ধতা পয়েন্ট) */}
        {/* ============================================================== */}
        <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-8 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div>
              <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <CloudRain className="h-5 w-5 text-sky-600" />
                <span>বৃষ্টি ও ড্রেনেজ পয়েন্ট মনিটর (Waterlogging Alert)</span>
              </h3>
              <p className="text-xs text-zinc-500 mt-0.5">
                ভারী বর্ষণের সময় শহরের কোন কোন পয়েন্টে পানি জমে এবং বিকল্প বাইপাস রুট।
              </p>
            </div>
            <span className="text-xs text-emerald-700 dark:text-emerald-400 font-bold">
              ● {activeCity.waterloggingRiskBn}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {DHAKA_WATERLOGGING_HOTSPOTS.map((hotspot) => (
              <div
                key={hotspot.spotId}
                className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-800/50 space-y-2.5"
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
