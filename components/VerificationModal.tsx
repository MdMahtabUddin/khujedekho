// components/VerificationModal.tsx
"use client";

import React, { useState } from "react";
import { useLanguage } from "./LanguageContext";
import { useAuth } from "./AuthContext";
import { CheckCircle2, XCircle, MessageSquare, X, ShieldAlert, Sparkles } from "lucide-react";

interface VerificationModalProps {
  slug: string;
  businessName: string;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function VerificationModal({
  slug,
  businessName,
  isOpen,
  onClose,
  onSuccess,
}: VerificationModalProps) {
  const { lang, t } = useLanguage();
  const { user } = useAuth();

  const [vote, setVote] = useState<boolean | null>(null);
  const [comment, setComment] = useState("");
  const [anonymousName, setAnonymousName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (vote === null) {
      setError(lang === "bn" ? "দয়া করে নির্বাচন করুন দোকানটি খোলা নাকি বন্ধ।" : "Please select whether the business is open or closed.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(`/api/businesses/${slug}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isOpen: vote,
          comment: comment.trim() || undefined,
          anonymousName: !user ? anonymousName.trim() || undefined : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");

      setSuccessMsg(data.message);
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 1400);
    } catch (err: any) {
      setError(err.message || "Failed to submit verification");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
          <Sparkles className="h-5 w-5" />
          <span className="text-xs font-bold uppercase tracking-wider">
            {lang === "bn" ? "কমিউনিটি যাচাইকরণ" : "Community Verification"}
          </span>
        </div>

        <h3 className="mt-1 text-xl font-bold text-zinc-900 dark:text-zinc-50">
          {lang === "bn" ? `${businessName} কি এখন খোলা?` : `Is ${businessName} currently open?`}
        </h3>

        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
          {lang === "bn"
            ? "আপনার সঠিক তথ্য হাজারো মানুষের সময় বাঁচাতে সাহায্য করবে।"
            : "Your real-time feedback helps thousands of people save precious time."}
        </p>

        {error && (
          <div className="mt-3 rounded-lg bg-rose-50 p-2.5 text-xs text-rose-700 border border-rose-200">
            {error}
          </div>
        )}

        {successMsg ? (
          <div className="mt-4 rounded-xl bg-emerald-50 p-4 text-center text-sm font-semibold text-emerald-800 border border-emerald-200">
            ✓ {successMsg}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {/* Voting buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setVote(true);
                  setError("");
                }}
                className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 p-4 font-bold transition-all ${
                  vote === true
                    ? "border-emerald-600 bg-emerald-50 text-emerald-800 shadow-md scale-102 dark:bg-emerald-950/40 dark:text-emerald-300"
                    : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-emerald-300 dark:border-zinc-800 dark:bg-zinc-800/50 dark:text-zinc-300"
                }`}
              >
                <CheckCircle2 className="h-7 w-7 text-emerald-600" />
                <span className="text-sm">{t.yesOpen}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setVote(false);
                  setError("");
                }}
                className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 p-4 font-bold transition-all ${
                  vote === false
                    ? "border-rose-600 bg-rose-50 text-rose-800 shadow-md scale-102 dark:bg-rose-950/40 dark:text-rose-300"
                    : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-rose-300 dark:border-zinc-800 dark:bg-zinc-800/50 dark:text-zinc-300"
                }`}
              >
                <XCircle className="h-7 w-7 text-rose-600" />
                <span className="text-sm">{t.noClosed}</span>
              </button>
            </div>

            {/* Optional note */}
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                {lang === "bn" ? "অতিরিক্ত তথ্য (ঐচ্ছিক)" : "Note or update (optional)"}
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={
                  lang === "bn"
                    ? "যেমন: জুমার নামাজ শেষে ৩টায় খুলবে, ভিড় রয়েছে ইত্যাদি"
                    : "e.g., Opens after Jummah prayer at 3 PM, heavy rush today"
                }
                rows={2}
                className="w-full rounded-xl border border-zinc-200 p-2.5 text-xs text-zinc-900 placeholder-zinc-400 focus:border-emerald-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              />
            </div>

            {!user && (
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  {lang === "bn" ? "আপনার নাম (ঐচ্ছিক)" : "Your name (optional)"}
                </label>
                <input
                  type="text"
                  value={anonymousName}
                  onChange={(e) => setAnonymousName(e.target.value)}
                  placeholder={lang === "bn" ? "যেমন: তানভীর" : "e.g., Tanvir"}
                  className="w-full rounded-xl border border-zinc-200 p-2 text-xs text-zinc-900 focus:border-emerald-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading || vote === null}
              className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white shadow-md hover:bg-emerald-700 active:scale-98 transition-all disabled:opacity-50"
            >
              {loading
                ? (lang === "bn" ? "জমা হচ্ছে..." : "Submitting...")
                : (lang === "bn" ? "নিশ্চিত করুন" : "Submit Confirmation")}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
