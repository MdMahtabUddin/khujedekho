// app/bd-apis/page.tsx - Dedicated Bangladesh Live Open APIs & Civic Data Portal
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { BdLiveInfoPayload, CityWeatherData, CurrencyRate } from "@/lib/bdFreeApis";
import BdOpenDataHub from "@/components/BdOpenDataHub";
import {
  ArrowLeft,
  Clock,
  Sun,
  DollarSign,
  Calendar,
  PhoneCall,
  Fuel,
  RefreshCw,
  ExternalLink,
  Code2,
  CheckCircle2,
  Droplets,
  Wind,
  ShieldCheck,
  Zap,
} from "lucide-react";

export default function BdApisPage() {
  const { lang } = useLanguage();
  const [data, setData] = useState<BdLiveInfoPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState("dhaka");
  const [amount, setAmount] = useState<number>(100);
  const [selectedCurrency, setSelectedCurrency] = useState("USD");

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/bd-apis?type=all");
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data);
      }
    } catch (e) {
      console.warn("Failed to fetch live API data:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const activeWeather: CityWeatherData | undefined =
    data?.weather.find((w) => w.cityId === selectedCity) || data?.selectedCityWeather;

  const currentRate: CurrencyRate | undefined =
    data?.currencies.find((c) => c.currencyCode === selectedCurrency) || data?.currencies[0];

  const calculatedTaka = currentRate ? Math.round(amount * currentRate.rateInBdt) : 0;

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 dark:bg-zinc-950 font-sans">
      {/* Top Banner Header */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 mb-2 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
              </Link>
              <div className="flex items-center gap-2">
                <span className="flex h-3 w-3 rounded-full bg-emerald-500 animate-ping" />
                <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn"
                    ? "বাংলাদেশ উন্মুক্ত এপিআই ও লাইভ নাগরিক তথ্য হাব"
                    : "Bangladesh Open APIs & Live Civic Information Hub"}
                </h1>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                {lang === "bn"
                  ? "সম্পূর্ণ ফ্রি ও পাবলিক এপিআই ব্যবহারের মাধ্যমে রিয়েল-টাইম নামাজের ওয়াক্ত, ৮ বিভাগীয় আবহাওয়া ও বায়ুমান, টাকার রেট ও সরকারি ছুটির দিন।"
                  : "Powered by free & public APIs: Live prayer times, 8-division weather & AQI, exchange rates, and civic helplines."}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={fetchData}
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-bold text-zinc-700 shadow-xs hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
              >
                <RefreshCw className={`h-3.5 w-3.5 text-emerald-600 ${loading ? "animate-spin" : ""}`} />
                <span>{lang === "bn" ? "রিফ্রেশ করুন" : "Refresh"}</span>
              </button>
              <a
                href="#developer-api"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "ডেভেলপার এপিআই ডকস" : "Developer APIs"}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* NATIONAL OPEN DATA HUB: DGHS, AQI/BMD, FFWC, BBS ECONOMICS, GEO & BPPA TENDER */}
        <BdOpenDataHub />

        {/* SECTION 1: PRAYER TIMES */}
        <section className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-xs dark:border-emerald-950 dark:bg-zinc-900 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "১. ইসলামিক নামাজের সময়সূচি ও হিজরি ক্যালেন্ডার" : "1. Islamic Prayer Times & Hijri Calendar"}
                </h2>
                <span className="text-xs text-zinc-500 font-medium">
                  {lang === "bn" ? "উৎস: Aladhan Public API (করাচি/হানাফি মেথড)" : "Source: Aladhan Public API (Hanafi)"}
                </span>
              </div>
            </div>

            {data?.prayer && (
              <div className="text-right">
                <span className="text-xs font-black text-emerald-800 dark:text-emerald-300">
                  {data.prayer.hijriDate.day} {data.prayer.hijriDate.monthBn} {data.prayer.hijriDate.year} হিজরি
                </span>
                <span className="block text-[11px] text-zinc-500">
                  বর্তমান ওয়াক্ত: <strong>{data.prayer.currentWakhtBn}</strong> | পরবর্তী: <strong>{data.prayer.nextWakhtBn}</strong>
                </span>
              </div>
            )}
          </div>

          {data?.prayer && (
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {[
                { name: "ফজর (Fajr)", time: data.prayer.fajr, desc: "সেহরি শেষ" },
                { name: "সূর্যোদয় (Sunrise)", time: data.prayer.sunrise, desc: "মাকরূহ সময় শেষ" },
                { name: "জোহর (Dhuhr)", time: data.prayer.dhuhr, desc: "দুপুর" },
                { name: "আসর (Asr)", time: data.prayer.asr, desc: "বিকেল" },
                { name: "মাগরিব (Maghrib)", time: data.prayer.maghrib, desc: "ইফতারের সময়" },
                { name: "ইশা (Isha)", time: data.prayer.isha, desc: "তারাবিহ ও রাত" },
                { name: "তাহাজ্জুদ (Midnight)", time: data.prayer.midnight, desc: "গভীর রাত" },
              ].map((w, idx) => (
                <div key={idx} className="rounded-2xl border border-zinc-200/80 bg-zinc-50/50 p-4 text-center dark:border-zinc-800 dark:bg-zinc-850">
                  <span className="text-[10px] font-bold text-zinc-500 block">{w.desc}</span>
                  <h3 className="text-xs font-black text-zinc-900 dark:text-zinc-100 mt-1">{w.name}</h3>
                  <p className="text-lg font-black text-emerald-800 dark:text-emerald-400 mt-1 font-mono">{w.time}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* SECTION 2: 8 DIVISIONS WEATHER & AQI */}
        <section className="rounded-3xl border border-sky-200 bg-white p-6 shadow-xs dark:border-sky-950 dark:bg-zinc-900 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                <Sun className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "২. ৮ বিভাগীয় আবহাওয়া ও বায়ুমান সূচক (AQI)" : "2. 8 Divisions Weather & Air Quality (AQI)"}
                </h2>
                <span className="text-xs text-zinc-500 font-medium">
                  {lang === "bn" ? "উৎস: Open-Meteo Free Weather & Atmospheric Quality API" : "Source: Open-Meteo Public API"}
                </span>
              </div>
            </div>

            {/* City Selector Buttons */}
            {data && (
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                {data.weather.map((c) => (
                  <button
                    key={c.cityId}
                    onClick={() => setSelectedCity(c.cityId)}
                    className={`rounded-xl px-3 py-1 text-xs font-bold transition-all ${
                      selectedCity === c.cityId
                        ? "bg-sky-600 text-white shadow-xs"
                        : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                    }`}
                  >
                    {c.nameBn}
                  </button>
                ))}
              </div>
            )}
          </div>

          {activeWeather && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-5 dark:border-sky-900 dark:bg-sky-950/20 space-y-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-sky-800 dark:text-sky-300">
                  {activeWeather.nameBn} বিভাগ
                </span>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-4xl font-black text-zinc-900 dark:text-white font-mono">{activeWeather.temp}°C</h3>
                  <span className="text-xs text-zinc-500 font-bold">অনুভূত {activeWeather.feelsLike}°C</span>
                </div>
                <p className="text-xs font-bold text-sky-900 dark:text-sky-200">{activeWeather.conditionBn}</p>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-850 space-y-2">
                <div className="flex items-center gap-2 text-zinc-500 text-xs">
                  <Droplets className="h-4 w-4 text-blue-500" />
                  <span className="font-bold">বাতাসের আর্দ্রতা</span>
                </div>
                <p className="text-3xl font-black text-zinc-900 dark:text-white font-mono">{activeWeather.humidity}%</p>
                <p className="text-[10px] text-zinc-500">স্বাভাবিক সহনীয় মাত্রা</p>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-850 space-y-2">
                <div className="flex items-center gap-2 text-zinc-500 text-xs">
                  <Wind className="h-4 w-4 text-teal-500" />
                  <span className="font-bold">বাতাসের গতিবেগ</span>
                </div>
                <p className="text-3xl font-black text-zinc-900 dark:text-white font-mono">{activeWeather.windSpeed} km/h</p>
                <p className="text-[10px] text-zinc-500">মৃদু মন্দ বায়ুপ্রবাহ</p>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 dark:border-amber-900 dark:bg-amber-950/20 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    বায়ুমান (AQI)
                  </span>
                  <span className="text-[10px] font-mono bg-white dark:bg-zinc-800 px-2 py-0.5 rounded-full font-bold">
                    PM2.5: {activeWeather.pm25}
                  </span>
                </div>
                <p className="text-3xl font-black text-amber-900 dark:text-amber-200 font-mono">{activeWeather.aqi}</p>
                <div className={`text-xs font-bold rounded-lg p-1.5 text-center ${activeWeather.airQualityStatusColor}`}>
                  {activeWeather.airQualityStatusBn}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* SECTION 3: CURRENCY RATES & REMITTANCE */}
        <section className="rounded-3xl border border-amber-200 bg-white p-6 shadow-xs dark:border-amber-950 dark:bg-zinc-900 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                <DollarSign className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "৩. বৈদেশিক মুদ্রা ও রেমিট্যান্স রেট (টাকা/BDT)" : "3. Foreign Exchange Rates to BDT"}
                </h2>
                <span className="text-xs text-zinc-500 font-medium">
                  {lang === "bn" ? "উৎস: Open Exchange Rates / ER-API (রিয়েল-টাইম ইন্টারব্যাংক)" : "Source: Open Exchange Rates API"}
                </span>
              </div>
            </div>

            {/* Live Converter Mini Tool */}
            {data && (
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value) || 1)}
                  className="w-20 rounded-xl border border-zinc-300 bg-zinc-50 px-2.5 py-1 text-xs font-bold text-center dark:border-zinc-700 dark:bg-zinc-800"
                />
                <select
                  value={selectedCurrency}
                  onChange={(e) => setSelectedCurrency(e.target.value)}
                  className="rounded-xl border border-zinc-300 bg-zinc-50 px-2 py-1 text-xs font-bold dark:border-zinc-700 dark:bg-zinc-800"
                >
                  {data.currencies.map((c) => (
                    <option key={c.currencyCode} value={c.currencyCode}>
                      {c.currencyCode}
                    </option>
                  ))}
                </select>
                <span className="text-xs font-bold">=</span>
                <span className="rounded-xl bg-amber-100 px-3 py-1 text-xs font-black text-amber-900 dark:bg-amber-950 dark:text-amber-200 font-mono">
                  ৳ {calculatedTaka.toLocaleString("bn-BD")}
                </span>
              </div>
            )}
          </div>

          {data && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {data.currencies.map((c) => (
                <div key={c.currencyCode} className="rounded-2xl border border-zinc-200/80 bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-850">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{c.flag}</span>
                    <span className="text-[10px] font-black text-emerald-700 bg-emerald-100 dark:bg-emerald-950 dark:text-emerald-300 px-1.5 py-0.5 rounded-sm">
                      {c.currencyCode}
                    </span>
                  </div>
                  <h3 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 mt-2">{c.nameBn}</h3>
                  <p className="text-lg font-black text-zinc-900 dark:text-white mt-1 font-mono">৳ {c.rateInBdt.toFixed(2)}</p>
                  <span className="text-[10px] text-zinc-500 block">১ {c.currencyCode} = {c.rateInBdt} টাকা</span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* SECTION 4: PUBLIC HOLIDAYS & EMERGENCY HELPLINES */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Holidays */}
          <section className="rounded-3xl border border-indigo-200 bg-white p-6 shadow-xs dark:border-indigo-950 dark:bg-zinc-900 space-y-4">
            <div className="flex items-center gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "৪. সরকারি ছুটি ও বন্ধের নোটিশ" : "4. Official Public Holidays"}
                </h2>
                <span className="text-xs text-zinc-500 font-medium">
                  উৎস: জনপ্রশাসন মন্ত্রণালয় ও Nager.Date API
                </span>
              </div>
            </div>

            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {data?.holidays.map((h, i) => (
                <div key={i} className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-3.5 dark:border-zinc-800 dark:bg-zinc-850 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xs font-black text-zinc-900 dark:text-zinc-100">{h.nameBn}</h3>
                    <p className="text-[11px] font-mono text-zinc-500">{h.date}</p>
                    <p className="text-[10px] text-zinc-500 mt-0.5">{h.affectedServices}</p>
                  </div>
                  {h.daysRemaining !== undefined && h.isUpcoming && (
                    <span className="rounded-full bg-indigo-600 text-white text-[10px] font-black px-2.5 py-0.5 whitespace-nowrap">
                      {h.daysRemaining === 0 ? "আজকে ছুটি" : `${h.daysRemaining} দিন বাকি`}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Emergency Helplines */}
          <section className="rounded-3xl border border-rose-200 bg-white p-6 shadow-xs dark:border-rose-950 dark:bg-zinc-900 space-y-4">
            <div className="flex items-center gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                <PhoneCall className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "৫. জাতীয় জরুরি হেল্পলাইন ডিরেক্টরি" : "5. National Emergency Helplines"}
                </h2>
                <span className="text-xs text-zinc-500 font-medium">
                  ২৪/৭ টোল-ফ্রি ও সরাসরি ডায়াল সুবিধা
                </span>
              </div>
            </div>

            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {data?.helplines.map((item, i) => (
                <div key={i} className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-3.5 dark:border-zinc-800 dark:bg-zinc-850 flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-black text-rose-600 font-mono">{item.number}</span>
                      {item.isTollFree && (
                        <span className="text-[9px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-1.5 py-0.2 rounded-sm font-bold">
                          ফ্রি
                        </span>
                      )}
                    </div>
                    <h3 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{item.titleBn}</h3>
                    <p className="text-[10px] text-zinc-500">{item.availableHours}</p>
                  </div>
                  <a
                    href={`tel:${item.number}`}
                    className="rounded-full bg-rose-600 px-3 py-1 text-xs font-bold text-white hover:bg-rose-700 shadow-xs whitespace-nowrap"
                  >
                    কল করুন
                  </a>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* SECTION 6: DEVELOPER FREE API DOCUMENTATION */}
        <section id="developer-api" className="rounded-3xl border border-zinc-300 bg-zinc-900 text-white p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <Code2 className="h-5 w-5 text-emerald-400" />
                <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-400">
                  ওপেন এপিআই এন্ডপয়েন্ট ও ডকুমেন্টেশন
                </span>
              </div>
              <h2 className="text-xl font-black text-white mt-1">
                ডেভেলপারদের জন্য ফ্রি REST API
              </h2>
              <p className="text-xs text-zinc-400">
                আমাদের প্ল্যাটফর্মের যেকোনো ডেটা আপনিও আপনার অ্যাপ বা প্রজেক্টে সম্পূর্ণ ফ্রিতে ব্যবহার করতে পারেন। কোনো API Key লাগবে না।
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 space-y-2">
              <span className="text-emerald-400 font-bold">GET /api/bd-apis?type=all</span>
              <p className="text-zinc-400 font-sans text-xs">
                এক কলে নামাজের সময়, ৮ বিভাগীয় আবহাওয়া, টাকা রেট, ছুটি ও হেল্পলাইন একসাথে পেতে।
              </p>
            </div>
            <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 space-y-2">
              <span className="text-sky-400 font-bold">GET /api/bd-apis?type=weather&city=dhaka</span>
              <p className="text-zinc-400 font-sans text-xs">
                নির্দিষ্ট বিভাগের রিয়েল-টাইম তাপমাত্রা, আর্দ্রতা ও বায়ুমান (AQI) পেতে।
              </p>
            </div>
            <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 space-y-2">
              <span className="text-amber-400 font-bold">GET /api/bd-apis?type=forex</span>
              <p className="text-zinc-400 font-sans text-xs">
                ডলার, রিয়াল, দিনার, ইউরো ও রিঙ্গিতের লাইভ টাকা (BDT) বিনিময় হার পেতে।
              </p>
            </div>
            <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 space-y-2">
              <span className="text-indigo-400 font-bold">GET /api/bd-apis?type=prayer</span>
              <p className="text-zinc-400 font-sans text-xs">
                আজকের ফজর, জোহর, আসর, মাগরিব, ইশা ও হিজরি তারিখ পেতে।
              </p>
            </div>
            <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 space-y-2 md:col-span-2">
              <span className="text-cyan-400 font-bold">GET /api/bd-open-data?division=dhaka</span>
              <p className="text-zinc-400 font-sans text-xs">
                লাইভ AQI, BMD, FFWC নদ-নদী প্রবাহ, BBS/World Bank অর্থনৈতিক সূচক, জেলা/উপজেলা এবং BPPA সরকারি টেন্ডার স্ট্যাটাস পেতে।
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-zinc-950 p-4 border border-zinc-800 text-xs">
            <span className="text-zinc-500 block mb-1 font-mono">// JavaScript / Fetch Example</span>
            <pre className="text-emerald-400 font-mono overflow-x-auto">
{`const response = await fetch("http://localhost:3000/api/bd-apis?type=all");
const { data } = await response.json();
console.log("আজকের ফজর:", data.prayer.fajr);
console.log("ঢাকার তাপমাত্রা:", data.selectedCityWeather.temp + "°C");
console.log("১ ডলারের দাম:", data.currencies[0].rateInBdt + " টাকা");`}
            </pre>
          </div>
        </section>
      </main>
    </div>
  );
}
