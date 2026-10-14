// components/LiveNoticeWall.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "./LanguageContext";
import { MessageSquarePlus, ThumbsUp, MapPin, Clock, Sparkles, Send, CheckCircle2 } from "lucide-react";

interface CommunityNotice {
  id: string;
  author: string;
  area: string;
  banglaArea: string;
  message: string;
  category: "traffic" | "electricity" | "crowd" | "offer" | "holiday";
  timeAgo: string;
  upvotes: number;
  createdAt: string;
}

export function LiveNoticeWall() {
  const { lang } = useLanguage();
  const [notices, setNotices] = useState<CommunityNotice[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [showModal, setShowModal] = useState(false);
  const [areaInput, setAreaInput] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [authorInput, setAuthorInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(false);

  const fetchNotices = async () => {
    try {
      const res = await fetch("/api/notices");
      if (res.ok) {
        const data = await res.json();
        setNotices(data.notices || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          area: areaInput.trim() || "ঢাকা",
          message: messageInput.trim(),
          author: authorInput.trim() || "সচেতন নাগরিক",
          category: "crowd",
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setNotices(data.notices || []);
        setMessageInput("");
        setAreaInput("");
        setAuthorInput("");
        setShowModal(false);
        setToast(true);
        setTimeout(() => setToast(false), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpvote = (id: string) => {
    setNotices((prev) =>
      prev.map((n) => (n.id === id ? { ...n, upvotes: n.upvotes + 1 } : n))
    );
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-8 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 pb-5 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-xs font-black uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full dark:bg-blue-950 dark:text-blue-300">
                {lang === "bn" ? "লাইভ বুলেটিন ও আপডেট" : "Live Local Bulletin"}
              </span>
              <span className="text-[11px] text-zinc-400 font-medium">No Login Needed</span>
            </div>
            <h2 className="text-lg sm:text-2xl font-black text-zinc-900 dark:text-zinc-50 mt-1">
              {lang === "bn"
                ? "📢 নাগরিক লাইভ নোটিশ ও তাৎক্ষণিক তথ্য"
                : "📢 Live Citizen Shoutouts & Ground Updates"}
            </h2>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-blue-700 active:scale-95 transition-all self-start sm:self-auto"
          >
            <MessageSquarePlus className="h-4 w-4" />
            <span>{lang === "bn" ? "নতুন নোটিশ দিন" : "Post Live Update"}</span>
          </button>
        </div>

        {/* Notice Items Horizontal Carousel or Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notices.map((n) => (
            <div
              key={n.id}
              className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4.5 flex flex-col justify-between hover:border-blue-300 dark:border-zinc-800 dark:bg-zinc-800/40 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-black text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md dark:bg-blue-950/60 dark:text-blue-300">
                    <MapPin className="h-3 w-3" />
                    <span>{lang === "bn" ? n.banglaArea : n.area}</span>
                  </span>
                  <span className="text-[10px] text-zinc-400 font-medium">{n.timeAgo}</span>
                </div>

                <p className="text-xs text-zinc-800 dark:text-zinc-200 font-medium leading-relaxed">
                  {n.message}
                </p>
              </div>

              <div className="mt-4 pt-2.5 border-t border-zinc-200/60 dark:border-zinc-700/60 flex items-center justify-between text-xs text-zinc-500">
                <span className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-400">
                  পোস্টকারী: {n.author}
                </span>

                <button
                  onClick={() => handleUpvote(n.id)}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-zinc-700 transition-colors"
                >
                  <ThumbsUp className="h-3 w-3" />
                  <span>{n.upvotes} সহায়ক</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {toast && (
          <div className="mt-4 rounded-xl bg-blue-600 p-2.5 text-center text-xs font-bold text-white shadow-md animate-fade-in">
            ✓ {lang === "bn" ? "আপনার নোটিশ লাইভ যুক্ত হয়েছে! ধন্যবাদ।" : "Your update is now live! Thank you."}
          </div>
        )}
      </div>

      {/* Post Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fade-in">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "এলাকার লাইভ আপডেট দিন" : "Post Local Live Update"}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-full p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-zinc-500">
              {lang === "bn"
                ? "কোনো দোকান বন্ধ বা খোলা, বিদ্যুৎ সমস্যা, বা বিশেষ ভিড় সম্পর্কে অন্য নাগরিকদের জানান (লগইন ছাড়াই পোস্ট করুন)।"
                : "Share live conditions like crowd, electricity, or sudden holiday closures."}
            </p>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                  {lang === "bn" ? "এলাকা বা স্থান (উদা: ধানমন্ডি ২৭, নিউ মার্কেট)" : "Area or Landmark"}
                </label>
                <input
                  type="text"
                  required
                  value={areaInput}
                  onChange={(e) => setAreaInput(e.target.value)}
                  placeholder="যেমন: মিরপুর ১০ গোলচত্বর"
                  className="w-full rounded-xl border border-zinc-200 p-2.5 bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                  {lang === "bn" ? "আপনার বার্তা বা নোটিশ" : "Your Message"}
                </label>
                <textarea
                  required
                  rows={3}
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="যেমন: সাতমসজিদ রোডের সব রেস্টুরেন্ট খোলা, লিফট ও জেনারেটর সচল রয়েছে..."
                  className="w-full rounded-xl border border-zinc-200 p-2.5 bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                  {lang === "bn" ? "আপনার নাম (ঐচ্ছিক)" : "Your Name (Optional)"}
                </label>
                <input
                  type="text"
                  value={authorInput}
                  onChange={(e) => setAuthorInput(e.target.value)}
                  placeholder="উদা: সাজিদ"
                  className="w-full rounded-xl border border-zinc-200 p-2.5 bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border px-4 py-2 font-bold text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300"
                >
                  {lang === "bn" ? "বাতিল" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={submitting || !messageInput.trim()}
                  className="rounded-xl bg-blue-600 px-5 py-2 font-bold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {submitting ? (lang === "bn" ? "পোস্ট হচ্ছে..." : "Posting...") : (lang === "bn" ? "পোস্ট করুন" : "Publish")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
