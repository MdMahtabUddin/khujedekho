// components/PublicReactionSection.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { toBanglaDigits } from "@/lib/openingHours";
import {
  Flame,
  Trophy,
  Check,
  Sparkles,
  UtensilsCrossed,
  GraduationCap,
  Compass,
  Hospital,
  Briefcase,
  ChevronRight,
  TrendingUp,
  ThumbsUp,
  MapPin,
  ExternalLink,
} from "lucide-react";

interface PollItem {
  id: string;
  name: string;
  banglaName: string;
  categorySlug: string;
  description?: string;
  banglaDescription?: string;
  votes: number;
  badge?: string;
  businessSlug?: string;
  address?: string;
}

interface PollCategory {
  id: string;
  title: string;
  banglaTitle: string;
  subtitle: string;
  banglaSubtitle: string;
  icon: string;
  slug: string;
  totalVotes: number;
  items: PollItem[];
  hasVoted?: boolean;
  votedItemId?: string | null;
}

export function PublicReactionSection() {
  const { lang } = useLanguage();
  const [categories, setCategories] = useState<PollCategory[]>([]);
  const [activeSlug, setActiveSlug] = useState<string>("best-restaurant");
  const [loading, setLoading] = useState(true);
  const [votingItemId, setVotingItemId] = useState<string | null>(null);
  const [voteToast, setVoteToast] = useState<string | null>(null);
  const [voterToken, setVoterToken] = useState<string>("");

  // Initialize persistent guest voter token
  useEffect(() => {
    let token = localStorage.getItem("kholaache_voter_token");
    if (!token) {
      token = `guest-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
      localStorage.setItem("kholaache_voter_token", token);
    }
    setVoterToken(token);
  }, []);

  // Fetch polls
  useEffect(() => {
    async function loadPolls() {
      if (!voterToken) return;
      try {
        const res = await fetch(`/api/polls?voterToken=${encodeURIComponent(voterToken)}`);
        if (res.ok) {
          const data = await res.json();
          if (data.categories && data.categories.length > 0) {
            setCategories(data.categories);
            if (!activeSlug) {
              setActiveSlug(data.categories[0].slug);
            }
          }
        }
      } catch (err) {
        console.error("Failed to load polls:", err);
      } finally {
        setLoading(false);
      }
    }

    loadPolls();
  }, [voterToken]);

  const activeCategory =
    categories.find((c) => c.slug === activeSlug) || categories[0];

  const handleVote = async (pollCategoryId: string, itemId: string) => {
    if (!voterToken) return;
    setVotingItemId(itemId);

    // Optimistic UI update
    setCategories((prev) =>
      prev.map((cat) => {
        if (cat.id !== pollCategoryId && cat.slug !== pollCategoryId) return cat;

        const previouslyVotedId = cat.votedItemId;
        const isSwitching = previouslyVotedId && previouslyVotedId !== itemId;
        const isSame = previouslyVotedId === itemId;

        if (isSame) return cat;

        const updatedItems = cat.items.map((it) => {
          if (it.id === itemId) return { ...it, votes: it.votes + 1 };
          if (isSwitching && it.id === previouslyVotedId) {
            return { ...it, votes: Math.max(0, it.votes - 1) };
          }
          return it;
        });

        return {
          ...cat,
          totalVotes: isSwitching ? cat.totalVotes : cat.totalVotes + 1,
          hasVoted: true,
          votedItemId: itemId,
          items: updatedItems,
        };
      })
    );

    try {
      const res = await fetch("/api/polls/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pollCategoryId, itemId, voterToken }),
      });

      if (res.ok) {
        const data = await res.json();
        setVoteToast(data.message || (lang === "bn" ? "ভোট গৃহীত হয়েছে!" : "Vote recorded!"));
        setTimeout(() => setVoteToast(null), 3500);

        // Update with verified server category
        if (data.category) {
          setCategories((prev) =>
            prev.map((c) => (c.id === data.category.id ? data.category : c))
          );
        }
      }
    } catch (err) {
      console.error("Voting failed:", err);
    } finally {
      setVotingItemId(null);
    }
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "UtensilsCrossed":
        return <UtensilsCrossed className="h-4 w-4" />;
      case "GraduationCap":
        return <GraduationCap className="h-4 w-4" />;
      case "Compass":
        return <Compass className="h-4 w-4" />;
      case "Hospital":
        return <Hospital className="h-4 w-4" />;
      case "Briefcase":
        return <Briefcase className="h-4 w-4" />;
      default:
        return <Flame className="h-4 w-4" />;
    }
  };

  if (loading && categories.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="h-64 rounded-3xl bg-zinc-100 dark:bg-zinc-800 animate-pulse" />
      </section>
    );
  }

  if (!activeCategory) return null;

  // Sort items by vote descending for ranking
  const sortedItems = [...activeCategory.items].sort((a, b) => b.votes - a.votes);
  const highestVotes = sortedItems[0]?.votes || 1;

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-amber-200/90 bg-gradient-to-b from-amber-50/70 via-white to-orange-50/50 p-6 sm:p-8 shadow-sm dark:border-amber-900/40 dark:from-zinc-900 dark:via-zinc-900 dark:to-amber-950/20">
        {/* Glow ambient background effect */}
        <div className="absolute top-0 right-0 -mt-12 -mr-12 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-300/80 px-3 py-1 text-xs font-bold text-amber-900 dark:bg-amber-950/60 dark:border-amber-800 dark:text-amber-300 mb-2">
              <Sparkles className="h-3.5 w-3.5 text-amber-600 animate-pulse" />
              <span>
                {lang === "bn"
                  ? "পাবলিক রিঅ্যাকশন · কোনো লগইন লাগবে না"
                  : "Public Reaction · No Login Required"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight font-sans">
              {lang === "bn" ? "শহরের সেরা নির্বাচন ও ভোট" : "Best of the City Community Polls"}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 max-w-2xl">
              {lang === "bn"
                ? "শহরের সেরা খাবার, ক্যাম্পাস, ঘোরার স্থান, হাসপাতাল ও কর্পোরেট অফিসে আপনার মতামত দিন। ১ ক্লিকেই সবার ভোট ও রেটিং দেখুন।"
                : "Vote for the city's best restaurants, campuses, hangout spots, emergency hospitals, and top corporate workplaces."}
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-2">
            <span className="text-xs font-bold text-amber-800 dark:text-amber-400 bg-amber-100/80 dark:bg-amber-950/80 px-3 py-1.5 rounded-xl border border-amber-200 dark:border-amber-800 flex items-center gap-1.5">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>
                {lang === "bn"
                  ? `মোট ${toBanglaDigits(activeCategory.totalVotes)} টি ভোট জমা পড়েছে`
                  : `${activeCategory.totalVotes} total votes recorded`}
              </span>
            </span>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none mb-6 border-b border-amber-200/50 dark:border-zinc-800">
          {categories.map((cat) => {
            const isActive = cat.slug === activeSlug;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveSlug(cat.slug)}
                className={`group flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-amber-600 text-white shadow-md shadow-amber-600/20 scale-102"
                    : "bg-white text-zinc-700 border border-zinc-200 hover:border-amber-300 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
                }`}
              >
                <span className={isActive ? "text-white" : "text-amber-600"}>
                  {getCategoryIcon(cat.icon)}
                </span>
                <span>{lang === "bn" ? cat.banglaTitle : cat.title}</span>
                {cat.hasVoted && (
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* Toast Notification */}
        {voteToast && (
          <div className="mb-4 rounded-2xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white shadow-lg flex items-center gap-2 animate-bounce">
            <Check className="h-4 w-4" />
            <span>{voteToast}</span>
          </div>
        )}

        {/* Nominee Ranking List */}
        <div className="space-y-3.5">
          {sortedItems.map((item, index) => {
            const isUserVoted = activeCategory.votedItemId === item.id;
            const percentage =
              activeCategory.totalVotes > 0
                ? Math.round((item.votes / activeCategory.totalVotes) * 100)
                : 0;

            const isLeader = index === 0;

            return (
              <div
                key={item.id}
                className={`relative overflow-hidden rounded-2xl border p-4 transition-all ${
                  isUserVoted
                    ? "border-emerald-500 bg-emerald-50/40 dark:border-emerald-500/80 dark:bg-emerald-950/20 shadow-sm ring-1 ring-emerald-500/30"
                    : isLeader
                    ? "border-amber-300 bg-gradient-to-r from-amber-50/40 via-white to-white dark:border-amber-700/60 dark:bg-zinc-900/90"
                    : "border-zinc-200/90 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/60"
                }`}
              >
                {/* Progress bar background */}
                <div
                  className={`absolute top-0 bottom-0 left-0 opacity-15 transition-all duration-700 pointer-events-none ${
                    isUserVoted
                      ? "bg-emerald-500"
                      : isLeader
                      ? "bg-amber-500"
                      : "bg-zinc-400"
                  }`}
                  style={{ width: `${Math.max(percentage, 3)}%` }}
                />

                <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  {/* Left: Rank & Info */}
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    {/* Rank Badge */}
                    <div
                      className={`shrink-0 flex h-8 w-8 items-center justify-center rounded-xl text-xs font-black shadow-xs ${
                        index === 0
                          ? "bg-amber-500 text-white"
                          : index === 1
                          ? "bg-zinc-300 text-zinc-800 dark:bg-zinc-700 dark:text-zinc-100"
                          : index === 2
                          ? "bg-amber-700/80 text-white"
                          : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                      }`}
                    >
                      {index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-black text-sm sm:text-base text-zinc-900 dark:text-zinc-50 truncate font-sans">
                          {lang === "bn" ? item.banglaName : item.name}
                        </h4>
                        {item.badge && (
                          <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                            {item.badge}
                          </span>
                        )}
                        {item.businessSlug && (
                          <Link
                            href={`/business/${item.businessSlug}`}
                            className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 hover:underline dark:text-emerald-400"
                          >
                            <span>{lang === "bn" ? "খোলার সময় দেখুন" : "View Hours"}</span>
                            <ExternalLink className="h-2.5 w-2.5" />
                          </Link>
                        )}
                      </div>

                      <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1 mt-0.5">
                        {lang === "bn"
                          ? item.banglaDescription || item.description
                          : item.description}
                      </p>

                      {item.address && (
                        <p className="text-[11px] text-zinc-400 flex items-center gap-1 mt-0.5">
                          <MapPin className="h-3 w-3 text-zinc-400 shrink-0" />
                          <span>{item.address}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right: Vote Count & Action Button */}
                  <div className="shrink-0 flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-100 dark:border-zinc-800">
                    <div className="text-right">
                      <p className="text-xs sm:text-sm font-black text-zinc-900 dark:text-zinc-100">
                        {lang === "bn"
                          ? `${toBanglaDigits(item.votes)} ভোট`
                          : `${item.votes} votes`}
                      </p>
                      <p className="text-[11px] font-semibold text-zinc-500">
                        {lang === "bn" ? `${toBanglaDigits(percentage)}%` : `${percentage}%`}
                      </p>
                    </div>

                    <button
                      onClick={() => handleVote(activeCategory.id, item.id)}
                      disabled={votingItemId === item.id}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all active:scale-95 ${
                        isUserVoted
                          ? "bg-emerald-600 text-white shadow-xs"
                          : "border border-amber-300 bg-white text-amber-900 hover:bg-amber-50 hover:border-amber-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
                      }`}
                    >
                      {isUserVoted ? (
                        <>
                          <Check className="h-3.5 w-3.5 stroke-3" />
                          <span>{lang === "bn" ? "ভোট দেওয়া হয়েছে" : "Voted"}</span>
                        </>
                      ) : (
                        <>
                          <ThumbsUp className="h-3.5 w-3.5" />
                          <span>
                            {activeCategory.hasVoted
                              ? lang === "bn"
                                ? "পরিবর্তন করুন"
                                : "Switch Vote"
                              : lang === "bn"
                              ? "ভোট দিন"
                              : "Vote"}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-amber-200/60 pt-4 text-[11px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          <p>
            {lang === "bn"
              ? "💡 আপনি যেকোনো ক্যাটাগরিতে ১ ক্লিকে ভোট দিতে বা পরে ভোট পরিবর্তন করতে পারেন। কোনো সাইন-আপের ঝামেলা নেই।"
              : "💡 You can vote in any category without signup and update your vote anytime."}
          </p>
          <span className="font-semibold text-amber-700 dark:text-amber-400">
            {lang === "bn" ? "লাইভ কাউন্ট প্রতি মিনিটে আপডেট হয়" : "Live counts updated continuously"}
          </span>
        </div>
      </div>
    </section>
  );
}
