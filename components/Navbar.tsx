// components/Navbar.tsx - Modern Civic Navigation Bar with Glassmorphic UI & 1st Civic Super-App Identity
"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "./LanguageContext";
import { useAuth } from "./AuthContext";
import { useSectionSettings } from "./SectionSettingsContext";
import { SectionSettings } from "@/lib/sectionSettingsTypes";
import { useCivicTheme } from "./CivicThemeContext";
import { useThemeAndLayout } from "./ThemeAndLayoutContext";
import { Logo } from "./Logo";
import { cachedFetchJson, ONE_HOUR_MS } from "@/lib/cachedFetch";
import { showMaintenanceWarning } from "./MaintenanceWarningModal";
import {
  Search,
  Bookmark,
  PlusCircle,
  ShieldCheck,
  Store,
  User,
  LogOut,
  Globe,
  MapPin,
  Menu,
  X,
  Plane,
  Sparkles,
  Train,
  ShoppingCart,
  Droplet,
  Bus,
  Siren,
  Ship,
  FileText,
  Hospital,
  Coins,
  ChevronDown,
  Compass,
  Zap,
  Wind,
  Truck,
  HeartPulse,
  Moon,
  Sun,
  Sliders,
  ArrowRight,
  ShieldAlert,
  Briefcase,
  GraduationCap,
  Syringe,
  Receipt,
  TrendingUp,
  Award,
  Calculator,
  Palmtree,
  Home,
  Fuel,
  CalendarDays,
  Car,
  Mail,
  Trophy,
  Newspaper,
} from "lucide-react";

export function Navbar() {
  const { theme } = useCivicTheme();
  const { lang, toggleLang, t } = useLanguage();
  const { resolvedTheme, toggleTheme, setIsLayoutModalOpen } = useThemeAndLayout();
  const { user, logout } = useAuth();
  const { settings, isSectionEnabled } = useSectionSettings();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [civicMenuOpen, setCivicMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 2-Phase Dynamic Telemetry Cycling (Weather ⇄ Prayer Time) with exact same peaceful cross-dissolve animation as Hero
  const [telemetrySlide, setTelemetrySlide] = useState<0 | 1>(0);
  const [telemetryData, setTelemetryData] = useState<{
    weather: {
      locationBn: string;
      locationEn: string;
      tempBn: string;
      tempEn: string;
      conditionBn: string;
      conditionEn: string;
      icon: string;
    };
    prayer: {
      locationBn: string;
      locationEn: string;
      nextPrayerNameBn: string;
      nextPrayerNameEn: string;
      nextPrayerTimeBn: string;
      nextPrayerTimeEn: string;
    };
  }>({
    weather: {
      locationBn: "ঢাকা",
      locationEn: "Dhaka",
      tempBn: "২৮°C",
      tempEn: "28°C",
      conditionBn: "পরিষ্কার আকাশ",
      conditionEn: "Clear Sky",
      icon: "🌤️",
    },
    prayer: {
      locationBn: "ঢাকা",
      locationEn: "Dhaka",
      nextPrayerNameBn: "মাগরিব",
      nextPrayerNameEn: "Maghrib",
      nextPrayerTimeBn: "৫:৩০ PM",
      nextPrayerTimeEn: "5:30 PM",
    },
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTelemetrySlide((p) => (p === 0 ? 1 : 0));
    }, 10000); // 10 seconds peaceful interval
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const syncTelemetry = () => {
      cachedFetchJson<any>("/api/live-header-telemetry", ONE_HOUR_MS)
        .then((data) => {
          if (data?.weather && data?.prayer) {
            setTelemetryData(data);
          }
        })
        .catch(() => {});
    };
    syncTelemetry();
    const interval = setInterval(syncTelemetry, ONE_HOUR_MS);
    return () => {
      clearInterval(interval);
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  // Safe Navigation Click with Empathetic Maintenance Warning Interceptor
  const handleNavClick = (
    e: React.MouseEvent,
    titleBn: string,
    settingKey?: keyof SectionSettings
  ) => {
    if (settingKey && !isSectionEnabled(settingKey)) {
      e.preventDefault();
      setCivicMenuOpen(false);
      setMobileMenuOpen(false);
      showMaintenanceWarning(
        titleBn,
        "সার্ভার ডাটাবেজ ও এপিআই আধুনিকায়নের কাজ চলছে। সাময়িক এই অসুবিধার জন্য আমরা আন্তরিকভাবে দুঃখ প্রকাশ করছি।"
      );
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setCivicMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200/80 bg-white/95 backdrop-blur-xl shadow-xs dark:border-zinc-800/80 dark:bg-zinc-950/95 overflow-visible transition-all">
      {settings?.announcementActive && (
        <div className="bg-gradient-to-r from-rose-700 via-amber-600 to-rose-700 text-white px-4 py-2 text-xs font-bold shadow-inner">
          <div className="mx-auto max-w-7xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 truncate">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
              <span className="truncate">{settings.announcementText || "জরুরি নোটিশ"}</span>
            </div>
            {settings.announcementLink && (
              <Link href={settings.announcementLink} className="underline font-black shrink-0 hover:text-amber-200">
                {lang === "bn" ? "বিস্তারিত দেখুন →" : "Learn More →"}
              </Link>
            )}
          </div>
        </div>
      )}
      {/* Top micro neon beam accent */}
      <div className={`h-[2px] w-full bg-gradient-to-r ${theme.beamGradient} transition-all duration-1000`} />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8 gap-3">
        {/* Left: Brand Logo + Inline Weather & Prayer Telemetry Pill */}
        <div className="flex items-center gap-3 min-w-0 shrink-0">
          <Logo size="md" />

          {/* Inline Weather & Prayer Telemetry Micro-Pill (Desktop XL+) */}
          {isSectionEnabled("weatherPrayerTicker") && (
          <Link
            href="/weather-aqi"
            className="hidden xl:inline-flex group relative items-center gap-1.5 rounded-full bg-zinc-100/80 hover:bg-emerald-50/80 dark:bg-zinc-800/70 dark:hover:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700/70 px-2.5 py-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-300 transition-all cursor-pointer select-none overflow-hidden max-w-[230px]"
            title={lang === "bn" ? "লাইভ আবহাওয়া ও নামাজের সময়সূচি দেখুন" : "View Live Weather & Prayer Schedule"}
          >
            {/* Live Indicator Soft Peaceful Pulse */}
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span
                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 transition-colors duration-700 ${
                  telemetrySlide === 0 ? "bg-emerald-400" : "bg-amber-400"
                }`}
              />
              <span
                className={`relative inline-flex rounded-full h-1.5 w-1.5 transition-colors duration-700 ${
                  telemetrySlide === 0 ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
            </span>

            {/* 2-Phase Peaceful Eased Cross-Fade Animation (10-Second Gentle Rhythm) */}
            <span className="relative grid flex-1 min-w-0">
              {/* Phase 0: Weather */}
              <span
                className={`col-start-1 row-start-1 flex items-center gap-1 transition-all duration-700 ease-out ${
                  telemetrySlide === 0
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-1 pointer-events-none"
                }`}
                aria-hidden={telemetrySlide !== 0}
              >
                <span className="flex items-center gap-0.5 text-emerald-700 dark:text-emerald-400 font-bold shrink-0">
                  <MapPin className="h-2.5 w-2.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{lang === "bn" ? telemetryData.weather.locationBn : telemetryData.weather.locationEn}</span>
                </span>
                <span className="text-zinc-300 dark:text-zinc-700 text-[8px]">•</span>
                <span className="shrink-0 text-[11px]">{telemetryData.weather.icon}</span>
                <span className="font-mono font-bold text-zinc-800 dark:text-zinc-100 shrink-0">
                  {lang === "bn" ? telemetryData.weather.tempBn : telemetryData.weather.tempEn}
                </span>
                <span className="text-zinc-500 dark:text-zinc-400 truncate text-[8.5px] sm:text-[9px] hidden xs:inline">
                  {lang === "bn" ? telemetryData.weather.conditionBn : telemetryData.weather.conditionEn}
                </span>
              </span>

              {/* Phase 1: Prayer Time */}
              <span
                className={`col-start-1 row-start-1 flex items-center gap-1 transition-all duration-700 ease-out ${
                  telemetrySlide === 1
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 translate-y-1 pointer-events-none"
                }`}
                aria-hidden={telemetrySlide !== 1}
              >
                <span className="flex items-center gap-0.5 text-emerald-700 dark:text-emerald-400 font-bold shrink-0">
                  <MapPin className="h-2.5 w-2.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{lang === "bn" ? telemetryData.prayer.locationBn : telemetryData.prayer.locationEn}</span>
                </span>
                <span className="text-zinc-300 dark:text-zinc-700 text-[8px]">•</span>
                <span className="shrink-0 text-[10px]">🕌</span>
                <span className="font-bold text-amber-600 dark:text-amber-400 shrink-0">
                  {lang === "bn"
                    ? `${telemetryData.prayer.nextPrayerNameBn}`
                    : `${telemetryData.prayer.nextPrayerNameEn}`}
                </span>
                <span className="font-mono font-bold text-zinc-800 dark:text-zinc-100 shrink-0 text-[8.5px] sm:text-[9px]">
                  {lang === "bn" ? telemetryData.prayer.nextPrayerTimeBn : telemetryData.prayer.nextPrayerTimeEn}
                </span>
              </span>
            </span>
          </Link>
          )}
        </div>

        {/* Right side navigation items: Civic Hub -> Emergency -> Lang/Auth */}
        <div className="flex items-center gap-2 sm:gap-3 lg:gap-3.5 shrink-0">
          {/* 1. Civic Hub (নাগরিক সেবা - ২৪+) Mega Dropdown */}
          <div className="relative shrink-0" ref={dropdownRef}>
            <button
              onClick={() => setCivicMenuOpen(!civicMenuOpen)}
              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100/90 hover:bg-zinc-200/80 dark:bg-zinc-800/80 dark:hover:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700/70 text-zinc-800 dark:text-zinc-100 px-3 sm:px-3.5 h-8 text-xs font-bold transition-all active:scale-95 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Compass className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>{lang === "bn" ? "নাগরিক সেবা" : "Civic Hub"}</span>
              <span className="hidden sm:inline-block px-1.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-[9px] font-bold text-emerald-700 dark:text-emerald-300">
                {lang === "bn" ? "২৪+" : "24+"}
              </span>
              <ChevronDown className={`h-3 w-3 text-zinc-500 transition-transform duration-200 ${civicMenuOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Mega Menu Dropdown (Structured 4-Column Layout — All Services & Calculators Visible) */}
            {civicMenuOpen && (
              <>
                {/* Backdrop Overlay for Focus & Click Outside */}
                <div
                  className="fixed inset-0 z-40 bg-black/30 dark:bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-150"
                  onClick={() => setCivicMenuOpen(false)}
                />

                {/* Perfectly Centered, Solid Opaque Mega Menu Dropdown */}
                <div className="fixed left-1/2 -translate-x-1/2 top-14 sm:top-16 w-[min(1080px,calc(100vw-24px))] max-h-[calc(100vh-76px)] overflow-y-auto rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-2xl z-50 space-y-4 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                        <Sparkles className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-xs sm:text-sm font-black text-zinc-900 dark:text-zinc-100 leading-snug">
                          {lang === "bn"
                            ? "বাংলাদেশ ট্রানজিট, জরুরি সেবা, ইউটিলিটি ও নাগরিক ডিরেক্টরি"
                            : "Bangladesh Transit, Emergency, Utilities & Civic Directory"}
                        </h3>
                        <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                          {lang === "bn"
                            ? "২৪+ নাগরিক ই-সেবা, লাইভ ট্র্যাকার ও ক্যালকুলেটর এক প্ল্যাটফর্মে"
                            : "24+ civic services, live trackers & calculators in one place"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[10px] text-emerald-700 dark:text-emerald-300 font-bold bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800 hidden sm:inline-block">
                        {lang === "bn" ? "সব সেবা ও ক্যালকুলেটর লাইভ" : "All Services Live"}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCivicMenuOpen(false)}
                        className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                        title={lang === "bn" ? "বন্ধ করুন" : "Close"}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 text-xs">
                  {/* Column 1: যাতায়াত ও ট্রানজিট */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-black uppercase text-sky-700 dark:text-sky-400 tracking-wider flex items-center gap-1">
                      <Bus className="h-3.5 w-3.5 text-sky-600" />
                      <span>{lang === "bn" ? "যাতায়াত ও ট্রানজিট" : "Transit & Travel"}</span>
                    </div>
                    <ul className="space-y-1">
                      <li>
                        <Link
                          href="/metro"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Train className="h-4 w-4 text-teal-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "মেট্রোরেল MRT-6" : "Metro Rail MRT-6"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "১৬ স্টেশন, ভাড়া ও সময়" : "16 Stations, Fares & Times"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/buses"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Bus className="h-4 w-4 text-blue-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "বাস ও রুট হাব" : "Buses & Route Hub"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "সিটি, দূরপাল্লা ও লাইভ টোল" : "City & Highway Buses, Tolls"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/trains"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Train className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "রেলওয়ে ট্রেন ট্র্যাকার" : "Railway Live Trains"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "টিকিট শিডিউল ও স্টপেজ" : "Tickets, Schedule & Stoppages"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/flights"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Plane className="h-4 w-4 text-sky-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "বিমানবন্দর ও ফ্লাইট" : "Flights & Airports"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "লাইভ FIDS ও ১৪ বিমানবন্দর" : "Live FIDS & 14 Airports"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/launches"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Ship className="h-4 w-4 text-cyan-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "সদরঘাট লঞ্চ ও কেবিন" : "Launches & Cabins"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "নৌপথ লঞ্চ ও ফেরিঘাট কিউ" : "Nautical Tracker & Ferries"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/buses?tab=tolls"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Coins className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "সেতু ও এক্সপ্রেসওয়ে টোল" : "Bridge & Tolls Hub"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "পদ্মা সেতু, এলিভেটেড ও টানেল" : "Padma Bridge, Elevated & Tunnel"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/fuel-cng"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Fuel className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "জ্বালানি তেল ও সিএনজি" : "Fuel & CNG Tracker"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "অফিশিয়াল রেট ও সিএনজি রেশনিং" : "Official Rates & CNG Rationing"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/brta-guide"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Car className="h-4 w-4 text-blue-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "বিআরটিএ ও ড্রাইভিং লাইসেন্স" : "BRTA & Driving License"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "লার্নার, স্মার্ট কার্ড ও ট্রাফিক সাইন" : "Learner, Smart Card & Signs"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/tourist-places"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 bg-teal-50/80 dark:bg-teal-950/40 hover:bg-teal-100 dark:hover:bg-teal-950/70 border border-teal-200/80 dark:border-teal-800/60 text-zinc-800 dark:text-zinc-200 transition-colors"
                        >
                          <Compass className="h-4 w-4 text-teal-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-black block text-teal-900 dark:text-teal-200">{lang === "bn" ? "ভ্রমণ, দর্শনীয় স্থান ও অবসর" : "Tourist & Leisure Places"}</span>
                            <span className="text-[10px] text-teal-700 dark:text-teal-400">{lang === "bn" ? "৮ বিভাগ ও জেলাভিত্তিক ঘোরার জায়গা" : "All 8 Divisions & Local Hangouts"}</span>
                          </div>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Column 2: জরুরি ও স্বাস্থ্য */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-black uppercase text-rose-700 dark:text-rose-400 tracking-wider flex items-center gap-1">
                      <Hospital className="h-3.5 w-3.5 text-rose-600" />
                      <span>{lang === "bn" ? "জরুরি ও স্বাস্থ্যসেবা" : "Emergency & Health"}</span>
                    </div>
                    <ul className="space-y-1">
                      <li>
                        <Link
                          href="/hospitals"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-rose-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-rose-700 transition-colors"
                        >
                          <Hospital className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "সরকারি হাসপাতাল" : "Govt Hospitals"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "বিশেষায়িত ওপিডি ও টিকিট" : "Specialized OPD & Fares"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/blood"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-rose-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-rose-700 transition-colors"
                        >
                          <HeartPulse className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "রক্তদাতা ও আইসিইউ" : "Blood Donors & ICU"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "ভেরিফাইড ডোনার ও বেড" : "Verified Donors & Beds"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        {isSectionEnabled("menuEmergency") && (
            <Link
                          href="/ambulance"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-rose-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-rose-700 transition-colors"
                        >
                          <Siren className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "জরুরি অ্যাম্বুলেন্স" : "Emergency Ambulance"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "২৪/৭ জেলাভিত্তিক হটলাইন" : "24/7 District Hotline"}</span>
                          </div>
                        </Link>
          )}
                      </li>
                      <li>
                        <Link
                          href="/police-services"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-blue-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-blue-700 transition-colors"
                        >
                          <ShieldAlert className="h-4 w-4 text-blue-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "অনলাইন জিডি ও পুলিশ সেবা" : "Online GD & Police"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "জিডি, মামলা ও ভেরিফিকেশন" : "GD, FIR & Police Clearance"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gov-services-citizen_fees"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-emerald-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 transition-colors"
                        >
                          <FileText className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "পাসপোর্ট, এনআইডি ও ফি" : "Passport, NID & Fees"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "ই-পাসপোর্ট, এনআইডি ও জন্ম নিবন্ধন" : "Passport, NID & Birth Reg"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gov-services-health_vaccine"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-rose-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-rose-700 transition-colors"
                        >
                          <Syringe className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "ইপিআই টিকাদান ও স্বাস্থ্য" : "EPI Vaccines & Health"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "শিশু টিকা শিডিউল ও এইচপিভি কার্ড" : "Vaccination Schedule & HPV"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/weather-aqi"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Wind className="h-4 w-4 text-sky-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "আবহাওয়া, রাডার ও বায়ুমান" : "Weather, Radar & AQI"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "৬৪ জেলার তাপমাত্রা ও সতর্কবার্তা" : "64 Districts Weather & AQI"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/bppa-tenders"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-violet-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-violet-700 transition-colors"
                        >
                          <FileText className="h-4 w-4 text-violet-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "সরকারি টেন্ডার (BPPA / e-GP)" : "Govt Tenders (BPPA / e-GP)"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "লাইভ দরপত্র, গেজেট ও বিজ্ঞপ্তি" : "Live Circulars & e-GP Tenders"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/tourist-places"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-teal-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-teal-700 transition-colors"
                        >
                          <Palmtree className="h-4 w-4 text-teal-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "দর্শনীয় স্থান ও পর্যটন গাইড" : "Tourist Places Guide"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "ভ্রমণ রুট, রিসোর্ট ও বাজেট" : "Travel Routes & Budget"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/tourist-places"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 bg-teal-50/80 dark:bg-teal-950/40 hover:bg-teal-100 dark:hover:bg-teal-950/70 border border-teal-200/80 dark:border-teal-800/60 text-zinc-800 dark:text-zinc-200 transition-colors"
                        >
                          <Compass className="h-4 w-4 text-teal-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-black block text-teal-900 dark:text-teal-200">{lang === "bn" ? "ভ্রমণ, দর্শনীয় স্থান ও অবসর" : "Tourist & Leisure Places"}</span>
                            <span className="text-[10px] text-teal-700 dark:text-teal-400">{lang === "bn" ? "৮ বিভাগ ও জেলাভিত্তিক ঘোরার জায়গা" : "All 8 Divisions & Local Hangouts"}</span>
                          </div>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Column 3: নাগরিক ইউটিলিটি ও বাজার */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-black uppercase text-amber-700 dark:text-amber-400 tracking-wider flex items-center gap-1">
                      <Zap className="h-3.5 w-3.5 text-amber-600" />
                      <span>{lang === "bn" ? "ইউটিলিটি ও বাজার দর" : "Utilities & Market"}</span>
                    </div>
                    <ul className="space-y-1">
                      <li>
                        <Link
                          href="/bajaar"
                          onClick={(e) => {
                            if (!isSectionEnabled("menuBajaar")) {
                              handleNavClick(e, "কাঁচাবাজারের দরদাম", "menuBajaar");
                            } else {
                              setCivicMenuOpen(false);
                            }
                          }}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
                        >
                          <ShoppingCart className="h-4 w-4 text-teal-600 mt-0.5 shrink-0" />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "কাঁচাবাজারের দরদাম" : "Kitchen Market Prices"}</span>
                              {!isSectionEnabled("menuBajaar") && (
                                <span className="text-[9px] font-black px-1 py-0.2 bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 rounded border border-amber-300">আপগ্রেড</span>
                              )}
                            </div>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "টিসিবি ও পাইকারি বাজার দর" : "Wholesale & Daily Rates"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/market-holidays"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-indigo-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-indigo-700 transition-colors"
                        >
                          <Store className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "আজ কোন মার্কেট বন্ধ?" : "Which Market is Closed?"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "সাপ্তাহিক ছুটির দিনক্ষণ" : "Weekly Off-day Schedule"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/tcb-trucks"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-emerald-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 transition-colors"
                        >
                          <Truck className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "টিসিবি ট্রাক সেল" : "TCB Truck Sales"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "সাশ্রয়ী নিত্যপণ্য স্পট" : "Subsidized Food Trucks"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/electricity"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-amber-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-amber-700 transition-colors"
                        >
                          <Zap className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "বিদ্যুৎ ও লোডশেডিং" : "Electricity & Outages"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "ডেসকো ও ডিপিডিসি ৩-ইন-১" : "DESCO & DPDC 3-in-1 Radar"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gas-water"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-sky-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-700 transition-colors"
                        >
                          <Droplet className="h-4 w-4 text-sky-500 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "গ্যাস ও ওয়াসা পানি" : "Gas & WASA Water"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "তিতাস প্রেশার ও বাউজার" : "Titas Pressure & Bowzer"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/house-rent"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-emerald-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 transition-colors"
                        >
                          <Home className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "বাসা ভাড়া ও মেস নির্দেশিকা" : "House Rent & Flats"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "১০ এলাকার ভাড়া, মেস ও খরচ" : "Dhaka Flat & Bachelor Mess"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/post-codes"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-amber-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-amber-700 transition-colors"
                        >
                          <Mail className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "বাংলাদেশ পোস্ট কোড ডিরেক্টরি" : "Postal Codes Hub"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "৬৪ জেলা ও সকল প্রধান ডাকঘর" : "64 Districts Postal Codes"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/holidays"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-amber-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-amber-700 transition-colors"
                        >
                          <CalendarDays className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "সরকারি ছুটির ক্যালেন্ডার" : "Govt Holidays Calendar"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "বাৎসরিক ছুটি ও ব্যাংক হলিডে" : "Annual & Bank Holidays"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/tourist-places"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 bg-teal-50/80 dark:bg-teal-950/40 hover:bg-teal-100 dark:hover:bg-teal-950/70 border border-teal-200/80 dark:border-teal-800/60 text-zinc-800 dark:text-zinc-200 transition-colors"
                        >
                          <Compass className="h-4 w-4 text-teal-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-black block text-teal-900 dark:text-teal-200">{lang === "bn" ? "ভ্রমণ, দর্শনীয় স্থান ও অবসর" : "Tourist & Leisure Places"}</span>
                            <span className="text-[10px] text-teal-700 dark:text-teal-400">{lang === "bn" ? "৮ বিভাগ ও জেলাভিত্তিক ঘোরার জায়গা" : "All 8 Divisions & Local Hangouts"}</span>
                          </div>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Column 4: স্বর্ণের দর, রেমিট্যান্স, জমির হিসাব ও ক্যারিয়ার (NEW) */}
                  <div className="space-y-2 bg-emerald-50/40 dark:bg-emerald-950/20 p-2.5 rounded-2xl border border-emerald-200/70 dark:border-emerald-900/40">
                    <div className="text-[11px] font-black uppercase text-emerald-700 dark:text-emerald-400 tracking-wider flex items-center gap-1">
                      <Calculator className="h-3.5 w-3.5 text-emerald-600" />
                      <span>{lang === "bn" ? "স্বর্ণ, রেমিট্যান্স, জমি ও ক্যারিয়ার" : "Gold, Forex, Land & Career"}</span>
                    </div>
                    <ul className="space-y-1">
                      <li>
                        <Link
                          href="/gold"
                          onClick={(e) => {
                            if (!isSectionEnabled("menuGold")) {
                              handleNavClick(e, "আজকের স্বর্ণের দাম (BAJUS)", "menuGold");
                            } else {
                              setCivicMenuOpen(false);
                            }
                          }}
                          className="flex items-start gap-2 rounded-xl p-1.5 bg-amber-50/80 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-950/70 border border-amber-200/80 dark:border-amber-800/60 text-zinc-800 dark:text-zinc-200 transition-colors"
                        >
                          <Coins className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-black block text-amber-900 dark:text-amber-200">{lang === "bn" ? "🥇 আজকের স্বর্ণের দাম (BAJUS)" : "🥇 BAJUS Gold Rate Today"}</span>
                              {!isSectionEnabled("menuGold") && (
                                <span className="text-[9px] font-black px-1.5 py-0.2 bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200 rounded border border-amber-400">আপগ্রেড</span>
                              )}
                            </div>
                            <span className="text-[10px] text-amber-700 dark:text-amber-400">{lang === "bn" ? "২২, ২১, ১৮ ক্যারেট ও ভরি ক্যালকুলেটর" : "22K, 21K, 18K & Bhori Calculator"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/forex"
                          onClick={(e) => {
                            if (!isSectionEnabled("menuForex")) {
                              handleNavClick(e, "প্রবাসী রেমিট্যান্স ও মুদ্রা দর", "menuForex");
                            } else {
                              setCivicMenuOpen(false);
                            }
                          }}
                          className="flex items-start gap-2 rounded-xl p-1.5 bg-emerald-50/80 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-950/70 border border-emerald-200/80 dark:border-emerald-800/60 text-zinc-800 dark:text-zinc-200 transition-colors"
                        >
                          <Coins className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-black block text-emerald-900 dark:text-emerald-200">{lang === "bn" ? "💵 প্রবাসী রেমিট্যান্স ও মুদ্রা দর" : "💵 Forex & Remittance Rates"}</span>
                              {!isSectionEnabled("menuForex") && (
                                <span className="text-[9px] font-black px-1.5 py-0.2 bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200 rounded border border-amber-400">আপগ্রেড</span>
                              )}
                            </div>
                            <span className="text-[10px] text-emerald-700 dark:text-emerald-400">{lang === "bn" ? "+২.৫% প্রণোদনা ও কারেন্সি কনভার্টার" : "+2.5% Incentive & Currency Converter"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gov-services-smart_tools?tool=land"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 bg-emerald-50/80 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-950/70 border border-emerald-200/80 dark:border-emerald-800/60 text-zinc-800 dark:text-zinc-200 transition-colors"
                        >
                          <Calculator className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-black block text-emerald-900 dark:text-emerald-200">{lang === "bn" ? "📐 জমির হিসাব ও মাপ কনভার্টার" : "📐 Land Area Calculator"}</span>
                            <span className="text-[10px] text-emerald-700 dark:text-emerald-400">{lang === "bn" ? "শতক, কাঠা, বিঘা, কানি ও বর্গফুট" : "Decimal, Katha, Bigha & Sqft"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gov-services-smart_tools?tool=electricity"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-white dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
                        >
                          <Receipt className="h-4 w-4 text-teal-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "বিদ্যুৎ বিল ও যাকাত ক্যালকুলেটর" : "Electricity Bill & Zakat"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "বিইআরসি স্ল্যাব ও নিসাব হিসাব" : "BERC Slab & Nisab Calculator"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gov-services-prizebond"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-white dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
                        >
                          <Award className="h-4 w-4 text-purple-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "প্রাইজবন্ড ড্র ফলাফল চেকার" : "Prize Bond Result Checker"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "১১৭তম ড্র ও এক ক্লিকে নম্বর যাচাই" : "117th Draw & Match Checker"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gov-services-share_market"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-white dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
                        >
                          <TrendingUp className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "ডিএসই শেয়ার বাজার লাইভ" : "DSE Share Market Live"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "DSEX সূচক ও টপ গেইনার" : "DSEX Index & Top Gainers"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gov-services-jobs"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-white dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
                        >
                          <Briefcase className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "সরকারি চাকরি ও ডেডলাইন" : "Govt Jobs & Deadlines"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "বিসিএস, ব্যাংক ও টেলিটক সার্কুলার" : "BCS, Bank & Teletalk Jobs"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/gov-services-education"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 hover:bg-white dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
                        >
                          <GraduationCap className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-bold block text-zinc-900 dark:text-zinc-100">{lang === "bn" ? "শিক্ষা বোর্ড রেজাল্ট ও ভর্তি" : "Education Board & Admission"}</span>
                            <span className="text-[10px] text-zinc-500">{lang === "bn" ? "এসএসসি, এইচএসসি ও বিশ্ববিদ্যালয়" : "SSC, HSC & University Notice"}</span>
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/tourist-places"
                          onClick={() => setCivicMenuOpen(false)}
                          className="flex items-start gap-2 rounded-xl p-1.5 bg-teal-50/80 dark:bg-teal-950/40 hover:bg-teal-100 dark:hover:bg-teal-950/70 border border-teal-200/80 dark:border-teal-800/60 text-zinc-800 dark:text-zinc-200 transition-colors"
                        >
                          <Compass className="h-4 w-4 text-teal-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-black block text-teal-900 dark:text-teal-200">{lang === "bn" ? "ভ্রমণ, দর্শনীয় স্থান ও অবসর" : "Tourist & Leisure Places"}</span>
                            <span className="text-[10px] text-teal-700 dark:text-teal-400">{lang === "bn" ? "৮ বিভাগ ও জেলাভিত্তিক ঘোরার জায়গা" : "All 8 Divisions & Local Hangouts"}</span>
                          </div>
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>

                  {/* Dropdown Footer Strip */}
                  <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                    <span>💡 {lang === "bn" ? "সঠিক সময়ে সঠিক ঠিকানায় — যাওয়ার আগে দেখে নিন।" : "Know before you go — right time, right place."}</span>
                    <Link
                      href="/search"
                      onClick={() => setCivicMenuOpen(false)}
                      className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-0.5"
                    >
                      <span>{lang === "bn" ? "সব প্রতিষ্ঠান খুঁজুন" : "Explore All"}</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* 1.5 Tourist & Leisure Places (ভ্রমণ ও দর্শনীয় স্থান) */}
          <Link
            href="/tourist-places"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/60 dark:hover:bg-teal-900/60 border border-teal-200/80 dark:border-teal-800/70 text-teal-800 dark:text-teal-300 px-3 h-8 text-xs font-bold transition-all active:scale-95 whitespace-nowrap shrink-0"
            title={lang === "bn" ? "সারা দেশের দর্শনীয় স্থান ও অবসর আড্ডা স্পট" : "Bangladesh Tourist & Leisure Places"}
          >
            <Compass className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
            <span>{lang === "bn" ? "দর্শনীয় স্থান" : "Tourist Places"}</span>
          </Link>

          {/* 2. Emergency Hub (জরুরি সেবা) */}
          <Link
            href="/emergency-helpline"
            className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 dark:hover:bg-rose-900/60 border border-rose-200/80 dark:border-rose-800/70 text-rose-700 dark:text-rose-300 px-3 h-8 text-xs font-bold transition-all active:scale-95 whitespace-nowrap shrink-0"
            title={lang === "bn" ? "জরুরি হেল্পলাইন (৯৯৯), অ্যাম্বুলেন্স ও হাসপাতাল" : "Emergency Helplines, Ambulance & Hospital"}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" />
            <span className="hidden xs:inline">{lang === "bn" ? "জরুরি সেবা" : "Emergency"}</span>
            <span className="xs:hidden">{lang === "bn" ? "জরুরি" : "SOS"}</span>
          </Link>

          {/* 2.5 Quick Bondhu AI Assistant Button */}
          <button
            type="button"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("open-bondhu"));
              }
            }}
            className="inline-flex items-center gap-1.5 px-3 h-8 rounded-full bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 border border-emerald-200/80 dark:border-emerald-800/70 text-emerald-700 dark:text-emerald-300 text-xs font-bold transition-all active:scale-95 cursor-pointer shrink-0"
            title={lang === "bn" ? "বন্ধু AI ডিজিটাল সহকারী খুলুন" : "Open Bondhu AI Assistant"}
          >
            <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="hidden xs:inline">বন্ধু AI</span>
            <span className="xs:hidden">AI</span>
          </button>

          {/* 3. Language Switcher (Same horizontal line) */}
          <button
            onClick={toggleLang}
            className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-zinc-100/90 hover:bg-zinc-200/80 dark:bg-zinc-850 dark:hover:bg-zinc-800 border border-zinc-200/90 dark:border-zinc-750 transition-all cursor-pointer group shadow-2xs hover:border-emerald-500/40 shrink-0"
            title={lang === "bn" ? "Switch to English" : "বাংলায় দেখুন"}
            aria-label="Switch Language"
          >
            <Globe className="h-3 w-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div className="flex items-center text-[10px] font-bold leading-none tracking-tight">
              <span className={lang === "bn" ? "text-emerald-600 dark:text-emerald-400 font-black" : "text-zinc-400 dark:text-zinc-500"}>
                বাং
              </span>
              <span className="text-zinc-300 dark:text-zinc-650 mx-0.5 font-normal">/</span>
              <span className={lang === "en" ? "text-emerald-600 dark:text-emerald-400 font-black" : "text-zinc-400 dark:text-zinc-500"}>
                EN
              </span>
            </div>
          </button>

          {/* Quick Theme Switcher (Light / Dark) */}
          <button
            onClick={toggleTheme}
            className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-zinc-100/90 hover:bg-zinc-200/80 dark:bg-zinc-850 dark:hover:bg-zinc-800 border border-zinc-200/90 dark:border-zinc-750 transition-all cursor-pointer group shadow-2xs hover:border-amber-400 dark:hover:border-indigo-400 shrink-0"
            title={resolvedTheme === "dark" ? (lang === "bn" ? "☀️ লাইট মোড চালু করুন" : "Switch to Light Mode") : (lang === "bn" ? "🌙 ডার্ক মোড চালু করুন" : "Switch to Dark Mode")}
            aria-label="Toggle Light and Dark Theme"
          >
            {resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400 transition-transform group-hover:rotate-45" />
            ) : (
              <Moon className="h-4 w-4 text-indigo-600 dark:text-indigo-400 transition-transform group-hover:-rotate-12" />
            )}
          </button>

          {/* User Layout Customization Preferences */}
          <button
            onClick={() => setIsLayoutModalOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-zinc-100/90 hover:bg-zinc-200/80 dark:bg-zinc-850 dark:hover:bg-zinc-800 border border-zinc-200/90 dark:border-zinc-750 text-zinc-700 dark:text-zinc-300 text-xs font-bold transition-all cursor-pointer group shadow-2xs hover:border-emerald-500/40 shrink-0"
            title={lang === "bn" ? "লেআউট ও ডিসপ্লে কাস্টমাইজ করুন" : "Customize Layout & Display"}
          >
            <Sliders className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span className="text-[11px] font-bold hidden md:inline">{lang === "bn" ? "লেআউট" : "Layout"}</span>
          </button>

          {/* 4. User / Login Button (Same horizontal line) */}
          {user ? (
            <div className="relative group shrink-0">
              <button className="flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-zinc-50/90 pl-1.5 pr-2.5 h-8 text-xs font-bold text-zinc-800 hover:border-emerald-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 shadow-2xs">
                <div className="h-5 w-5 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center text-[10px] font-black shadow-2xs">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="max-w-[75px] sm:max-w-[100px] truncate">{user.name}</span>
                {user.role === "ADMIN" && (
                  <span className="rounded-md bg-rose-100 px-1 py-0.5 text-[8.5px] font-black text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                    ADMIN
                  </span>
                )}
                {user.role === "OWNER" && (
                  <span className="rounded-md bg-amber-100 px-1 py-0.5 text-[8.5px] font-black text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                    OWNER
                  </span>
                )}
              </button>

              {/* User Dropdown */}
              <div className="invisible group-hover:visible group-focus-within:visible opacity-0 group-hover:opacity-100 transition-all absolute right-0 mt-1 w-48 rounded-2xl border border-zinc-200 bg-white py-1 shadow-xl dark:border-zinc-800 dark:bg-zinc-900 z-50">
                <div className="px-3.5 py-2.5 border-b border-zinc-100 dark:border-zinc-800">
                  <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">{user.name}</p>
                  <p className="text-[10px] text-zinc-500 truncate">{user.email}</p>
                  <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">
                    {lang === "bn" ? `অবদান: ${user.contributionCount} বার` : `${user.contributionCount} Contributions`}
                  </p>
                </div>

                {user.role === "ADMIN" && (
                  <Link
                    href="/sentu"
                    className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-emerald-50 hover:text-emerald-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <span>{t.navAdmin}</span>
                  </Link>
                )}

                {(user.role === "OWNER" || user.role === "ADMIN") && (
                  <Link
                    href="/owner/dashboard"
                    className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-emerald-50 hover:text-emerald-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <Store className="h-4 w-4 text-emerald-600" />
                    <span>{t.navOwner}</span>
                  </Link>
                )}

                <button
                  onClick={logout}
                  className="flex w-full items-center gap-2 px-3.5 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span>{t.logout}</span>
                </button>
              </div>
            </div>
          ) : (
            <Link
              href="/login"
              aria-label={lang === "bn" ? "লগইন" : "Login"}
              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-100 dark:text-zinc-900 px-3.5 h-8 text-xs font-black transition-all shadow-xs hover:shadow-sm active:scale-95 whitespace-nowrap shrink-0"
            >
              <User className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" />
              <span>{lang === "bn" ? "লগইন" : "Login"}</span>
            </Link>
          )}

          {/* Mobile hamburger menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center rounded-xl p-2 text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-zinc-850 transition-colors border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile expandable drawer (Clean Categorized View) */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-100 bg-white px-4 py-4 dark:border-zinc-800 dark:bg-zinc-950 space-y-4 max-h-[85vh] overflow-y-auto">
          {/* Cartoon story banner inside drawer */}
          <div className="p-3 rounded-2xl bg-gradient-to-r from-emerald-950 via-teal-950 to-zinc-900 border border-emerald-500/40 text-emerald-200 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-base">🇧🇩</span>
              <div>
                <p className="font-extrabold text-white text-[11px]">নাগরিক তথ্য সুপার-অ্যাপ</p>
                <p className="text-[10px] text-emerald-300/80">১০ জায়গায় না খুঁজে, সব এক অ্যাপে!</p>
              </div>
            </div>
            <Link
              href="/weather-aqi"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-black text-[10px] shrink-0 flex items-center gap-1"
            >
              <span>{telemetryData.weather.icon}</span>
              <span>{lang === "bn" ? telemetryData.weather.tempBn : telemetryData.weather.tempEn}</span>
            </Link>
          </div>

          {/* Featured: লাইভ আবহাওয়া ও নামাজের সময়সূচি (Mobile Card) */}
          <Link
            href="/weather-aqi"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 via-teal-400/10 to-emerald-500/10 p-3 text-zinc-900 dark:text-zinc-100 shadow-xs"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-600 text-white font-bold text-base shadow-xs shrink-0">
                {telemetryData.weather.icon}
              </span>
              <div>
                <span className="font-black block text-xs">
                  {lang === "bn" ? "ঢাকা আবহাওয়া ও নামাজের সময়সূচি" : "Dhaka Weather & Prayer Times"}
                </span>
                <span className="text-[11px] text-zinc-600 dark:text-zinc-300">
                  {lang === "bn"
                    ? `${telemetryData.weather.tempBn} • ${telemetryData.weather.conditionBn} | ${telemetryData.prayer.nextPrayerNameBn} ${telemetryData.prayer.nextPrayerTimeBn}`
                    : `${telemetryData.weather.tempEn} • ${telemetryData.weather.conditionEn} | ${telemetryData.prayer.nextPrayerNameEn} ${telemetryData.prayer.nextPrayerTimeEn}`}
                </span>
              </div>
            </div>
            <span className="text-[9px] font-black uppercase bg-emerald-600 text-white px-2 py-0.5 rounded-full shadow-2xs shrink-0">
              LIVE
            </span>
          </Link>

          {/* Language Switcher (mobile only — hidden in top bar on small screens) */}
          <button
            onClick={toggleLang}
            className="sm:hidden w-full flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-bold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
          >
            <Globe className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{lang === "bn" ? "ভাষা: বাংলা | Switch to English" : "Language: English | বাংলায় দেখুন"}</span>
          </button>

          {/* Mobile Theme & Layout Controls */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 px-3 py-2 text-xs font-bold text-zinc-700 dark:text-zinc-200"
            >
              {resolvedTheme === "dark" ? (
                <>
                  <Sun className="h-4 w-4 text-amber-400" />
                  <span>{lang === "bn" ? "☀️ লাইট মোড" : "Light Mode"}</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-indigo-500" />
                  <span>{lang === "bn" ? "🌙 ডার্ক মোড" : "Dark Mode"}</span>
                </>
              )}
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsLayoutModalOpen(true);
              }}
              className="flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 px-3 py-2 text-xs font-bold text-zinc-700 dark:text-zinc-200"
            >
              <Sliders className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>{lang === "bn" ? "🎨 লেআউট পছন্দ" : "Layout Prefs"}</span>
            </button>
          </div>

          {/* Search Box in Mobile Menu */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === "bn" ? "দোকান, সেবা বা রুট খুঁজুন..." : "Search shop or service..."}
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-4 text-sm placeholder-zinc-400 dark:border-zinc-800 dark:bg-zinc-900"
            />
          </form>

          {/* Quick Shortcuts */}
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <Link
              href="/search?openNow=true"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 py-2.5 text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300 font-bold"
            >
              <Moon className="h-4 w-4 text-indigo-600" />
              <span>{lang === "bn" ? "🌙 রাত জাগা ঢাকা" : "🌙 Night Owl"}</span>
            </Link>

            <Link
              href="/add-business"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 py-2.5 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 font-bold"
            >
              <PlusCircle className="h-4 w-4 text-emerald-600" />
              <span>{t.suggestBusiness}</span>
            </Link>
          </div>

          {/* Category Group 1: 🚗 যাতায়াত ও ট্রানজিট */}
          <div className="space-y-1.5 pt-1">
            <p className="text-[11px] font-black uppercase text-sky-700 dark:text-sky-400 tracking-wider">
              {lang === "bn" ? "🚗 যাতায়াত ও ট্রানজিট" : "🚗 Transit & Travel"}
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <Link
                href="/metro"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Train className="h-4 w-4 text-teal-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "মেট্রোরেল MRT-6" : "Metro Rail"}</span>
              </Link>
              <Link
                href="/buses"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Bus className="h-4 w-4 text-blue-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "বাস ও রুট হাব" : "Buses & Routes"}</span>
              </Link>
              <Link
                href="/trains"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Train className="h-4 w-4 text-amber-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "ট্রেন ট্র্যাকার" : "Trains Tracker"}</span>
              </Link>
              <Link
                href="/flights"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Plane className="h-4 w-4 text-sky-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "ফ্লাইট শিডিউল" : "Flights FIDS"}</span>
              </Link>
              <Link
                href="/launches"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Ship className="h-4 w-4 text-cyan-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "সদরঘাট লঞ্চ" : "Launches"}</span>
              </Link>
              <Link
                href="/buses?tab=tolls"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Coins className="h-4 w-4 text-amber-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "সেতু ও টোল প্লাজা" : "Bridge & Tolls"}</span>
              </Link>
              <Link
                href="/fuel-cng"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Fuel className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "তেল ও সিএনজি রেশনিং" : "Fuel & CNG"}</span>
              </Link>
              <Link
                href="/brta-guide"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Car className="h-4 w-4 text-blue-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "বিআরটিএ লাইসেন্স" : "BRTA & License"}</span>
              </Link>
            </div>
          </div>

          {/* Category Group 2: 🏥 জরুরি ও স্বাস্থ্যসেবা */}
          <div className="space-y-1.5 pt-1">
            <p className="text-[11px] font-black uppercase text-rose-700 dark:text-rose-400 tracking-wider">
              {lang === "bn" ? "🏥 জরুরি ও স্বাস্থ্যসেবা" : "🏥 Emergency & Healthcare"}
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <Link
                href="/hospitals"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50/50 p-2.5 text-rose-950 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200"
              >
                <Hospital className="h-4 w-4 text-rose-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "সরকারি হাসপাতাল" : "Govt Hospitals"}</span>
              </Link>
              <Link
                href="/blood"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50/50 p-2.5 text-rose-950 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200"
              >
                <HeartPulse className="h-4 w-4 text-rose-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "রক্তদাতা ও আইসিইউ" : "Blood & ICU"}</span>
              </Link>
              <Link
                href="/ambulance"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50/50 p-2.5 text-rose-950 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200"
              >
                <Siren className="h-4 w-4 text-rose-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "জরুরি অ্যাম্বুলেন্স" : "Ambulance"}</span>
              </Link>
              <Link
                href="/gov-services"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/50 p-2.5 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200"
              >
                <FileText className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "পাসপোর্ট ও এনআইডি ফি" : "Govt Fees"}</span>
              </Link>
              <Link
                href="/police-services"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50/50 p-2.5 text-blue-950 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200"
              >
                <ShieldAlert className="h-4 w-4 text-blue-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "অনলাইন জিডি ও পুলিশ সেবা" : "Online GD & Police"}</span>
              </Link>
            </div>
          </div>

          {/* Category Group 3: ⚡ নাগরিক ইউটিলিটি ও বাজার */}
          <div className="space-y-1.5 pt-1">
            <p className="text-[11px] font-black uppercase text-amber-700 dark:text-amber-400 tracking-wider">
              {lang === "bn" ? "⚡ ইউটিলিটি ও বাজার দর" : "⚡ Utilities & Living"}
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <Link
                href="/electricity"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Zap className="h-4 w-4 text-amber-500 shrink-0" />
                <span className="truncate">{lang === "bn" ? "বিদ্যুৎ ও লোডশেডিং" : "Electricity"}</span>
              </Link>
              <Link
                href="/gas-water"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Droplet className="h-4 w-4 text-sky-500 shrink-0" />
                <span className="truncate">{lang === "bn" ? "গ্যাস ও ওয়াসা পানি" : "Gas & Water"}</span>
              </Link>
              <Link
                href="/tcb-trucks"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Truck className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "টিসিবি ট্রাক সেল" : "TCB Trucks"}</span>
              </Link>
              <Link
                href="/bajaar"
                onClick={(e) => {
                  if (!isSectionEnabled("menuBajaar")) {
                    handleNavClick(e, "কাঁচাবাজারের দর", "menuBajaar");
                  } else {
                    setMobileMenuOpen(false);
                  }
                }}
                className={`flex items-center justify-between rounded-xl border p-2.5 transition-all ${
                  !isSectionEnabled("menuBajaar")
                    ? "border-amber-300 bg-amber-50/70 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
                    : "border-zinc-200 bg-zinc-50 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <ShoppingCart className="h-4 w-4 text-teal-600 shrink-0" />
                  <span className="truncate">{lang === "bn" ? "কাঁচাবাজারের দর" : "Kitchen Market"}</span>
                </div>
                {!isSectionEnabled("menuBajaar") && (
                  <span className="text-[9px] font-black px-1.5 py-0.2 bg-amber-500 text-zinc-950 rounded-full">আপগ্রেড</span>
                )}
              </Link>
              <Link
                href="/market-holidays"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Store className="h-4 w-4 text-indigo-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "আজ কোন মার্কেট বন্ধ?" : "Market Off-Days"}</span>
              </Link>
              <Link
                href="/house-rent"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Home className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "ঢাকা বাসা ভাড়া গাইড" : "House Rent"}</span>
              </Link>
              <Link
                href="/post-codes"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Mail className="h-4 w-4 text-amber-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "পোস্ট কোড ডিরেক্টরি" : "Postal Codes"}</span>
              </Link>
              <Link
                href="/holidays"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <CalendarDays className="h-4 w-4 text-amber-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "সরকারি ছুটির ক্যালেন্ডার" : "Govt Holidays"}</span>
              </Link>
              <Link
                href="/tourist-places"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Palmtree className="h-4 w-4 text-teal-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "দর্শনীয় স্থান ও ভ্রমণ" : "Tourist Places"}</span>
              </Link>
            </div>
          </div>

          {/* Category Group 4: 🥇 স্বর্ণের দর, রেমিট্যান্স, জমির হিসাব ও ক্যারিয়ার */}
          <div className="space-y-1.5 pt-1">
            <p className="text-[11px] font-black uppercase text-emerald-700 dark:text-emerald-400 tracking-wider">
              {lang === "bn" ? "🥇 স্বর্ণ, রেমিট্যান্স, জমির হিসাব ও ক্যারিয়ার" : "🥇 Gold, Forex, Land & Career"}
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <Link
                href="/gold"
                onClick={(e) => {
                  if (!isSectionEnabled("menuGold")) {
                    handleNavClick(e, "স্বর্ণের দাম (BAJUS)", "menuGold");
                  } else {
                    setMobileMenuOpen(false);
                  }
                }}
                className={`flex items-center justify-between rounded-xl border p-2.5 ${
                  !isSectionEnabled("menuGold")
                    ? "border-amber-400 bg-amber-100/70 text-amber-950 dark:border-amber-700 dark:bg-amber-950/70 dark:text-amber-200"
                    : "border-amber-300 bg-amber-50/70 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <Coins className="h-4 w-4 text-amber-600 shrink-0" />
                  <span className="truncate font-bold">{lang === "bn" ? "স্বর্ণের দাম (BAJUS)" : "Gold Price Today"}</span>
                </div>
                {!isSectionEnabled("menuGold") && (
                  <span className="text-[9px] font-black px-1.5 py-0.2 bg-amber-500 text-zinc-950 rounded-full">আপগ্রেড</span>
                )}
              </Link>
              <Link
                href="/forex"
                onClick={(e) => {
                  if (!isSectionEnabled("menuForex")) {
                    handleNavClick(e, "প্রবাসী রেমিট্যান্স", "menuForex");
                  } else {
                    setMobileMenuOpen(false);
                  }
                }}
                className={`flex items-center justify-between rounded-xl border p-2.5 ${
                  !isSectionEnabled("menuForex")
                    ? "border-amber-400 bg-amber-100/70 text-amber-950 dark:border-amber-700 dark:bg-amber-950/70 dark:text-amber-200"
                    : "border-emerald-300 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <Coins className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span className="truncate font-bold">{lang === "bn" ? "প্রবাসী রেমিট্যান্স" : "Forex & Remittance"}</span>
                </div>
                {!isSectionEnabled("menuForex") && (
                  <span className="text-[9px] font-black px-1.5 py-0.2 bg-amber-500 text-zinc-950 rounded-full">আপগ্রেড</span>
                )}
              </Link>
              <Link
                href="/gov-services-smart_tools?tool=land"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
              >
                <Calculator className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="truncate font-bold">{lang === "bn" ? "জমির হিসাব (শতক-কাঠা)" : "Land Area Calc"}</span>
              </Link>
              <Link
                href="/gov-services-smart_tools?tool=electricity"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Receipt className="h-4 w-4 text-teal-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "বিদ্যুৎ বিল ও যাকাত" : "Electricity & Zakat"}</span>
              </Link>
              <Link
                href="/gov-services-prizebond"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Award className="h-4 w-4 text-purple-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "প্রাইজবন্ড ড্র চেকার" : "Prize Bond Check"}</span>
              </Link>
              <Link
                href="/gov-services-share_market"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <TrendingUp className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "ডিএসই শেয়ার বাজার" : "DSE Share Market"}</span>
              </Link>
              <Link
                href="/gov-services-jobs"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Briefcase className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "সরকারি চাকরি সার্কুলার" : "Govt Jobs"}</span>
              </Link>
              <Link
                href="/gov-services-education"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <GraduationCap className="h-4 w-4 text-indigo-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "শিক্ষা বোর্ড ও ভর্তি" : "Education & Admission"}</span>
              </Link>
              <Link
                href="/weather-aqi"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 hover:border-emerald-400"
              >
                <Wind className="h-4 w-4 text-sky-600 shrink-0" />
                <span className="truncate">{lang === "bn" ? "আবহাওয়া ও বায়ুমান" : "Weather & AQI"}</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
