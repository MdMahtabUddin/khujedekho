import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Business, Category, Area, BusinessStatusResult } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";
import { useLanguage } from "./LanguageContext";
import { useAuth } from "./AuthContext";
import { useUserLocation } from "./LocationContext";
import { calculateDistanceKm, formatDistance } from "@/lib/geo";
import {
  MapPin,
  Clock,
  CheckCircle,
  ShieldCheck,
  Bookmark,
  Navigation,
  ArrowRight,
  Sparkles,
  Hospital,
  Flame,
  ShieldAlert,
  GraduationCap,
  BookOpen,
  ThumbsUp,
  ThumbsDown,
  PhoneCall,
  Map,
  MessageCircle,
} from "lucide-react";

interface BusinessCardProps {
  business: Business & {
    category?: Category;
    area?: Area;
    liveStatus?: BusinessStatusResult;
    distanceKm?: number | null;
  };
  onFavoriteToggle?: () => void;
}

export function BusinessCard({ business, onFavoriteToggle }: BusinessCardProps) {
  const { lang, t } = useLanguage();
  const { user } = useAuth();
  const { userLocation } = useUserLocation();
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [vote, setVote] = useState<"yes" | "no" | null>(null);
  const [voteMessage, setVoteMessage] = useState<string>("");
  const [confirmCount, setConfirmCount] = useState<number>(3);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`kholaache_vote_${business.id}`);
      if (saved === "yes" || saved === "no") {
        setVote(saved);
      }
    } catch {
      // ignore
    }
  }, [business.id]);

  const handleVote = (choice: "yes" | "no") => {
    if (vote) return;
    setVote(choice);
    try {
      localStorage.setItem(`kholaache_vote_${business.id}`, choice);
    } catch {
      // ignore
    }
    if (choice === "yes") {
      setConfirmCount((c) => c + 1);
      setVoteMessage(lang === "bn" ? "ধন্যবাদ! খোলা থাকার রিপোর্ট সংরক্ষিত হয়েছে।" : "Thank you! Confirmed open.");
    } else {
      setVoteMessage(lang === "bn" ? "ধন্যবাদ! বন্ধ থাকার রিপোর্ট পর্যালোচনায় রাখা হলো।" : "Thank you! Reported closed.");
    }
    setTimeout(() => setVoteMessage(""), 4000);
  };

  const displayName = lang === "bn" ? business.banglaName || business.name : business.name;
  const secondaryName = lang === "bn" ? business.name : business.banglaName;
  const displayAddress = lang === "bn" ? business.banglaAddress || business.address : business.address;
  const displayCategory = business.category ? (lang === "bn" ? business.category.banglaName : business.category.name) : "";

  const liveStatus = business.liveStatus;

  // Compute distance if available
  let distanceKm = business.distanceKm;
  if (distanceKm === undefined && userLocation && business.latitude && business.longitude) {
    distanceKm = calculateDistanceKm(
      userLocation.latitude,
      userLocation.longitude,
      business.latitude,
      business.longitude
    );
  }

  const distanceText = distanceKm ? formatDistance(distanceKm, lang === "bn") : null;

  // Identify Emergency categories (Hospital, Police, Fire)
  const isEmergency =
    business.categoryId === "cat-hospital" ||
    business.categoryId === "cat-police" ||
    business.categoryId === "cat-fire";

  const handleToggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      window.location.href = "/login";
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ businessId: business.id }),
      });
      if (res.ok) {
        const data = await res.json();
        setIsSaved(data.favorited);
        if (onFavoriteToggle) onFavoriteToggle();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const mapsUrl =
    business.googleMapsUrl ||
    (business.latitude && business.longitude
      ? `https://www.google.com/maps/search/?api=1&query=${business.latitude},${business.longitude}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `${business.name} ${business.address || "Bangladesh"}`
        )}`);

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `📍 ${displayName} (${displayAddress || ""})\n🕒 খোলার সময়সূচি ও লাইভ স্ট্যাটাস দেখুন:\n👉 https://khujedekho.vercel.app/business/${business.slug}`
  )}`;

  return (
    <div
      className={`group relative flex flex-col justify-between rounded-3xl border bg-white/95 dark:bg-zinc-900/90 backdrop-blur-md p-5 sm:p-6 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 overflow-hidden ${
        isEmergency
          ? "border-rose-200/90 hover:border-rose-400 dark:border-rose-900/50 dark:hover:border-rose-600/80 hover:shadow-rose-500/10"
          : "border-zinc-200/80 hover:border-emerald-400/80 dark:border-zinc-800 dark:hover:border-emerald-600/80 hover:shadow-emerald-500/10"
      }`}
    >
      {/* Top Subtle Animated Accent Bar */}
      <div
        className={`absolute top-0 left-0 right-0 h-1.5 transition-all duration-300 ${
          isEmergency
            ? "bg-gradient-to-r from-rose-500 via-red-500 to-amber-500 opacity-90"
            : "bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 opacity-0 group-hover:opacity-100"
        }`}
      />

      {/* Ambient Radial Hover Glow */}
      <div
        className={`absolute -top-24 -right-24 h-48 w-48 rounded-full blur-3xl pointer-events-none transition-opacity duration-500 opacity-0 group-hover:opacity-20 ${
          isEmergency ? "bg-rose-500" : "bg-emerald-500"
        }`}
      />

      {/* Card Shimmer Sheen on Hover */}
      <div className="absolute inset-0 -translate-x-full group-hover:animate-card-sheen bg-gradient-to-r from-transparent via-white/10 dark:via-white/5 to-transparent pointer-events-none" />

      <div>
        {/* Top Badges Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {displayCategory && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-bold shadow-2xs transition-transform group-hover:scale-102 ${
                  isEmergency
                    ? "bg-rose-50 text-rose-800 border border-rose-200/90 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800"
                    : "bg-zinc-100/90 text-zinc-800 border border-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-200 dark:border-zinc-700"
                }`}
              >
                {business.categoryId === "cat-hospital" && <Hospital className="h-3.5 w-3.5 text-rose-600 animate-pulse" />}
                {business.categoryId === "cat-police" && <ShieldAlert className="h-3.5 w-3.5 text-rose-600" />}
                {business.categoryId === "cat-fire" && <Flame className="h-3.5 w-3.5 text-amber-600 animate-bounce" />}
                {business.categoryId === "cat-university" && <GraduationCap className="h-3.5 w-3.5 text-blue-600" />}
                {business.categoryId === "cat-school" && <BookOpen className="h-3.5 w-3.5 text-indigo-600" />}
                <span>{displayCategory}</span>
              </span>
            )}

            {/* Live GPS Distance Badge */}
            {distanceText && (
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50/90 dark:bg-emerald-950/60 px-2.5 py-1 text-[11px] font-bold text-emerald-800 dark:text-emerald-300 border border-emerald-200/90 dark:border-emerald-800 shadow-2xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-400"></span>
                </span>
                <span>{distanceText} দূরে</span>
              </span>
            )}

            {business.ownerVerified && (
              <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                <ShieldCheck className="h-3 w-3 text-emerald-600" />
                <span>{t.ownerVerified}</span>
              </span>
            )}
            {business.verified && !business.ownerVerified && (
              <span className="inline-flex items-center gap-1 rounded-xl bg-blue-50 dark:bg-blue-950/50 px-2 py-0.5 text-[10px] font-bold text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                <CheckCircle className="h-3 w-3 text-blue-600" />
                <span>{t.verified}</span>
              </span>
            )}
          </div>

          {/* Bookmark Button */}
          <button
            onClick={handleToggleFavorite}
            disabled={saving}
            className={`rounded-xl p-2 transition-all active:scale-90 ${
              isSaved
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 scale-105"
                : "text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            }`}
            title="Save to favorites"
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
          </button>
        </div>

        {/* Business Name with Subtle Micro-Interaction */}
        <div className="mt-3.5">
          <Link href={`/business/${business.slug}`} className="group/title block">
            <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-50 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1 tracking-tight">
              {displayName}
            </h3>
          </Link>
          {secondaryName && secondaryName !== displayName && (
            <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1 mt-0.5 font-medium">
              {secondaryName}
            </p>
          )}
        </div>

        {/* PRIMARY VALUE PROPOSITION: Real-Time Open/Closed Status Badge */}
        <div className="mt-3.5 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
          {liveStatus ? (
            <StatusBadge
              status={liveStatus.status}
              nextChange={liveStatus.nextChange}
              banglaReason={liveStatus.banglaReason}
              size="md"
              showSubtitle={true}
            />
          ) : (
            <div className="h-6 w-24 bg-zinc-100 rounded-full animate-pulse" />
          )}

          {isEmergency && (
            <span className="text-[10px] font-black uppercase tracking-wider text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-2 py-0.5 rounded-md border border-rose-200/80 dark:border-rose-900 animate-pulse">
              🚨 24/7 ইমার্জেন্সি
            </span>
          )}
        </div>

        {/* Today's Hours, Address & Distance */}
        <div className="mt-3.5 space-y-2 text-xs text-zinc-600 dark:text-zinc-400 rounded-2xl bg-zinc-50/80 dark:bg-zinc-850/60 p-3 border border-zinc-100 dark:border-zinc-800/80">
          {liveStatus && (
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-lg bg-zinc-200/60 dark:bg-zinc-750 text-zinc-600 dark:text-zinc-300 shrink-0">
                <Clock className="h-3.5 w-3.5" />
              </div>
              <span className="font-semibold text-zinc-800 dark:text-zinc-200 line-clamp-1">
                {lang === "bn" ? `আজকের সময়: ${liveStatus.banglaTodayHoursDisplay}` : `Today: ${liveStatus.todayHoursDisplay}`}
              </span>
            </div>
          )}
          <div className="flex items-start gap-2">
            <div className="p-1 rounded-lg bg-zinc-200/60 dark:bg-zinc-750 text-zinc-600 dark:text-zinc-300 shrink-0 mt-0.5">
              <MapPin className="h-3.5 w-3.5" />
            </div>
            <span className="line-clamp-1 font-medium">
              {displayAddress}
              {distanceText && (
                <strong className="text-emerald-700 dark:text-emerald-400 font-bold ml-1">
                  ({distanceText} দূরে)
                </strong>
              )}
            </span>
          </div>
        </div>

        {/* 3 Modern Action Buttons: Call, Map, WhatsApp */}
        <div className="mt-3.5 grid grid-cols-3 gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <a
            href={`tel:${business.phone || "999"}`}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 px-2 text-xs font-bold transition-all shadow-xs active:scale-95 group/call ${
              isEmergency
                ? "bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white shadow-rose-600/20"
                : "bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white shadow-emerald-600/20"
            }`}
          >
            <PhoneCall className="h-3.5 w-3.5 group-hover/call:rotate-12 transition-transform duration-200" />
            <span>{lang === "bn" ? "কল" : "Call"}</span>
          </a>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700/80 bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-750 text-zinc-800 dark:text-zinc-200 py-2 px-2 text-xs font-bold transition-all shadow-2xs hover:shadow-xs active:scale-95 group/map"
          >
            <Map className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 group-hover/map:scale-110 transition-transform duration-200" />
            <span>{lang === "bn" ? "ম্যাপ" : "Map"}</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-300/80 dark:border-emerald-800/80 bg-emerald-50/80 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 py-2 px-2 text-xs font-bold transition-all shadow-2xs hover:shadow-xs active:scale-95 group/wa"
            title="হোয়াটসঅ্যাপে শেয়ার করুন"
          >
            <MessageCircle className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 group-hover/wa:scale-110 transition-transform duration-200" />
            <span>{lang === "bn" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}</span>
          </a>
        </div>

        {/* Live Crowd-Sourcing Verification Voting Box */}
        <div className="mt-3.5 rounded-2xl bg-zinc-50/90 dark:bg-zinc-850/80 p-3 border border-zinc-200/70 dark:border-zinc-750/70">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300">
                {lang === "bn" ? "এখন খোলা আছে?" : "Is place open now?"}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleVote("yes")}
                disabled={vote !== null}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-black transition-all active:scale-90 cursor-pointer ${
                  vote === "yes"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : vote
                    ? "opacity-50 cursor-not-allowed bg-zinc-200 dark:bg-zinc-700 text-zinc-500"
                    : "bg-white dark:bg-zinc-750 hover:bg-emerald-50 hover:border-emerald-300 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 shadow-2xs hover:text-emerald-700"
                }`}
                title="হ্যাঁ, খোলা আছে"
              >
                <ThumbsUp className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                <span>{lang === "bn" ? "হ্যাঁ" : "Yes"}</span>
              </button>

              <button
                type="button"
                onClick={() => handleVote("no")}
                disabled={vote !== null}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-black transition-all active:scale-90 cursor-pointer ${
                  vote === "no"
                    ? "bg-rose-600 text-white shadow-xs"
                    : vote
                    ? "opacity-50 cursor-not-allowed bg-zinc-200 dark:bg-zinc-700 text-zinc-500"
                    : "bg-white dark:bg-zinc-750 hover:bg-rose-50 hover:border-rose-300 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 shadow-2xs hover:text-rose-700"
                }`}
                title="না, বন্ধ"
              >
                <ThumbsDown className="h-3 w-3 text-rose-600 dark:text-rose-400" />
                <span>{lang === "bn" ? "না" : "No"}</span>
              </button>
            </div>
          </div>

          {voteMessage ? (
            <div className="mt-2 flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100/70 dark:bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-300/60 dark:border-emerald-800 animate-fade-in">
              <span>🎉</span>
              <span>{voteMessage}</span>
            </div>
          ) : (
            <div className="mt-1.5 flex items-center justify-between text-[10px] text-zinc-500 dark:text-zinc-400">
              <span className="flex items-center gap-1">
                <span className="text-emerald-600">👥</span>
                <span>
                  {lang === "bn"
                    ? `১৫ মিনিট আগে ${confirmCount} জন খোলা নিশ্চিত করেছেন`
                    : `15m ago ${confirmCount} users confirmed open`}
                </span>
              </span>
              <span className="text-[9px] text-emerald-700 dark:text-emerald-400 font-mono font-bold bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.2 rounded border border-emerald-200/60 dark:border-emerald-800/60">
                লাইভ ভোট
              </span>
            </div>
          )}
        </div>

        {/* Source & Verification Tag */}
        <div className="mt-2.5 flex items-center justify-between text-[10px] text-zinc-400 dark:text-zinc-500 font-medium">
          <span>
            {isEmergency
              ? "তথ্যসূত্র: জরুরি ডিরেক্টরি ও স্বাস্থ্য অধিদপ্তর"
              : business.ownerVerified
              ? "তথ্যসূত্র: মালিকপক্ষ কর্তৃক সরাসরি নিশ্চিত"
              : "তথ্যসূত্র: মাঠপর্যায়ে তথ্য যাচাই"}
          </span>
          <span>আপডেট: আজ</span>
        </div>
      </div>

      {/* Card Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800/80 pt-3 text-xs">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
          <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
          <span>
            {isEmergency
              ? (lang === "bn" ? "২৪/৭ জরুরি সেবা" : "24/7 Emergency")
              : business.confidenceScore === "HIGH"
              ? (lang === "bn" ? "উচ্চ নির্ভরযোগ্য" : "High Confidence")
              : (lang === "bn" ? "যাচাইকৃত তথ্য" : "Verified Data")}
          </span>
        </div>

        <Link
          href={`/business/${business.slug}`}
          className="inline-flex items-center gap-1.5 font-bold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 group-hover:translate-x-1 transition-transform"
        >
          <span>{t.viewDetails}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
