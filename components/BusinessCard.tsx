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
    `📍 ${displayName} (${displayAddress || ""})\n🕒 খোলার সময়সূচি ও লাইভ স্ট্যাটাস দেখুন:\n👉 https://khujedekho.xyz/business/${business.slug}`
  )}`;

  return (
    <div
      className={`group relative flex flex-col justify-between rounded-2xl border bg-white dark:bg-zinc-900 p-4 sm:p-5 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 ${
        isEmergency
          ? "border-rose-200/80 hover:border-rose-400/80 dark:border-rose-900/50 dark:hover:border-rose-700"
          : "border-zinc-200/80 hover:border-emerald-400/70 dark:border-zinc-800 dark:hover:border-emerald-700"
      }`}
    >
      <div className="space-y-3">
        {/* Clean 1-line Header: Category + Verified Icon + Bookmark */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {displayCategory && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-0.5 text-[11px] font-semibold truncate ${
                  isEmergency
                    ? "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                    : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                {business.categoryId === "cat-hospital" && <Hospital className="h-3 w-3 text-rose-500 shrink-0" />}
                {business.categoryId === "cat-police" && <ShieldAlert className="h-3 w-3 text-rose-500 shrink-0" />}
                {business.categoryId === "cat-fire" && <Flame className="h-3 w-3 text-amber-500 shrink-0" />}
                {business.categoryId === "cat-university" && <GraduationCap className="h-3 w-3 text-blue-500 shrink-0" />}
                {business.categoryId === "cat-school" && <BookOpen className="h-3 w-3 text-indigo-500 shrink-0" />}
                <span className="truncate">{displayCategory}</span>
              </span>
            )}

            {(business.ownerVerified || business.verified) && (
              <span
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 shrink-0"
                title={business.ownerVerified ? t.ownerVerified : t.verified}
              >
                {business.ownerVerified ? (
                  <ShieldCheck className="h-3.5 w-3.5" />
                ) : (
                  <CheckCircle className="h-3.5 w-3.5 text-blue-500" />
                )}
              </span>
            )}
          </div>

          <button
            onClick={handleToggleFavorite}
            disabled={saving}
            className={`rounded-lg p-1.5 transition-colors shrink-0 cursor-pointer ${
              isSaved
                ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400"
                : "text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            }`}
            title="Save to favorites"
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
          </button>
        </div>

        {/* Clean Title + Single-Line Address & Distance */}
        <div>
          <Link href={`/business/${business.slug}`} className="block">
            <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1 tracking-tight">
              {displayName}
            </h3>
          </Link>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
            <span className="line-clamp-1">{displayAddress}</span>
            {distanceText && (
              <span className="shrink-0 font-semibold text-emerald-600 dark:text-emerald-400">
                • {distanceText}
              </span>
            )}
          </p>
        </div>

        {/* Compact Status & Hours Row (No Wrapping) */}
        <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-zinc-100 dark:border-zinc-800/80">
          <div className="flex items-center gap-2 min-w-0 whitespace-nowrap">
            {liveStatus ? (
              <StatusBadge
                status={liveStatus.status}
                nextChange={liveStatus.nextChange}
                banglaReason={liveStatus.banglaReason}
                size="sm"
                showSubtitle={false}
              />
            ) : (
              <div className="h-5 w-20 bg-zinc-100 dark:bg-zinc-800 rounded-full animate-pulse" />
            )}
            {isEmergency && (
              <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-2 py-0.5 rounded-md whitespace-nowrap">
                24/7
              </span>
            )}
          </div>

          {liveStatus && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400 truncate">
              <Clock className="h-3 w-3 shrink-0" />
              <span className="truncate">
                {lang === "bn" ? liveStatus.banglaTodayHoursDisplay : liveStatus.todayHoursDisplay}
              </span>
            </span>
          )}
        </div>
      </div>

      {/* Clean Action Bar */}
      <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center gap-2">
        <a
          href={`tel:${business.phone || "16263"}`}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl h-9 px-3 text-xs font-bold transition-colors ${
            isEmergency
              ? "bg-rose-600 hover:bg-rose-700 text-white"
              : "bg-emerald-600 hover:bg-emerald-700 text-white"
          }`}
        >
          <PhoneCall className="h-3.5 w-3.5" />
          <span>{lang === "bn" ? "কল" : "Call"}</span>
        </a>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/80 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 h-9 px-3 text-xs font-semibold transition-colors"
        >
          <Map className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>{lang === "bn" ? "ম্যাপ" : "Map"}</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/80 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 h-9 w-9 transition-colors shrink-0"
          title={lang === "bn" ? "হোয়াটসঅ্যাপে শেয়ার করুন" : "Share on WhatsApp"}
        >
          <MessageCircle className="h-4 w-4" />
        </a>

        <Link
          href={`/business/${business.slug}`}
          className="inline-flex items-center justify-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-emerald-500/50 text-zinc-700 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 h-9 px-3 text-xs font-semibold transition-colors shrink-0"
        >
          <span>{lang === "bn" ? "বিস্তারিত" : "Details"}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
