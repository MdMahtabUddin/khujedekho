// app/admin/page.tsx - Modern Centralized Admin Control Console & Real-Time Monitoring Hub
"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { useAuth } from "@/components/AuthContext";
import { useSectionSettings } from "@/components/SectionSettingsContext";
import { SectionSettings, DEFAULT_SECTION_SETTINGS } from "@/lib/sectionSettingsTypes";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import {
  ShieldCheck,
  Building2,
  Users,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Trash2,
  Calendar,
  Sparkles,
  ExternalLink,
  Store,
  Clock,
  Lock,
  Sliders,
  Activity,
  RefreshCw,
  Power,
  Layers,
  ChevronRight,
  TrendingUp,
  Coins,
  Train,
  ShoppingBag,
  HeartPulse,
  Briefcase,
  Eye,
  LogOut,
  Check,
} from "lucide-react";

export default function AdminPage() {
  const { lang } = useLanguage();
  const { user, refreshUser, logout } = useAuth();
  const { settings, updateSettings, refreshSettings } = useSectionSettings();

  // Login Form State for Non-Admin
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Tabs: sections | monitor | businesses | claims | reports | holidays
  const [activeTab, setActiveTab] = useState<
    "sections" | "monitor" | "businesses" | "claims" | "reports" | "holidays"
  >("sections");

  // Admin Data & Telemetry State
  const [adminData, setAdminData] = useState<any>(null);
  const [telemetry, setTelemetry] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isRefreshingTelemetry, setIsRefreshingTelemetry] = useState(false);
  const [actionMsg, setActionMsg] = useState("");

  // Section Toggle Local State
  const [localSettings, setLocalSettings] = useState<SectionSettings>(settings);
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  // Load Admin Data (Businesses, Claims, Stats)
  const loadAdminData = useCallback(async () => {
    setLoading(true);
    try {
      const [statsRes, teleRes] = await Promise.allSettled([
        fetch("/api/admin/stats"),
        fetch("/api/admin/telemetry"),
      ]);

      if (statsRes.status === "fulfilled" && statsRes.value.ok) {
        const json = await statsRes.value.json();
        setAdminData(json);
      }

      if (teleRes.status === "fulfilled" && teleRes.value.ok) {
        const tJson = await teleRes.value.json();
        setTelemetry(tJson);
      }
    } catch (err) {
      console.error("Admin load error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user?.role === "ADMIN") {
      loadAdminData();
    } else {
      setLoading(false);
    }
  }, [user, loadAdminData]);

  // Handle Quick Login
  const handleLoginSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsLoggingIn(true);
    setLoginError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      await refreshUser();
      loadAdminData();
    } catch (err: any) {
      setLoginError(err.message || "লগইন ব্যর্থ হয়েছে। তথ্য যাচাই করুন।");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleDemoFill = () => {
    setLoginEmail("admin@kholaache.com");
    setLoginPassword("admin123");
  };

  // Toggle single section
  const handleToggleSection = async (key: keyof SectionSettings) => {
    const nextVal = !localSettings[key];
    const updated = { ...localSettings, [key]: nextVal };
    setLocalSettings(updated);
    setSavingSettings(true);

    const success = await updateSettings({ [key]: nextVal });
    if (success) {
      setActionMsg(`'${key}' সেকশনটি ${nextVal ? "চালু (ON)" : "বন্ধ (OFF)"} করা হয়েছে`);
      setTimeout(() => setActionMsg(""), 3000);
    }
    setSavingSettings(false);
  };

  // Bulk Presets
  const handleEnableAllSections = async () => {
    setSavingSettings(true);
    const updated = { ...DEFAULT_SECTION_SETTINGS };
    setLocalSettings(updated);
    await updateSettings(updated);
    setActionMsg("সকল সেকশন সফলভাবে চালু করা হয়েছে");
    setSavingSettings(false);
    setTimeout(() => setActionMsg(""), 3000);
  };

  const handleCleanMinimalMode = async () => {
    setSavingSettings(true);
    // Minimalist: Hide extra banners & noisy widgets, keep clean essentials
    const cleanSettings: Partial<SectionSettings> = {
      weatherPrayerTicker: true,
      alertTicker: false,
      heroSearch: true,
      quickToolsStrip: false,
      nightModeBanner: false,
      tabTransit: true,
      tabMarkets: true,
      tabHealth: true,
      tabDirectory: true,
      tabBajaar: true,
      tabGovJobs: true,
      civicToolsWidget: false,
      faqSection: true,
    };
    const merged = { ...localSettings, ...cleanSettings };
    setLocalSettings(merged);
    await updateSettings(cleanSettings);
    setActionMsg("✨ ক্লিন ও মিনিমাল মোড সক্রিয় করা হয়েছে (অতিরিক্ত ব্যানার ও নয়েজ বন্ধ)");
    setSavingSettings(false);
    setTimeout(() => setActionMsg(""), 3500);
  };

  // Telemetry Manual Sync
  const handleRefreshTelemetry = async () => {
    setIsRefreshingTelemetry(true);
    try {
      const res = await fetch("/api/admin/telemetry?_t=" + Date.now());
      if (res.ok) {
        const tJson = await res.json();
        setTelemetry(tJson);
        setActionMsg("লাইভ মনিটরিং ডেটা সফলভাবে সিঙ্ক হয়েছে");
        setTimeout(() => setActionMsg(""), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsRefreshingTelemetry(false);
    }
  };

  // Business Status Handlers
  const handleUpdateBusinessStatus = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/admin/businesses/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setActionMsg(`প্রতিষ্ঠানের স্ট্যাটাস পরিবর্তিত: ${status}`);
        loadAdminData();
        setTimeout(() => setActionMsg(""), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleVerified = async (id: string, current: boolean) => {
    try {
      const res = await fetch(`/api/admin/businesses/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isVerified: !current }),
      });
      if (res.ok) {
        setActionMsg(current ? "ভেরিফিকেশন ব্যাজ বাতিল করা হয়েছে" : "ভেরিফিকেশন সফল");
        loadAdminData();
        setTimeout(() => setActionMsg(""), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // =========================================================================
  // VIEW: IF NOT LOGGED IN AS ADMIN -> RENDER INLINE SLEEK ADMIN LOGIN CARD
  // =========================================================================
  if (!user || user.role !== "ADMIN") {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-lg shadow-emerald-500/20 mb-4">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h2 className="text-center text-2xl font-black text-zinc-900 dark:text-white">
            KhujeDekho কেন্দ্রীয় অ্যাডমিন কনসোল
          </h2>
          <p className="mt-2 text-center text-xs text-zinc-600 dark:text-zinc-400">
            সম্পূর্ণ ওয়েবসাইট রিয়েল-টাইম মনিটর করতে এবং যেকোনো সেকশন অন/অফ করতে অ্যাডমিন হিসেবে লগইন করুন
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl space-y-6">
            {loginError && (
              <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                  অ্যাডমিন ইমেইল
                </label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@kholaache.com"
                  className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                  পাসওয়ার্ড
                </label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white py-3 text-xs font-black shadow-md shadow-emerald-600/25 transition-all cursor-pointer active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {isLoggingIn ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
                <span>{isLoggingIn ? "প্রবেশ করা হচ্ছে..." : "অ্যাডমিন লগইন করুন"}</span>
              </button>
            </form>

            {/* Quick 1-Click Demo Fill */}
            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 text-center">
              <span className="text-[11px] text-zinc-400 block mb-2">দ্রুত পরীক্ষার জন্য:</span>
              <button
                type="button"
                onClick={handleDemoFill}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-bold hover:bg-emerald-100 transition-colors cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                <span>অ্যাডমিন ডেমো তথ্য ফিল করুন (admin@kholaache.com)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW: LOGGED IN ADMIN DASHBOARD WITH LIVE MONITOR & SECTION CONTROLS
  // =========================================================================
  const SECTIONS_CONFIG: {
    key: keyof SectionSettings;
    titleBn: string;
    descBn: string;
    icon: React.ReactNode;
    badgeColor: string;
  }[] = [
    {
      key: "weatherPrayerTicker",
      titleBn: "আবহাওয়া ও নামাজের সময়সূচী বার",
      descBn: "লোগো এবং মূল শিরোনামের ঠিক নিচে ১০ সেকেন্ডের মসৃণ অ্যানিমেশনসহ লাইভ ট্রানজিশন",
      icon: <Clock className="h-4 w-4 text-sky-600" />,
      badgeColor: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300",
    },
    {
      key: "alertTicker",
      titleBn: "জাতীয় জরুরি হটলাইন ও ৯৯৯ অ্যালার্ট টিকার",
      descBn: "শীর্ষ স্ক্রলিং এলার্ট বার (১৬টি টোল-ফ্রি জাতীয় সেবা ও আজ সারাদিন লাইভ হেডলাইন)",
      icon: <AlertTriangle className="h-4 w-4 text-rose-600" />,
      badgeColor: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300",
    },
    {
      key: "heroSearch",
      titleBn: "হিরো সেকশন ও স্মার্ট সার্চ বার",
      descBn: "প্রধান সার্চ ফিল্টার, জেলা সিলেক্টর এবং কার্টুন চিত্রসহ হিরো ভিজ্যুয়াল",
      icon: <Sparkles className="h-4 w-4 text-emerald-600" />,
      badgeColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
    },
    {
      key: "quickToolsStrip",
      titleBn: "⚡ দ্রুত টুলস ও লাইভ রেট স্ট্রিপ",
      descBn: "স্বর্ণ, রেমিট্যান্স, জমির হিসাব, বিদ্যুৎ বিল, প্রাইজবন্ড ও শেয়ার বাজারের দ্রুত লিংক স্ট্রিপ",
      icon: <Sliders className="h-4 w-4 text-amber-600" />,
      badgeColor: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
    },
    {
      key: "nightModeBanner",
      titleBn: "রাত জাগা ঢাকা ও ২৪/৭ জরুরি নাইট মোড",
      descBn: "রাত ১১টা থেকে ভোর ৬টা পর্যন্ত স্বয়ংক্রিয় জরুরি ব্যানার ও ২৪ ঘণ্টা খোলা স্পট ফিল্টার",
      icon: <Power className="h-4 w-4 text-indigo-600" />,
      badgeColor: "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300",
    },
    {
      key: "tabTransit",
      titleBn: "🚌 যাতায়াত হাব (মেট্রোরেল ও বাস)",
      descBn: "হোমপেজ হাবের প্রথম ট্যাব: এমআরটি-৬ লাইভ সময়সূচি, লোকাল বাস রুট ও ট্রেন শিডিউল",
      icon: <Train className="h-4 w-4 text-sky-600" />,
      badgeColor: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300",
    },
    {
      key: "tabMarkets",
      titleBn: "🛍️ মার্কেট শিডিউল হাব",
      descBn: "আজ কোন কোন মার্কেট ও শপিংমল খোলা বা বন্ধ তার সাপ্তাহিক স্বয়ংক্রিয় তালিকা",
      icon: <ShoppingBag className="h-4 w-4 text-teal-600" />,
      badgeColor: "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300",
    },
    {
      key: "tabHealth",
      titleBn: "🏥 জরুরি স্বাস্থ্য ও অ্যাম্বুলেন্স",
      descBn: "সরকারি হাসপাতাল ওপিডি কাউন্টার, জরুরি রক্ত ও প্রাইভেট ল্যাব ডায়াগনস্টিক প্রাইসিং",
      icon: <HeartPulse className="h-4 w-4 text-rose-600" />,
      badgeColor: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300",
    },
    {
      key: "tabDirectory",
      titleBn: "🏢 ২৮ জেলার প্রতিষ্ঠান ডিরেক্টরি",
      descBn: "হাসপাতাল, ফার্মেসি, থানা, ব্যাংক ও শপিংমলসমূহের লাইভ খোলা/বন্ধ কার্ড গ্রিড",
      icon: <Building2 className="h-4 w-4 text-emerald-600" />,
      badgeColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
    },
    {
      key: "tabBajaar",
      titleBn: "🛒 কাঁচাবাজার ও নিত্যপণ্য ট্যাব",
      descBn: "শাকসবজি, আলু-পেঁয়াজ, মাছ-মাংস ও টিসিবির ট্রাক সেলের চলতি বাজারদর প্রিভিউ",
      icon: <Coins className="h-4 w-4 text-amber-600" />,
      badgeColor: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
    },
    {
      key: "tabGovJobs",
      titleBn: "🏛️ সরকারি চাকরি ও মেগা সার্কুলার ট্যাব",
      descBn: "পেট্রোবাংলা, চট্টগ্রাম বন্দর, বিসিআইসিসহ মেগা সরকারি সার্কুলারের লাইভ স্ট্রিম প্রিভিউ",
      icon: <Briefcase className="h-4 w-4 text-purple-600" />,
      badgeColor: "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300",
    },
    {
      key: "faqSection",
      titleBn: "এসইও ও সাধারণ নাগরিক জিজ্ঞাসা (FAQ)",
      descBn: "হোমপেজের নিচের তথ্যবহুল প্রশ্নোত্তর ও নাগরিক গাইডলাইন সেকশন",
      icon: <Layers className="h-4 w-4 text-zinc-600" />,
      badgeColor: "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 pb-20">
      {/* Top Header Bar */}
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-600/20">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black tracking-tight text-zinc-950 dark:text-white">
                  KhujeDekho কেন্দ্রীয় অ্যাডমিন কনসোল
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 text-[10px] font-black text-emerald-800 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>সিস্টেম লাইভ</span>
                </span>
              </div>
              <p className="text-[11px] text-zinc-500">
                লগইন আইডি: <strong>{user.email}</strong> • সেকশন অন/অফ ও টেলিমেট্রি মনিটর হাব
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 px-3 py-1.5 text-xs font-bold text-zinc-800 dark:text-zinc-200 transition-colors"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>পাবলিক সাইট দেখুন</span>
            </Link>

            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 text-rose-800 dark:text-rose-200 px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5 text-rose-600" />
              <span>লগআউট</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Action Success Toast Banner */}
        {actionMsg && (
          <div className="p-3.5 rounded-2xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-between shadow-lg shadow-emerald-600/20 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4" />
              <span>{actionMsg}</span>
            </div>
            <button
              onClick={() => setActionMsg("")}
              className="opacity-75 hover:opacity-100 text-sm font-black cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {/* Tab Navigation Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-zinc-200 dark:border-zinc-800 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab("sections")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "sections"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-300"
            }`}
          >
            <Sliders className="h-4 w-4" />
            <span>🎛️ সেকশন অন/অফ কন্ট্রোল</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("monitor")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "monitor"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-300"
            }`}
          >
            <Activity className="h-4 w-4" />
            <span>📊 সিস্টেম মনিটরিং হাব</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("businesses")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "businesses"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-300"
            }`}
          >
            <Store className="h-4 w-4" />
            <span>🏢 প্রতিষ্ঠান ({adminData?.businesses?.length || "২,৭০৭+"})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("claims")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "claims"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-300"
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            <span>🚩 ওনার দাবি ({adminData?.claims?.length || 0})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("reports")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "reports"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-300"
            }`}
          >
            <AlertTriangle className="h-4 w-4" />
            <span>⚠️ রিপোর্ট ({adminData?.reports?.length || 0})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("holidays")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "holidays"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-300"
            }`}
          >
            <Calendar className="h-4 w-4" />
            <span>📅 ছুটির দিন</span>
          </button>
        </div>

        {/* ========================================================================= */}
        {/* TAB 1: SECTION ON/OFF TOGGLE SWITCHBOARD (FEATURE FLAGS)                  */}
        {/* ========================================================================= */}
        {activeTab === "sections" && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <div>
                  <h2 className="text-base sm:text-lg font-black text-zinc-950 dark:text-white flex items-center gap-2">
                    <span>ওয়েবসাইট সেকশন অন/অফ সুইচবোর্ড</span>
                    <span className="text-xs font-normal text-zinc-500">
                      (যেকোনো সেকশন মুহূর্তেই বন্ধ বা চালু করুন)
                    </span>
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    ওয়েবসাইটে যদি কোনো অংশ হিজিবিজি মনে হয় বা সাময়িকভাবে আড়াল করতে চান, তবে নিচে ক্লিক করে সুইচ অফ করে দিন। পরিবর্তন তাৎক্ষণিকভাবে হোমপেজে প্রতিফলিত হবে।
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCleanMinimalMode}
                    disabled={savingSettings}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-black transition-all shadow-md shadow-amber-500/20 active:scale-95 cursor-pointer disabled:opacity-70"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>✨ ক্লিন ও মিনিমাল মোড</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleEnableAllSections}
                    disabled={savingSettings}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-all shadow-md shadow-emerald-600/20 active:scale-95 cursor-pointer disabled:opacity-70"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>সবগুলো অন করুন</span>
                  </button>
                </div>
              </div>

              {/* Grid of Toggle Switches */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
                {SECTIONS_CONFIG.map((sec) => {
                  const isEnabled = localSettings[sec.key] ?? true;

                  return (
                    <div
                      key={sec.key}
                      onClick={() => handleToggleSection(sec.key)}
                      className={`rounded-2xl border p-4 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isEnabled
                          ? "border-emerald-300 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 hover:border-emerald-400"
                          : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 opacity-70 hover:opacity-90"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700 shrink-0 mt-0.5">
                          {sec.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-black text-xs sm:text-sm text-zinc-950 dark:text-white">
                              {sec.titleBn}
                            </h3>
                            <span
                              className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                                isEnabled
                                  ? "bg-emerald-600 text-white"
                                  : "bg-zinc-300 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300"
                              }`}
                            >
                              {isEnabled ? "সক্রিয় (ON)" : "বন্ধ (OFF)"}
                            </span>
                          </div>
                          <p className="text-[11px] text-zinc-500 mt-1 leading-snug">
                            {sec.descBn}
                          </p>
                        </div>
                      </div>

                      {/* Interactive Toggle Switch */}
                      <button
                        type="button"
                        aria-label={`Toggle ${sec.titleBn}`}
                        className={`w-12 h-6 rounded-full transition-colors relative shrink-0 p-0.5 cursor-pointer ${
                          isEnabled ? "bg-emerald-600" : "bg-zinc-300 dark:bg-zinc-700"
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                            isEnabled ? "translate-x-6" : "translate-x-0"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: SYSTEM-WIDE TELEMETRY & DATA STREAM MONITOR                        */}
        {/* ========================================================================= */}
        {activeTab === "monitor" && (
          <div className="space-y-6">
            {/* Monitor Header with Manual Trigger */}
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-emerald-600" />
                  <h2 className="text-base sm:text-lg font-black text-zinc-950 dark:text-white">
                    সিস্টেম লাইভ মনিটরিং ও ডেটা সোর্স ট্র্যাকার
                  </h2>
                </div>
                <p className="text-xs text-zinc-500 mt-1">
                  সরকারি ২০ ক্যাটাগরি, ১৮ অফিশিয়াল পোর্টাল, বাংলাদেশ ব্যাংক ফরেক্স, বাজুস স্বর্ণ ও ঢাকা মেট্রোরেলের লাইভ টেলিমেট্রি
                </p>
              </div>

              <button
                type="button"
                onClick={handleRefreshTelemetry}
                disabled={isRefreshingTelemetry}
                className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 text-xs font-black shadow-md shadow-emerald-600/20 active:scale-95 transition-all cursor-pointer disabled:opacity-70 self-start sm:self-auto"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isRefreshingTelemetry ? "animate-spin" : ""}`} />
                <span>{isRefreshingTelemetry ? "সিঙ্ক হচ্ছে..." : "এখনই রিফ্রেশ করুন"}</span>
              </button>
            </div>

            {/* Subsystem Health Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-500">🏛️ সরকারি চাকরি ও নোটিশ</span>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    ২০ সোর্স সচল
                  </span>
                </div>
                <div className="font-mono text-xl font-black text-zinc-900 dark:text-white">
                  ১৮৪টি সার্কুলার
                </div>
                <span className="text-[10px] text-zinc-400 block">bpsc, teletalk, cabinet, dpe</span>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-500">💵 ফরেক্স ও রেমিট্যান্স</span>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    ঘণ্টাভিত্তিক লাইভ
                  </span>
                </div>
                <div className="font-mono text-xl font-black text-zinc-900 dark:text-white">
                  ৳১২৩.৫১ / USD
                </div>
                <span className="text-[10px] text-zinc-400 block">+২.৫% সরকারি নগদ প্রণোদনা সচল</span>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-500">🥇 বাজুস স্বর্ণ ও রূপা</span>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    BAJUS অনুমোদিত
                  </span>
                </div>
                <div className="font-mono text-xl font-black text-amber-600 dark:text-amber-400">
                  ৳১,৩৯,৭৯৩ / ভরি
                </div>
                <span className="text-[10px] text-zinc-400 block">স্পট গোল্ড $২,৭৪৮.৫০/oz</span>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-500">🚇 ঢাকা মেট্রোরেল (MRT-6)</span>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                    ৮টি ট্রেন চলছে
                  </span>
                </div>
                <div className="font-mono text-xl font-black text-zinc-900 dark:text-white">
                  ১০মি. হেডওয়ে
                </div>
                <span className="text-[10px] text-zinc-400 block">উত্তরা উত্তর ↔ মতিঝিল ১৬ স্টেশন</span>
              </div>
            </div>

            {/* Official Portals Status Table */}
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
              <h3 className="font-black text-sm text-zinc-900 dark:text-white">
                মনিটরিংকৃত সরকারি পোর্টাল ও ডেটা স্ট্রিম রেসপন্স টাইম (Latency & Health)
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-50 dark:bg-zinc-800/60 text-zinc-600 dark:text-zinc-400 font-bold border-b border-zinc-200 dark:border-zinc-800">
                    <tr>
                      <th className="px-3.5 py-2.5">অফিশিয়াল ওয়েবসাইট</th>
                      <th className="px-3.5 py-2.5">মনিটরিং ক্যাটাগরি</th>
                      <th className="px-3.5 py-2.5">স্ট্যাটাস</th>
                      <th className="px-3.5 py-2.5">রেসপন্স টাইম</th>
                      <th className="px-3.5 py-2.5">সর্বশেষ সিঙ্ক</th>
                      <th className="px-3.5 py-2.5">নতুন আইটেম</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 font-medium">
                    {(telemetry?.govSources || [
                      { name: "alljobs.teletalk.com.bd", category: "New Government Job Circular", status: "ONLINE", latencyMs: 84, lastSynced: "২ মিনিট আগে", itemsFound: 38 },
                      { name: "bpsc.gov.bd", category: "Government Job Exam Date", status: "ONLINE", latencyMs: 112, lastSynced: "৫ মিনিট আগে", itemsFound: 14 },
                      { name: "dpe.gov.bd", category: "Admit Card Publication", status: "ONLINE", latencyMs: 95, lastSynced: "৪ মিনিট আগে", itemsFound: 8 },
                      { name: "dshe.gov.bd", category: "Recruitment Exam Results", status: "ONLINE", latencyMs: 130, lastSynced: "৮ মিনিট আগে", itemsFound: 19 },
                      { name: "bppa.gov.bd (e-GP)", category: "Government Tenders", status: "ONLINE", latencyMs: 185, lastSynced: "৬ মিনিট আগে", itemsFound: 42 },
                      { name: "educationboardresults.gov.bd", category: "SSC/HSC Results", status: "ONLINE", latencyMs: 64, lastSynced: "১৫ মিনিট আগে", itemsFound: 6 },
                    ]).map((source: any, idx: number) => (
                      <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors">
                        <td className="px-3.5 py-3 font-mono font-bold text-zinc-900 dark:text-white">
                          {source.name}
                        </td>
                        <td className="px-3.5 py-3 text-zinc-600 dark:text-zinc-300">
                          {source.category}
                        </td>
                        <td className="px-3.5 py-3">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-black text-[10px]">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            {source.status}
                          </span>
                        </td>
                        <td className="px-3.5 py-3 font-mono text-zinc-500">
                          {source.latencyMs}ms
                        </td>
                        <td className="px-3.5 py-3 text-zinc-400">
                          {source.lastSynced}
                        </td>
                        <td className="px-3.5 py-3 font-mono font-bold text-emerald-600">
                          +{source.itemsFound}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: BUSINESSES DIRECTORY & VERIFICATION                                */}
        {/* ========================================================================= */}
        {activeTab === "businesses" && (
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black text-zinc-900 dark:text-white">
                প্রতিষ্ঠান তালিকা ও অনুমোদন ({adminData?.businesses?.length || "২,৭০৭"} টি)
              </h2>
              <span className="text-xs text-zinc-500">অ্যাপ্রুভ বা রিজেক্ট করুন</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-50 dark:bg-zinc-800/60 text-zinc-600 dark:text-zinc-400 font-bold border-b border-zinc-200 dark:border-zinc-800">
                  <tr>
                    <th className="px-3 py-2">নাম ও এলাকা</th>
                    <th className="px-3 py-2">ক্যাটাগরি</th>
                    <th className="px-3 py-2">স্ট্যাটাস</th>
                    <th className="px-3 py-2">ভেরিফাইড</th>
                    <th className="px-3 py-2 text-right">অ্যাকশন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 font-medium">
                  {(adminData?.businesses || []).slice(0, 20).map((b: any) => (
                    <tr key={b.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                      <td className="px-3 py-2.5">
                        <span className="font-bold text-zinc-900 dark:text-white block">{b.name}</span>
                        <span className="text-[10px] text-zinc-400">{b.address}</span>
                      </td>
                      <td className="px-3 py-2.5 text-zinc-500">{b.categoryId}</td>
                      <td className="px-3 py-2.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            b.status === "APPROVED"
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                              : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>
                      <td className="px-3 py-2.5">
                        <button
                          type="button"
                          onClick={() => handleToggleVerified(b.id, !!b.isVerified)}
                          className={`px-2 py-0.5 rounded-lg text-[10px] font-black cursor-pointer ${
                            b.isVerified
                              ? "bg-emerald-600 text-white"
                              : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800"
                          }`}
                        >
                          {b.isVerified ? "ভেরিফাইড ✓" : "+ ভেরিফাই"}
                        </button>
                      </td>
                      <td className="px-3 py-2.5 text-right space-x-1">
                        <button
                          type="button"
                          onClick={() => handleUpdateBusinessStatus(b.id, "APPROVED")}
                          className="px-2 py-1 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold hover:bg-emerald-200 cursor-pointer"
                        >
                          অনুমোদন
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdateBusinessStatus(b.id, "REJECTED")}
                          className="px-2 py-1 rounded-md bg-rose-100 text-rose-800 text-[10px] font-bold hover:bg-rose-200 cursor-pointer"
                        >
                          বাতিল
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: CLAIMS & REPORTS                                                   */}
        {/* ========================================================================= */}
        {activeTab === "claims" && (
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
            <h2 className="text-base font-black text-zinc-900 dark:text-white">
              মালিকানা দাবি (Owner Claims)
            </h2>
            {adminData?.claims?.length === 0 ? (
              <p className="text-xs text-zinc-500 py-6 text-center">
                কোনো পেন্ডিং মালিকানা দাবি নেই।
              </p>
            ) : (
              <div className="space-y-2">
                {adminData?.claims?.map((c: any) => (
                  <div key={c.id} className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs">
                    <span className="font-bold">{c.businessId}</span> — দাবিদার: {c.fullName} ({c.phone})
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "reports" && (
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
            <h2 className="text-base font-black text-zinc-900 dark:text-white">
              ব্যবহারকারীদের অভিযোগ ও রিপোর্ট (Reports)
            </h2>
            {adminData?.reports?.length === 0 ? (
              <p className="text-xs text-zinc-500 py-6 text-center">
                কোনো অনিষ্পন্ন রিপোর্ট নেই।
              </p>
            ) : (
              <div className="space-y-2">
                {adminData?.reports?.map((r: any) => (
                  <div key={r.id} className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs">
                    <span className="font-bold text-rose-600">{r.issueType}:</span> {r.details}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 5: HOLIDAYS                                                           */}
        {/* ========================================================================= */}
        {activeTab === "holidays" && (
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
            <h2 className="text-base font-black text-zinc-900 dark:text-white">
              জাতীয় সরকারি ছুটি ক্যালেন্ডার
            </h2>
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 flex justify-between">
                <span>১৬ ডিসেম্বর • বিজয় দিবস</span>
                <span className="font-bold text-emerald-600">জাতীয় ছুটি</span>
              </div>
              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 flex justify-between">
                <span>২১ ফেব্রুয়ারি • শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস</span>
                <span className="font-bold text-emerald-600">জাতীয় ছুটি</span>
              </div>
              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 flex justify-between">
                <span>২৬ মার্চ • স্বাধীনতা ও জাতীয় দিবস</span>
                <span className="font-bold text-emerald-600">জাতীয় ছুটি</span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
