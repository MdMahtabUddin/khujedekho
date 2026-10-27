import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Business, Category, Area, BusinessStatusResult, OpenStatus, ConfidenceLevel } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";
import { ReportModal } from "./ReportModal";
import { useLanguage } from "./LanguageContext";
import { useAuth } from "./AuthContext";
import { useUserLocation } from "./LocationContext";
import { calculateDistanceKm, formatDistance } from "@/lib/geo";
import { toBanglaDigits } from "@/lib/openingHours";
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
  MessageCircle,
  AlertTriangle,
} from "lucide-react";

interface BusinessCardProps {
  business: Omit<Partial<Business>, "confidenceScore"> & {
    id: string;
    name: string;
    slug: string;
    category?: Partial<Category>;
    area?: Partial<Area>;
    confidenceScore?: ConfidenceLevel | string;
    liveStatus?: BusinessStatusResult | {
      isOpen?: boolean;
      status?: string;
      banglaTodayHoursDisplay?: string;
      banglaReason?: string;
      todayHoursDisplay?: string;
      nextChange?: string;
    };
    distanceKm?: number | null;
  };
  onFavoriteToggle?: () => void;
}

const ONE_HOUR_MS = 60 * 60 * 1000;

function formatLastVerified(isoString?: string, isBn = true): string {
  if (!isoString) return isBn ? "হালনাগাদ: অনির্ধারিত" : "Updated: Unknown";
  try {
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return isBn ? "হালনাগাদ: অনির্ধারিত" : "Updated: Unknown";
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return isBn ? "হালনাগাদ: আজ" : "Updated: Today";
    if (diffDays === 1) return isBn ? "হালনাগাদ: গতকাল" : "Updated: Yesterday";
    if (diffDays > 30) return isBn ? "হালনাগাদ: ৩০+ দিন পূর্বে" : "Updated: 30+ days ago";
    return isBn ? `হালনাগাদ: ${toBanglaDigits(diffDays)} দিন আগে` : `Updated: ${diffDays}d ago`;
  } catch {
    return isBn ? "হালনাগাদ: অনির্ধারিত" : "Updated: Unknown";
  }
}

export function BusinessCard({ business, onFavoriteToggle }: BusinessCardProps) {
  const { lang, t } = useLanguage();
  const { user } = useAuth();
  const { userLocation } = useUserLocation();
  const router = useRouter();
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [vote, setVote] = useState<"yes" | "no" | null>(null);
  const [voteMessage, setVoteMessage] = useState<string>("");
  const extendedBiz = business as unknown as { verificationsCount?: number; confirmVotes?: number };
  const initialConfirmCount = extendedBiz.verificationsCount || extendedBiz.confirmVotes || 0;
  const [confirmCount, setConfirmCount] = useState<number>(initialConfirmCount);
  const [isReportOpen, setIsReportOpen] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = localStorage.getItem(`kholaache_vote_${business.id}`);
        if (raw) {
          if (raw === "yes" || raw === "no") {
            setVote(raw);
          } else {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed.timestamp === "number") {
              const isWithinHour = Date.now() - parsed.timestamp < ONE_HOUR_MS;
              if (isWithinHour) {
                setVote(parsed.choice);
              } else {
                setVote(null);
              }
            }
          }
        }
      } catch {
        // ignore
      }
    });
  }, [business.id]);

  const handleVote = (choice: "yes" | "no") => {
    // Check 1-hour rate limit: 1 vote per device per business per hour
    try {
      const raw = localStorage.getItem(`kholaache_vote_${business.id}`);
      if (raw && raw !== "yes" && raw !== "no") {
        const parsed = JSON.parse(raw);
        if (parsed?.timestamp && Date.now() - parsed.timestamp < ONE_HOUR_MS) {
          const remainingMins = Math.ceil((ONE_HOUR_MS - (Date.now() - parsed.timestamp)) / 60000);
          setVoteMessage(
            lang === "bn"
              ? `আপনি ইতোমধ্যে ভোট দিয়েছেন। আর ${toBanglaDigits(remainingMins)} মিনিট পর আবার ভোট দিতে পারবেন।`
              : `You already voted. Try again in ${remainingMins} minutes.`
          );
          setTimeout(() => setVoteMessage(""), 4000);
          return;
        }
      }
    } catch {
      // ignore
    }

    setVote(choice);
    try {
      localStorage.setItem(
        `kholaache_vote_${business.id}`,
        JSON.stringify({ choice, timestamp: Date.now() })
      );
    } catch {
      // ignore
    }

    if (choice === "yes") {
      setConfirmCount((c) => c + 1);
      setVoteMessage(lang === "bn" ? "ধন্যবাদ! তথ্য নিশ্চিতকরণের জন্য আপনার ভোট সংরক্ষিত হয়েছে।" : "Thank you! Confirmed open.");
    } else {
      setVoteMessage(lang === "bn" ? "ধন্যবাদ! বন্ধ থাকার রিপোর্ট পর্যালোচনায় রাখা হলো।" : "Thank you! Reported closed.");
    }

    // Background verify call
    try {
      fetch(`/api/businesses/${business.slug}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isOpen: choice === "yes",
          comment: "Voted from community card",
        }),
      }).catch(() => {});
    } catch {
      // ignore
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
      router.push("/login");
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
              <span
                className="group/badge relative inline-flex items-center gap-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 cursor-help"
                title="মালিক যাচাইকৃত: ব্যবসা প্রতিষ্ঠানের স্বত্বাধিকারী কর্তৃক সরাসরি হালনাগাদকৃত"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{lang === "bn" ? "মালিক যাচাইকৃত" : "Owner Verified"}</span>
                <span className="invisible group-hover/badge:visible absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 w-48 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 p-2 text-[10px] font-medium text-center shadow-lg pointer-events-none z-50">
                  {lang === "bn"
                    ? "মালিকপক্ষ কর্তৃক ট্রেড লাইসেন্স বা মোবাইল ভেরিফিকেশনে যাচাইকৃত"
                    : "Verified directly by business owner"}
                </span>
              </span>
            )}
            {business.verified && !business.ownerVerified && (
              <span
                className="group/badge relative inline-flex items-center gap-1 rounded-xl bg-blue-50 dark:bg-blue-950/50 px-2.5 py-1 text-[11px] font-bold text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800 cursor-help"
                title="যাচাইকৃত: মাঠপর্যায়ে ও নাগরিক যাচাইয়ের মাধ্যমে তথ্য নিশ্চিত"
              >
                <CheckCircle className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                <span>{lang === "bn" ? "যাচাইকৃত" : "Verified"}</span>
                <span className="invisible group-hover/badge:visible absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 w-48 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 p-2 text-[10px] font-medium text-center shadow-lg pointer-events-none z-50">
                  {lang === "bn"
                    ? "মাঠপর্যায়ের তথ্য ও নাগরিক ভোটে সঠিকতা যাচাই করা হয়েছে"
                    : "Verified by community feedback and field review"}
                </span>
              </span>
            )}
            {!business.verified && !business.ownerVerified && !isEmergency && (
              <span
                className="group/badge relative inline-flex items-center gap-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-[10px] font-bold text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 cursor-help"
                title="অযাচাইকৃত তালিকা: তথ্য যাচাই প্রক্রিয়া চলছে"
              >
                <span>{lang === "bn" ? "অযাচাইকৃত" : "Unverified"}</span>
                <span className="invisible group-hover/badge:visible absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 w-44 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 p-2 text-[10px] font-medium text-center shadow-lg pointer-events-none z-50">
                  {lang === "bn"
                    ? "নাগরিক তালিকাভুক্তি। সঠিক সময় যাচাইয়ে সাহায্য করুন"
                    : "Community listing pending verification"}
                </span>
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
              status={(liveStatus.status as OpenStatus) || "UNKNOWN"}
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

        {/* Large 44px Action Buttons: Call, Map / Directions & WhatsApp */}
        <div className="mt-3.5 grid grid-cols-[1fr_1fr_auto] gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <a
            href={`tel:${business.phone || "999"}`}
            className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-2xl px-3 py-2 text-xs font-black transition-all shadow-xs active:scale-95 group/call ${
              isEmergency
                ? "bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/20"
                : "bg-emerald-700 hover:bg-emerald-800 text-white shadow-emerald-700/20"
            }`}
          >
            <PhoneCall className="h-4 w-4 group-hover/call:rotate-12 transition-transform duration-200" />
            <span>{business.phone ? (lang === "bn" ? "কল দিন" : "Call") : (lang === "bn" ? "জরুরি ৯৯৯" : "Call 999")}</span>
          </a>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-750 text-zinc-850 dark:text-zinc-100 px-3 py-2 text-xs font-bold transition-all shadow-2xs hover:shadow-xs active:scale-95 group/map"
          >
            <Navigation className="h-4 w-4 text-emerald-700 dark:text-emerald-400 group-hover/map:scale-110 transition-transform duration-200" />
            <span>{lang === "bn" ? "দিকনির্দেশনা" : "Directions"}</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-2xl border border-emerald-300/80 dark:border-emerald-800/80 bg-emerald-50/80 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 transition-all shadow-2xs hover:shadow-xs active:scale-95 group/wa"
            title="হোয়াটসঅ্যাপে শেয়ার করুন"
          >
            <MessageCircle className="h-4 w-4 text-emerald-700 dark:text-emerald-400 group-hover/wa:scale-110 transition-transform duration-200" />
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
              {confirmCount > 0 ? (
                <>
                  <span className="flex items-center gap-1">
                    <span className="text-emerald-600">👥</span>
                    <span>
                      {lang === "bn"
                        ? `আজ ${toBanglaDigits(confirmCount)} জন খোলা নিশ্চিত করেছেন`
                        : `${confirmCount} confirmed open today`}
                    </span>
                  </span>
                  <span className="text-[9px] text-emerald-700 dark:text-emerald-400 font-mono font-bold bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-200/60 dark:border-emerald-800/60">
                    লাইভ ভোট
                  </span>
                </>
              ) : (
                <>
                  <span className="flex items-center gap-1 text-zinc-400 dark:text-zinc-500">
                    <span>⏱️</span>
                    <span>
                      {lang === "bn"
                        ? "আজকের স্থিতি এখনও নিশ্চিত করা হয়নি"
                        : "Status not yet verified today"}
                    </span>
                  </span>
                  <span className="text-[9px] text-zinc-500 dark:text-zinc-400 font-medium bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded">
                    {lang === "bn" ? "ভোট দিন" : "Vote"}
                  </span>
                </>
              )}
            </div>
          )}
        </div>

        {/* Truthful Source & Real Verification Tag */}
        <div className="mt-2.5 flex items-center justify-between text-[10px] text-zinc-400 dark:text-zinc-500 font-medium">
          <span>
            {isEmergency
              ? "তথ্যসূত্র: জরুরি ডিরেক্টরি ও স্বাস্থ্য অধিদপ্তর"
              : business.ownerVerified
              ? "তথ্যসূত্র: মালিকপক্ষ কর্তৃক সরাসরি নিশ্চিত"
              : business.verified
              ? "তথ্যসূত্র: নাগরিক তথ্য ও মাঠপর্যায়ে যাচাই"
              : "তথ্যসূত্র: সাধারণ নাগরিক তালিকা"}
          </span>
          <span>{formatLastVerified(business.lastVerifiedAt, lang === "bn")}</span>
        </div>
      </div>

      {/* Card Footer */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 dark:border-zinc-800/80 pt-3 text-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
            <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
            <span>
              {isEmergency
                ? (lang === "bn" ? "২৪/৭ জরুরি সেবা" : "24/7 Emergency")
                : business.ownerVerified
                ? (lang === "bn" ? "মালিক যাচাইকৃত" : "Owner Verified")
                : business.verified && business.confidenceScore === "HIGH"
                ? (lang === "bn" ? "উচ্চ নির্ভরযোগ্য" : "High Confidence")
                : business.verified
                ? (lang === "bn" ? "যাচাইকৃত তথ্য" : "Verified Data")
                : (lang === "bn" ? "অযাচাইকৃত তালিকা" : "Unverified Listing")}
            </span>
          </div>

          {/* Report Inaccurate Info Button */}
          <button
            type="button"
            onClick={() => setIsReportOpen(true)}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
            title="ভুল তথ্য জানান"
          >
            <AlertTriangle className="h-3 w-3" />
            <span>{lang === "bn" ? "ভুল তথ্য জানান" : "Report"}</span>
          </button>
        </div>

        <Link
          href={`/business/${business.slug}`}
          className="inline-flex items-center gap-1.5 font-bold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 group-hover:translate-x-1 transition-transform"
        >
          <span>{t.viewDetails}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Business Error Reporting Modal */}
      <ReportModal
        businessId={business.id}
        businessName={displayName}
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
      />
    </div>
  );
}
