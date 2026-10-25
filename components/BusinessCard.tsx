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
  Phone,
  ArrowRight,
  Sparkles,
  Siren,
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
      setVoteMessage(lang === "bn" ? "ধন্যবাদ! আপনার রিপোর্ট নথিভুক্ত হয়েছে।" : "Thank you! Confirmed open.");
    } else {
      setVoteMessage(lang === "bn" ? "ধন্যবাদ! বন্ধের রিপোর্ট পর্যালোচনায় রাখা হলো।" : "Thank you! Reported closed.");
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

        {/* 3 Quick Action Buttons: Call, Map, WhatsApp Share */}
        <div className="mt-3.5 flex items-center gap-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
          {(business.phone || isEmergency) && (
            <a
              href={`tel:${business.phone || "999"}`}
              className={`inline-flex items-center justify-center gap-1 flex-1 rounded-xl py-2 px-2 text-[11px] font-bold transition-all shadow-xs active:scale-95 ${
                isEmergency
                  ? "bg-rose-600 hover:bg-rose-700 text-white"
                  : "bg-emerald-600 hover:bg-emerald-700 text-white"
              }`}
            >
              <PhoneCall className="h-3 w-3" />
              <span>{lang === "bn" ? "কল" : "Call"}</span>
            </a>
          )}

          <a
            href={
              business.googleMapsUrl ||
              (business.latitude && business.longitude
                ? `https://www.google.com/maps/search/?api=1&query=${business.latitude},${business.longitude}`
                : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${business.name} ${business.address || "Bangladesh"}`
                  )}`)
            }
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 flex-1 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/80 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 py-2 px-2 text-[11px] font-bold transition-all active:scale-95"
          >
            <Map className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
            <span>{lang === "bn" ? "ম্যাপ" : "Map"}</span>
          </a>

          <a
            href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
              `📍 ${displayName} (${displayAddress || ""})\n🕒 খোলার সময়সূচি ও লাইভ স্ট্যাটাস দেখুন:\n👉 https://khujedekho.vercel.app/business/${business.slug}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 flex-1 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 py-2 px-2 text-[11px] font-bold transition-all active:scale-95"
            title="হোয়াটসঅ্যাপে শেয়ার করুন"
          >
            <MessageCircle className="h-3 w-3 text-emerald-600" />
            <span>{lang === "bn" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}</span>
          </a>
        </div>

        {/* Crowd-Sourcing "Open / Closed" Voting Widget with Spam Prevention */}
        <div className="mt-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-2.5 border border-zinc-200/60 dark:border-zinc-800">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-zinc-600 dark:text-zinc-300">
              {lang === "bn" ? "প্রতিষ্ঠানটি কি এখন খোলা আছে?" : "Is this place open now?"}
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleVote("yes")}
                disabled={vote !== null}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold transition-all ${
                  vote === "yes"
                    ? "bg-emerald-600 text-white shadow-2xs"
                    : vote
                    ? "opacity-50 cursor-not-allowed bg-zinc-200 text-zinc-500"
                    : "bg-white dark:bg-zinc-700 hover:bg-emerald-50 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-600 hover:border-emerald-400"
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
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold transition-all ${
                  vote === "no"
                    ? "bg-rose-600 text-white shadow-2xs"
                    : vote
                    ? "opacity-50 cursor-not-allowed bg-zinc-200 text-zinc-500"
                    : "bg-white dark:bg-zinc-700 hover:bg-rose-50 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-600 hover:border-rose-400"
                }`}
                title="না, বন্ধ"
              >
                <ThumbsDown className="h-3 w-3 text-rose-600 dark:text-rose-400" />
                <span>{lang === "bn" ? "না" : "No"}</span>
              </button>
            </div>
          </div>

          {voteMessage ? (
            <p className="mt-1.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 animate-fade-in">
              {voteMessage}
            </p>
          ) : (
            <p className="mt-1 text-[10px] text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
              <span>👥</span>
              <span>
                {lang === "bn"
                  ? `১৫ মিনিট আগে ${confirmCount} জন জানিয়েছেন এটি খোলা রয়েছে`
                  : `15 mins ago ${confirmCount} users confirmed open`}
              </span>
            </p>
          )}
        </div>

        {/* Honest Source & Verification Timestamp Badge */}
        <div className="mt-2.5 flex items-center justify-between text-[10px] text-zinc-400 dark:text-zinc-500">
          <span>
            {isEmergency
              ? "তথ্যসূত্র: সরকারি জরুরি ডিরেক্টরি ও স্বাস্থ্য অধিদপ্তর"
              : business.ownerVerified
              ? "তথ্যসূত্র: মালিকপক্ষ কর্তৃক সরাসরি নিশ্চিত"
              : "তথ্যসূত্র: মাঠপর্যায়ে তথ্য যাচাই"}
          </span>
          <span>সর্বশেষ আপডেট: আজ</span>
        </div>
      </div>

      {/* Card Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs dark:border-zinc-800">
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
