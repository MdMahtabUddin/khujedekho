"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Send, CheckCircle2, ArrowLeft, MessageSquare, ShieldAlert, Sparkles } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "general",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(data?.error || "বার্তা পাঠানো যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।");
        setIsSubmitting(false);
        return;
      }

      // Best-effort free email forwarding via FormSubmit.co (no API key or paid SMTP required)
      fetch("https://formsubmit.co/ajax/khujedekho.bd@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          category: formData.category,
          message: formData.message,
          _subject: `KhujeDekho নতুন বার্তা (${formData.category}) - ${formData.name}`,
          _template: "table",
        }),
      }).catch(() => {
        // Admin Inbox already persisted the message safely
      });

      setIsSubmitting(false);
      setIsSubmitted(true);
    } catch {
      setSubmitError("নেটওয়ার্ক সমস্যার কারণে বার্তা পাঠানো যায়নি। আবার চেষ্টা করুন।");
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>হোমপেজে ফিরে যান</span>
        </Link>

        {/* Header */}
        <div className="border-b border-zinc-800 pb-6 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <MessageSquare className="h-4 w-4" />
            <span>সাপোর্ট ও কমিউনিকেশন ডেস্ক</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            যোগাযোগ ও ফিডব্যাক (Contact Us)
          </h1>
          <p className="text-sm text-zinc-400">
            KhujeDekho প্ল্যাটফর্ম সম্পর্কিত যেকোনো তথ্য সংশোধন, সহায়তা বা অংশীদারিত্বের জন্য আমাদের সাথে যোগাযোগ করুন।
          </p>
        </div>

        {/* Emergency Callout */}
        <div className="rounded-2xl bg-rose-950/20 border border-rose-500/30 p-4.5 flex items-start gap-3.5">
          <ShieldAlert className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            <strong className="text-rose-300">জরুরি নাগরিক সতর্কতা:</strong> কোনো জীবনরক্ষাকারী অ্যাম্বুলেন্স, পুলিশি সাহায্য বা অগ্নিনির্বাপক সেবার প্রয়োজনে সরাসরি জাতীয় হেল্পলাইন <strong className="text-rose-400 font-bold">৯৯৯ (999)</strong> এ কল করুন।
          </div>
        </div>

        {/* Grid Layout: Contact Info + Form */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Left Column: Direct Info (2 Cols) */}
          <div className="md:col-span-2 space-y-6">
            <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 space-y-5">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                <span>সরাসরি তথ্য</span>
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-zinc-400 font-medium">অফিসিয়াল ইমেইল</p>
                    <a
                      href="mailto:khujedekho.bd@gmail.com"
                      className="text-white hover:text-emerald-400 font-semibold transition-colors break-all"
                    >
                      khujedekho.bd@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-zinc-400 font-medium">অপারেশন হাব</p>
                    <p className="text-white font-medium">ঢাকা, বাংলাদেশ</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-emerald-950/20 border border-emerald-500/20 p-5 text-xs text-zinc-300 leading-relaxed">
              💡 <strong>ডাটা আপডেটের জন্য:</strong> কোনো বাসের রুট বা ভাড়ার তথ্যে গরমিল লক্ষ্য করলে বিষয়টিতে "ডাটা সংশোধন" সিলেক্ট করে বার্তা দিন। ২৪ ঘণ্টার মধ্যে যাচাই করে আপডেট করা হবে।
            </div>
          </div>

          {/* Right Column: Interactive Form (3 Cols) */}
          <div className="md:col-span-3">
            <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 sm:p-8">
              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="h-16 w-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white">ধন্যবাদ! বার্তাটি সফলভাবে পাঠানো হয়েছে।</h3>
                  <p className="text-sm text-zinc-400 max-w-sm mx-auto">
                    আমাদের টিম আপনার বার্তা পর্যালোচনা করে দ্রুততম সময়ে ব্যবস্থা গ্রহণ করবে।
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: "", email: "", category: "general", message: "" });
                    }}
                    className="mt-4 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200 transition-colors"
                  >
                    আরেকটি বার্তা পাঠান
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="text-lg font-bold text-white">আমাদের বার্তা পাঠান</h2>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      আপনার নাম <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="যেমন: মোঃ সাব্বির আহমেদ"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      ইমেইল ঠিকানা <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      বিষয় / ক্যাটাগরি
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-emerald-500 transition-colors"
                    >
                      <option value="general">সাধারণ জিজ্ঞাসা বা মতামত</option>
                      <option value="correction">তথ্য / ভাড়া সংশোধন অনুরোধ</option>
                      <option value="partnership">বিজ্ঞাপন বা পার্টনারশিপ</option>
                      <option value="technical">টেকনিক্যাল সমস্যা বা বাগ রিপোর্ট</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      বার্তা <span className="text-rose-400">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="আপনার বার্তা বিস্তারিত লিখুন..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                    />
                  </div>

                  {submitError && (
                    <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-300">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-bold text-sm transition-all shadow-md disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>পাঠানো হচ্ছে...</span>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>বার্তা পাঠান</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
