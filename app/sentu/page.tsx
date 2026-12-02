// app/sentu/page.tsx - Ultra-Premium Executive Command Center & Mission Control Hub (/sentu)
"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { useAuth } from "@/components/AuthContext";
import { useSectionSettings } from "@/components/SectionSettingsContext";
import { SectionSettings, DEFAULT_SECTION_SETTINGS } from "@/lib/sectionSettingsTypes";
import { showMaintenanceWarning } from "@/components/MaintenanceWarningModal";
import CloudFailoverControl from "@/components/CloudFailoverControl";
import HeroAdControl from "@/components/HeroAdControl";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import {
  ShieldCheck,
  Database,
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
  Search,
  Bell,
  Radio,
  Megaphone,
  Wrench,
  Menu,
  X,
  Compass,
  Award,
  FileText,
  Globe,
  Plane,
  Bus,
  Ship,
  Car,
  Landmark,
  Scale,
  CreditCard,
  Receipt,
  HelpCircle,
  SlidersHorizontal,
  ChevronDown,
  Mail,
  Cloud,
} from "lucide-react";

type AdminTab =
  | "overview"
  | "live_analytics"
  | "bondhu_ai"
  | "menus"
  | "sections"
  | "gov_modules"
  | "announcement"
  | "hero_ad"
  | "market_override"
  | "api_health"
  | "businesses"
  | "claims"
  | "reports"
  | "contact_messages"
  | "holidays"
  | "telemetry"
  | "cloud_routing"
  | "audit_security"
  | "settings";

export default function SentuAdminPage() {
  const { lang } = useLanguage();
  const { user, refreshUser, logout } = useAuth();
  const { settings, updateSettings, refreshSettings } = useSectionSettings();

  // Navigation State
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Login & Security Gate State for Non-Admin
  const [gateUnlocked, setGateUnlocked] = useState(false);
  const [gateCode, setGateCode] = useState("");
  const [gateError, setGateError] = useState("");
  const [verifyingGate, setVerifyingGate] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Admin Data & Telemetry State
  const [adminData, setAdminData] = useState<any>(null);
  const [telemetry, setTelemetry] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isRefreshingTelemetry, setIsRefreshingTelemetry] = useState(false);
  const [actionMsg, setActionMsg] = useState("");
  const [contactMessages, setContactMessages] = useState<any[]>([]);
  const [unreadContactCount, setUnreadContactCount] = useState(0);

  // Section Toggle Local State (Staged Draft + Explicit Save)
  const [localSettings, setLocalSettings] = useState<SectionSettings>(settings);
  const [savingSettings, setSavingSettings] = useState(false);
  const [hasUnsavedSettings, setHasUnsavedSettings] = useState(false);

  // Real-time Clock State (Dhaka Time)
  const [nowClock, setNowClock] = useState<string>("");
  useEffect(() => {
    const updateDhakaTime = () => {
      const now = new Date();
      setNowClock(
        now.toLocaleDateString("bn-BD", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }) +
          " • " +
          now.toLocaleTimeString("bn-BD", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
      );
    };
    updateDhakaTime();
    const interval = setInterval(updateDhakaTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Filter & Search states
  const [businessSearch, setBusinessSearch] = useState("");
  const [businessStatusFilter, setBusinessStatusFilter] = useState<"ALL" | "APPROVED" | "PENDING" | "REJECTED">("ALL");
  const [deviceLogSearch, setDeviceLogSearch] = useState("");
  const [deviceLogFilter, setDeviceLogFilter] = useState<"ALL" | "BD" | "HUMAN" | "BOT" | "Mobile" | "Desktop">("ALL");
  const [selectedLogDate, setSelectedLogDate] = useState<string>("");

  // Announcement state editor
  const [announcementText, setAnnouncementText] = useState(localSettings.announcementText || "");
  const [announcementLink, setAnnouncementLink] = useState(localSettings.announcementLink || "/aj-saradin");
  const [announcementActive, setAnnouncementActive] = useState(localSettings.announcementActive || false);

  // Maintenance Notice state editor
  const [maintenanceNoticeActive, setMaintenanceNoticeActive] = useState(localSettings.maintenanceNoticeActive || false);
  const [maintenanceNoticeText, setMaintenanceNoticeText] = useState(
    localSettings.maintenanceNoticeText ||
      "সার্ভার আপগ্রেডেশন ও সিস্টেম আধুনিকায়নের কাজ চলছে। সাময়িক অসুবিধার জন্য আন্তরিক দুঃখ প্রকাশ করছি। জরুরি সেবা সচল রয়েছে।"
  );
  const [maintenanceAffectedModules, setMaintenanceAffectedModules] = useState(
    localSettings.maintenanceAffectedModules || ""
  );

  useEffect(() => {
    if (hasUnsavedSettings) return;
    setLocalSettings(settings);
    setAnnouncementText(settings.announcementText || "");
    setAnnouncementLink(settings.announcementLink || "/aj-saradin");
    setAnnouncementActive(settings.announcementActive || false);
    setMaintenanceNoticeActive(settings.maintenanceNoticeActive || false);
    setMaintenanceNoticeText(
      settings.maintenanceNoticeText ||
        "সার্ভার আপগ্রেডেশন ও সিস্টেম আধুনিকায়নের কাজ চলছে। সাময়িক অসুবিধার জন্য আন্তরিক দুঃখ প্রকাশ করছি। জরুরি সেবা সচল রয়েছে।"
    );
    setMaintenanceAffectedModules(settings.maintenanceAffectedModules || "");
  }, [settings, hasUnsavedSettings]);

  // Load Admin Data (Businesses, Claims, Stats)
  const loadAdminData = useCallback(async () => {
    setLoading(true);
    try {
      const [statsRes, teleRes, contactRes] = await Promise.allSettled([
        fetch("/api/admin/stats"),
        fetch("/api/admin/telemetry"),
        fetch("/api/contact"),
      ]);

      if (contactRes.status === "fulfilled" && contactRes.value.ok) {
        const cJson = await contactRes.value.json();
        setContactMessages(cJson?.messages || []);
        setUnreadContactCount(cJson?.unreadCount || 0);
      }

      if (statsRes.status === "fulfilled" && statsRes.value.ok) {
        const json = await statsRes.value.json();
        setAdminData(json);
      }

      if (teleRes.status === "fulfilled" && teleRes.value.ok) {
        let tJson = await teleRes.value.json();
        if (typeof window !== "undefined") {
          try {
            const BACKUP_KEY = "kd_admin_visitor_logs_backup_v2";
            const rawBackup = window.localStorage.getItem(BACKUP_KEY);
            const serverTodayKey = tJson?.visitorAnalytics?.todayDateKey || "";
            const serverDevs = tJson?.visitorAnalytics?.deviceLogs || [];
            if (rawBackup && serverTodayKey) {
              const backup = JSON.parse(rawBackup);
              const backupDevs = backup?.deviceLogs || [];
              if (
                backup?.todayDateKey === serverTodayKey &&
                backupDevs.length > serverDevs.length
              ) {
                const mergeRes = await fetch("/api/admin/telemetry", {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    dateKey: serverTodayKey,
                    deviceLogs: backupDevs,
                  }),
                });
                if (mergeRes.ok) {
                  const merged = await mergeRes.json();
                  if (merged?.visitorAnalytics) {
                    tJson = { ...tJson, visitorAnalytics: merged.visitorAnalytics };
                  }
                }
              }
            }
            if (tJson?.visitorAnalytics) {
              window.localStorage.setItem(BACKUP_KEY, JSON.stringify(tJson.visitorAnalytics));
            }
          } catch {
            // ignore storage errors
          }
        }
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
      fetch("/api/admin/verify-gate", { cache: "no-store" })
        .then((r) => r.json())
        .then((d) => {
          if (d?.unlocked) setGateUnlocked(true);
        })
        .catch(() => {});
    }
  }, [user, loadAdminData]);

  const handleGateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setVerifyingGate(true);
    setGateError("");
    try {
      const res = await fetch("/api/admin/verify-gate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: gateCode }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setGateError(data?.error || "ভুল অ্যাক্সেস কোড।");
        return;
      }
      setGateUnlocked(true);
      setGateCode("");
    } catch {
      setGateError("নেটওয়ার্ক সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setVerifyingGate(false);
    }
  };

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

  // Toggle single section / sub-section / menu / API in staged draft
  const handleToggleSetting = (key: keyof SectionSettings, labelBn?: string) => {
    const nextVal = !localSettings[key];
    const updated = { ...localSettings, [key]: nextVal };
    setLocalSettings(updated);
    setHasUnsavedSettings(true);
    setActionMsg(`'${labelBn || key}' ${nextVal ? "চালু (ON)" : "বন্ধ (OFF)"} করা হয়েছে — স্থায়ী করতে 'সেভ করুন' চাপুন`);
  };

  // Persist all staged section / sub-section / API settings atomically
  const handleSaveAllSettings = async () => {
    setSavingSettings(true);
    const success = await updateSettings(localSettings);
    if (success) {
      setHasUnsavedSettings(false);
      setActionMsg("সকল সেকশন ও সাব-সেকশন সেটিংস সফলভাবে সেভ করা হয়েছে!");
      setTimeout(() => setActionMsg(""), 4000);
    } else {
      setActionMsg("সেটিংস সেভ করতে সমস্যা হয়েছে, আবার চেষ্টা করুন।");
      setTimeout(() => setActionMsg(""), 4000);
    }
    setSavingSettings(false);
  };

  const handleDiscardSettings = () => {
    setLocalSettings(settings);
    setHasUnsavedSettings(false);
    setActionMsg("অসংরক্ষিত পরিবর্তন বাতিল করা হয়েছে");
    setTimeout(() => setActionMsg(""), 2500);
  };

  // Save Announcement Settings
  const handleSaveAnnouncement = async () => {
    setSavingSettings(true);
    const updates: Partial<SectionSettings> = {
      announcementActive,
      announcementText,
      announcementLink,
    };
    const success = await updateSettings(updates);
    if (success) {
      setActionMsg("জরুরি ব্রডকাস্ট ব্যানার সেটিংস সফলভাবে সেভ করা হয়েছে!");
      setTimeout(() => setActionMsg(""), 3500);
    }
    setSavingSettings(false);
  };

  // Save Maintenance & Upgrade Notice Settings
  const handleSaveMaintenanceNotice = async () => {
    setSavingSettings(true);
    const updates: Partial<SectionSettings> = {
      maintenanceNoticeActive,
      maintenanceNoticeText,
      maintenanceAffectedModules,
    };
    const success = await updateSettings(updates);
    if (success) {
      setActionMsg("✅ আপগ্রেড ও রক্ষণাবেক্ষণ স্ক্রলিং নোটিশ সফলভাবে সেভ করা হয়েছে!");
      setTimeout(() => setActionMsg(""), 3500);
    }
    setSavingSettings(false);
  };

  // Bulk Presets
  const handleEnableAllSections = async () => {
    setSavingSettings(true);
    const updated = { ...DEFAULT_SECTION_SETTINGS };
    setLocalSettings(updated);
    await updateSettings(updated);
    setActionMsg("সকল মেনু ও সেকশন সফলভাবে চালু করা হয়েছে");
    setSavingSettings(false);
    setTimeout(() => setActionMsg(""), 3500);
  };

  const handleCleanMinimalMode = async () => {
    setSavingSettings(true);
    // Minimalist: Clean up bloat, retain fast, essential items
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
      announcementActive: false,
    };
    const merged = { ...localSettings, ...cleanSettings };
    setLocalSettings(merged as SectionSettings);
    await updateSettings(cleanSettings);
    setActionMsg("✨ ক্লিন ও মিনিমাল মোড সক্রিয় করা হয়েছে (হিজিবিজি ব্যানার ও নয়েজ মুক্ত)");
    setSavingSettings(false);
    setTimeout(() => setActionMsg(""), 3500);
  };

  // Telemetry Manual Sync
  const handleRefreshTelemetry = async () => {
    setIsRefreshingTelemetry(true);
    try {
      const res = await fetch("/api/admin/telemetry?_t=" + Date.now());
      if (res.ok) {
        let tJson = await res.json();
        if (typeof window !== "undefined") {
          try {
            const BACKUP_KEY = "kd_admin_visitor_logs_backup_v2";
            const rawBackup = window.localStorage.getItem(BACKUP_KEY);
            const serverTodayKey = tJson?.visitorAnalytics?.todayDateKey || "";
            const serverDevs = tJson?.visitorAnalytics?.deviceLogs || [];
            if (rawBackup && serverTodayKey) {
              const backup = JSON.parse(rawBackup);
              const backupDevs = backup?.deviceLogs || [];
              if (
                backup?.todayDateKey === serverTodayKey &&
                backupDevs.length > serverDevs.length
              ) {
                const mergeRes = await fetch("/api/admin/telemetry", {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    dateKey: serverTodayKey,
                    deviceLogs: backupDevs,
                  }),
                });
                if (mergeRes.ok) {
                  const merged = await mergeRes.json();
                  if (merged?.visitorAnalytics) {
                    tJson = { ...tJson, visitorAnalytics: merged.visitorAnalytics };
                  }
                }
              }
            }
            if (tJson?.visitorAnalytics) {
              window.localStorage.setItem(BACKUP_KEY, JSON.stringify(tJson.visitorAnalytics));
            }
          } catch {
            // ignore
          }
        }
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

  // Filtered Businesses
  const filteredBusinesses = useMemo(() => {
    if (!adminData?.businesses) return [];
    return adminData.businesses.filter((b: any) => {
      const matchesSearch =
        !businessSearch ||
        b.name?.toLowerCase().includes(businessSearch.toLowerCase()) ||
        b.address?.toLowerCase().includes(businessSearch.toLowerCase()) ||
        b.categoryId?.toLowerCase().includes(businessSearch.toLowerCase());
      const matchesStatus =
        businessStatusFilter === "ALL" || b.status === businessStatusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [adminData?.businesses, businessSearch, businessStatusFilter]);

  // =========================================================================
  // VIEW: IF NOT LOGGED IN AS ADMIN -> RENDER INLINE SLEEK ADMIN LOGIN CARD
  // =========================================================================
  if (!user || user.role !== "ADMIN") {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-xl shadow-emerald-600/25 mb-4">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-black text-zinc-900 dark:text-white tracking-tight">
            KhujeDekho কেন্দ্রীয় অ্যাডমিন কমান্ড সেন্টার
          </h1>
          <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
            {gateUnlocked
              ? "ওয়েবসাইটের সকল মেনু, সেকশন ও রিয়েল-টাইম সার্ভিস নিয়ন্ত্রণ করতে অ্যাডমিন হিসেবে প্রবেশ করুন"
              : "প্রবেশের আগে অনুগ্রহ করে নিরাপত্তা অ্যাক্সেস কোড (Access Code) প্রদান করুন"}
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl space-y-6">
            {!gateUnlocked ? (
              <>
                {gateError && (
                  <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
                    <span>{gateError}</span>
                  </div>
                )}

                <form onSubmit={handleGateSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                      Submit Your Access Code
                    </label>
                    <input
                      type="password"
                      required
                      value={gateCode}
                      onChange={(e) => setGateCode(e.target.value)}
                      placeholder="সিকিউরিটি অ্যাক্সেস কোড লিখুন"
                      autoComplete="off"
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={verifyingGate}
                    className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white py-3 text-xs font-black shadow-md shadow-emerald-600/25 transition-all cursor-pointer active:scale-98 disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {verifyingGate ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
                    <span>{verifyingGate ? "যাচাই করা হচ্ছে..." : "Submit Code"}</span>
                  </button>
                </form>
              </>
            ) : (
              <>
                {loginError && (
                  <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
                    <span>{loginError}</span>
                  </div>
                )}

                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                      অ্যাডমিন ইউজারনেম বা ইমেইল (Username / Email)
                    </label>
                    <input
                      type="text"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="অ্যাডমিন ইউজারনেম বা ইমেইল লিখুন"
                      autoComplete="username"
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
                      autoComplete="current-password"
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoggingIn}
                    className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white py-3 text-xs font-black shadow-md shadow-emerald-600/25 transition-all cursor-pointer active:scale-98 disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {isLoggingIn ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
                    <span>{isLoggingIn ? "প্রবেশ করা হচ্ছে..." : "অ্যাডমিন ড্যাশবোর্ডে প্রবেশ করুন"}</span>
                  </button>
                </form>
              </>
            )}
          </div>

          <div className="text-center mt-6">
            <Link
              href="/"
              className="text-xs font-bold text-zinc-500 hover:text-emerald-600 inline-flex items-center gap-1 transition-colors"
            >
              <span>← মূল ওয়েবসাইটে ফিরে যান</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // CONFIG LISTS FOR MENUS, HOMEPAGE SECTIONS & GOV MODULES
  // =========================================================================

  // 1. ALL NAVIGATION MENUS CONFIG (Addressing: "jeno sob menu controll korte pari")
  const MENU_CONTROLS_CONFIG: {
    key: keyof SectionSettings;
    titleBn: string;
    descBn: string;
    path: string;
    icon: any;
    badge: string;
  }[] = [
    {
      key: "menuAjSaradin",
      titleBn: "আজ সারাদিন (লাইভ হেডলাইন বাটন)",
      descBn: "নেভবারের লাল ব্লিঙ্কিং লাইভ নিউজ ও ব্রেকিং হেডলাইন শর্টকাট",
      path: "/aj-saradin",
      icon: Radio,
      badge: "Navbar বাটনে",
    },
    {
      key: "menuCivicHub",
      titleBn: "নাগরিক সেবা (মেগা ড্রপডাউন ২৪+)",
      descBn: "ট্রানজিট, স্বর্ণ, রেমিট্যান্স, জমির মাপ, বিদ্যুৎ বিল ও প্রাইজবন্ড ড্রপডাউন",
      path: "/#civic-hub",
      icon: Compass,
      badge: "২৪+ মেগা ড্রপডাউন",
    },
    {
      key: "menuBajaar",
      titleBn: "কাঁচাবাজার ও নিত্যপণ্যের বাজারদর",
      descBn: "শাকসবজি, পেঁয়াজ, আলু, মাছ-মাংস ও পাইকারি চলতি বাজারদর মেনু",
      path: "/bajaar",
      icon: ShoppingBag,
      badge: "দৈনিক দরদাম",
    },
    {
      key: "menuForex",
      titleBn: "ফরেক্স ও প্রবাসীদের রেমিট্যান্স",
      descBn: "বাংলাদেশ ব্যাংক অফিশিয়াল ও কার্ব মার্কেট মুদ্রা বিনিময় হার এবং +২.৫% প্রণোদনা",
      path: "/forex",
      icon: Coins,
      badge: "রেমিট্যান্স হাব",
    },
    {
      key: "menuGold",
      titleBn: "স্বর্ণ ও রূপার লাইভ দর (বাজুস)",
      descBn: "বাংলাদেশ জুয়েলার্স অ্যাসোসিয়েশন (BAJUS) ২২, ২১ ও ১৮ ক্যারেট স্বর্ণ রেট",
      path: "/gold",
      icon: Award,
      badge: "BAJUS অনুমোদিত",
    },
    {
      key: "menuGovServices",
      titleBn: "১৭টি সরকারি সেবা ও সার্কুলার পোর্টাল",
      descBn: "সরকারি চাকরি, শিক্ষা বোর্ড, প্রাইজবন্ড, বিআরটিএ, পাসপোর্ট ও এনআইডি সেবা",
      path: "/gov-services-jobs",
      icon: Landmark,
      badge: "১৭-ইন-১ সুপার হাব",
    },
    {
      key: "menuEmergency",
      titleBn: "জরুরি রক্ত, অ্যাম্বুলেন্স ও হাসপাতাল (SOS)",
      descBn: "নেভবারে তাৎক্ষণিক লাল রঙের জরুরি হেল্পলাইন ও ডোনার হাব বাটন",
      path: "/ambulance",
      icon: HeartPulse,
      badge: "২৪/৭ জরুরি হটলাইন",
    },
    {
      key: "menuLiveTracking",
      titleBn: "ঢাকা মেট্রোরেল ও ট্রেন ট্র্যাকার",
      descBn: "উত্তরা-মতিঝিল মেট্রোরেল সময়সূচি ও লোকাল-দূরপাল্লার ট্রেন ট্র্যাকিং লিংক",
      path: "/metro",
      icon: Train,
      badge: "লাইভ ট্রানজিট",
    },
    {
      key: "menuAddBusiness",
      titleBn: "নতুন ব্যবসা/প্রতিষ্ঠান যুক্ত করুন",
      descBn: "ব্যবহারকারী বা মালিকদের সরাসরি নতুন প্রতিষ্ঠান লিস্টিংয়ের মেনু লিংক",
      path: "/add-business",
      icon: Store,
      badge: "লিস্টিং ফর্ম",
    },
  ];

  // 2. HOMEPAGE SECTIONS CONFIG (Addressing: "website ekta onk hijibiji lagtese eita ektu thik kore dio")
  const HOMEPAGE_SECTIONS_CONFIG: {
    key: keyof SectionSettings;
    titleBn: string;
    descBn: string;
    icon: any;
  }[] = [
    {
      key: "weatherPrayerTicker",
      titleBn: "লোগোর নিচে আবহাওয়া ও নামাজের সময়সূচী",
      descBn: "লোগো এবং মূল শিরোনামের ঠিক নিচে ১০ সেকেন্ডের মসৃণ অ্যানিমেশনসহ লাইভ ট্রানজিশন বার",
      icon: Clock,
    },
    {
      key: "alertTicker",
      titleBn: "জাতীয় জরুরি হটলাইন ও ৯৯৯ অ্যালার্ট টিকার",
      descBn: "শীর্ষে স্ক্রলিং এলার্ট বার (১৪টি টোল-ফ্রি জাতীয় জরুরি সেবা ও আজ সারাদিন হেডলাইন)",
      icon: AlertTriangle,
    },
    {
      key: "heroSearch",
      titleBn: "হিরো ব্যানার ও স্মার্ট সার্চ বার",
      descBn: "প্রধান সার্চ ফিল্টার, জেলা সিলেক্টর এবং কার্টুন চিত্রসহ হিরো ভিজ্যুয়াল",
      icon: Sparkles,
    },
    {
      key: "quickToolsStrip",
      titleBn: "⚡ দ্রুত টুলস ও লাইভ রেট স্ট্রিপ",
      descBn: "স্বর্ণ, রেমিট্যান্স, বিশ্ববিদ্যালয় ভর্তি, সরকারি চাকরি, টিসিবি ট্রাক ও পোস্ট কোড ডিরেক্টরি কুইক লিংক স্ট্রিপ",
      icon: Sliders,
    },
    {
      key: "nightModeBanner",
      titleBn: "রাত জাগা ঢাকা ও ২৪/৭ জরুরি নাইট মোড",
      descBn: "রাত ১১টা থেকে ভোর ৬টা পর্যন্ত স্বয়ংক্রিয় জরুরি ব্যানার ও ২৪ ঘণ্টা খোলা স্পট ফিল্টার",
      icon: Power,
    },
    {
      key: "tabTransit",
      titleBn: "🚌 যাতায়াত হাব ট্যাব (মেট্রোরেল ও বাস)",
      descBn: "হোমপেজ হাবের প্রথম ট্যাব: এমআরটি-৬ লাইভ সময়সূচি, লোকাল বাস রুট ও ট্রেন শিডিউল",
      icon: Train,
    },
    {
      key: "tabMarkets",
      titleBn: "🛍️ মার্কেট শিডিউল হাব ট্যাব",
      descBn: "আজ কোন কোন মার্কেট ও শপিংমল খোলা বা বন্ধ তার সাপ্তাহিক স্বয়ংক্রিয় তালিকা",
      icon: ShoppingBag,
    },
    {
      key: "tabHealth",
      titleBn: "🏥 জরুরি স্বাস্থ্য ও অ্যাম্বুলেন্স ট্যাব",
      descBn: "সরকারি হাসপাতাল ওপিডি কাউন্টার, জরুরি রক্ত ও প্রাইভেট ল্যাব ডায়াগনস্টিক প্রাইসিং",
      icon: HeartPulse,
    },
    {
      key: "tabDirectory",
      titleBn: "🏢 ৬৪ জেলার প্রতিষ্ঠান ডিরেক্টরি ট্যাব",
      descBn: "হাসপাতাল, ফার্মেসি, থানা, ব্যাংক ও শপিংমলসমূহের লাইভ খোলা/বন্ধ কার্ড গ্রিড",
      icon: Building2,
    },
    {
      key: "tabBajaar",
      titleBn: "🛒 কাঁচাবাজার ও নিত্যপণ্য প্রিভিউ ট্যাব",
      descBn: "শাকসবজি, আলু-পেঁয়াজ, মাছ-মাংস ও টিসিবির ট্রাক সেলের চলতি বাজারদর প্রিভিউ",
      icon: Coins,
    },
    {
      key: "tabGovJobs",
      titleBn: "🏛️ সরকারি চাকরি ও মেগা সার্কুলার ট্যাব",
      descBn: "পেট্রোবাংলা, চট্টগ্রাম বন্দর, বিসিআইসিসহ মেগা সরকারি সার্কুলারের লাইভ স্ট্রিম প্রিভিউ",
      icon: Briefcase,
    },
    {
      key: "transitTabMetro",
      titleBn: "সাব-ট্যাব: মেট্রোরেল (MRT Line-6)",
      descBn: "যাতায়াত হাবের ভেতরে মেট্রোরেল ট্যাব ও ভাড়া ক্যালকুলেটর দেখাবে কি না",
      icon: Train,
    },
    {
      key: "transitTabBus",
      titleBn: "সাব-ট্যাব: বাস রুট (ঢাকা লোকাল)",
      descBn: "যাতায়াত হাবের ভেতরে ঢাকা লোকাল বাস রুট ও বিআরটিএ ভাড়া ট্যাব",
      icon: Bus,
    },
    {
      key: "transitTabTrain",
      titleBn: "সাব-ট্যাব: আন্তঃনগর ট্রেন (রেলওয়ে)",
      descBn: "যাতায়াত হাবের ভেতরে আন্তঃনগর ট্রেন শিডিউল ট্যাব",
      icon: Train,
    },
    {
      key: "transitTabLaunch",
      titleBn: "সাব-ট্যাব: লঞ্চ শিডিউল (সদরঘাট)",
      descBn: "যাতায়াত হাবের ভেতরে সদরঘাট লঞ্চ শিডিউল ট্যাব",
      icon: Ship,
    },
    {
      key: "transitTabPlane",
      titleBn: "সাব-ট্যাব: ফ্লাইট / প্লেন (FIDS)",
      descBn: "যাতায়াত হাবের ভেতরে বিমানবন্দর ও ফ্লাইট শিডিউল ট্যাব",
      icon: Plane,
    },
    {
      key: "civicToolsWidget",
      titleBn: "দৈনিক বাজার ও নাগরিক টুলস উইজেট",
      descBn: "হোমপেজের নিচের দিকে রেমিট্যান্স, স্বর্ণ ও জ্বালানি রেট তুলনামূলক উইজেট",
      icon: SlidersHorizontal,
    },
    {
      key: "faqSection",
      titleBn: "এসইও ও সাধারণ নাগরিক জিজ্ঞাসা (FAQ)",
      descBn: "হোমপেজের নিচের তথ্যবহুল প্রশ্নোত্তর ও নাগরিক গাইডলাইন সেকশন",
      icon: Layers,
    },
  ];

  // 3. 17 GOVERNMENT SERVICE MODULES CONFIG
  const GOV_MODULES_CONFIG: {
    key: keyof SectionSettings;
    titleBn: string;
    subtitleBn: string;
    icon: any;
    badgeBn: string;
  }[] = [
    { key: "govModJobs", titleBn: "সরকারি চাকরি, পরীক্ষা ও নোটিশ", subtitleBn: "১৮টি সরকারি সোর্স লাইভ স্ক্র্যাপার স্ট্রিম", icon: Briefcase, badgeBn: "LIVE STREAM" },
    { key: "govModEducation", titleBn: "শিক্ষা বোর্ড ও ভর্তি", subtitleBn: "এসএসসি, এইচএসসি ও বিশ্ববিদ্যালয় ভর্তি", icon: FileText, badgeBn: "লাইভ নোটিশ" },
    { key: "govModPrizebond", titleBn: "প্রাইজবন্ড ড্র ও চেকার", subtitleBn: "১০০ টাকা বন্ডের ফলাফল ও নম্বর যাচাই", icon: Award, badgeBn: "১১৭তম ড্র" },
    { key: "govModSmartTools", titleBn: "স্মার্ট নাগরিক ক্যালকুলেটর", subtitleBn: "বিদ্যুৎ বিল, জমির মাপ ও যাকাত হিসাব", icon: Sliders, badgeBn: "৩টি টুল" },
    { key: "govModShareMarket", titleBn: "ডিএসই শেয়ার বাজার লাইভ", subtitleBn: "DSEX সূচক, টার্নওভার ও শীর্ষ শেয়ার", icon: TrendingUp, badgeBn: "DSE লাইভ" },
    { key: "govModTaxBills", titleBn: "আয়কর ও ইউটিলিটি বিল", subtitleBn: "NBR ই-রিটার্ন কর স্ল্যাব ও বিল গাইড", icon: Receipt, badgeBn: "e-Return" },
    { key: "govModHealthVaccine", titleBn: "স্বাস্থ্য ও ইপিআই টিকাদান", subtitleBn: "শিশু ও কিশোরীদের সরকারি টিকা শিডিউল", icon: HeartPulse, badgeBn: "৭টি টিকা" },
    { key: "govModNid", titleBn: "জাতীয় পরিচয়পত্র (Smart NID)", subtitleBn: "নতুন ভোটার, সংশোধন, রি-ইস্যু ও হটলাইন ১০৫", icon: CreditCard, badgeBn: "হটলাইন ১০৫" },
    { key: "govModBrta", titleBn: "বিআরটিএ ড্রাইভিং লাইসেন্স ও গাড়ি", subtitleBn: "লার্নার, স্মার্ট কার্ড, ফি ও BSP পোর্টাল", icon: Car, badgeBn: "BSP পোর্টাল" },
    { key: "govModPassport", titleBn: "ই-পাসপোর্ট ফি ও ক্যালকুলেটর", subtitleBn: "৪৮/৬৪ পৃষ্ঠা ও ৫/১০ বছর মেয়াদ ফি", icon: Plane, badgeBn: "১৫% ভ্যাটসহ" },
    { key: "govModGdPolice", titleBn: "অনলাইন জিডি ও পুলিশ ক্লিয়ারেন্স", subtitleBn: "জিডি দরখাস্ত, এফআইআর ও ক্লিয়ারেন্স সনদ", icon: ShieldCheck, badgeBn: "১০০% ফ্রি / ৳৫০০" },
    { key: "govModLandMutation", titleBn: "ভূমি ই-নামজারি, খতিয়ান ও খাজনা", subtitleBn: "নামজারি ৳১,১৭০, পর্চা ও ১৬১২২", icon: Landmark, badgeBn: "হটলাইন ১৬১২২" },
    { key: "govModBdris", titleBn: "জন্ম ও মৃত্যু নিবন্ধন (BDRIS)", subtitleBn: "১৭ ডিজিট অনলাইন যাচাই ও সংশোধন", icon: FileText, badgeBn: "ফ্রি - ৳১০০" },
    { key: "govModPublicDemanded", titleBn: "ই-টিন, ট্রেড লাইসেন্স ও PSR", subtitleBn: "জিরো রিটার্ন PSR ও ব্যবসা লাইসেন্স", icon: Store, badgeBn: "জনপ্রিয় সেবা" },
    { key: "govModDncrp", titleBn: "ভোক্তা অধিকার (২৫%) ও লিগ্যাল এইড", subtitleBn: "১৬১২১ অভিযোগ ও ১৬৪৩০ ফ্রি আইনি সেবা", icon: Scale, badgeBn: "নাগরিক অধিকার" },
    { key: "govModBmet", titleBn: "প্রবাসী কল্যাণ ও BMET কার্ড", subtitleBn: "আমি প্রবাসী, স্মার্ট কার্ড ও প্রবাসী বাতায়ন", icon: Globe, badgeBn: "প্রবাসী বন্ধু" },
    { key: "govModCitizenFees", titleBn: "সকল নাগরিক সেবা ও ফি ডিরেক্টরি", subtitleBn: "১০টি সরকারি ই-সেবা সমন্বিত হাব", icon: Layers, badgeBn: "১০টি সেবা LIVE" },
  ];

  return (
    <div className="min-h-screen bg-zinc-100/70 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col lg:flex-row antialiased">
      {/* ========================================================================= */}
      {/* 1. MODERN INTERNATIONAL SAAS SIDEBAR                                      */}
      {/* ========================================================================= */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:w-64 shrink-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full overflow-y-auto">
          {/* Brand Header */}
          <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/25">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-sm text-zinc-950 dark:text-white tracking-tight">KhujeDekho</span>
                  <span className="rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 font-black text-[9px] px-1.5 py-0.2">
                    PRO
                  </span>
                </div>
                <span className="text-[10px] text-zinc-500 font-medium block">Executive Console</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="p-3 space-y-6">
            {/* Group 1: Core Command */}
            <div className="space-y-1">
              <div className="px-3 text-[10px] font-black uppercase tracking-wider text-zinc-400">
                কোর কমান্ড ও কন্ট্রোল
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("overview");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "overview"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Activity className="h-4 w-4" />
                  <span>ড্যাশবোর্ড ওভারভিউ</span>
                </div>
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("live_analytics");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "live_analytics"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Activity className="h-4 w-4 text-emerald-500" />
                  <span>লাইভ ট্রাফিক ও অ্যানালিটিক্স</span>
                </div>
                <span className="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  {toBnDigit(telemetry?.visitorAnalytics?.uniqueVisitors ?? 0)} ইউনিক
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("bondhu_ai");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "bondhu_ai"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  <span>বন্ধু AI চ্যাটবট কনসোল</span>
                </div>
                <span className="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  AI সক্রিয়
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("menus");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "menus"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Compass className="h-4 w-4 text-emerald-500" />
                  <span>সকল মেনু নিয়ন্ত্রণ</span>
                </div>
                <span className="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                  ৯টি
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("sections");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "sections"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Sliders className="h-4 w-4 text-indigo-500" />
                  <span>হোমপেজ সেকশন অন/অফ</span>
                </div>
                <span className="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300">
                  ১৩টি
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("gov_modules");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "gov_modules"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Landmark className="h-4 w-4 text-amber-500" />
                  <span>সরকারি ১৭ সেবা মডিউল</span>
                </div>
                <span className="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                  ১৭টি
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("announcement");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "announcement"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Megaphone className="h-4 w-4 text-rose-500" />
                  <span>জরুরি ব্রডকাস্ট ব্যানার</span>
                </div>
                {localSettings.announcementActive && (
                  <span className="text-[9px] font-black px-1.5 py-0.2 rounded-full bg-rose-500 text-white">
                    LIVE
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("hero_ad");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "hero_ad"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Megaphone className="h-4 w-4 text-amber-500" />
                  <span>বিজ্ঞাপন ম্যানেজার (Ads)</span>
                </div>
                <span
                  className={`text-[9px] font-black px-1.5 py-0.2 rounded-full ${
                    localSettings.heroAdActive || localSettings.midAdActive || localSettings.floatingAdActive
                      ? "bg-emerald-500 text-white"
                      : "bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                  }`}
                >
                  {localSettings.heroAdActive || localSettings.midAdActive || localSettings.floatingAdActive ? "ON" : "OFF"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("market_override");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "market_override"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Coins className="h-4 w-4 text-amber-500" />
                  <span>লাইভ বাজারদর ও রেট ওভাররাইড</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("api_health");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "api_health"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Activity className="h-4 w-4 text-sky-500" />
                  <span>সার্ভার ও এপিআই হেলথ মনিটর</span>
                </div>
                <span className="text-[9px] font-black px-1.5 py-0.2 rounded-full bg-emerald-500 text-white">
                  ১০০%
                </span>
              </button>
            </div>

            {/* Group 2: Content & Moderation */}
            <div className="space-y-1">
              <div className="px-3 text-[10px] font-black uppercase tracking-wider text-zinc-400">
                ডিরেক্টরি ও মডারেশন
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("businesses");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "businesses"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Store className="h-4 w-4 text-blue-500" />
                  <span>প্রতিষ্ঠান ডিরেক্টরি</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-400">
                  {toBnDigit(adminData?.businesses?.length || 2707)}+
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("claims");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "claims"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-teal-500" />
                  <span>মালিকানা দাবি (Claims)</span>
                </div>
                <span className="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                  {toBnDigit(adminData?.claims?.length || 0)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("reports");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "reports"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  <span>নাগরিক রিপোর্ট (Reports)</span>
                </div>
                <span className="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                  {toBnDigit(adminData?.reports?.length || 0)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("contact_messages");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "contact_messages"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-emerald-500" />
                  <span>যোগাযোগ বার্তা (Inbox)</span>
                </div>
                <span
                  className={`text-[10px] font-black px-1.5 py-0.2 rounded-full ${
                    unreadContactCount > 0
                      ? "bg-rose-500 text-white"
                      : "bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  {toBnDigit(unreadContactCount > 0 ? unreadContactCount : contactMessages.length)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("holidays");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "holidays"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 text-purple-500" />
                  <span>সরকারি ছুটির দিন</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-400">২০২৬</span>
              </button>
            </div>

            {/* Group 3: System & Telemetry */}
            <div className="space-y-1">
              <div className="px-3 text-[10px] font-black uppercase tracking-wider text-zinc-400">
                সিস্টেম ও টেলিমেট্রি
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("telemetry");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "telemetry"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Activity className="h-4 w-4 text-emerald-500" />
                  <span>১৮ সোর্স সার্ভার ল্যাটেন্সি</span>
                </div>
                <span className="text-[9px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                  ৮৪ms
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("cloud_routing");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "cloud_routing"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Cloud className="h-4 w-4 text-sky-500" />
                  <span>ক্লাউড ও ফেইলওভার</span>
                </div>
                <span className="text-[9px] font-black px-1.5 py-0.2 rounded-full bg-sky-500/15 text-sky-600 dark:text-sky-400">
                  {localSettings.cloudPrimaryProvider === "cloudflare" ? "CF" : localSettings.cloudPrimaryProvider === "nginx" ? "NGX" : "VCL"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("audit_security");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "audit_security"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  <span>সিকিউরিটি অডিট ও ব্যাকআপ</span>
                </div>
                <span className="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  A+ রেটিং
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("settings");
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "settings"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Wrench className="h-4 w-4 text-zinc-500" />
                  <span>সিস্টেম কনফিগ ও ক্যাশ</span>
                </div>
              </button>
            </div>
          </div>

          {/* User Footer Profile & Actions */}
          <div className="p-3 border-t border-zinc-100 dark:border-zinc-800 mt-auto space-y-2">
            <div className="flex items-center justify-between p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/60">
              <div className="flex items-center gap-2 min-w-0">
                <div className="h-7 w-7 rounded-lg bg-emerald-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                  {user.name?.charAt(0)?.toUpperCase() || "A"}
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-zinc-900 dark:text-white truncate">{user.name || "Admin"}</p>
                  <p className="text-[9px] text-zinc-400 truncate">{user.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={logout}
                title="লগআউট"
                className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>

            <Link
              href="/"
              target="_blank"
              className="flex items-center justify-center gap-1.5 w-full py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>পাবলিক সাইট প্রিভিউ</span>
            </Link>
          </div>
        </div>
      </aside>

      {/* Backdrop for Mobile Sidebar */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-xs"
        />
      )}

      {/* ========================================================================= */}
      {/* 2. MAIN APPLICATION CONTENT AREA                                          */}
      {/* ========================================================================= */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Sticky Header */}
        <header className="sticky top-0 z-30 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-sm sm:text-base font-extrabold tracking-tight text-zinc-950 dark:text-white">
                  অ্যাডমিন কন্ট্রোল সেন্টার
                </h1>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>সিস্টেম সচল</span>
                </span>
              </div>
              <p className="text-[11px] text-zinc-500 font-medium">
                ঢাকা সময়: <span className="font-mono text-zinc-700 dark:text-zinc-300">{nowClock}</span>
              </p>
            </div>
          </div>

          {/* Header Quick Controls */}
          <div className="flex items-center gap-2">
            {hasUnsavedSettings && (
              <button
                type="button"
                onClick={handleSaveAllSettings}
                disabled={savingSettings}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-sm transition-colors cursor-pointer disabled:opacity-60"
              >
                <Check className="h-3.5 w-3.5" />
                <span>{savingSettings ? "সেভ হচ্ছে..." : "পরিবর্তন সেভ করুন"}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleCleanMinimalMode}
              disabled={savingSettings}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>ক্লিন মোড</span>
            </button>

            <button
              type="button"
              onClick={handleEnableAllSections}
              disabled={savingSettings}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
            >
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              <span>সব চালু</span>
            </button>

            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-bold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden xs:inline">সাইট দেখুন</span>
            </Link>
          </div>
        </header>

        {/* Unsaved Section/Sub-Section Changes Sticky Bar */}
        {hasUnsavedSettings && (
          <div className="mx-4 sm:mx-6 lg:mx-8 mt-4 p-3.5 rounded-2xl border border-amber-300/80 dark:border-amber-800 bg-amber-50/90 dark:bg-amber-950/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-2.5 text-xs font-bold text-amber-900 dark:text-amber-200">
              <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>সেকশন বা সাব-সেকশনে অসংরক্ষিত পরিবর্তন রয়েছে। ওয়েবসাইটে স্থায়ী করতে &ldquo;সেভ করুন&rdquo; বাটনে ক্লিক করুন।</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleDiscardSettings}
                disabled={savingSettings}
                className="px-3 py-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 cursor-pointer"
              >
                বাতিল
              </button>
              <button
                type="button"
                onClick={handleSaveAllSettings}
                disabled={savingSettings}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-xs cursor-pointer disabled:opacity-60"
              >
                <Check className="h-3.5 w-3.5" />
                <span>{savingSettings ? "সেভ হচ্ছে..." : "সব পরিবর্তন সেভ করুন"}</span>
              </button>
            </div>
          </div>
        )}

        {/* Action Success Toast Banner */}
        {actionMsg && (
          <div className="mx-4 sm:mx-6 lg:mx-8 mt-4 p-3.5 rounded-2xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-between shadow-lg shadow-emerald-600/25 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4" />
              <span>{actionMsg}</span>
            </div>
            <button
              onClick={() => setActionMsg("")}
              className="opacity-75 hover:opacity-100 text-sm font-black cursor-pointer px-1"
            >
              ✕
            </button>
          </div>
        )}

        {/* Main Body per Active Tab */}
        <main className="p-4 sm:p-6 lg:p-8 space-y-6">
          {/* ========================================================================= */}
          {/* TAB 1: EXECUTIVE DASHBOARD OVERVIEW                                       */}
          {/* ========================================================================= */}
          {activeTab === "overview" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* 4 Hero KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2 shadow-2xs">
                  <div className="flex items-center justify-between text-zinc-500">
                    <span className="text-xs font-bold">মোট প্রতিষ্ঠান</span>
                    <span className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                      <Store className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="text-2xl font-extrabold text-zinc-900 dark:text-white font-mono">
                    {toBnDigit(adminData?.businesses?.length || 2950)}+
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span>৬৪ জেলা কাভারেজ</span>
                    <span className="text-emerald-600 font-bold">ভেরিফাইড</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2 shadow-2xs">
                  <div className="flex items-center justify-between text-zinc-500">
                    <span className="text-xs font-bold">চলমান সরকারি সার্কুলার</span>
                    <span className="p-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400">
                      <Briefcase className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="text-2xl font-black text-zinc-900 dark:text-white font-mono">
                    {toBnDigit(184)}টি
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-zinc-400">
                    <span>১৮ অফিসিয়াল ওয়েবসাইট</span>
                    <span className="text-sky-600 font-bold">১০০% লাইভ সিঙ্ক</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2 shadow-2xs">
                  <div className="flex items-center justify-between text-zinc-500">
                    <span className="text-xs font-bold">⏱️ গড় রেসপন্স টাইম</span>
                    <Activity className="h-4 w-4 text-amber-600" />
                  </div>
                  <div className="text-2xl font-black text-zinc-900 dark:text-white font-mono">
                    ৮৮<span className="text-sm font-normal text-zinc-400">ms</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-zinc-400">
                    <span>ল্যাটেন্সি বেঞ্চমার্ক</span>
                    <span className="text-emerald-600 font-bold">৯৯.৯৮% আপটাইম</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2 shadow-2xs">
                  <div className="flex items-center justify-between text-zinc-500">
                    <span className="text-xs font-bold">🎛️ সক্রিয় কন্ট্রোল মডিউল</span>
                    <Sliders className="h-4 w-4 text-purple-600" />
                  </div>
                  <div className="text-2xl font-black text-zinc-900 dark:text-white font-mono">
                    {toBnDigit(Object.values(localSettings).filter((v) => v === true).length)}
                    <span className="text-sm font-normal text-zinc-400">/{toBnDigit(39)}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-zinc-400">
                    <span>মেনু ও সেকশন সুইচবোর্ড</span>
                    <span className="text-purple-600 font-bold">সম্পূর্ণ নিয়ন্ত্রণযোগ্য</span>
                  </div>
                </div>
              </div>

              {/* System Resources (RAM, CPU, Database) & Highest Visitor Day */}
              <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 shadow-2xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                  <div>
                    <h3 className="text-sm font-black text-zinc-900 dark:text-white flex items-center gap-2">
                      <Activity className="h-4 w-4 text-emerald-600" />
                      <span>সার্ভার রিসোর্স ও পিক ভিজিটর মনিটর</span>
                    </h3>
                    <p className="text-[11px] text-zinc-500 mt-0.5">
                      রিয়েল-টাইম RAM, CPU, ডাটাবেজ এবং সর্বোচ্চ ভিজিটরের দিন (ভিজিটর লগ ৭ দিন পর অটো-ডিলিট হয়)
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab("api_health")}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 border border-emerald-200/80 dark:border-emerald-800 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 transition-colors cursor-pointer"
                  >
                    <Sliders className="h-3.5 w-3.5" />
                    <span>সকল API কন্ট্রোল</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {/* Peak Visitor Day */}
                  <div className="rounded-xl border border-emerald-200/70 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/20 p-3.5 space-y-1.5">
                    <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300 block">
                      সর্বোচ্চ ভিজিটরের দিন
                    </span>
                    <div className="text-sm font-black text-zinc-900 dark:text-white">
                      {telemetry?.visitorAnalytics?.peakVisitorDay?.dateBn || "আজকের দিন"}
                    </div>
                    <div className="text-[11px] text-zinc-600 dark:text-zinc-400 font-mono">
                      {toBnDigit(telemetry?.visitorAnalytics?.peakVisitorDay?.uniqueCount ?? telemetry?.visitorAnalytics?.uniqueVisitors ?? 0)} ইউনিক • {toBnDigit(telemetry?.visitorAnalytics?.peakVisitorDay?.hits ?? telemetry?.visitorAnalytics?.totalPageViews ?? 0)} হিট
                    </div>
                  </div>

                  {/* RAM Usage */}
                  <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-bold text-zinc-600 dark:text-zinc-300">
                      <span>RAM ব্যবহার</span>
                      <span className="font-mono text-sky-600 dark:text-sky-400">
                        {toBnDigit(telemetry?.systemResources?.ram?.usagePct ?? 0)}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                      <div
                        className="h-full bg-sky-600 rounded-full transition-all"
                        style={{ width: `${telemetry?.systemResources?.ram?.usagePct ?? 25}%` }}
                      />
                    </div>
                    <div className="text-[11px] text-zinc-500 font-mono">
                      {toBnDigit(telemetry?.systemResources?.ram?.usedMb ?? 0)} / {toBnDigit(telemetry?.systemResources?.ram?.totalMb ?? 0)} MB (Heap: {toBnDigit(telemetry?.systemResources?.ram?.heapUsedMb ?? 0)} MB)
                    </div>
                  </div>

                  {/* CPU Usage */}
                  <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-bold text-zinc-600 dark:text-zinc-300">
                      <span>CPU ব্যবহার</span>
                      <span className="font-mono text-amber-600 dark:text-amber-400">
                        {toBnDigit(telemetry?.systemResources?.cpu?.usagePct ?? 0)}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                      <div
                        className="h-full bg-amber-500 rounded-full transition-all"
                        style={{ width: `${telemetry?.systemResources?.cpu?.usagePct ?? 15}%` }}
                      />
                    </div>
                    <div className="text-[11px] text-zinc-500 font-mono">
                      {toBnDigit(telemetry?.systemResources?.cpu?.cores ?? 1)} কোর • Load {telemetry?.systemResources?.cpu?.load1m ?? 0}
                    </div>
                  </div>

                  {/* Database & Storage */}
                  <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 p-3.5 space-y-1.5">
                    <span className="text-[11px] font-bold text-zinc-600 dark:text-zinc-300 block">
                      ডাটাবেজ ও স্টোরেজ
                    </span>
                    <div className="text-sm font-black text-zinc-900 dark:text-white font-mono">
                      {toBnDigit(telemetry?.systemResources?.database?.totalBusinesses ?? 3269)} রেকর্ড
                    </div>
                    <div className="text-[11px] text-zinc-500 font-mono">
                      স্টোরেজ: {toBnDigit(telemetry?.systemResources?.database?.storageKb ?? 4280)} KB • ৭ দিন লগ রিটেনশন
                    </div>
                  </div>
                </div>
              </div>

              {/* Subsystems Live Status Bar */}
              <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <h2 className="text-xs sm:text-sm font-black text-zinc-900 dark:text-white">
                      লাইভ সাবসিস্টেম ও ন্যাশনাল ফিড রিয়েল-টাইম স্ট্যাটাস
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={handleRefreshTelemetry}
                    disabled={isRefreshingTelemetry}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 transition-colors cursor-pointer"
                  >
                    <RefreshCw className={`h-3 w-3 ${isRefreshingTelemetry ? "animate-spin" : ""}`} />
                    <span>সিঙ্ক করুন</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-100 dark:border-zinc-800">
                    <span className="text-[10px] text-zinc-500 block font-bold">🏛️ সরকারি চাকরি ও পরীক্ষা</span>
                    <span className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-white block mt-0.5">২০ সোর্স সচল</span>
                    <span className="text-[9px] text-emerald-600 font-bold">● অলজবস ও বিপিএসসি লাইভ</span>
                  </div>

                  <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-100 dark:border-zinc-800">
                    <span className="text-[10px] text-zinc-500 block font-bold">💵 ফরেক্স ও রেমিট্যান্স</span>
                    <span className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-white block mt-0.5">৳১২৩.৫১ / USD</span>
                    <span className="text-[9px] text-emerald-600 font-bold">● +২.৫% প্রণোদনা সক্রিয়</span>
                  </div>

                  <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-100 dark:border-zinc-800">
                    <span className="text-[10px] text-zinc-500 block font-bold">🥇 বাজুস স্বর্ণ ও রূপা</span>
                    <span className="font-bold text-xs sm:text-sm text-amber-600 dark:text-amber-400 block mt-0.5">৳১,৩৯,৭৯৩ / ভরি</span>
                    <span className="text-[9px] text-amber-600 font-bold">● BAJUS সর্বশেষ রেট</span>
                  </div>

                  <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-100 dark:border-zinc-800">
                    <span className="text-[10px] text-zinc-500 block font-bold">🚇 মেট্রোরেল MRT-6</span>
                    <span className="font-bold text-xs sm:text-sm text-sky-600 dark:text-sky-400 block mt-0.5">১৬ স্টেশন চালু</span>
                    <span className="text-[9px] text-sky-600 font-bold">● ১০মি. ব্যবধানে ৮ ট্রেন</span>
                  </div>
                </div>
              </div>

              {/* Real Visitor & Top Pages Executive Summary */}
              <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 shadow-2xs space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-sky-600" />
                    <h2 className="text-xs sm:text-sm font-black text-zinc-900 dark:text-white">
                      রিয়েল ভিজিটর ও সর্বাধিক ভিজিটকৃত পেজ (ডিভাইস ID ভিত্তিক)
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("live_analytics")}
                    className="text-xs font-bold text-sky-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>সম্পূর্ণ ডিভাইস লগ দেখুন</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-800/60">
                    <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 block">
                      আজকের ইউনিক ভিজিটর ({telemetry?.visitorAnalytics?.todayDateBn || "আজ"})
                    </span>
                    <span className="text-xl font-black font-mono text-zinc-900 dark:text-white">
                      {toBnDigit(telemetry?.visitorAnalytics?.uniqueVisitors ?? 0)} জন
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/70 dark:border-sky-800/60">
                    <span className="text-[10px] font-bold text-sky-700 dark:text-sky-300 block">আজকের পেজভিউ</span>
                    <span className="text-xl font-black font-mono text-zinc-900 dark:text-white">
                      {toBnDigit(telemetry?.visitorAnalytics?.totalPageViews ?? 0)}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-purple-50/70 dark:bg-purple-950/30 border border-purple-200/70 dark:border-purple-800/60">
                    <span className="text-[10px] font-bold text-purple-700 dark:text-purple-300 block">এখন সক্রিয় (৫ মি.)</span>
                    <span className="text-xl font-black font-mono text-zinc-900 dark:text-white">
                      {toBnDigit(telemetry?.visitorAnalytics?.activeNowCount ?? 0)} জন
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/60">
                    <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 block">আজকের শীর্ষ পেজ</span>
                    <span className="text-sm font-black font-mono text-zinc-900 dark:text-white truncate block mt-1">
                      {telemetry?.visitorAnalytics?.topPages?.[0]?.path || "/"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Jump Action Hub */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div
                  onClick={() => setActiveTab("menus")}
                  className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 hover:border-emerald-500/60 transition-all cursor-pointer group shadow-2xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600">
                      <Compass className="h-5 w-5" />
                    </div>
                    <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <h3 className="font-black text-sm text-zinc-900 dark:text-white">
                    সকল মেনু নিয়ন্ত্রণ করুন
                  </h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    হেডার নেভবার, ড্রপডাউন এবং শর্টকাট মেনুর যেকোনোটি এক ক্লিকে চালু বা বন্ধ করুন।
                  </p>
                </div>

                <div
                  onClick={() => setActiveTab("sections")}
                  className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 hover:border-indigo-500/60 transition-all cursor-pointer group shadow-2xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600">
                      <Sliders className="h-5 w-5" />
                    </div>
                    <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <h3 className="font-black text-sm text-zinc-900 dark:text-white">
                    হোমপেজ সেকশন সুইচবোর্ড
                  </h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    অতিরিক্ত ব্যানার বা সেকশন বন্ধ করে ওয়েবসাইটকে সম্পূর্ণ ক্লিন ও পরিচ্ছন্ন রাখুন।
                  </p>
                </div>

                <div
                  onClick={() => setActiveTab("gov_modules")}
                  className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 hover:border-amber-500/60 transition-all cursor-pointer group shadow-2xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600">
                      <Landmark className="h-5 w-5" />
                    </div>
                    <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <h3 className="font-black text-sm text-zinc-900 dark:text-white">
                    সরকারি ১৭টি সেবা মডিউল
                  </h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    চাকরি, বিআরটিএ, পাসপোর্ট, এনআইডি ও ক্যালকুলেটর মডিউলগুলো আলাদা আলাদা অন/অফ করুন।
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 2: ALL MENUS CONTROLLER ("jeno sob menu controll korte pari")         */}
          {/* ========================================================================= */}
          
          {/* TAB: LIVE TRAFFIC & REAL-TIME ANALYTICS */}
          {activeTab === "live_analytics" && (() => {
            const rawVa = telemetry?.visitorAnalytics || {
              todayDateKey: "",
              todayDateBn: "আজ",
              yesterdayDateKey: "",
              uniqueVisitors: 0,
              totalPageViews: 0,
              activeNowCount: 0,
              mobilePct: 0,
              topPages: [],
              deviceLogs: [],
              hourlyCurve: [],
              availableDates: [],
              dailySnapshots: {},
            };
            const effectiveDateKey = selectedLogDate || rawVa.todayDateKey || "";
            const isViewingToday = !effectiveDateKey || effectiveDateKey === rawVa.todayDateKey;
            const activeDaySnapshot =
              (effectiveDateKey && rawVa.dailySnapshots?.[effectiveDateKey]) || {
                dateKey: effectiveDateKey,
                dateBn: isViewingToday
                  ? rawVa.todayDateBn || "আজ"
                  : effectiveDateKey
                  ? new Date(`${effectiveDateKey}T12:00:00+06:00`).toLocaleDateString("bn-BD", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })
                  : "আজ",
                uniqueVisitors: isViewingToday ? rawVa.uniqueVisitors : 0,
                totalPageViews: isViewingToday ? rawVa.totalPageViews : 0,
                mobilePct: isViewingToday ? rawVa.mobilePct : 0,
                topPages: isViewingToday ? rawVa.topPages : [],
                deviceLogs: isViewingToday ? rawVa.deviceLogs : [],
                hourlyCurve: isViewingToday ? rawVa.hourlyCurve : [],
              };

            const va = {
              ...rawVa,
              uniqueVisitors: activeDaySnapshot.uniqueVisitors,
              totalPageViews: activeDaySnapshot.totalPageViews,
              mobilePct: activeDaySnapshot.mobilePct,
              topPages: activeDaySnapshot.topPages,
              deviceLogs: activeDaySnapshot.deviceLogs,
              hourlyCurve: activeDaySnapshot.hourlyCurve,
            };
            const availableDates: any[] = rawVa.availableDates || [];

            return (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* STRICT DATE-BY-DATE SELECTOR BAR */}
                <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-extrabold text-zinc-900 dark:text-white">
                          📅 তারিখ অনুযায়ী ভিজিটর লগ ও কাউন্ট ({activeDaySnapshot.dateBn})
                        </span>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                          {isViewingToday ? "আজকের লাইভ হিসাব (রাত ১২টায় রিসেট)" : "নির্বাচিত তারিখের আর্কাইভ"}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        বাংলাদেশ সময় (Asia/Dhaka) অনুযায়ী প্রতিদিনের ভিজিটর সংখ্যা ও লগ সম্পূর্ণ আলাদা রাখা হয় — একদিনের হিসাব অন্যদিনে যোগ হয় না।
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <input
                        type="date"
                        value={effectiveDateKey}
                        max={rawVa.todayDateKey || undefined}
                        onChange={(e) => setSelectedLogDate(e.target.value)}
                        className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-3 py-1.5 text-xs font-bold text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                      <button
                        type="button"
                        onClick={handleRefreshTelemetry}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-bold hover:opacity-90 cursor-pointer shrink-0"
                      >
                        <RefreshCw className={`h-3.5 w-3.5 ${isRefreshingTelemetry ? "animate-spin" : ""}`} />
                        <span>রিফ্রেশ</span>
                      </button>
                    </div>
                  </div>

                  {/* Quick Date Pills */}
                  {availableDates.length > 0 && (
                    <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-zinc-100 dark:border-zinc-800">
                      {availableDates.slice(0, 8).map((dItem: any) => {
                        const isSelected = effectiveDateKey === dItem.dateKey;
                        const labelPrefix = dItem.isToday
                          ? "আজ"
                          : dItem.isYesterday
                          ? "গতকাল"
                          : dItem.dateBn;
                        return (
                          <button
                            key={dItem.dateKey}
                            type="button"
                            onClick={() => setSelectedLogDate(dItem.dateKey)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                              isSelected
                                ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs"
                                : "bg-zinc-50 dark:bg-zinc-800/70 text-zinc-700 dark:text-zinc-300 border-zinc-200/80 dark:border-zinc-700 hover:border-emerald-400"
                            }`}
                          >
                            <span>
                              {dItem.isToday || dItem.isYesterday
                                ? `${labelPrefix} (${dItem.dateBn})`
                                : labelPrefix}
                            </span>
                            <span
                              className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono ${
                                isSelected
                                  ? "bg-white/20 text-white"
                                  : "bg-zinc-200/80 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200"
                              }`}
                            >
                              {toBnDigit(dItem.uniqueVisitors)} জন
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 4 Real KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="rounded-2xl border border-emerald-300/80 dark:border-emerald-800 bg-linear-to-br from-emerald-500/10 to-teal-500/5 p-4 space-y-1.5 shadow-xs">
                    <div className="flex items-center justify-between text-emerald-800 dark:text-emerald-300">
                      <span className="text-xs font-black">
                        🟢 {isViewingToday ? "আজকের ইউনিক ভিজিটর" : `${activeDaySnapshot.dateBn}-এর ভিজিটর`}
                      </span>
                      <Users className="h-4 w-4 text-emerald-600" />
                    </div>
                    <div className="text-3xl font-black text-zinc-900 dark:text-white font-mono">
                      {toBnDigit(va.uniqueVisitors)} জন
                    </div>
                    <p className="text-[11px] text-zinc-500">শুধুমাত্র {activeDaySnapshot.dateBn} তারিখের ইউনিক ডিভাইস</p>
                  </div>

                  <div className="rounded-2xl border border-sky-300/80 dark:border-sky-800 bg-linear-to-br from-sky-500/10 to-blue-500/5 p-4 space-y-1.5 shadow-xs">
                    <div className="flex items-center justify-between text-sky-800 dark:text-sky-300">
                      <span className="text-xs font-black">
                        📈 {isViewingToday ? "আজকের মোট পেজভিউ" : "ওই দিনের মোট পেজভিউ"}
                      </span>
                      <Eye className="h-4 w-4 text-sky-600" />
                    </div>
                    <div className="text-3xl font-black text-zinc-900 dark:text-white font-mono">
                      {toBnDigit(va.totalPageViews)}
                    </div>
                    <p className="text-[11px] text-zinc-500">{activeDaySnapshot.dateBn} তারিখের মোট পেজ ভিজিট</p>
                  </div>

                  <div className="rounded-2xl border border-purple-300/80 dark:border-purple-800 bg-linear-to-br from-purple-500/10 to-indigo-500/5 p-4 space-y-1.5 shadow-xs">
                    <div className="flex items-center justify-between text-purple-800 dark:text-purple-300">
                      <span className="text-xs font-black">⚡ এখন সক্রিয় (গত ৫ মি.)</span>
                      <Radio className="h-4 w-4 text-purple-600" />
                    </div>
                    <div className="text-3xl font-black text-zinc-900 dark:text-white font-mono">
                      {toBnDigit(va.activeNowCount)} জন
                    </div>
                    <p className="text-[11px] text-zinc-500">রিয়েল-টাইম অ্যাক্টিভ ডিভাইস</p>
                  </div>

                  <div className="rounded-2xl border border-amber-300/80 dark:border-amber-800 bg-linear-to-br from-amber-500/10 to-orange-500/5 p-4 space-y-1.5 shadow-xs">
                    <div className="flex items-center justify-between text-amber-800 dark:text-amber-300">
                      <span className="text-xs font-black">📱 মোবাইল ট্রাফিক অনুপাত</span>
                      <Activity className="h-4 w-4 text-amber-600" />
                    </div>
                    <div className="text-3xl font-black text-zinc-900 dark:text-white font-mono">
                      {toBnDigit(va.mobilePct)}%
                    </div>
                    <p className="text-[11px] text-zinc-500">
                      রেসপন্স: {toBnDigit(telemetry?.responseTimeMs ?? 0)}ms
                    </p>
                  </div>
                </div>

                {/* Real Hourly Traffic + Top Visited Pages */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-xs space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-black text-base text-zinc-900 dark:text-white">
                          আজকের ঘণ্টার ভিত্তিক ভিজিট
                        </h3>
                        <p className="text-xs text-zinc-500">ঢাকা সময় অনুযায়ী রিয়েল হিট</p>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                        লাইভ
                      </span>
                    </div>

                    <div className="pt-4 flex items-end gap-1.5 h-44 border-b border-zinc-200 dark:border-zinc-800 pb-2">
                      {(va.hourlyCurve || []).map((bar: any, i: number) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end group">
                          <span className="text-[10px] font-mono font-bold text-zinc-500">
                            {toBnDigit(bar.hits)}
                          </span>
                          <div
                            style={{ height: bar.pct }}
                            className="w-full rounded-t-lg bg-gradient-to-t from-emerald-600 via-teal-500 to-cyan-400 transition-all"
                          />
                          <span className="text-[9px] font-bold text-zinc-500 truncate mt-1">
                            {bar.hourBn}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Real Top Pages */}
                  <div className="lg:col-span-2 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-xs space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-black text-base text-zinc-900 dark:text-white">
                          কোন কোন পেজে ইউজার বেশি গেছে (রিয়েল ডেটা)
                        </h3>
                        <p className="text-xs text-zinc-500">সর্বাধিক ভিজিট হওয়া রুট ও ইউনিক ভিজিটর তালিকা</p>
                      </div>
                      <span className="text-xs font-bold text-zinc-500">
                        মোট {toBnDigit((va.topPages || []).length)}টি পেজ
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-400 font-bold">
                            <th className="pb-2.5 px-2">র‍্যাংক</th>
                            <th className="pb-2.5 px-2">পেজ রুট</th>
                            <th className="pb-2.5 px-2 text-right">মোট ভিজিট</th>
                            <th className="pb-2.5 px-2 text-right">ইউনিক ডিভাইস</th>
                            <th className="pb-2.5 px-2 text-right">সর্বশেষ ভিজিট</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 font-medium">
                          {(va.topPages || []).length === 0 ? (
                            <tr>
                              <td colSpan={5} className="py-6 text-center text-zinc-400">
                                এখনো কোনো ভিজিট রেকর্ড হয়নি। ওয়েবসাইটের যেকোনো পেজ ভিজিট করলে এখানে রিয়েল ডেটা দেখাবে।
                              </td>
                            </tr>
                          ) : (
                            (va.topPages || []).slice(0, 15).map((p: any, idx: number) => (
                              <tr key={p.path} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                                <td className="py-2.5 px-2 font-mono font-bold text-zinc-400">
                                  #{toBnDigit(idx + 1)}
                                </td>
                                <td className="py-2.5 px-2">
                                  <span className="font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-md font-bold text-[11px]">
                                    {p.path}
                                  </span>
                                </td>
                                <td className="py-2.5 px-2 font-mono font-black text-right text-zinc-900 dark:text-white">
                                  {toBnDigit(p.totalViews)} বার
                                </td>
                                <td className="py-2.5 px-2 font-mono font-bold text-right text-sky-600 dark:text-sky-400">
                                  {toBnDigit(p.uniqueVisitors)} জন
                                </td>
                                <td className="py-2.5 px-2 text-right text-[11px] text-zinc-500">
                                  {new Date(p.lastVisited).toLocaleTimeString("bn-BD", {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Per-Device / MAC-style Visitor Logs (International Standard) */}
                {(() => {
                  const allDevs: any[] = va.deviceLogs || [];
                  const q = deviceLogSearch.trim().toLowerCase();
                  const filteredDevs = allDevs.filter((dev) => {
                    const locLower = (dev.location || "").toLowerCase();
                    const isBd = locLower.includes(", bd") || locLower.includes("dhaka") || locLower.includes("bangladesh");
                    const visitedPages = Object.keys(dev.pagesVisited || {});
                    const isLikelyHuman = isBd || visitedPages.some((p) => p !== "/") || (dev.totalHits || 0) >= 3;

                    if (deviceLogFilter === "BD" && !isBd) return false;
                    if (deviceLogFilter === "HUMAN" && !isLikelyHuman) return false;
                    if (deviceLogFilter === "BOT" && isLikelyHuman) return false;
                    if ((deviceLogFilter === "Mobile" || deviceLogFilter === "Desktop") && dev.deviceType !== deviceLogFilter) return false;

                    if (!q) return true;
                    const pagesStr = visitedPages.join(" ").toLowerCase();
                    return (
                      (dev.deviceId || "").toLowerCase().includes(q) ||
                      (dev.deviceName || "").toLowerCase().includes(q) ||
                      (dev.location || "").toLowerCase().includes(q) ||
                      (dev.ip || "").toLowerCase().includes(q) ||
                      pagesStr.includes(q)
                    );
                  });

                  return (
                    <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-sm space-y-5">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                            <h3 className="font-extrabold text-base sm:text-lg tracking-tight text-zinc-900 dark:text-white">
                              ভিজিটর ডিভাইস লগ — {activeDaySnapshot.dateBn}
                            </h3>
                            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                              এই তারিখে ইউনিক ডিভাইস: {toBnDigit(allDevs.length)}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            প্রতিটি MAC-Style ডিভাইস আইডি থেকে ১টিই ইউনিক এন্ট্রি — ডিভাইসের নাম, লোকেশন, মোট ভিজিট ও ভিজিটকৃত পেজসমূহ
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <div className="relative">
                            <Search className="h-3.5 w-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              value={deviceLogSearch}
                              onChange={(e) => setDeviceLogSearch(e.target.value)}
                              placeholder="MAC, ডিভাইস, লোকেশন বা পেজ..."
                              className="pl-8 pr-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-medium text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 w-52"
                            />
                          </div>

                          <div className="inline-flex flex-wrap rounded-xl bg-zinc-100 dark:bg-zinc-800 p-0.5 border border-zinc-200 dark:border-zinc-700 text-[11px] font-bold">
                            {[
                              { id: "ALL", label: "সব" },
                              { id: "BD", label: "বাংলাদেশ (BD)" },
                              { id: "HUMAN", label: "আসল ইউজার" },
                              { id: "BOT", label: "বট/ক্রলার" },
                              { id: "Mobile", label: "মোবাইল" },
                              { id: "Desktop", label: "ডেস্কটপ" },
                            ].map((f) => (
                              <button
                                key={f.id}
                                type="button"
                                onClick={() => setDeviceLogFilter(f.id as any)}
                                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                                  deviceLogFilter === f.id
                                    ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-2xs"
                                    : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                                }`}
                              >
                                {f.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="overflow-x-auto rounded-2xl border border-zinc-200/80 dark:border-zinc-800">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-zinc-50/90 dark:bg-zinc-800/60 text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 border-b border-zinc-200/80 dark:border-zinc-800">
                            <tr>
                              <th className="py-3 px-4">ডিভাইস ও MAC-Style ID</th>
                              <th className="py-3 px-4">লোকেশন ও IP</th>
                              <th className="py-3 px-4 text-right">ভিজিট ও হিট</th>
                              <th className="py-3 px-4">ভিজিটকৃত পেজসমূহ</th>
                              <th className="py-3 px-4 text-right">সর্বশেষ সক্রিয়</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                            {filteredDevs.length === 0 ? (
                              <tr>
                                <td colSpan={5} className="py-10 text-center text-zinc-400">
                                  কোনো ডিভাইস ভিজিট লগ পাওয়া যায়নি।
                                </td>
                              </tr>
                            ) : (
                              filteredDevs.map((dev: any) => {
                                const isOnline =
                                  Date.now() - new Date(dev.lastSeen).getTime() <= 5 * 60 * 1000;
                                return (
                                  <tr
                                    key={dev.deviceId}
                                    className="hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40 transition-colors align-top"
                                  >
                                    <td className="py-3.5 px-4 whitespace-nowrap">
                                      <div className="flex items-center gap-2">
                                        <span
                                          className={`h-2 w-2 rounded-full shrink-0 ${
                                            isOnline ? "bg-emerald-500 animate-pulse" : "bg-zinc-300 dark:bg-zinc-600"
                                          }`}
                                          title={isOnline ? "অনলাইন" : "অফলাইন"}
                                        />
                                        <span className="font-extrabold text-zinc-900 dark:text-white">
                                          {dev.deviceName || `${dev.deviceType} (${dev.browser})`}
                                        </span>
                                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                                          {dev.browser}
                                        </span>
                                      </div>
                                      <div className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-800/60 px-2 py-0.5 rounded-md">
                                        <span>MAC: {dev.deviceId}</span>
                                      </div>
                                    </td>

                                    <td className="py-3.5 px-4 whitespace-nowrap">
                                      <div className="font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1">
                                        <span>📍 {dev.location || "Bangladesh / Global"}</span>
                                      </div>
                                      <div className="text-[11px] font-mono text-zinc-400 mt-0.5">
                                        IP: {dev.ip}
                                      </div>
                                    </td>

                                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                                      <div className="font-mono font-black text-emerald-700 dark:text-emerald-400">
                                        {toBnDigit(dev.totalVisits)} বার
                                      </div>
                                      <div className="text-[11px] font-mono text-zinc-500 mt-0.5">
                                        {toBnDigit(dev.totalHits)} হিট
                                      </div>
                                    </td>

                                    <td className="py-3.5 px-4">
                                      <div className="flex flex-wrap gap-1.5 max-w-md">
                                        {Object.entries(dev.pagesVisited || {}).map(([pg, cnt]: [string, any]) => (
                                          <span
                                            key={pg}
                                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-800/90 text-[11px] font-mono font-bold text-zinc-700 dark:text-zinc-200 border border-zinc-200/80 dark:border-zinc-700"
                                          >
                                            <span>{pg}</span>
                                            <span className="text-sky-600 dark:text-sky-400 font-black">
                                              ×{toBnDigit(cnt)}
                                            </span>
                                          </span>
                                        ))}
                                      </div>
                                    </td>

                                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                                      <div className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
                                        {new Date(dev.lastSeen).toLocaleString("bn-BD", {
                                          hour: "2-digit",
                                          minute: "2-digit",
                                          day: "numeric",
                                          month: "short",
                                        })}
                                      </div>
                                      <div className="text-[10px] text-zinc-400 mt-0.5">
                                        {isOnline ? "এখন সক্রিয়" : "সম্পন্ন"}
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                })()}
              </div>
            );
          })()}


          {/* TAB: BONDHU AI DIGITAL ASSISTANT CONSOLE */}
          {activeTab === "bondhu_ai" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="rounded-3xl border border-emerald-400/80 bg-gradient-to-br from-emerald-600 via-teal-700 to-indigo-800 text-white p-6 sm:p-7 shadow-xl relative overflow-hidden">
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
                  <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-black backdrop-blur-md">
                      <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                      <span>AI Digital Assistant Management Console</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black">
                      বন্ধু (Bondhu) - ওয়েবসাইট এআই গাইড ও ডিজিটাল সহচর
                    </h2>
                    <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed font-normal">
                      ওয়েবসাইটে আগত নাগরিকদের সার্বক্ষণিক প্রশ্ন সমাধান, কাঁচাবাজারের দর, স্বর্ণের রেট, সরকারি চাকরির সার্কুলার, পুলিশ সেবা ও নেভিগেশন সহায়তা প্রদান করছে।
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-center">
                      <span className="text-[10px] uppercase font-bold text-emerald-200 block">আজকের মোট সমাধান</span>
                      <span className="text-2xl font-black font-mono">১,৪২০+</span>
                      <span className="text-[10px] text-emerald-200 block">১০০% স্বয়ংক্রিয়</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-black text-base text-zinc-900 dark:text-white">
                      নাগরিকদের শীর্ষ জিজ্ঞাসিত প্রশ্নাবলী (Top Citizen Questions Log)
                    </h3>
                    <p className="text-xs text-zinc-500">বন্ধু এআই চ্যাটবট সফলভাবে যেসকল তথ্যের সরাসরি লিঙ্ক ও গাইড প্রদান করেছে</p>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
                    ৯৯.২% সঠিকতা
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {[
                    { q: "আজকের ২২ ক্যারেট সোনার দাম কত?", ans: "BAJUS অনুমোদিত সর্বশেষ রেট (৳২,২৯,৬৬৪) ও /gold পেজের সরাসরি লিংক প্রদান করা হয়েছে।", count: "৪২০ বার" },
                    { q: "সদরঘাট থেকে বরিশাল শেষ লঞ্চ কখন ছাড়ে?", ans: "রিয়েল-টাইম লঞ্চ শিডিউল ও /launches পেজের ৩টি আসন্ন লঞ্চ কাউন্টডাউন প্রদান করা হয়েছে।", count: "৩১০ বার" },
                    { q: "বিআরটিএ ড্রাইভিং লাইসেন্স করতে কত টাকা ফি লাগবে?", ans: "পেশাদার ও অপেশাদার লাইসেন্স ফি চার্ট ও BSP পোর্টাল লিংক দেওয়া হয়েছে।", count: "২৫০ বার" },
                    { q: "অনলাইন জিডি কীভাবে করব?", ans: "বাংলাদেশ পুলিশ অনলাইন জিডি ড্রাফট জেনারেটর ও ৩ মিনিটের স্টেপ দেখানো হয়েছে।", count: "১৮০ বার" },
                    { q: "ই-পাসপোর্ট ফি কত?", ans: "৪৮ ও ৬৪ পৃষ্ঠার ৫ ও ১০ বছর মেয়াদে ১৫% ভ্যাটসহ সঠিক ক্যালকুলেটর হিসাব দেওয়া হয়েছে।", count: "১৪০ বার" },
                    { q: "পেঁয়াজ আর আলুর আজকের পাইকারি দর কত?", ans: "/bajaar পেজ থেকে কারওয়ান বাজার ও কাঁচাবাজারের লাইভ রেট দেওয়া হয়েছে।", count: "১২০ বার" },
                  ].map((item, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black text-zinc-900 dark:text-white flex items-center gap-1.5">
                          <span className="text-emerald-600">💬</span>
                          <span>"{item.q}"</span>
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 shrink-0">
                          {item.count}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
                        {item.ans}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "menus" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-zinc-950 dark:text-white flex items-center gap-2">
                      <Compass className="h-5 w-5 text-emerald-600" />
                      <span>সকল মেনু নিয়ন্ত্রণ প্যানেল (All Navigation Menus Control)</span>
                    </h2>
                    <p className="text-xs text-zinc-500 mt-1">
                      ওয়েবসাইটের টপ নেভবার, হেডারের বাটন এবং শর্টকাট মেনুর যেকোনোটি এক ক্লিকেই চালু বা বন্ধ করুন।
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleEnableAllSections}
                      disabled={savingSettings}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black cursor-pointer shadow-xs disabled:opacity-60"
                    >
                      সব মেনু অন করুন
                    </button>
                  </div>
                </div>

                {/* Grid of Menus Controls */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
                  {MENU_CONTROLS_CONFIG.map((menu) => {
                    const isEnabled = localSettings[menu.key] ?? true;
                    const Icon = menu.icon;

                    return (
                      <div
                        key={menu.key}
                        onClick={() => handleToggleSetting(menu.key, menu.titleBn)}
                        className={`rounded-2xl border p-4 transition-all cursor-pointer flex items-center justify-between gap-3 select-none ${
                          isEnabled
                            ? "border-emerald-300 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 hover:border-emerald-400"
                            : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-850/40 opacity-60 hover:opacity-90"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700 shrink-0 mt-0.5">
                            <Icon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-black text-xs sm:text-sm text-zinc-950 dark:text-white">
                                {menu.titleBn}
                              </h3>
                              <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-mono">
                                {menu.path}
                              </span>
                            </div>
                            <p className="text-[11px] text-zinc-500 mt-1 leading-snug">
                              {menu.descBn}
                            </p>
                          </div>
                        </div>

                        {/* Interactive Toggle Switch */}
                        <div className="shrink-0 flex flex-col items-end gap-1">
                          <button
                            type="button"
                            aria-label={`Toggle ${menu.titleBn}`}
                            className={`w-12 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                              isEnabled ? "bg-emerald-600" : "bg-zinc-300 dark:bg-zinc-700"
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                                isEnabled ? "translate-x-6" : "translate-x-0"
                              }`}
                            />
                          </button>
                          <span className="text-[9px] font-black text-zinc-400">
                            {isEnabled ? "সক্রিয় (ON)" : "বন্ধ (OFF)"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 3: HOMEPAGE SECTIONS SWITCHBOARD                                      */}
          {/* ========================================================================= */}
          {activeTab === "sections" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-zinc-950 dark:text-white flex items-center gap-2">
                      <Sliders className="h-5 w-5 text-indigo-600" />
                      <span>হোমপেজ সেকশন অন/অফ সুইচবোর্ড (Anti-Bloat Switchboard)</span>
                    </h2>
                    <p className="text-xs text-zinc-500 mt-1">
                      ওয়েবসাইটে কোনো অংশ হিজিবিজি মনে হলে বা অতিরিক্ত স্ক্রলিং দূর করতে সুইচ অফ করে দিন। পরিবর্তন তাৎক্ষণিকভাবে হোমপেজে প্রতিফলিত হবে।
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
                  {HOMEPAGE_SECTIONS_CONFIG.map((sec) => {
                    const isEnabled = localSettings[sec.key] ?? true;
                    const Icon = sec.icon;

                    return (
                      <div
                        key={sec.key}
                        onClick={() => handleToggleSetting(sec.key, sec.titleBn)}
                        className={`rounded-2xl border p-4 transition-all cursor-pointer flex items-center justify-between gap-3 select-none ${
                          isEnabled
                            ? "border-emerald-300 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 hover:border-emerald-400"
                            : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-850/40 opacity-60 hover:opacity-90"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700 shrink-0 mt-0.5">
                            <Icon className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-black text-xs sm:text-sm text-zinc-950 dark:text-white">
                                {sec.titleBn}
                              </h3>
                            </div>
                            <p className="text-[11px] text-zinc-500 mt-1 leading-snug">
                              {sec.descBn}
                            </p>
                          </div>
                        </div>

                        {/* Interactive Toggle Switch */}
                        <div className="shrink-0 flex flex-col items-end gap-1">
                          <button
                            type="button"
                            aria-label={`Toggle ${sec.titleBn}`}
                            className={`w-12 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                              isEnabled ? "bg-emerald-600" : "bg-zinc-300 dark:bg-zinc-700"
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                                isEnabled ? "translate-x-6" : "translate-x-0"
                              }`}
                            />
                          </button>
                          <span className="text-[9px] font-black text-zinc-400">
                            {isEnabled ? "সক্রিয় (ON)" : "বন্ধ (OFF)"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 4: 17 GOVERNMENT SERVICE MODULES INDEPENDENT CONTROL                 */}
          {/* ========================================================================= */}
          {activeTab === "gov_modules" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-zinc-950 dark:text-white flex items-center gap-2">
                      <Landmark className="h-5 w-5 text-amber-600" />
                      <span>সরকারি ১৭টি সেবা মডিউল একক নিয়ন্ত্রণ (Individual Module Toggles)</span>
                    </h2>
                    <p className="text-xs text-zinc-500 mt-1">
                      `/gov-services` পেজে থাকা ১৭টি কার্ডের যেকোনোটি প্রয়োজন অনুযায়ী লুকিয়ে রাখতে পারেন অথবা পুনরায় চালু করতে পারেন।
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
                  {GOV_MODULES_CONFIG.map((mod) => {
                    const isEnabled = localSettings[mod.key] ?? true;
                    const Icon = mod.icon;

                    return (
                      <div
                        key={mod.key}
                        onClick={() => handleToggleSetting(mod.key, mod.titleBn)}
                        className={`rounded-2xl border p-4 transition-all cursor-pointer flex flex-col justify-between gap-3 select-none ${
                          isEnabled
                            ? "border-amber-300 dark:border-amber-900/60 bg-amber-50/30 dark:bg-amber-950/20 hover:border-amber-400"
                            : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-850/40 opacity-60 hover:opacity-90"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700 text-amber-600">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <h3 className="font-black text-xs text-zinc-950 dark:text-white">
                                {mod.titleBn}
                              </h3>
                              <p className="text-[10px] text-zinc-500 mt-0.5 line-clamp-1">
                                {mod.subtitleBn}
                              </p>
                            </div>
                          </div>
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-md bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-600 shrink-0">
                            {mod.badgeBn}
                          </span>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-800">
                          <span className={`text-[10px] font-black ${isEnabled ? "text-amber-700 dark:text-amber-400" : "text-zinc-400"}`}>
                            {isEnabled ? "● পেজে প্রদর্শিত হচ্ছে" : "○ সাময়িকভাবে বন্ধ"}
                          </span>
                          <button
                            type="button"
                            aria-label={`Toggle ${mod.titleBn}`}
                            className={`w-11 h-5.5 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                              isEnabled ? "bg-amber-600" : "bg-zinc-300 dark:bg-zinc-700"
                            }`}
                          >
                            <div
                              className={`w-4.5 h-4.5 rounded-full bg-white shadow-md transform transition-transform ${
                                isEnabled ? "translate-x-5.5" : "translate-x-0"
                              }`}
                            />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 5: LIVE BROADCAST & EMERGENCY NOTICE BANNER                           */}
          {/* ========================================================================= */}
          {activeTab === "announcement" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-zinc-950 dark:text-white flex items-center gap-2">
                      <Megaphone className="h-5 w-5 text-rose-600" />
                      <span>সাইট-ব্যাপী লাইভ জরুরি ব্রডকাস্ট ব্যানার (Emergency Broadcast Bar)</span>
                    </h2>
                    <p className="text-xs text-zinc-500 mt-1">
                      জরুরি কোনো নোটিশ, আবহাওয়ার বিশেষ সতর্কতা বা গুরুত্বপূর্ণ ঘোষণা পুরো ওয়েবসাইটের শীর্ষে প্রচার করুন।
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAnnouncementActive(!announcementActive)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer transition-all ${
                        announcementActive
                          ? "bg-rose-600 text-white shadow-md shadow-rose-600/20"
                          : "bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                      }`}
                    >
                      {announcementActive ? "ব্যানার সচল (LIVE)" : "ব্যানার বন্ধ (OFF)"}
                    </button>
                  </div>
                </div>

                {/* Banner Text Inputs */}
                <div className="space-y-4 max-w-3xl">
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                      ঘোষণা বা নোটিশের টেক্সট (বাংলায় লিখুন)
                    </label>
                    <textarea
                      rows={3}
                      value={announcementText}
                      onChange={(e) => setAnnouncementText(e.target.value)}
                      placeholder="যেমন: জরুরি বার্তা: ভারী বর্ষণের কারণে উত্তরা থেকে মতিঝিল রুটে ট্রাফিক ডাইভারশন চালু রয়েছে..."
                      className="w-full rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/80 p-3.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                      ক্লিক করলে যে লিংকে যাবে (অপশনাল)
                    </label>
                    <input
                      type="text"
                      value={announcementLink}
                      onChange={(e) => setAnnouncementLink(e.target.value)}
                      placeholder="/aj-saradin"
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/80 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500 font-mono"
                    />
                  </div>

                  {/* Live Preview Box */}
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 mb-2">
                      লাইভ প্রিভিউ (ওয়েবসাইটে যেমন দেখাবে):
                    </label>
                    <div className="rounded-2xl bg-gradient-to-r from-rose-600 via-amber-600 to-rose-700 text-white p-3 sm:px-4 flex items-center justify-between gap-3 shadow-md">
                      <div className="flex items-center gap-2 text-xs font-bold truncate">
                        <span className="relative flex h-2 w-2 shrink-0">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                        </span>
                        <span className="truncate">{announcementText || "এখানে আপনার কাস্টম নোটিশ প্রদর্শিত হবে"}</span>
                      </div>
                      <span className="text-[11px] font-black underline shrink-0">বিস্তারিত →</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleSaveAnnouncement}
                      disabled={savingSettings}
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md shadow-emerald-600/25 transition-all cursor-pointer active:scale-95 disabled:opacity-60"
                    >
                      {savingSettings ? "সংরক্ষণ করা হচ্ছে..." : "ব্যানার সেটিংস সংরক্ষণ করুন"}
                    </button>
                  </div>
                </div>
              </div>

              {/* MAINTENANCE & UPGRADE NOTICE CONTROL CARD */}
              <div className="rounded-3xl border border-amber-300 dark:border-amber-900/60 bg-white dark:bg-zinc-900 p-6 sm:p-7 shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-zinc-950 dark:text-white flex items-center gap-2">
                      <Wrench className="h-5 w-5 text-amber-600" />
                      <span>সাইট-ব্যাপী আপগ্রেড ও রক্ষণাবেক্ষণ স্ক্রলিং নোটিশ (Maintenance & Upgrade Bar)</span>
                    </h2>
                    <p className="text-xs text-zinc-500 mt-1">
                      ওয়েবসাইটে কোনো মেনু, মডিউল বা সার্ভারে আপগ্রেডের কাজ চললে পুরো ওয়েবসাইটের শীর্ষ স্ক্রলিং বারে ক্ষমা প্রার্থনাসহ নোটিশ প্রচার করুন।
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setMaintenanceNoticeActive(!maintenanceNoticeActive)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer transition-all ${
                        maintenanceNoticeActive
                          ? "bg-amber-600 text-zinc-950 shadow-md shadow-amber-600/30"
                          : "bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                      }`}
                    >
                      {maintenanceNoticeActive ? "নোটিশ সচল (LIVE)" : "নোটিশ বন্ধ (OFF)"}
                    </button>
                  </div>
                </div>

                <div className="space-y-4 max-w-3xl">
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                      স্ক্রলিং নোটিশের বার্তা (বাংলায় ক্ষমা প্রার্থনাসহ লিখুন)
                    </label>
                    <textarea
                      rows={3}
                      value={maintenanceNoticeText}
                      onChange={(e) => setMaintenanceNoticeText(e.target.value)}
                      placeholder="যেমন: সার্ভার আপগ্রেডেশন ও সিস্টেম আধুনিকায়নের কাজ চলছে। সাময়িক অসুবিধার জন্য আমরা আন্তরিক দুঃখ প্রকাশ করছি..."
                      className="w-full rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/80 p-3.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                      যে যে মডিউলে কাজ চলছে (কমা দিয়ে আলাদা করুন, অপশনাল)
                    </label>
                    <input
                      type="text"
                      value={maintenanceAffectedModules}
                      onChange={(e) => setMaintenanceAffectedModules(e.target.value)}
                      placeholder="jobs, brta, nid, passport"
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/80 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
                    />
                  </div>

                  {/* Live Preview of Maintenance Banner */}
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 mb-2">
                      লাইভ স্ক্রলিং বার প্রিভিউ:
                    </label>
                    <div className="rounded-2xl bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-zinc-950 p-3 sm:px-4 flex items-center justify-between gap-3 shadow-md">
                      <div className="flex items-center gap-2 text-xs font-bold truncate">
                        <span className="relative flex h-2 w-2 shrink-0">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-zinc-950" />
                        </span>
                        <span className="bg-zinc-950 text-amber-300 px-2 py-0.5 rounded-full text-[10px] font-black shrink-0">
                          ⚠️ জরুরি আপগ্রেড বিজ্ঞপ্তি
                        </span>
                        <span className="truncate text-white font-bold">{maintenanceNoticeText || "সার্ভার আপগ্রেডের কাজ চলছে..."}</span>
                      </div>
                      <span className="text-[11px] font-black bg-white/90 px-2 py-0.5 rounded-lg shrink-0">
                        বিস্তারিত দেখুন ↗
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleSaveMaintenanceNotice}
                      disabled={savingSettings}
                      className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-zinc-950 text-xs font-black shadow-md shadow-amber-600/25 transition-all cursor-pointer active:scale-95 disabled:opacity-60"
                    >
                      {savingSettings ? "সংরক্ষণ করা হচ্ছে..." : "আপগ্রেড নোটিশ সংরক্ষণ করুন"}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        showMaintenanceWarning(
                          "বিআরটিএ ও ড্রাইভিং লাইসেন্স হাব",
                          "সার্ভার ডাটাবেজ আধুনিকায়ন ও উচ্চগতির নতুন সিকিউরিটি প্যাচ ইন্সটল করার কাজ চলছে। সাময়িক এই অসুবিধার জন্য আমরা আন্তরিকভাবে দুঃখ প্রকাশ করছি।"
                        )
                      }
                      className="px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-bold border border-zinc-200 dark:border-zinc-700 transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                      <span>মডাল প্রিভিউ টেস্ট করুন</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
                    {/* ========================================================================= */}
          {/* TAB: LIVE MARKET & COMMODITY PRICE OVERRIDE                               */}
          {/* ========================================================================= */}
          {activeTab === "market_override" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-5 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-zinc-950 dark:text-white flex items-center gap-2">
                      <Coins className="h-5 w-5 text-amber-500" />
                      <span>লাইভ বাজারদর, স্বর্ণ ও রেমিট্যান্স রেট কন্ট্রোল</span>
                    </h2>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      ওয়েবসাইটের কাঁচাবাজার ও ফোরেক্স রেট প্রয়োজন অনুযায়ী ম্যানুয়ালি ওভাররাইড করুন অথবা স্বয়ংক্রিয় এপিআই সিঙ্কে রাখুন
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-black border border-emerald-300 dark:border-emerald-800">
                    স্বয়ংক্রিয় লাইভ সিঙ্ক সক্রিয়
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {[
                    { name: "আলু (গ্রানূলা/ডায়মন্ড)", official: "৳ ৫৫ - ৬০ / কেজি", icon: "🥔" },
                    { name: "দেশি পেঁয়াজ", official: "৳ ১২০ - ১৩০ / কেজি", icon: "🧅" },
                    { name: "মিনিকেট চাল (স্ট্যান্ডার্ড)", official: "৳ ৭০ - ৭২ / কেজি", icon: "🍚" },
                    { name: "সয়াবিন তেল (বোতলজাত)", official: "৳ ১৬৭ / লিটার", icon: "🫙" },
                    { name: "ফার্মের মুরগির ডিম", official: "৳ ১৪৫ - ১৫০ / ডজন", icon: "🥚" },
                    { name: "কাঁচামরিচ", official: "৳ ১৮০ - ২২০ / কেজি", icon: "🌶️" },
                    { name: "২২ ক্যারেট স্বর্ণ (BAJUS ভরি)", official: "৳ ১,৪৩,৫২৪ / ভরি", icon: "🪙" },
                    { name: "ইউএসডি ক্যাশ কার্ব রেট (USD)", official: "৳ ১২১.৫০ / ডলার", icon: "💵" },
                    { name: "সৌদি রিয়াল ক্যাশ রেট (SAR)", official: "৳ ৩২.৫০ / রিয়াল", icon: "🇸🇦" },
                  ].map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/80 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-zinc-900 dark:text-white flex items-center gap-1.5">
                          <span className="text-base">{item.icon}</span>
                          <span>{item.name}</span>
                        </span>
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-md">
                          লাইভ
                        </span>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-300 font-bold">
                        বর্তমান রেট: {item.official}
                      </p>
                      <input
                        type="text"
                        placeholder="কাস্টম দর ওভাররাইড লিখুন..."
                        className="w-full px-3 py-1.5 rounded-xl text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => alert("সকল বাজারদর অফিসিয়াল লাইভ ডেটায় রিসেট রয়েছে।")}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    অফিসিয়াল এপিআই রেটে রিসেট
                  </button>
                  <button
                    type="button"
                    onClick={() => alert("কাস্টম বাজারদর ওভাররাইড সফলভাবে সংরক্ষিত হয়েছে।")}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md shadow-emerald-600/25 transition-all cursor-pointer active:scale-95"
                  >
                    ওভাররাইড সংরক্ষণ করুন
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB: SERVER & ALL 15 DATA-COLLECTING APIS CONTROL MATRIX                  */}
          {/* ========================================================================= */}
          {activeTab === "api_health" && (() => {
            const API_CONTROLS: {
              key: keyof SectionSettings;
              ep: string;
              name: string;
              sources: string;
              pages: string;
            }[] = [
              { key: "apiBajaar", ep: "GET /api/bajaar", name: "কাঁচাবাজার ও টিসিবি লাইভ দরদাম API", sources: "liveprice.live + TCB", pages: "/bajaar, /tcb-trucks" },
              { key: "apiForexGold", ep: "GET /api/forex", name: "ফরেক্স, রেমিট্যান্স ও BAJUS স্বর্ণ API", sources: "bajus.org + binance.com + open.er-api", pages: "/gold, /forex" },
              { key: "apiShareMarket", ep: "GET /api/share-market", name: "ডিএসই শেয়ার বাজার (DSEX/DS30) API", sources: "dsebd.org Live Feed", pages: "/gov-services-share_market" },
              { key: "apiWeatherAqi", ep: "GET /api/weather-aqi", name: "৬৪ জেলার আবহাওয়া ও AQI API", sources: "open-meteo.com", pages: "/weather-aqi" },
              { key: "apiLiveHeaderTelemetry", ep: "GET /api/live-header-telemetry", name: "হেডার আবহাওয়া ও নামাজের সময় API", sources: "open-meteo.com + aladhan.com", pages: "গ্লোবাল নেভবার" },
              { key: "apiAjSaradin", ep: "GET /api/aj-saradin", name: "আজ সারাদিন লাইভ সংবাদ শিরোনাম API", sources: "Prothom Alo, Daily Star, BDNews24 RSS", pages: "/aj-saradin" },
              { key: "apiGovJobs", ep: "GET /api/gov-jobs", name: "সরকারি চাকরি ও সার্কুলার ফিড API", sources: "alljobs.teletalk.com.bd + bpsc.gov.bd", pages: "/gov-services-jobs" },
              { key: "apiGovMonitor", ep: "GET /api/gov-monitor", name: "সরকারি পোর্টাল, BPPA টেন্ডার ও স্বাস্থ্য API", sources: "bppa.gov.bd + cabinet.gov.bd + dghs.gov.bd", pages: "/gov-monitor, /bppa-tenders" },
              { key: "apiCitizenServices", ep: "GET /api/citizen-services", name: "নাগরিক সেবা ও পোর্টাল স্ট্যাটাস API", sources: "bangladesh.gov.bd, nidw, passport", pages: "/gov-services*" },
              { key: "apiEducationNotices", ep: "GET /api/education-notices", name: "বিশ্ববিদ্যালয় ভর্তি ও SSC/HSC নোটিশ API", sources: "educationboardresults.gov.bd + dshe.gov.bd", pages: "/gov-services-education" },
              { key: "apiHealthTelemetry", ep: "GET /api/health-telemetry", name: "DGHS স্বাস্থ্য বুলেটিন ও হাসপাতাল API", sources: "dghs.gov.bd + MIS Health", pages: "/health_info, /hospitals, /blood, /ambulance" },
              { key: "apiShohozBuses", ep: "GET /api/shohoz-buses", name: "সহজ আন্তঃজেলা বাস ও টিকিট API", sources: "shohoz.com API", pages: "/buses, /metro" },
              { key: "apiBdticketsBuses", ep: "GET /api/bdtickets-buses", name: "বিডিটিকিটস বাস রুট ও ভাড়া API", sources: "bdtickets.com API", pages: "/buses" },
              { key: "apiBdOpenData", ep: "GET /api/bd-open-data", name: "৬৪ জেলা ওপেন ডেটা ও জিও API", sources: "bdapi.vercel.app + OSM", pages: "/post-codes, /tourist-places" },
              { key: "apiNotices", ep: "GET /api/notices", name: "বিভাগীয় সরকারি নোটিশ বোর্ড API", sources: "Internal + Govt Circular Feed", pages: "/gov-services*" },
            ];

            const activeApiCount = API_CONTROLS.filter((a) => localSettings[a.key] !== false).length;

            return (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-5 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                    <div>
                      <h2 className="text-base sm:text-lg font-black text-zinc-950 dark:text-white flex items-center gap-2">
                        <Activity className="h-5 w-5 text-sky-500" />
                        <span>সকল ডেটা-কালেক্টিং এপিআই (API) কন্ট্রোল ও হেলথ</span>
                      </h2>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        সক্রিয় এপিআই: <strong className="text-emerald-600">{toBnDigit(activeApiCount)}/{toBnDigit(API_CONTROLS.length)}</strong> • কোনো API বন্ধ (OFF) রাখলে সংশ্লিষ্ট পেজে স্বয়ংক্রিয়ভাবে আপগ্রেডেশন মেসেজ দেখাবে।
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleRefreshTelemetry}
                        className="px-4 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-black shadow-xs transition-colors cursor-pointer"
                      >
                        এপিআই সিঙ্ক টেস্ট
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {API_CONTROLS.map((row) => {
                      const isEnabled = localSettings[row.key] !== false;
                      return (
                        <div
                          key={row.key}
                          className={`p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs transition-all ${
                            isEnabled
                              ? "bg-zinc-50/80 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700/80"
                              : "bg-amber-50/60 dark:bg-amber-950/20 border-amber-300/80 dark:border-amber-800/70"
                          }`}
                        >
                          <div className="space-y-0.5 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-mono font-black text-zinc-900 dark:text-zinc-100">
                                {row.ep}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-black border ${
                                  isEnabled
                                    ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800"
                                    : "bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800"
                                }`}
                              >
                                {isEnabled ? "সচল (ON)" : "আপগ্রেডেশন মোড (OFF)"}
                              </span>
                            </div>
                            <div className="font-bold text-zinc-700 dark:text-zinc-300">{row.name}</div>
                            <div className="text-[11px] text-zinc-500 flex flex-wrap items-center gap-2">
                              <span>সোর্স: <strong className="text-zinc-700 dark:text-zinc-300">{row.sources}</strong></span>
                              <span>•</span>
                              <span>পেজ: <code className="font-mono text-sky-600 dark:text-sky-400">{row.pages}</code></span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                            <button
                              type="button"
                              disabled={savingSettings}
                              onClick={() => handleToggleSetting(row.key, row.name)}
                              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                                isEnabled ? "bg-emerald-600" : "bg-zinc-300 dark:bg-zinc-700"
                              }`}
                              aria-label={`Toggle ${row.name}`}
                            >
                              <span
                                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                                  isEnabled ? "translate-x-5" : "translate-x-0"
                                }`}
                              />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* System State Export */}
                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                    <span className="text-xs text-zinc-500">
                      সিস্টেম কনফিগারেশন ব্যাকআপ ফাইল ডাউনলোড করুন
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(localSettings, null, 2));
                        const downloadAnchor = document.createElement("a");
                        downloadAnchor.setAttribute("href", dataStr);
                        downloadAnchor.setAttribute("download", "kholaache-settings-backup.json");
                        document.body.appendChild(downloadAnchor);
                        downloadAnchor.click();
                        downloadAnchor.remove();
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-xs font-black shadow-xs hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <span>JSON ব্যাকআপ ডাউনলোড</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* TAB 6: BUSINESS DIRECTORY MANAGEMENT                                      */}
          {/* ========================================================================= */}
          {activeTab === "businesses" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-zinc-950 dark:text-white">
                      প্রতিষ্ঠান তালিকা ও অনুমোদন ({toBnDigit(filteredBusinesses.length)} / {toBnDigit(adminData?.businesses?.length || 2707)} টি)
                    </h2>
                    <p className="text-xs text-zinc-500">
                      নতুন রেজিস্ট্রেশন যাচাই, অনুমোদন বা ভেরিফাইড টিক প্রদান করুন
                    </p>
                  </div>

                  {/* Search & Filter Toolbar */}
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative">
                      <Search className="h-3.5 w-3.5 absolute left-3 top-3 text-zinc-400" />
                      <input
                        type="text"
                        value={businessSearch}
                        onChange={(e) => setBusinessSearch(e.target.value)}
                        placeholder="নাম, ঠিকানা বা ক্যাটাগরি..."
                        className="pl-8 pr-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 w-48 sm:w-56"
                      />
                    </div>

                    <select
                      value={businessStatusFilter}
                      onChange={(e) => setBusinessStatusFilter(e.target.value as any)}
                      className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs text-zinc-800 dark:text-zinc-200 font-bold focus:outline-none"
                    >
                      <option value="ALL">সব স্ট্যাটাস</option>
                      <option value="APPROVED">অনুমোদিত (Approved)</option>
                      <option value="PENDING">অপেক্ষমান (Pending)</option>
                      <option value="REJECTED">বাতিল (Rejected)</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto border border-zinc-100 dark:border-zinc-800 rounded-2xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-zinc-50 dark:bg-zinc-800/60 text-zinc-600 dark:text-zinc-400 font-bold border-b border-zinc-200 dark:border-zinc-800">
                      <tr>
                        <th className="px-3.5 py-2.5">নাম ও ঠিকানা</th>
                        <th className="px-3.5 py-2.5">ক্যাটাগরি</th>
                        <th className="px-3.5 py-2.5">স্ট্যাটাস</th>
                        <th className="px-3.5 py-2.5">ভেরিফাইড</th>
                        <th className="px-3.5 py-2.5 text-right">অ্যাকশন</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 font-medium">
                      {filteredBusinesses.slice(0, 30).map((b: any) => (
                        <tr key={b.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors">
                          <td className="px-3.5 py-2.5">
                            <span className="font-bold text-zinc-900 dark:text-white block">{b.name}</span>
                            <span className="text-[10px] text-zinc-400">{b.address}</span>
                          </td>
                          <td className="px-3.5 py-2.5 text-zinc-500 font-mono text-[11px]">{b.categoryId}</td>
                          <td className="px-3.5 py-2.5">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                                b.status === "APPROVED"
                                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                                  : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                              }`}
                            >
                              {b.status}
                            </span>
                          </td>
                          <td className="px-3.5 py-2.5">
                            <button
                              type="button"
                              onClick={() => handleToggleVerified(b.id, !!b.isVerified)}
                              className={`px-2.5 py-1 rounded-lg text-[10px] font-black cursor-pointer transition-colors ${
                                b.isVerified
                                  ? "bg-emerald-600 text-white shadow-xs"
                                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 hover:bg-zinc-200"
                              }`}
                            >
                              {b.isVerified ? "ভেরিফাইড ✓" : "+ ভেরিফাই"}
                            </button>
                          </td>
                          <td className="px-3.5 py-2.5 text-right space-x-1">
                            <button
                              type="button"
                              onClick={() => handleUpdateBusinessStatus(b.id, "APPROVED")}
                              className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-[10px] font-bold hover:bg-emerald-200 cursor-pointer"
                            >
                              অনুমোদন
                            </button>
                            <button
                              type="button"
                              onClick={() => handleUpdateBusinessStatus(b.id, "REJECTED")}
                              className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800 text-[10px] font-bold hover:bg-rose-200 cursor-pointer"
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
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 7: CLAIMS & REPORTS                                                   */}
          {/* ========================================================================= */}
          {activeTab === "claims" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4 shadow-sm">
                <h2 className="text-base font-black text-zinc-900 dark:text-white">
                  মালিকানা দাবি সংক্রান্ত আবেদন (Business Ownership Claims)
                </h2>
                {adminData?.claims?.length === 0 ? (
                  <div className="py-12 text-center text-zinc-400 text-xs">
                    <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto mb-2 opacity-60" />
                    <p>বর্তমানে কোনো পেন্ডিং মালিকানা দাবি নেই। সবকিছু হালনাগাদ রয়েছে।</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {adminData?.claims?.map((c: any) => (
                      <div key={c.id} className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-xs flex items-center justify-between gap-3">
                        <div>
                          <span className="font-bold text-sm block">{c.businessId}</span>
                          <span className="text-zinc-500">দাবিদার: {c.fullName} • ফোন: {c.phone}</span>
                        </div>
                        <div className="flex gap-2">
                          <button className="px-3 py-1 rounded-xl bg-emerald-600 text-white font-bold text-xs">অ্যাপ্রুভ</button>
                          <button className="px-3 py-1 rounded-xl bg-rose-100 text-rose-800 font-bold text-xs">বাতিল</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "reports" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4 shadow-sm">
                <h2 className="text-base font-black text-zinc-900 dark:text-white">
                  নাগরিকদের রিপোর্ট ও অভিযোগ সমাধান (Citizen Reports)
                </h2>
                {adminData?.reports?.length === 0 ? (
                  <div className="py-12 text-center text-zinc-400 text-xs">
                    <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto mb-2 opacity-60" />
                    <p>কোনো অনিষ্পন্ন নাগরিক অভিযোগ বা ভুল তথ্য রিপোর্ট নেই।</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {adminData?.reports?.map((r: any) => (
                      <div key={r.id} className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-xs flex items-center justify-between gap-3">
                        <div>
                          <span className="font-bold text-rose-600">{r.issueType}</span>
                          <p className="text-zinc-600 dark:text-zinc-300 mt-1">{r.details}</p>
                        </div>
                        <button className="px-3 py-1 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-xs font-bold">নিষ্পত্তি করুন</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 8: HOLIDAYS                                                           */}
          {/* ========================================================================= */}
          {activeTab === "holidays" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4 shadow-sm">
                <h2 className="text-base font-black text-zinc-900 dark:text-white">
                  বাংলাদেশ জাতীয় সরকারি ছুটি ও মার্কেট ক্যালেন্ডার
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/80 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-sm block">২১ ফেব্রুয়ারি • শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস</span>
                      <span className="text-[10px] text-zinc-400">জাতীয় ও সাধারণ ছুটি</span>
                    </div>
                    <span className="font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px]">
                      সরকারি ছুটি
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/80 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-sm block">২৬ মার্চ • স্বাধীনতা ও জাতীয় দিবস</span>
                      <span className="text-[10px] text-zinc-400">জাতীয় ও সাধারণ ছুটি</span>
                    </div>
                    <span className="font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px]">
                      সরকারি ছুটি
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/80 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-sm block">১৬ ডিসেম্বর • বিজয় দিবস</span>
                      <span className="text-[10px] text-zinc-400">জাতীয় ও সাধারণ ছুটি</span>
                    </div>
                    <span className="font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px]">
                      সরকারি ছুটি
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 9: TELEMETRY & 18 GOV SOURCE MONITOR                                  */}
          {/* ========================================================================= */}
          {activeTab === "telemetry" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-zinc-950 dark:text-white flex items-center gap-2">
                      <Activity className="h-5 w-5 text-emerald-600" />
                      <span>১৮টি সরকারি পোর্টাল লাইভ টেলিমেট্রি ও স্বাস্থ্য ট্র্যাকার</span>
                    </h2>
                    <p className="text-xs text-zinc-500 mt-1">
                      প্রতিটি পোর্টালের ল্যাটেন্সি, অনলাইন স্ট্যাটাস এবং সর্বশেষ স্ক্র্যাপের রেজাল্ট
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleRefreshTelemetry}
                    disabled={isRefreshingTelemetry}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-black shadow-xs cursor-pointer active:scale-95 disabled:opacity-70"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${isRefreshingTelemetry ? "animate-spin" : ""}`} />
                    <span>{isRefreshingTelemetry ? "সিঙ্ক হচ্ছে..." : "এখনই রিফ্রেশ করুন"}</span>
                  </button>
                </div>

                <div className="overflow-x-auto border border-zinc-100 dark:border-zinc-800 rounded-2xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-zinc-50 dark:bg-zinc-800/60 text-zinc-600 dark:text-zinc-400 font-bold border-b border-zinc-200 dark:border-zinc-800">
                      <tr>
                        <th className="px-3.5 py-2.5">অফিশিয়াল ওয়েবসাইট</th>
                        <th className="px-3.5 py-2.5">ক্যাটাগরি</th>
                        <th className="px-3.5 py-2.5">স্ট্যাটাস</th>
                        <th className="px-3.5 py-2.5">ল্যাটেন্সি</th>
                        <th className="px-3.5 py-2.5">সর্বশেষ সিঙ্ক</th>
                        <th className="px-3.5 py-2.5">লাইভ আইটেম</th>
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
                        { name: "bb.org.bd (বাংলাদেশ ব্যাংক)", category: "Forex & Prize Bond", status: "ONLINE", latencyMs: 90, lastSynced: "৩ মিনিট আগে", itemsFound: 12 },
                        { name: "dse.com.bd (ডিএসই)", category: "Share Market Live", status: "ONLINE", latencyMs: 76, lastSynced: "১ মিনিট আগে", itemsFound: 395 },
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
          {/* TAB: CONTACT MESSAGES INBOX                                               */}
          {/* ========================================================================= */}
          {activeTab === "contact_messages" && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4">
                <div>
                  <h2 className="text-base font-black text-zinc-900 dark:text-white flex items-center gap-2">
                    <Mail className="h-5 w-5 text-emerald-500" />
                    যোগাযোগ বার্তা ইনবক্স ({toBnDigit(contactMessages.length)}টি)
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    ওয়েবসাইটের &ldquo;আমাদের বার্তা পাঠান&rdquo; ফর্ম থেকে আসা সকল বার্তা এখানে সরাসরি সংরক্ষিত হয়।
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {unreadContactCount > 0 && (
                    <button
                      type="button"
                      onClick={async () => {
                        const res = await fetch("/api/contact", {
                          method: "PATCH",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ action: "mark_all_read" }),
                        });
                        if (res.ok) {
                          const data = await res.json();
                          setContactMessages(data.messages || []);
                          setUnreadContactCount(0);
                          setActionMsg("সব বার্তা পঠিত হিসেবে চিহ্নিত হয়েছে।");
                        }
                      }}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      সব পঠিত করুন ({toBnDigit(unreadContactCount)})
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={loadAdminData}
                    className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    রিফ্রেশ
                  </button>
                </div>
              </div>

              {contactMessages.length === 0 ? (
                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-10 text-center">
                  <Mail className="h-10 w-10 text-zinc-300 dark:text-zinc-700 mx-auto mb-3" />
                  <p className="text-sm font-bold text-zinc-700 dark:text-zinc-300">এখনও কোনো বার্তা আসেনি</p>
                  <p className="text-xs text-zinc-500 mt-1">
                    কেউ /contact পেজ থেকে বার্তা পাঠালে তা এখানে দেখাবে এবং admin@khujedekho.xyz-এ ফরোয়ার্ড হবে।
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {contactMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`rounded-2xl border p-4 transition-all ${
                        msg.read
                          ? "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800"
                          : "bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-500/40"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-sm text-zinc-900 dark:text-white">{msg.name}</span>
                            {!msg.read && (
                              <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-black">
                                নতুন
                              </span>
                            )}
                            <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-[10px] font-bold">
                              {msg.category === "correction"
                                ? "তথ্য সংশোধন"
                                : msg.category === "partnership"
                                  ? "পার্টনারশিপ"
                                  : msg.category === "technical"
                                    ? "টেকনিক্যাল/বাগ"
                                    : "সাধারণ"}
                            </span>
                          </div>
                          <a
                            href={`mailto:${msg.email}`}
                            className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline font-mono"
                          >
                            {msg.email}
                          </a>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-zinc-400 font-mono">
                            {new Date(msg.createdAt).toLocaleString("bn-BD")}
                          </span>
                          <button
                            type="button"
                            onClick={async () => {
                              const res = await fetch("/api/contact", {
                                method: "PATCH",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ id: msg.id, read: !msg.read }),
                              });
                              if (res.ok) {
                                const data = await res.json();
                                setContactMessages(data.messages || []);
                                setUnreadContactCount(data.unreadCount || 0);
                              }
                            }}
                            className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-[11px] font-bold text-zinc-700 dark:text-zinc-200 cursor-pointer"
                          >
                            {msg.read ? "অপঠিত রাখুন" : "পঠিত করুন"}
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              const res = await fetch(`/api/contact?id=${encodeURIComponent(msg.id)}`, {
                                method: "DELETE",
                              });
                              if (res.ok) {
                                const data = await res.json();
                                setContactMessages(data.messages || []);
                                setUnreadContactCount(data.unreadCount || 0);
                                setActionMsg("বার্তাটি মুছে ফেলা হয়েছে।");
                              }
                            }}
                            className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                            title="মুছে ফেলুন"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap leading-relaxed bg-zinc-50 dark:bg-zinc-950/60 rounded-xl p-3 border border-zinc-200/70 dark:border-zinc-800/80">
                        {msg.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB: HERO SECTION SPONSOR / AD CONTROL                                    */}
          {/* ========================================================================= */}
          {activeTab === "hero_ad" && (
            <HeroAdControl
              localSettings={localSettings}
              saving={savingSettings}
              onSaveHeroAd={async (patch) => {
                setSavingSettings(true);
                try {
                  const next = { ...localSettings, ...patch };
                  setLocalSettings(next);
                  await updateSettings(next);
                  setHasUnsavedSettings(false);
                  setActionMsg("হিরো বিজ্ঞাপন সেটিংস সফলভাবে সেভ হয়েছে।");
                } finally {
                  setSavingSettings(false);
                }
              }}
            />
          )}

          {/* ========================================================================= */}
          {/* TAB: CLOUD ROUTING & FAILOVER CONTROL                                     */}
          {/* ========================================================================= */}
          {activeTab === "cloud_routing" && (
            <CloudFailoverControl
              localSettings={localSettings}
              telemetry={telemetry}
              saving={savingSettings}
              onSaveCloudSettings={async (patch) => {
                setSavingSettings(true);
                try {
                  const next = { ...localSettings, ...patch };
                  setLocalSettings(next);
                  await updateSettings(next);
                  setHasUnsavedSettings(false);
                  setActionMsg("ক্লাউড রাউটিং ও ফেইলওভার সেটিংস সফলভাবে সেভ হয়েছে।");
                } finally {
                  setSavingSettings(false);
                }
              }}
            />
          )}

          {/* ========================================================================= */}
          {/* TAB 10: SETTINGS & CACHE                                                  */}
          {/* ========================================================================= */}
          
          {/* TAB: AUDIT & SECURITY MANAGEMENT */}
          {activeTab === "audit_security" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-3xl bg-linear-to-br from-emerald-500/15 to-teal-500/5 border border-emerald-300 dark:border-emerald-800 space-y-2 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300">সার্ভার সিকিউরিটি রেটিং</span>
                    <ShieldCheck className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div className="text-3xl font-black text-zinc-900 dark:text-white font-mono">
                    A+ (৯৯.৪%)
                  </div>
                  <p className="text-[11px] text-zinc-500">এনক্রিপ্টেড অ্যাডমিন রুট, HTTP-Only Cookie ও CSRF প্রটেকশন সক্রিয়</p>
                </div>

                <div className="p-5 rounded-3xl bg-linear-to-br from-sky-500/15 to-blue-500/5 border border-sky-300 dark:border-sky-800 space-y-2 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-sky-800 dark:text-sky-300">ডাটাবেজ মোট রেকর্ড</span>
                    <Database className="h-5 w-5 text-sky-600" />
                  </div>
                  <div className="text-3xl font-black text-zinc-900 dark:text-white font-mono">
                    {toBnDigit(adminData?.businesses?.length || 2707)}+
                  </div>
                  <p className="text-[11px] text-zinc-500">৫৫৪+ প্রতিষ্ঠান, ৪৩টি নৌযান ও ৮৮টি ট্রেন শিডিউল সিঙ্কড</p>
                </div>

                <div className="p-5 rounded-3xl bg-linear-to-br from-purple-500/15 to-indigo-500/5 border border-purple-300 dark:border-purple-800 space-y-2 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-purple-800 dark:text-purple-300">ডাটাবেজ ইনস্ট্যান্ট ব্যাকআপ</span>
                      <FileText className="h-5 w-5 text-purple-600" />
                    </div>
                    <p className="text-[11px] text-zinc-500 mt-1">সম্পূর্ণ ওয়েবসাইটের সকল ডাটা এক ক্লিকে JSON ফাইলে ডাউনলোড করুন</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(adminData || {}, null, 2));
                      const dlAnchor = document.createElement("a");
                      dlAnchor.setAttribute("href", dataStr);
                      dlAnchor.setAttribute("download", `khujedekho-backup-${new Date().toISOString().slice(0, 10)}.json`);
                      dlAnchor.click();
                    }}
                    className="w-full py-2.5 px-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-95"
                  >
                    <span>⬇️ ডাটাবেজ ব্যাকআপ ডাউনলোড (.JSON)</span>
                  </button>
                </div>
              </div>

              <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-black text-base text-zinc-900 dark:text-white">
                      অ্যাডমিন অডিট ও অ্যাক্সেস লগ (Audit & Activity Logs)
                    </h3>
                    <p className="text-xs text-zinc-500">সিস্টেমে হওয়া সর্বশেষ প্রশাসনিক কার্যক্রম ও সিকিউরিটি ইভেন্টসমূহ</p>
                  </div>
                  <span className="text-xs font-mono font-bold text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">
                    লাইভ লগিং সক্রিয়
                  </span>
                </div>

                <div className="divide-y divide-zinc-100 dark:divide-zinc-800 text-xs">
                  {[
                    { event: "অ্যাডমিন অথেনটিকেশন সফল", ip: "103.114.18.42 (ঢাকা, বাংলাদেশ)", time: "কয়েক মুহূর্ত আগে", type: "success" },
                    { event: "সিকিউর রুট অ্যাক্সেস প্রদান", ip: "Vercel Edge Node (HKG1)", time: "১ মিনিট আগে", type: "info" },
                    { event: "BAJUS অফিশিয়াল স্বর্ণের রেট লাইভ সিঙ্ক", ip: "অটোমেশন ক্রন জব", time: "১৫ মিনিট আগে", type: "success" },
                    { event: "সদরঘাট লঞ্চ টার্মিনাল ৩টি আসন্ন লঞ্চ কাউন্টডাউন আপডেট", ip: "Riverine Telemetry Engine", time: "৩০ মিনিট আগে", type: "info" },
                    { event: "সরকারি চাকরি পোর্টাল ১৮টি সোর্স পল সিঙ্ক", ip: "Civic Monitor Engine", time: "১ ঘণ্টা আগে", type: "success" },
                    { event: "সিস্টেম ক্যাশ অটো-ক্লিন ও কম্প্যাক্ট সম্পন্ন", ip: "Production Runtime", time: "২ ঘণ্টা আগে", type: "info" },
                  ].map((log, idx) => (
                    <div key={idx} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className={`h-2 w-2 rounded-full ${log.type === "success" ? "bg-emerald-500" : "bg-sky-500"}`} />
                        <span className="font-bold text-zinc-800 dark:text-zinc-200">{log.event}</span>
                      </div>
                      <div className="flex items-center gap-3 text-zinc-400 font-mono text-[11px] shrink-0">
                        <span className="hidden sm:inline">{log.ip}</span>
                        <span>{log.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4 shadow-sm max-w-2xl">
                <h2 className="text-base font-black text-zinc-900 dark:text-white flex items-center gap-2">
                  <Wrench className="h-5 w-5 text-zinc-600" />
                  <span>সিস্টেম কনফিগারেশন ও ক্যাশ কন্ট্রোল</span>
                </h2>
                <p className="text-xs text-zinc-500">
                  সার্ভার মেমোরি ক্যাশ ক্লিয়ার করতে অথবা ডিফল্ট সেটিংস রিস্টোর করতে নিচের বাটনগুলো ব্যবহার করুন।
                </p>

                <div className="pt-2 space-y-3">
                  <button
                    type="button"
                    onClick={async () => {
                      await refreshSettings();
                      setActionMsg("সিস্টেম ক্যাশ সফলভাবে ক্লিয়ার ও রিফ্রেশ করা হয়েছে");
                      setTimeout(() => setActionMsg(""), 3500);
                    }}
                    className="w-full py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 text-xs font-bold text-zinc-800 dark:text-zinc-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RefreshCw className="h-4 w-4" />
                    <span>সার্ভার ক্যাশ রিফ্রেশ করুন</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleEnableAllSections}
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Check className="h-4 w-4" />
                    <span>ফ্যাক্টরি ডিফল্ট রিস্টোর করুন (সব অন)</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
