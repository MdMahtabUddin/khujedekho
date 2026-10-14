// components/ClaimModal.tsx
"use client";

import React, { useState } from "react";
import { useLanguage } from "./LanguageContext";
import { useAuth } from "./AuthContext";
import { ShieldCheck, X, CheckCircle, FileText } from "lucide-react";

interface ClaimModalProps {
  slug: string;
  businessName: string;
  isOpen: boolean;
  onClose: () => void;
}

export function ClaimModal({
  slug,
  businessName,
  isOpen,
  onClose,
}: ClaimModalProps) {
  const { lang, t } = useLanguage();
  const { user } = useAuth();

  const [applicantName, setApplicantName] = useState(user?.name || "");
  const [applicantPhone, setApplicantPhone] = useState(user?.phone || "");
  const [businessEmail, setBusinessEmail] = useState(user?.email || "");
  const [proofDescription, setProofDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !applicantPhone.trim() || !proofDescription.trim()) {
      setError(
        lang === "bn"
          ? "নাম, মোবাইল নম্বর ও প্রমাণপত্রের বিবরণ আবশ্যক।"
          : "Name, phone, and proof details are required."
      );
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(`/api/businesses/${slug}/claim`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicantName: applicantName.trim(),
          applicantPhone: applicantPhone.trim(),
          businessEmail: businessEmail.trim() || undefined,
          proofDescription: proofDescription.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit claim");

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 2000);
    } catch (err: any) {
      setError(err.message || "Failed to submit claim");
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
          <ShieldCheck className="h-5 w-5" />
          <span className="text-xs font-bold uppercase tracking-wider">
            {lang === "bn" ? "ব্যবসা মালিকানা দাবি" : "Business Ownership Claim"}
          </span>
        </div>

        <h3 className="mt-1 text-lg font-bold text-zinc-900 dark:text-zinc-50">
          {businessName}
        </h3>

        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
          {lang === "bn"
            ? "মালিক হিসেবে ভেরিফাই হলে আপনি খোলার সময়, ছুটির দিন ও বিশেষ নোটিশ সরাসরি আপডেট করতে পারবেন।"
            : "Verified owners can directly manage regular hours, holiday schedules, and closures."}
        </p>

        {error && (
          <div className="mt-3 rounded-lg bg-rose-50 p-2.5 text-xs text-rose-700 border border-rose-200">
            {error}
          </div>
        )}

        {success ? (
          <div className="mt-5 rounded-xl bg-emerald-50 p-6 text-center text-sm font-semibold text-emerald-800 border border-emerald-200 flex flex-col items-center gap-2">
            <CheckCircle className="h-8 w-8 text-emerald-600" />
            <span>
              {lang === "bn"
                ? "আপনার দাবি জমা হয়েছে। অ্যাডমিন টিম দ্রুত যাচাই করে অনুমোদন দেবে।"
                : "Your claim has been submitted. Our admin team will review and approve shortly."}
            </span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                {lang === "bn" ? "মালিক/ম্যানেজারের পূর্ণ নাম *" : "Owner/Manager Full Name *"}
              </label>
              <input
                type="text"
                required
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder={lang === "bn" ? "যেমন: মোহাম্মদ আশরাফ" : "e.g., Mohammad Ashraf"}
                className="w-full rounded-xl border border-zinc-200 p-2 text-xs text-zinc-900 focus:border-emerald-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                {lang === "bn" ? "মোবাইল নম্বর *" : "Contact Phone Number *"}
              </label>
              <input
                type="tel"
                required
                value={applicantPhone}
                onChange={(e) => setApplicantPhone(e.target.value)}
                placeholder="017xxxxxxxx"
                className="w-full rounded-xl border border-zinc-200 p-2 text-xs text-zinc-900 focus:border-emerald-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                {lang === "bn" ? "ব্যবসার অফিসিয়াল ইমেইল" : "Business Official Email"}
              </label>
              <input
                type="email"
                value={businessEmail}
                onChange={(e) => setBusinessEmail(e.target.value)}
                placeholder="contact@business.com"
                className="w-full rounded-xl border border-zinc-200 p-2 text-xs text-zinc-900 focus:border-emerald-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                {lang === "bn" ? "মালিকানার প্রমাণ বা ট্রেড লাইসেন্স বিবরণ *" : "Proof / Trade License Details *"}
              </label>
              <textarea
                required
                rows={2}
                value={proofDescription}
                onChange={(e) => setProofDescription(e.target.value)}
                placeholder={
                  lang === "bn"
                    ? "যেমন: ট্রেড লাইসেন্স নম্বর, ভিজিটিং কার্ড বা মেমোর বিবরণ লিখুন"
                    : "e.g., Trade license number or visiting card details"
                }
                className="w-full rounded-xl border border-zinc-200 p-2.5 text-xs text-zinc-900 placeholder-zinc-400 focus:border-emerald-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white shadow-md hover:bg-emerald-700 active:scale-98 transition-all disabled:opacity-50"
            >
              {loading
                ? (lang === "bn" ? "জমা হচ্ছে..." : "Submitting...")
                : (lang === "bn" ? "মালিকানা দাবি জমা দিন" : "Submit Claim Request")}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
