// app/favorites/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { useAuth } from "@/components/AuthContext";
import { BusinessCard } from "@/components/BusinessCard";
import { Bookmark, Clock, ArrowRight, Store } from "lucide-react";

export default function FavoritesPage() {
  const { lang, t } = useLanguage();
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/favorites");
      if (res.ok) {
        const data = await res.json();
        setFavorites(data.favorites || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadFavorites();
    } else {
      setLoading(false);
    }
  }, [user]);

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 mb-4">
          <Bookmark className="h-7 w-7" />
        </div>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
          {lang === "bn" ? "পছন্দের দোকান সংরক্ষণ করুন" : "Save Your Favorite Places"}
        </h2>
        <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
          {lang === "bn"
            ? "আপনার নিয়মিত যাওয়ার দোকান ও ফার্মেসির লাইভ স্ট্যাটাস দেখতে লগইন করুন।"
            : "Log in to save places and quickly check if they are open right now."}
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex rounded-xl bg-emerald-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 shadow-md transition-all"
        >
          {t.login}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <div className="border-b border-zinc-200/80 pb-4 dark:border-zinc-800">
        <div className="flex items-center gap-2 text-emerald-600">
          <Bookmark className="h-5 w-5" />
          <h1 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 font-sans">
            {lang === "bn" ? "আমার সংরক্ষিত স্থানসমূহ" : "My Saved Places"}
          </h1>
        </div>
        <p className="mt-1 text-xs text-zinc-500">
          {lang === "bn"
            ? "আপনার সংরক্ষিত দোকান ও ব্যবসাগুলোর লাইভ খোলার অবস্থা।"
            : "Real-time open/closed status for your favorite businesses."}
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-60 rounded-2xl bg-zinc-100 dark:bg-zinc-800 animate-pulse" />
          ))}
        </div>
      ) : favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {favorites.map((biz) => (
            <BusinessCard key={biz.id} business={biz} onFavoriteToggle={loadFavorites} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-zinc-300 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <Store className="h-10 w-10 text-zinc-400 mx-auto mb-3" />
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
            {lang === "bn" ? "কোনো সংরক্ষিত দোকান নেই" : "No saved places yet"}
          </h3>
          <p className="mt-1 text-xs text-zinc-500">
            {lang === "bn"
              ? "দোকান ব্রাউজ করে বুকমার্ক আইকনে ক্লিক করে সংরক্ষণ করুন।"
              : "Browse shops and click the bookmark icon to save them here."}
          </p>
          <Link
            href="/search"
            className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 shadow-md"
          >
            <span>{lang === "bn" ? "দোকান খুঁজুন" : "Browse Places"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
