// components/ReportModal.tsx
"use client";

import React, { useState } from "react";
import { useLanguage } from "./LanguageContext";
import { useAuth } from "./AuthContext";
import { AlertCircle, X, CheckCircle } from "lucide-react";

interface ReportModalProps {
  businessId: string;
  businessName: string;
  isOpen: boolean;
  onClose: () => void;
}

export function ReportModal({
  businessId,
  businessName,
  isOpen,
  onClose,
}: ReportModalProps) {
  const { lang, t } = useLanguage();
  const { user } = useAuth();

  const [reportType, setReportType] = useState("WRONG_HOURS");
  const [details, setDetails] = useState("");
  const [userEmail, setUserEmail] = useState(user?.email || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const REPORT_OPTIONS = [
    { value: "WRONG_HOURS", labelBn: "খোলার সময়সূচী ভুল", labelEn: "Opening hours are wrong" },
    { value: "PERMANENTLY_CLOSED", labelBn: "দোকান স্থায়ীভাবে বন্ধ হয়ে গেছে", labelEn: "Business permanently closed" },
    { value: "TEMPORARILY_CLOSED", labelBn: "সাময়িকভাবে বন্ধ রয়েছে", labelEn: "Temporary closure" },
    { value: "WRONG_PHONE", labelBn: "ভুল ফোন নম্বর", labelEn: "Wrong phone number" },
    { value: "WRONG_ADDRESS", labelBn: "ভুল ঠিকানা বা লোকেশন", labelEn: "Wrong address / location" },
    { value: "DOES_NOT_EXIST", labelBn: "এই ব্যবসার কোনো অস্তিত্ব নেই", labelEn: "Business no longer exists" },
    { value: "DUPLICATE", labelBn: "ডুপ্লিকেট লিস্টিং", labelEn: "Duplicate listing" },
    { value: "OTHER", labelBn: "অন্যান্য সমস্যা", labelEn: "Other" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.trim()) {
      setError(lang === "bn" ? "দয়া করে বিস্তারিত লিখুন।" : "Please provide details.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessId,
          reportType,
          details: details.trim(),
          userEmail: userEmail.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit report");

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1800);
    } catch (err: any) {
      setError(err.message || "Failed to submit report");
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

        <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
          <AlertCircle className="h-5 w-5" />
          <span className="text-xs font-bold uppercase tracking-wider">
            {lang === "bn" ? "ভুল তথ্য রিপোর্ট" : "Report Information"}
          </span>
        </div>

        <h3 className="mt-1 text-lg font-bold text-zinc-900 dark:text-zinc-50">
          {businessName}
        </h3>

        {error && (
          <div className="mt-3 rounded-lg bg-rose-50 p-2.5 text-xs text-rose-700 border border-rose-200">
            {error}
          </div>
        )}

        {success ? (
          <div className="mt-5 rounded-xl bg-emerald-50 p-6 text-center text-sm font-semibold text-emerald-800 border border-emerald-200 flex flex-col items-center gap-2">
            <CheckCircle className="h-8 w-8 text-emerald-600" />
            <span>{lang === "bn" ? "রিপোর্ট গৃহীত হয়েছে। ধন্যবাদ!" : "Report submitted. Thank you!"}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                {lang === "bn" ? "সমস্যার ধরন নির্বাচন করুন" : "Select issue type"}
              </label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 p-2.5 text-xs text-zinc-900 focus:border-rose-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 font-medium"
              >
                {REPORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {lang === "bn" ? opt.labelBn : opt.labelEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                {lang === "bn" ? "সঠিক তথ্য বা বিস্তারিত বিবরণ *" : "Correct information & details *"}
              </label>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                required
                rows={3}
                placeholder={
                  lang === "bn"
                    ? "সঠিক সময় বা বিস্তারিত কারণ লিখুন..."
                    : "Describe the accurate hours or reason..."
                }
                className="w-full rounded-xl border border-zinc-200 p-2.5 text-xs text-zinc-900 placeholder-zinc-400 focus:border-rose-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                {lang === "bn" ? "আপনার ইমেইল (ঐচ্ছিক)" : "Your Email (optional)"}
              </label>
              <input
                type="email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full rounded-xl border border-zinc-200 p-2 text-xs text-zinc-900 focus:border-rose-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white shadow-md hover:bg-rose-700 active:scale-98 transition-all disabled:opacity-50"
            >
              {loading
                ? (lang === "bn" ? "পাঠানো হচ্ছে..." : "Submitting...")
                : (lang === "bn" ? "রিপোর্ট জমা দিন" : "Submit Report")}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
