// app/business/[slug]/page.tsx
"use client";

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useLanguage } from "@/components/LanguageContext";
import { useAuth } from "@/components/AuthContext";
import { useUserLocation } from "@/components/LocationContext";
import { calculateDistanceKm, formatDistance } from "@/lib/geo";
import { StatusBadge } from "@/components/StatusBadge";
import { VerificationModal } from "@/components/VerificationModal";
import { ReportModal } from "@/components/ReportModal";
import { ClaimModal } from "@/components/ClaimModal";
import { MapLeaflet } from "@/components/MapLeaflet";
import { BusinessCard } from "@/components/BusinessCard";
import { minutesTo12Hr, toBanglaDigits } from "@/lib/openingHours";
import {
  MapPin,
  Phone,
  Globe,
  Share2,
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Calendar,
  Sparkles,
  Users,
  Navigation,
  Bookmark,
  ChevronLeft,
  Building,
  Bus,
  Car,
  Train,
  Footprints,
  Info,
  Compass,
} from "lucide-react";

export default function BusinessDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { lang, t } = useLanguage();
  const { user } = useAuth();
  const { userLocation } = useUserLocation();

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [shareToast, setShareToast] = useState(false);

  // Modals
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showClaimModal, setShowClaimModal] = useState(false);

  const fetchBusiness = async () => {
    try {
      const res = await fetch(`/api/businesses/${slug}`);
      if (res.ok) {
        const json = await res.json();
        setData(json);
      } else {
        setData(null);
      }
    } catch (err) {
      console.error(err);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBusiness();
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="h-64 rounded-3xl bg-zinc-100 dark:bg-zinc-800 animate-pulse" />
      </div>
    );
  }

  if (!data?.business) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <h2 className="text-xl font-bold">{lang === "bn" ? "দোকানটি পাওয়া যায়নি" : "Business Not Found"}</h2>
        <Link href="/" className="mt-4 inline-block rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white">
          {lang === "bn" ? "হোম পেজে ফিরুন" : "Back to Home"}
        </Link>
      </div>
    );
  }

  const { business, liveStatus, openingHours, specialHours, stats, nearby } = data;

  const displayName = lang === "bn" ? business.banglaName || business.name : business.name;
  const secondaryName = lang === "bn" ? business.name : business.banglaName;
  const displayAddress = lang === "bn" ? business.banglaAddress || business.address : business.address;
  const displayCategory = business.category ? (lang === "bn" ? business.category.banglaName : business.category.name) : "";
  const distanceKm = userLocation && business?.latitude && business?.longitude
    ? calculateDistanceKm(userLocation.latitude, userLocation.longitude, business.latitude, business.longitude)
    : null;
  const isEmergency = business?.categoryId === "cat-police" || business?.categoryId === "cat-fire" || business?.categoryId === "cat-hospital";

  const DAY_LABELS = [
    { day: 0, bn: "রবিবার", en: "Sunday" },
    { day: 1, bn: "সোমবার", en: "Monday" },
    { day: 2, bn: "মঙ্গলবার", en: "Tuesday" },
    { day: 3, bn: "বুধবার", en: "Wednesday" },
    { day: 4, bn: "বৃহস্পতিবার", en: "Thursday" },
    { day: 5, bn: "শুক্রবার", en: "Friday" },
    { day: 6, bn: "শনিবার", en: "Saturday" },
  ];

  const currentDayOfWeek = liveStatus?.currentDayOfWeek ?? 0;

  const handleShare = async () => {
    const shareData = {
      title: `${displayName} | KhujeDekho (খুঁজে দেখো)`,
      text: `${displayName} is currently ${liveStatus?.isOpen ? "OPEN" : "CLOSED"}. Check hours & transit on KhujeDekho.`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // Fallback to copy
        copyLink();
      }
    } else {
      copyLink();
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setShareToast(true);
    setTimeout(() => setShareToast(false), 2500);
  };

  const handleToggleFavorite = async () => {
    if (!user) {
      window.location.href = "/login";
      return;
    }
    try {
      const res = await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ businessId: business.id }),
      });
      if (res.ok) {
        const json = await res.json();
        setIsSaved(json.favorited);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Structured Data (JSON-LD LocalBusiness)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    alternateName: business.banglaName,
    description: business.description || business.banglaDescription,
    telephone: business.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address,
      addressCountry: "BD",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.latitude,
      longitude: business.longitude,
    },
    url: typeof window !== "undefined" ? window.location.href : `https://khujedekho.vercel.app/business/${business.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 hover:text-emerald-600 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>{lang === "bn" ? "হোম পেজে ফিরুন" : "Back to Home"}</span>
        </Link>

        {/* Emergency Service Notice Banner */}
        {isEmergency && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 p-4 text-white shadow-md">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white/20 p-2 shrink-0">
                <AlertTriangle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-black">
                  {lang === "bn" ? "🚨 জরুরি সেবা প্রতিষ্ঠান (২৪/৭ সর্বদা সচল)" : "🚨 24/7 Emergency Service Facility"}
                </h2>
                <p className="text-xs text-rose-100">
                  {lang === "bn"
                    ? "জরুরি প্রয়োজনে অবিলম্বে কল করুন অথবা জাতীয় জরুরি সেবা ৯৯৯ এ যোগাযোগ করুন।"
                    : "For immediate assistance call directly or dial National Helpline 999."}
                </p>
              </div>
            </div>
            {business.phone && (
              <a
                href={`tel:${business.phone}`}
                className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-black text-rose-700 shadow-sm hover:bg-rose-50 active:scale-95 transition-all"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "জরুরি কল করুন" : "Emergency Call"}</span>
              </a>
            )}
          </div>
        )}

        {/* 1. TOP HEADER & PROMINENT STATUS HERO */}
        <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-8 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                {displayCategory && (
                  <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                    {displayCategory}
                  </span>
                )}
                {distanceKm !== null && (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 border border-emerald-300 px-2.5 py-1 text-xs font-bold text-emerald-900 dark:bg-emerald-950/60 dark:border-emerald-800 dark:text-emerald-300">
                    <Navigation className="h-3 w-3 text-emerald-700 dark:text-emerald-400" />
                    <span>
                      {lang === "bn" ? `আপনার অবস্থান থেকে ${formatDistance(distanceKm, "bn")}` : `${formatDistance(distanceKm, "en")} from you`}
                    </span>
                  </span>
                )}
                {business.ownerVerified ? (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-300 px-2.5 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                    <span>{t.ownerVerified}</span>
                  </span>
                ) : business.verified ? (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-blue-50 border border-blue-200 px-2.5 py-1 text-xs font-bold text-blue-800 dark:bg-blue-950/50 dark:text-blue-300">
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-600" />
                    <span>{t.verified}</span>
                  </span>
                ) : null}

                {/* Data Confidence Indicator */}
                <span className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  <Sparkles className="h-3 w-3 text-amber-500" />
                  <span>
                    {business.confidenceScore === "HIGH"
                      ? (lang === "bn" ? "উচ্চ নির্ভরযোগ্য তথ্য" : "High Confidence")
                      : (lang === "bn" ? "কমিউনিটি তথ্য" : "Community Confidence")}
                  </span>
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-4xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight font-sans">
                {displayName}
              </h1>
              {secondaryName && secondaryName !== displayName && (
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  {secondaryName}
                </p>
              )}
              {business.description && (
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl pt-1">
                  {lang === "bn" ? business.banglaDescription || business.description : business.description}
                </p>
              )}
            </div>

            {/* PRIMARY VALUE PROPOSITION: HUGE STATUS DISPLAY */}
            <div className="shrink-0 flex flex-col items-start md:items-end justify-center rounded-2xl bg-zinc-50 p-4 border border-zinc-200/80 dark:bg-zinc-800/50 dark:border-zinc-700">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                {lang === "bn" ? "বর্তমান স্ট্যাটাস" : "Current Status"}
              </span>
              <StatusBadge
                status={liveStatus.status}
                nextChange={liveStatus.nextChange}
                banglaReason={liveStatus.banglaReason}
                size="lg"
                showSubtitle={true}
              />
            </div>
          </div>

          {/* Action Buttons Row */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-zinc-100 pt-6 dark:border-zinc-800">
            {business.phone && (
              <a
                href={`tel:${business.phone}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 active:scale-95 transition-all"
              >
                <Phone className="h-4 w-4" />
                <span>{t.call}</span>
              </a>
            )}

            <a
              href={business.googleMapsUrl || `https://www.google.com/maps/dir/?api=1&destination=${business.latitude},${business.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-bold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
            >
              <Navigation className="h-4 w-4 text-emerald-600" />
              <span>{t.getDirections}</span>
            </a>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-bold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
            >
              <Share2 className="h-4 w-4 text-blue-600" />
              <span>{t.share}</span>
            </button>

            {/* Direct WhatsApp Share */}
            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                `*খুঁজে দেখো (KhujeDekho)* \n${liveStatus?.isOpen ? "✅ এখন খোলা" : "❌ এখন বন্ধ"}: *${displayName}*\n📍 ঠিকানা: ${displayAddress}\n⏰ আজকের সময়: ${liveStatus?.banglaTodayHoursDisplay || liveStatus?.todayHoursDisplay}\n🚗 বাস ও যাতায়াত ভাড়া: ${business.transit?.busFare || "বিস্তারিত দেখুন"}\n🔗 বিস্তারিত ও লাইভ স্ট্যাটাস দেখুন: ${typeof window !== "undefined" ? window.location.href : ""}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 text-xs font-bold shadow-xs active:scale-95 transition-all"
              title="Share on WhatsApp"
            >
              <span className="text-sm">💬</span>
              <span>{lang === "bn" ? "হোয়াটসঅ্যাপে পাঠান" : "WhatsApp"}</span>
            </a>

            <button
              onClick={handleToggleFavorite}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-bold transition-colors ${
                isSaved
                  ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                  : "border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
              }`}
            >
              <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current text-emerald-600" : ""}`} />
              <span>{isSaved ? t.saved : t.save}</span>
            </button>

            <button
              onClick={() => setShowReportModal(true)}
              className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-300"
            >
              <AlertTriangle className="h-3.5 w-3.5 text-rose-600" />
              <span>{t.report}</span>
            </button>
          </div>

          {shareToast && (
            <div className="mt-3 rounded-xl bg-emerald-600 p-2.5 text-center text-xs font-bold text-white shadow-md animate-fade-in">
              ✓ {lang === "bn" ? "লিংক কপি করা হয়েছে!" : "Link copied to clipboard!"}
            </div>
          )}
        </div>

        {/* 2. COMMUNITY VERIFICATION SPOTLIGHT WIDGET */}
        <div className="rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-teal-50 to-white p-6 shadow-xs dark:border-emerald-900/40 dark:from-emerald-950/30 dark:to-zinc-900">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
                <Users className="h-4 w-4" />
                <span>{lang === "bn" ? "কমিউনিটি সরাসরি আপডেট" : "Live Community Verification"}</span>
              </div>
              <h3 className="mt-1 text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-50">
                {t.isItOpenNow}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                {stats.openConfirmationsToday > 0 ? (
                  <span>
                    <strong>{toBanglaDigits(stats.openConfirmationsToday)}</strong>{" "}
                    {t.confirmedToday} (
                    {stats.lastVerifiedText})
                  </span>
                ) : (
                  <span>{lang === "bn" ? "আজ এখনও কেউ ভোট দেননি। আপনিই প্রথম নিশ্চিত করুন!" : "No one voted today yet. Be the first to confirm!"}</span>
                )}
              </p>
            </div>

            <button
              onClick={() => setShowVerifyModal(true)}
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-emerald-700 active:scale-95 transition-all"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{lang === "bn" ? "খোলা / বন্ধ ভোট দিন" : "Confirm Open / Closed"}</span>
            </button>
          </div>
        </div>

        {/* 3. WEEKLY OPENING HOURS TABLE & SPECIAL HOURS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Weekly Hours Table */}
          <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Clock className="h-4 w-4 text-emerald-600" />
                <span>{t.weeklyHours}</span>
              </h3>
              <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full dark:bg-emerald-950 dark:text-emerald-400">
                Asia/Dhaka
              </span>
            </div>

            <div className="mt-4 divide-y divide-zinc-100 dark:divide-zinc-800 text-xs">
              {DAY_LABELS.map(({ day, bn, en }) => {
                const isToday = currentDayOfWeek === day;
                const slots = openingHours.filter((h: any) => h.dayOfWeek === day);
                const hasHours = slots.length > 0 && !slots[0].isClosed;

                return (
                  <div
                    key={day}
                    className={`flex items-center justify-between py-2.5 px-2 rounded-lg transition-colors ${
                      isToday
                        ? "bg-emerald-50 font-bold text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-200"
                        : "text-zinc-700 dark:text-zinc-300"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {isToday && (
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      )}
                      <span>{lang === "bn" ? bn : en}</span>
                      {isToday && (
                        <span className="rounded bg-emerald-200 px-1.5 py-0.2 text-[9px] font-bold text-emerald-900 dark:bg-emerald-900 dark:text-emerald-100">
                          {t.today}
                        </span>
                      )}
                    </div>

                    <div className="text-right">
                      {hasHours ? (
                        slots.map((s: any) => (
                          <div key={s.id}>
                            <span>
                              {lang === "bn"
                                ? `${minutesTo12Hr(parseInt(s.openTime.split(":")[0])*60 + parseInt(s.openTime.split(":")[1]), true)} – ${minutesTo12Hr(parseInt(s.closeTime.split(":")[0])*60 + parseInt(s.closeTime.split(":")[1]), true)}`
                                : `${s.openTime} – ${s.closeTime}`}
                            </span>
                            {s.note && (
                              <p className="text-[10px] text-zinc-500 italic">{s.note}</p>
                            )}
                          </div>
                        ))
                      ) : (
                        <span className="font-semibold text-rose-600 dark:text-rose-400">
                          {lang === "bn" ? "সাপ্তাহিক বন্ধ" : "Closed"}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Cultural Prayer Break Notice */}
            <div className="mt-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 p-3 text-xs dark:bg-amber-950/30 dark:border-amber-900/40 text-amber-950 dark:text-amber-200">
              <span className="font-bold flex items-center gap-1.5 text-amber-900 dark:text-amber-300">
                <span>🕌</span>
                <span>{lang === "bn" ? "নামাজের সাময়িক বিরতি নোটিশ:" : "Prayer Break Information:"}</span>
              </span>
              <p className="mt-1 text-[11px] text-amber-800 dark:text-amber-300/90 leading-relaxed">
                {lang === "bn"
                  ? "শুক্রবার জুমার নামাজের সময়ে (দুপুর ১:০০ – ২:১৫) এবং প্রতিদিন মাগরিবের সময়ে প্রায় সব দোকান ১৫-৩০ মিনিট সাময়িক লেনদেন বন্ধ রাখে।"
                  : "Most shops observe temporary 15–30 min breaks during prayer times, especially Friday Jummah (1:00 PM – 2:15 PM) and Maghrib."}
              </p>
            </div>
          </div>

          {/* Special Hours & Address Card */}
          <div className="space-y-6">
            {/* Special Hours */}
            <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-purple-600" />
                  <span>{t.specialHours}</span>
                </h3>
              </div>

              <div className="mt-4 space-y-3">
                {specialHours && specialHours.length > 0 ? (
                  specialHours.map((sh: any) => (
                    <div
                      key={sh.id}
                      className="rounded-xl border border-purple-200 bg-purple-50/50 p-3 text-xs dark:border-purple-900/40 dark:bg-purple-950/20"
                    >
                      <div className="flex items-center justify-between font-bold text-purple-900 dark:text-purple-200">
                        <span>{lang === "bn" ? sh.banglaTitle || sh.title : sh.title}</span>
                        <span className="text-[10px] font-semibold text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full dark:bg-purple-900 dark:text-purple-300">
                          {sh.startDate} {sh.endDate !== sh.startDate && `— ${sh.endDate}`}
                        </span>
                      </div>
                      <p className="mt-1 text-zinc-700 dark:text-zinc-300 font-semibold">
                        {sh.isClosed ? (
                          <span className="text-rose-600">● {lang === "bn" ? "সম্পূর্ণ বন্ধ" : "Closed all day"}</span>
                        ) : (
                          <span>{sh.openTime} – {sh.closeTime}</span>
                        )}
                      </p>
                      {sh.note && (
                        <p className="mt-0.5 text-[11px] text-zinc-500">{sh.note}</p>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-zinc-500 py-2">
                    {lang === "bn"
                      ? "বর্তমানে কোনো বিশেষ বন্ধের বা ছুটির নোটিশ নেই।"
                      : "No special holiday closures active currently."}
                  </p>
                )}
              </div>
            </div>

            {/* Address & Contact Info Card */}
            <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-3 text-xs">
              <h4 className="font-bold text-zinc-900 dark:text-zinc-100 text-sm">
                {lang === "bn" ? "যোগাযোগ ও অবস্থান" : "Location & Contact"}
              </h4>

              {distanceKm !== null && (
                <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 text-xs text-emerald-900 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-200">
                  <Navigation className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>
                    {lang === "bn"
                      ? `আপনার বর্তমান অবস্থান থেকে সরাসরি দূরত্ব: ${formatDistance(distanceKm, "bn")}`
                      : `Distance from your current location: ${formatDistance(distanceKm, "en")}`}
                  </span>
                </div>
              )}

              <div className="flex items-start gap-2.5 text-zinc-700 dark:text-zinc-300">
                <MapPin className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">{t.address}:</p>
                  <p className="text-zinc-600 dark:text-zinc-400">{displayAddress}</p>
                </div>
              </div>

              {business.phone && (
                <div className="flex items-center gap-2.5 text-zinc-700 dark:text-zinc-300">
                  <Phone className="h-4 w-4 text-emerald-600 shrink-0" />
                  <div>
                    <span className="font-semibold">{t.phone}: </span>
                    <a href={`tel:${business.phone}`} className="text-emerald-700 font-bold hover:underline">
                      {business.phone}
                    </a>
                  </div>
                </div>
              )}

              {business.website && (
                <div className="flex items-center gap-2.5 text-zinc-700 dark:text-zinc-300">
                  <Globe className="h-4 w-4 text-emerald-600 shrink-0" />
                  <div>
                    <a
                      href={business.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 font-semibold hover:underline line-clamp-1"
                    >
                      {business.website}
                    </a>
                  </div>
                </div>
              )}

              {/* Owner Claim Trigger */}
              {!business.ownerVerified && (
                <div className="mt-4 border-t border-zinc-100 pt-3 dark:border-zinc-800">
                  <button
                    onClick={() => setShowClaimModal(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400"
                  >
                    <Building className="h-3.5 w-3.5" />
                    <span>{t.claimOwner}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* TRANSIT & FARE GUIDE (কীভাবে যাবেন ও যাতায়াত নির্দেশিকা) */}
        {business.transit && (
          <div className="rounded-3xl border border-blue-200/90 bg-gradient-to-br from-blue-50/50 via-white to-sky-50/30 p-6 sm:p-7 shadow-xs dark:border-blue-900/40 dark:from-zinc-900 dark:via-zinc-900 dark:to-blue-950/20 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-blue-100/80 pb-4 dark:border-zinc-800">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-[11px] font-black text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                  <Compass className="h-3.5 w-3.5 text-blue-600" />
                  <span>{lang === "bn" ? "যাতায়াত ও ভাড়া নির্দেশিকা" : "Transit & Fare Guide"}</span>
                </span>
                <h3 className="mt-1 text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                  <span>{lang === "bn" ? `কীভাবে যাবেন ${displayName}-এ?` : `How to Reach ${displayName}?`}</span>
                </h3>
              </div>
              <a
                href={business.googleMapsUrl || `https://www.google.com/maps/dir/?api=1&destination=${business.latitude},${business.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-blue-700 active:scale-95 transition-all"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "লাইভ রুট ডিরেকশন" : "Live Route Directions"}</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* 1. Bus & Metro Routes */}
              <div className="rounded-2xl border border-zinc-200/90 bg-white p-4.5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-800/80 space-y-3">
                <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 font-bold text-xs">
                  <div className="rounded-lg bg-blue-50 p-1.5 dark:bg-blue-950">
                    <Bus className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span>{lang === "bn" ? "বাস ও লোকাল রুট" : "Bus & Public Transit"}</span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div>
                    <span className="font-semibold text-zinc-500 dark:text-zinc-400">{lang === "bn" ? "নিকটস্থ বাস স্টপ: " : "Nearest Bus Stop: "}</span>
                    <p className="font-bold text-zinc-900 dark:text-zinc-100">{business.transit.busStops}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-zinc-500 dark:text-zinc-400">{lang === "bn" ? "জনপ্রিয় বাসসমূহ: " : "Popular Buses: "}</span>
                    <p className="text-zinc-800 dark:text-zinc-200">{business.transit.popularBuses}</p>
                  </div>
                  <div className="pt-1 border-t border-zinc-100 dark:border-zinc-700/60 flex items-center justify-between">
                    <span className="text-zinc-500 dark:text-zinc-400">{lang === "bn" ? "আনুমানিক বাস ভাড়া:" : "Estimated Bus Fare:"}</span>
                    <span className="font-black text-emerald-700 dark:text-emerald-400">{business.transit.busFare}</span>
                  </div>
                </div>

                {business.transit.metroStation && (
                  <div className="rounded-xl bg-purple-50 p-2.5 text-xs border border-purple-200/70 dark:bg-purple-950/40 dark:border-purple-900/40">
                    <div className="flex items-center gap-1.5 font-bold text-purple-900 dark:text-purple-300">
                      <Train className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
                      <span>{lang === "bn" ? "মেট্রোরেল সুবিধা" : "Metro Rail"}</span>
                    </div>
                    <p className="mt-1 text-[11px] text-purple-800 dark:text-purple-200 font-medium">
                      {business.transit.metroStation}
                    </p>
                  </div>
                )}
              </div>

              {/* 2. CNG & Private Transport */}
              <div className="rounded-2xl border border-zinc-200/90 bg-white p-4.5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-800/80 space-y-3">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs">
                  <div className="rounded-lg bg-emerald-50 p-1.5 dark:bg-emerald-950">
                    <Car className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <span>{lang === "bn" ? "সিএনজি ও রাইড শেয়ারিং" : "CNG & Rideshare"}</span>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-semibold text-zinc-500 dark:text-zinc-400">{lang === "bn" ? "সিএনজি অটোরিকশা ভাড়া:" : "CNG Auto-Rickshaw Fare:"}</span>
                    <p className="text-base font-black text-zinc-900 dark:text-zinc-100 mt-0.5">
                      {business.transit.cngFare}
                    </p>
                  </div>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {lang === "bn"
                      ? "* ঢাকার অধিকাংশ রুটে মিটার ছাড়াও দূরত্ব ও জ্যাম বিবেচনায় চুক্তিভিত্তিক ভাড়া হয়ে থাকে।"
                      : "* Negotiated or metered fare depending on distance and congestion."}
                  </p>
                </div>
              </div>

              {/* 3. Last Mile / নেমে অন্য বাহনে উঠতে হবে কি? */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4.5 shadow-2xs dark:border-amber-900/50 dark:bg-amber-950/20 space-y-2.5">
                <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold text-xs">
                  <div className="rounded-lg bg-amber-100 p-1.5 dark:bg-amber-900/60">
                    <Footprints className="h-4 w-4 text-amber-700 dark:text-amber-300" />
                  </div>
                  <span>{lang === "bn" ? "নেমে কি অন্য বাহনে উঠতে হবে?" : "Last-Mile Connection"}</span>
                </div>

                <div className="rounded-xl bg-white/90 p-3 text-xs border border-amber-200/80 text-zinc-800 dark:bg-zinc-900/90 dark:border-amber-900/40 dark:text-zinc-200 font-medium leading-relaxed">
                  {business.transit.lastMileTransit}
                </div>
              </div>
            </div>

            {/* Direction Tips Banner */}
            {business.transit.directionTips && (
              <div className="flex items-start gap-2.5 rounded-2xl bg-white p-3.5 text-xs border border-zinc-200/80 dark:bg-zinc-800/60 dark:border-zinc-700/60 text-zinc-700 dark:text-zinc-300">
                <Info className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-zinc-900 dark:text-zinc-100">
                    {lang === "bn" ? "রুট ও ট্রাফিক পরামর্শ: " : "Route & Traffic Advice: "}
                  </span>
                  <span>{business.transit.directionTips}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 4. MAP SECTION (OpenStreetMap Leaflet) */}
        <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <MapPin className="h-4 w-4 text-emerald-600" />
            <span>{lang === "bn" ? "ম্যাপে অবস্থান" : "Map Location"}</span>
          </h3>

          <MapLeaflet
            latitude={business.latitude}
            longitude={business.longitude}
            name={displayName}
            address={displayAddress}
            googleMapsUrl={business.googleMapsUrl}
          />
        </div>

        {/* 5. NEARBY BUSINESSES */}
        {nearby && nearby.length > 0 && (
          <div className="space-y-4 pt-4">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
              {lang === "bn" ? `${displayName}-এর কাছাকাছি অন্যান্য দোকান` : `Nearby Places in this Area`}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {nearby.map((nb: any) => (
                <BusinessCard key={nb.id} business={nb} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Modals */}
      <VerificationModal
        slug={business.slug}
        businessName={displayName}
        isOpen={showVerifyModal}
        onClose={() => setShowVerifyModal(false)}
        onSuccess={fetchBusiness}
      />

      <ReportModal
        businessId={business.id}
        businessName={displayName}
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
      />

      <ClaimModal
        slug={business.slug}
        businessName={displayName}
        isOpen={showClaimModal}
        onClose={() => setShowClaimModal(false)}
      />
    </>
  );
}
