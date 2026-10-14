// components/BusinessCard.tsx
"use client";

import React, { useState } from "react";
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
  Phone,
  ArrowRight,
  Sparkles,
  Siren,
  Hospital,
  Flame,
  ShieldAlert,
  GraduationCap,
  BookOpen,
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

  return (
    <div
      className={`group relative flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md dark:bg-zinc-900/90 ${
        isEmergency
          ? "border-rose-200/90 hover:border-rose-400 dark:border-rose-900/60"
          : "border-zinc-200/80 hover:border-emerald-300 dark:border-zinc-800 dark:hover:border-emerald-700"
      }`}
    >
      <div>
        {/* Top Badges Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {displayCategory && (
              <span
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-xs font-semibold ${
                  isEmergency
                    ? "bg-rose-50 text-rose-800 border border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800"
                    : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                {business.categoryId === "cat-hospital" && <Hospital className="h-3 w-3 text-rose-600" />}
                {business.categoryId === "cat-police" && <ShieldAlert className="h-3 w-3 text-rose-600" />}
                {business.categoryId === "cat-fire" && <Flame className="h-3 w-3 text-amber-600" />}
                {business.categoryId === "cat-university" && <GraduationCap className="h-3 w-3 text-blue-600" />}
                {business.categoryId === "cat-school" && <BookOpen className="h-3 w-3 text-indigo-600" />}
                <span>{displayCategory}</span>
              </span>
            )}

            {/* Distance Badge */}
            {distanceText && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-800 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800">
                <Navigation className="h-2.5 w-2.5 text-emerald-600" />
                <span>{distanceText}</span>
              </span>
            )}

            {business.ownerVerified && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800">
                <ShieldCheck className="h-3 w-3" />
                <span>{t.ownerVerified}</span>
              </span>
            )}
            {business.verified && !business.ownerVerified && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700 border border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800">
                <CheckCircle className="h-3 w-3" />
                <span>{t.verified}</span>
              </span>
            )}
          </div>

          {/* Bookmark Button */}
          <button
            onClick={handleToggleFavorite}
            disabled={saving}
            className={`rounded-full p-2 transition-colors ${
              isSaved
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                : "text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800"
            }`}
            title="Save to favorites"
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
          </button>
        </div>

        {/* Business Name */}
        <div className="mt-3">
          <Link href={`/business/${business.slug}`} className="group-hover:text-emerald-600 transition-colors">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 line-clamp-1">
              {displayName}
            </h3>
          </Link>
          {secondaryName && secondaryName !== displayName && (
            <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1">
              {secondaryName}
            </p>
          )}
        </div>

        {/* PRIMARY VALUE PROPOSITION: Real-Time Open/Closed Badge */}
        <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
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
        </div>

        {/* Today's Hours, Address & Distance */}
        <div className="mt-3.5 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
          {liveStatus && (
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
              <span className="font-medium text-zinc-800 dark:text-zinc-200">
                {lang === "bn" ? `আজকের সময়: ${liveStatus.banglaTodayHoursDisplay}` : `Today: ${liveStatus.todayHoursDisplay}`}
              </span>
            </div>
          )}
          <div className="flex items-start gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-zinc-400 shrink-0 mt-0.5" />
            <span className="line-clamp-1">
              {displayAddress}
              {distanceText && <strong className="text-emerald-700 dark:text-emerald-400 ml-1">({distanceText} দূরে)</strong>}
            </span>
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs dark:border-zinc-800">
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-500">
          <Sparkles className="h-3 w-3 text-emerald-500" />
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
          className="inline-flex items-center gap-1 font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform"
        >
          <span>{t.viewDetails}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
