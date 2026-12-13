// components/PublicReactionSection.tsx
// "জনতার রায় — শহরের সেরা" : Modern, international-standard community voting
// section (award-show podium + live leaderboard + 1-tap social sharing).
"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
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
  ShoppingBag,
  ThumbsUp,
  MapPin,
  ExternalLink,
  Share2,
  Link2,
  Users,
  Crown,
  ArrowUpRight,
  X,
  Coffee,
  Store,
  Truck,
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

const SECTION_ID = "best-of-city";

// Podium styling per rank (gold / silver / bronze)
const PODIUM = [
  {
    medal: "🥇",
    ring: "ring-amber-300/70",
    card: "from-amber-400/25 via-amber-500/10 to-transparent border-amber-300/50",
    bar: "from-amber-300 to-amber-500",
    text: "text-amber-200",
    label: { bn: "চ্যাম্পিয়ন", en: "Champion" },
  },
  {
    medal: "🥈",
    ring: "ring-zinc-300/60",
    card: "from-zinc-300/20 via-zinc-400/5 to-transparent border-zinc-300/40",
    bar: "from-zinc-200 to-zinc-400",
    text: "text-zinc-200",
    label: { bn: "রানার-আপ", en: "Runner-up" },
  },
  {
    medal: "🥉",
    ring: "ring-orange-400/60",
    card: "from-orange-500/20 via-orange-600/5 to-transparent border-orange-400/40",
    bar: "from-orange-300 to-orange-600",
    text: "text-orange-200",
    label: { bn: "তৃতীয়", en: "3rd Place" },
  },
];

export function PublicReactionSection() {
  const { lang } = useLanguage();
  const bn = lang === "bn";
  const num = (n: number) => (bn ? toBanglaDigits(n) : n.toLocaleString("en-US"));

  const [categories, setCategories] = useState<PollCategory[]>([]);
  const [activeSlug, setActiveSlug] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [votingItemId, setVotingItemId] = useState<string | null>(null);
  const [voterToken, setVoterToken] = useState<string>("");
  const [shareFor, setShareFor] = useState<PollItem | null>(null);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Persistent guest voter token + deep-link (?poll=slug) support
  useEffect(() => {
    let token = localStorage.getItem("kholaache_voter_token");
    if (!token) {
      token = `guest-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
      localStorage.setItem("kholaache_voter_token", token);
    }
    setVoterToken(token);

    const params = new URLSearchParams(window.location.search);
    const deepSlug = params.get("poll");
    if (deepSlug) setActiveSlug(deepSlug);
    setMounted(true);
  }, []);

  // Fetch polls
  useEffect(() => {
    if (!voterToken) return;
    (async () => {
      try {
        // Public vote totals are CDN-cacheable; this device's voted state is
        // already restored from localStorage below. The vote POST still
        // sends voterToken and remains server-enforced.
        const res = await fetch("/api/polls");
        if (res.ok) {
          const data = await res.json();
          if (data.categories?.length) {
            let storedVotes: Record<string, string> = {};
            try {
              storedVotes = JSON.parse(localStorage.getItem("kholaache_voted_sections") || "{}");
            } catch (e) {}

            const merged = data.categories.map((c: PollCategory) => {
              if (storedVotes[c.id] || storedVotes[c.slug]) {
                return {
                  ...c,
                  hasVoted: true,
                  votedItemId: storedVotes[c.id] || storedVotes[c.slug] || c.votedItemId,
                };
              }
              return c;
            });
            setCategories(merged);
            setActiveSlug((prev) =>
              prev && data.categories.some((c: PollCategory) => c.slug === prev)
                ? prev
                : data.categories[0].slug
            );
            // Smooth-scroll to section when arriving from a shared link
            if (window.location.hash === `#${SECTION_ID}`) {
              setTimeout(() => {
                document.getElementById(SECTION_ID)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }, 250);
            }
          }
        }
      } catch (err) {
        console.error("Failed to load polls:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [voterToken]);

  const activeCategory = categories.find((c) => c.slug === activeSlug) || categories[0];

  const grandTotal = useMemo(
    () => categories.reduce((sum, c) => sum + (c.totalVotes || 0), 0),
    [categories]
  );

  const sortedItems = useMemo(
    () => (activeCategory ? [...activeCategory.items].sort((a, b) => b.votes - a.votes) : []),
    [activeCategory]
  );

  const pct = (votes: number) =>
    activeCategory && activeCategory.totalVotes > 0
      ? Math.round((votes / activeCategory.totalVotes) * 100)
      : 0;

  const handleVote = async (pollCategoryId: string, item: PollItem) => {
    if (!voterToken) return;
    const targetCat = categories.find((c) => c.id === pollCategoryId || c.slug === pollCategoryId);
    if (targetCat?.hasVoted) return; // Strict: 1 vote per phone/device per section

    const itemId = item.id;
    setVotingItemId(itemId);

    // Persist locked vote in localStorage
    try {
      const storedVotes = JSON.parse(localStorage.getItem("kholaache_voted_sections") || "{}");
      storedVotes[pollCategoryId] = itemId;
      if (targetCat?.id) storedVotes[targetCat.id] = itemId;
      if (targetCat?.slug) storedVotes[targetCat.slug] = itemId;
      localStorage.setItem("kholaache_voted_sections", JSON.stringify(storedVotes));
    } catch (e) {}

    // Optimistic UI update
    setCategories((prev) =>
      prev.map((cat) => {
        if (cat.id !== pollCategoryId && cat.slug !== pollCategoryId) return cat;
        if (cat.hasVoted) return cat;
        return {
          ...cat,
          totalVotes: cat.totalVotes + 1,
          hasVoted: true,
          votedItemId: itemId,
          items: cat.items.map((it) =>
            it.id === itemId ? { ...it, votes: it.votes + 1 } : it
          ),
        };
      })
    );

    // Open the share card right after voting
    setShareFor(item);
    setCopied(false);

    try {
      const res = await fetch("/api/polls/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pollCategoryId, itemId, voterToken }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.category) {
          setCategories((prev) =>
            prev.map((c) => (c.id === data.category.id ? { ...data.category, hasVoted: true, votedItemId: itemId } : c))
          );
        }
      }
    } catch (err) {
      console.error("Voting failed:", err);
    } finally {
      setVotingItemId(null);
    }
  };

  // ---------- Sharing ----------
  const shareUrl = useMemo(() => {
    if (!mounted || !activeCategory) return "";
    return `${window.location.origin}/?poll=${activeCategory.slug}#${SECTION_ID}`;
  }, [mounted, activeCategory]);

  const shareText = useMemo(() => {
    if (!activeCategory) return "";
    const catName = bn ? activeCategory.banglaTitle : activeCategory.title;
    if (shareFor) {
      const pick = bn ? shareFor.banglaName : shareFor.name;
      return bn
        ? `🏆 "${catName}" — আমি ভোট দিয়েছি ${pick}-কে! তোমার পছন্দ কোনটা? খুঁজে দেখো-তে ভোট দাও 👇`
        : `🏆 "${catName}" — I voted for ${pick}! What's your pick? Vote on KhujeDekho 👇`;
    }
    return bn
      ? `🏆 "${catName}" — জনতার রায়ে কে এগিয়ে? খুঁজে দেখো-তে তুমিও ভোট দাও 👇`
      : `🏆 "${catName}" — who's leading the people's vote? Cast yours on KhujeDekho 👇`;
  }, [activeCategory, shareFor, bn]);

  const openShare = useCallback(
    (target: "facebook" | "whatsapp" | "messenger" | "x") => {
      const u = encodeURIComponent(shareUrl);
      const t = encodeURIComponent(shareText);
      const links = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}&quote=${t}`,
        whatsapp: `https://wa.me/?text=${t}%20${u}`,
        messenger: `fb-messenger://share/?link=${u}`,
        x: `https://twitter.com/intent/tweet?text=${t}&url=${u}`,
      };
      window.open(links[target], "_blank", "noopener,noreferrer");
    },
    [shareUrl, shareText]
  );

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard blocked — ignore */
    }
  };

  const nativeShare = async () => {
    if (typeof navigator !== "undefined" && (navigator as any).share) {
      try {
        await (navigator as any).share({ title: "খুঁজে দেখো — জনতার রায়", text: shareText, url: shareUrl });
        return;
      } catch {
        /* user cancelled */
      }
    }
    setShareFor((prev) => prev ?? sortedItems[0] ?? null);
  };

  const getCategoryIcon = (iconName: string, cls = "h-4 w-4") => {
    switch (iconName) {
      case "UtensilsCrossed":
        return <UtensilsCrossed className={cls} />;
      case "GraduationCap":
        return <GraduationCap className={cls} />;
      case "Compass":
        return <Compass className={cls} />;
      case "Hospital":
        return <Hospital className={cls} />;
      case "Briefcase":
        return <Briefcase className={cls} />;
      case "ShoppingBag":
        return <ShoppingBag className={cls} />;
      case "Coffee":
        return <Coffee className={cls} />;
      case "Store":
        return <Store className={cls} />;
      case "Truck":
        return <Truck className={cls} />;
      default:
        return <Flame className={cls} />;
    }
  };

  // ---------- Loading skeleton ----------
  if (loading && categories.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="h-80 rounded-[2rem] bg-zinc-900/90 animate-pulse" />
      </section>
    );
  }

  if (!activeCategory) return null;

  const leader = sortedItems[0];
  const runnerUp = sortedItems[1];
  const leadMargin = leader && runnerUp ? leader.votes - runnerUp.votes : 0;
  const podium = sortedItems.slice(0, 3);
  const rest = sortedItems.slice(3);
  const votedItem = activeCategory.items.find((i) => i.id === activeCategory.votedItemId);

  // Reusable vote button
  const VoteButton = ({ item, compact = false }: { item: PollItem; compact?: boolean }) => {
    const isMine = activeCategory.votedItemId === item.id;
    const isCategoryVoted = !!activeCategory.hasVoted;

    return (
      <button
        type="button"
        onClick={() => !isCategoryVoted && handleVote(activeCategory.id, item)}
        disabled={votingItemId === item.id || isCategoryVoted}
        aria-pressed={isMine}
        className={`inline-flex items-center justify-center gap-1.5 rounded-full font-black transition-all active:scale-95 whitespace-nowrap ${
          compact ? "px-3.5 py-1.5 text-[11px]" : "w-full px-4 py-2.5 text-xs"
        } ${
          isMine
            ? "bg-emerald-500 text-zinc-950 shadow-[0_0_20px_rgba(16,185,129,0.45)] cursor-default ring-2 ring-emerald-300"
            : isCategoryVoted
            ? "bg-zinc-800/80 text-zinc-500 cursor-not-allowed opacity-60 border border-zinc-700/60"
            : "bg-white text-zinc-900 hover:bg-amber-200 shadow-md cursor-pointer"
        }`}
      >
        {isMine ? (
          <Check className="h-3.5 w-3.5 stroke-[3]" />
        ) : isCategoryVoted ? (
          <Check className="h-3.5 w-3.5 opacity-40" />
        ) : (
          <ThumbsUp className="h-3.5 w-3.5" />
        )}
        <span>
          {isMine
            ? bn ? "✓ আপনার ভোট সম্পন্ন" : "✓ Voted"
            : isCategoryVoted
            ? bn ? "ভোট সম্পন্ন (লক)" : "Vote Locked"
            : bn ? "ভোট দিন" : "Vote"}
        </span>
      </button>
    );
  };

  return (
    <section id={SECTION_ID} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full scroll-mt-20">
      <div className="relative overflow-hidden rounded-[2rem] bg-[#07110d] text-white border border-emerald-500/20 shadow-2xl shadow-emerald-950/30">
        {/* Ambient background: stage lights + dotted grid */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-72 w-[38rem] rounded-full bg-amber-400/15 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />
          <div className="absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(#fbbf24_1px,transparent_1px)] [background-size:22px_22px]" />
        </div>

        <div className="relative p-5 sm:p-8 lg:p-10">
          {/* ================= HEADER ================= */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 border border-rose-400/40 px-2.5 py-1 text-[11px] font-black text-rose-200">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-60 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
                  </span>
                  {bn ? "লাইভ ভোটিং" : "LIVE VOTING"}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-2.5 py-1 text-[11px] font-bold text-emerald-100/80">
                  <Sparkles className="h-3 w-3 text-amber-300" />
                  {bn ? "কোনো লগইন লাগবে না · ১ ট্যাপে ভোট" : "No login · 1-tap vote"}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.1]">
                {bn ? (
                  <>
                    জনতার রায়{" "}
                    <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                      — শহরের সেরা
                    </span>{" "}
                    <span className="inline-block align-middle">🏆</span>
                  </>
                ) : (
                  <>
                    People&apos;s Choice{" "}
                    <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                      — Best of the City
                    </span>{" "}
                    <span className="inline-block align-middle">🏆</span>
                  </>
                )}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-emerald-100/70 leading-relaxed">
                {bn
                  ? "আপনার এক ভোটেই ঠিক হবে শহরের সেরা হাসপাতাল, শপিং মল আর আড্ডার জায়গা। ভোট দিন, বন্ধুদের চ্যালেঞ্জ করুন!"
                  : "Your one vote decides the city's best hospitals, malls and hangout spots. Vote, then challenge your friends!"}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 w-full lg:w-auto shrink-0">
              <div className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 backdrop-blur-md">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-200/70">
                  <Users className="h-3.5 w-3.5" />
                  {bn ? "মোট ভোট" : "Total votes"}
                </div>
                <div className="mt-0.5 text-2xl sm:text-3xl font-black tabular-nums">{num(grandTotal)}</div>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 backdrop-blur-md">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-200/70">
                  <Trophy className="h-3.5 w-3.5" />
                  {bn ? "ক্যাটাগরি" : "Categories"}
                </div>
                <div className="mt-0.5 text-2xl sm:text-3xl font-black tabular-nums">{num(categories.length)}</div>
              </div>
            </div>
          </div>

          {/* ================= CATEGORY TABS ================= */}
          <div className="mt-7 -mx-5 sm:mx-0 px-5 sm:px-0 flex gap-2 overflow-x-auto scrollbar-none pb-1" role="tablist">
            {categories.map((cat) => {
              const isActive = cat.slug === activeCategory.slug;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveSlug(cat.slug);
                    setShareFor(null);
                  }}
                  className={`group shrink-0 inline-flex items-center gap-2 rounded-full pl-2 pr-4 py-2 text-xs sm:text-[13px] font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-amber-300 to-amber-500 text-zinc-950 shadow-[0_8px_30px_rgba(251,191,36,0.35)]"
                      : "bg-white/5 text-emerald-50/80 border border-white/10 hover:bg-white/10"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full ${
                      isActive ? "bg-zinc-950/10" : "bg-white/10 text-amber-300"
                    }`}
                  >
                    {getCategoryIcon(cat.icon, "h-3.5 w-3.5")}
                  </span>
                  <span>{bn ? cat.banglaTitle : cat.title}</span>
                  {cat.hasVoted && (
                    <span
                      className={`inline-flex h-4 w-4 items-center justify-center rounded-full ${
                        isActive ? "bg-zinc-950 text-amber-300" : "bg-emerald-500 text-zinc-950"
                      }`}
                      title={bn ? "ভোট দেওয়া হয়েছে" : "Voted"}
                    >
                      <Check className="h-2.5 w-2.5 stroke-[4]" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Category question + race status */}
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-sm sm:text-base font-bold text-white/90">
              {bn ? activeCategory.banglaSubtitle : activeCategory.subtitle}
            </p>
            {leader && runnerUp && (
              <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full bg-amber-400/10 border border-amber-300/30 px-3 py-1 text-[11px] font-bold text-amber-200 whitespace-nowrap">
                <Flame className="h-3.5 w-3.5 text-orange-400" />
                {bn
                  ? `${leader.banglaName.split(" ")[0]} ${num(leadMargin)} ভোটে এগিয়ে`
                  : `${leader.name.split(" ")[0]} leads by ${num(leadMargin)}`}
              </span>
            )}
          </div>

          {/* ================= PODIUM (Top 3) ================= */}
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 md:items-end">
            {podium.map((item, idx) => {
              const style = PODIUM[idx];
              const p = pct(item.votes);
              const isMine = activeCategory.votedItemId === item.id;
              // Desktop visual order: 2nd | 1st | 3rd  (classic podium)
              const orderCls = idx === 0 ? "md:order-2" : idx === 1 ? "md:order-1" : "md:order-3";
              return (
                <article
                  key={item.id}
                  className={`${orderCls} relative overflow-hidden rounded-3xl border bg-gradient-to-b ${style.card} p-4 sm:p-5 backdrop-blur-md transition-all duration-500 ${
                    idx === 0 ? "md:pb-7 md:-translate-y-2 shadow-[0_20px_60px_-15px_rgba(251,191,36,0.35)]" : ""
                  } ${isMine ? "ring-2 ring-emerald-400/80" : ""}`}
                >
                  {idx === 0 && (
                    <Crown className="absolute -top-1 right-4 h-10 w-10 text-amber-300/20 rotate-12" />
                  )}

                  <div className="flex items-start gap-3">
                    <div
                      className={`shrink-0 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-white/10 ring-2 ${style.ring} text-2xl sm:text-3xl`}
                    >
                      {style.medal}
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className={`text-[10px] font-black uppercase tracking-wider ${style.text}`}>
                        {bn ? style.label.bn : style.label.en}
                      </span>
                      <h3 className="font-black text-base sm:text-lg leading-snug text-white">
                        {bn ? item.banglaName : item.name}
                      </h3>
                      {item.badge && (
                        <span className="mt-1 inline-block rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-white/80">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-white/60 line-clamp-2 min-h-[2rem]">
                    {bn ? item.banglaDescription || item.description : item.description}
                  </p>

                  {/* Vote share bar */}
                  <div className="mt-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-2xl sm:text-3xl font-black tabular-nums">
                        {num(p)}
                        <span className="text-base text-white/60">%</span>
                      </span>
                      <span className="text-xs font-bold text-white/60 tabular-nums">
                        {num(item.votes)} {bn ? "ভোট" : "votes"}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${style.bar} transition-[width] duration-1000 ease-out`}
                        style={{ width: `${Math.max(p, 3)}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <div className="flex-1">
                      <VoteButton item={item} />
                    </div>
                    {item.businessSlug && (
                      <Link
                        href={`/business/${item.businessSlug}`}
                        title={bn ? "খোলার সময় ও বিস্তারিত" : "Hours & details"}
                        className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 border border-white/10 transition-colors"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    )}
                  </div>

                  {item.address && (
                    <p className="mt-2.5 flex items-center gap-1 text-[11px] text-white/45">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span className="truncate">{item.address}</span>
                    </p>
                  )}
                </article>
              );
            })}
          </div>

          {/* ================= REST OF LEADERBOARD ================= */}
          {rest.length > 0 && (
            <ol className="mt-4 space-y-2">
              {rest.map((item, i) => {
                const p = pct(item.votes);
                const isMine = activeCategory.votedItemId === item.id;
                return (
                  <li
                    key={item.id}
                    className={`relative overflow-hidden flex items-center gap-3 rounded-2xl border px-3.5 sm:px-4 py-3 bg-white/[0.03] ${
                      isMine ? "border-emerald-400/70" : "border-white/10"
                    }`}
                  >
                    <div
                      className="absolute inset-y-0 left-0 bg-white/[0.05] transition-[width] duration-1000"
                      style={{ width: `${Math.max(p, 2)}%` }}
                    />
                    <span className="relative w-7 shrink-0 text-center text-sm font-black text-white/50 tabular-nums">
                      {num(i + 4)}
                    </span>
                    <div className="relative min-w-0 flex-1">
                      <p className="truncate font-bold text-sm text-white">{bn ? item.banglaName : item.name}</p>
                      <p className="text-[11px] text-white/50 tabular-nums">
                        {num(item.votes)} {bn ? "ভোট" : "votes"} · {num(p)}%
                      </p>
                    </div>
                    {item.businessSlug && (
                      <Link
                        href={`/business/${item.businessSlug}`}
                        className="relative hidden sm:inline-flex items-center gap-0.5 text-[11px] font-bold text-emerald-300 hover:underline"
                      >
                        {bn ? "বিস্তারিত" : "Details"}
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    )}
                    <div className="relative">
                      <VoteButton item={item} compact />
                    </div>
                  </li>
                );
              })}
            </ol>
          )}

          {/* ================= SHARE / CHALLENGE BAR ================= */}
          <div
            className={`mt-6 rounded-3xl border p-4 sm:p-5 transition-all duration-500 ${
              shareFor
                ? "border-emerald-400/50 bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-amber-400/10"
                : "border-white/10 bg-white/[0.03]"
            }`}
            aria-live="polite"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3 min-w-0">
                <div
                  className={`shrink-0 flex h-11 w-11 items-center justify-center rounded-2xl ${
                    shareFor ? "bg-emerald-500 text-zinc-950" : "bg-white/10 text-amber-300"
                  }`}
                >
                  {shareFor ? <Check className="h-5 w-5 stroke-[3]" /> : <Share2 className="h-5 w-5" />}
                </div>
                <div className="min-w-0">
                  <p className="font-black text-sm sm:text-base">
                    {shareFor
                      ? bn
                        ? `ধন্যবাদ! আপনি ভোট দিয়েছেন ${shareFor.banglaName}-কে 🎉`
                        : `Thanks! You voted for ${shareFor.name} 🎉`
                      : votedItem
                      ? bn
                        ? `আপনার ভোট: ${votedItem.banglaName}`
                        : `Your vote: ${votedItem.name}`
                      : bn
                      ? "বন্ধুদের চ্যালেঞ্জ করুন — তাদের পছন্দ কোনটা?"
                      : "Challenge your friends — what's their pick?"}
                  </p>
                  <p className="text-xs text-white/60 mt-0.5">
                    {bn
                      ? "শেয়ার করুন, আপনার প্রিয় জায়গাকে চ্যাম্পিয়ন বানাতে বন্ধুদের ভোট দিতে বলুন।"
                      : "Share it and rally your friends to crown your favourite place."}
                  </p>
                </div>
                {shareFor && (
                  <button
                    type="button"
                    onClick={() => setShareFor(null)}
                    aria-label={bn ? "বন্ধ করুন" : "Close"}
                    className="ml-auto md:hidden shrink-0 rounded-full p-1.5 text-white/50 hover:bg-white/10"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openShare("facebook")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1877F2] hover:brightness-110 px-3.5 py-2 text-xs font-black text-white transition-all active:scale-95 cursor-pointer"
                >
                  <span className="font-black">f</span>
                  <span>Facebook</span>
                </button>
                <button
                  type="button"
                  onClick={() => openShare("whatsapp")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] hover:brightness-110 px-3.5 py-2 text-xs font-black text-zinc-950 transition-all active:scale-95 cursor-pointer"
                >
                  <span>💬</span>
                  <span>WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => openShare("x")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 px-3.5 py-2 text-xs font-black text-white transition-all active:scale-95 cursor-pointer"
                >
                  <span className="font-black">𝕏</span>
                </button>
                <button
                  type="button"
                  onClick={copyLink}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-black transition-all active:scale-95 cursor-pointer ${
                    copied ? "bg-emerald-500 text-zinc-950" : "bg-white/10 hover:bg-white/20 border border-white/15 text-white"
                  }`}
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
                  <span>{copied ? (bn ? "কপি হয়েছে!" : "Copied!") : bn ? "লিংক কপি" : "Copy link"}</span>
                </button>
                <button
                  type="button"
                  onClick={nativeShare}
                  className="sm:hidden inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3.5 py-2 text-xs font-black text-zinc-950 active:scale-95 cursor-pointer"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>{bn ? "শেয়ার" : "Share"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Footer note */}
          <p className="mt-4 text-center text-[11px] text-white/40">
            {bn
              ? "💡 প্রতি ক্যাটাগরিতে ১টি ভোট — যেকোনো সময় বদলাতে পারবেন। কোনো সাইন-আপ নেই।"
              : "💡 One vote per category — change it anytime. No sign-up required."}
          </p>
        </div>
      </div>
    </section>
  );
}
