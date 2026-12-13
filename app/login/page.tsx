// app/login/page.tsx
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/LanguageContext";
import { useAuth } from "@/components/AuthContext";
import { Lock, Mail, User, ShieldCheck, Store, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const { lang, t } = useLanguage();
  const { user, refreshUser } = useAuth();
  const router = useRouter();

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const [phone, setPhone] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (user) {
    router.push(user.role === "ADMIN" ? "/sentu" : user.role === "OWNER" ? "/owner/dashboard" : "/");
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const endpoint = isRegister ? "/api/auth/register" : "/api/auth/login";
    const payload = isRegister
      ? { name, email, password, role, phone }
      : { email, password };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Authentication failed");

      await refreshUser(true);
      if (data.user?.role === "ADMIN") {
        router.push("/sentu");
      } else if (data.user?.role === "OWNER") {
        router.push("/owner/dashboard");
      } else {
        router.push("/");
      }
    } catch (err: any) {
      setError(err.message || "Failed to log in");
    } finally {
      setLoading(false);
    }
  };

  const fillQuickLogin = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setIsRegister(false);
    setError("");
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
        <div className="text-center mb-6">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-md shadow-emerald-500/20 mb-3">
            <Store className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 font-sans">
            {isRegister
              ? (lang === "bn" ? "নতুন অ্যাকাউন্ট খুলুন" : "Create Account")
              : (lang === "bn" ? "লগইন করুন" : "Welcome Back")}
          </h1>
          <p className="mt-1 text-xs text-zinc-500">
            {lang === "bn"
              ? "খোলা আছে — বাংলাদেশের ব্যবসা সময়সূচী প্ল্যাটফর্ম"
              : "KholaAche — BD Business Hours & Schedules"}
          </p>
        </div>

        {/* 1-Click Demo Credentials Buttons */}
        <div className="mb-6 rounded-2xl bg-zinc-50 p-3.5 border border-zinc-200/80 dark:bg-zinc-800/40 dark:border-zinc-700 space-y-2">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-zinc-600 dark:text-zinc-300">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            <span>{lang === "bn" ? "১-ক্লিকে টেস্ট লগইন নির্বাচন করুন:" : "Quick 1-Click Test Credentials:"}</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-[11px]">
            <button
              type="button"
              onClick={() => fillQuickLogin("admin@kholaache.com", "admin123")}
              className="rounded-lg border border-rose-200 bg-rose-50 px-2 py-1.5 font-bold text-rose-800 hover:bg-rose-100 transition-colors"
            >
              👑 Admin
            </button>
            <button
              type="button"
              onClick={() => fillQuickLogin("owner@aarong.com", "owner123")}
              className="rounded-lg border border-amber-200 bg-amber-50 px-2 py-1.5 font-bold text-amber-800 hover:bg-amber-100 transition-colors"
            >
              🏬 Owner
            </button>
            <button
              type="button"
              onClick={() => fillQuickLogin("user@kholaache.com", "user123")}
              className="rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-1.5 font-bold text-emerald-800 hover:bg-emerald-100 transition-colors"
            >
              🙋 Citizen
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-xl bg-rose-50 p-3 text-xs text-rose-700 border border-rose-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {isRegister && (
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                {lang === "bn" ? "আপনার নাম *" : "Full Name *"}
              </label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Tanvir Ahmed"
                  className="w-full rounded-xl border border-zinc-200 py-2 pl-9 pr-3 text-xs text-zinc-900 focus:border-emerald-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              {lang === "bn" ? "ইমেইল অ্যাড্রেস *" : "Email Address *"}
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full rounded-xl border border-zinc-200 py-2 pl-9 pr-3 text-xs text-zinc-900 focus:border-emerald-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              {lang === "bn" ? "পাসওয়ার্ড *" : "Password *"}
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-zinc-200 py-2 pl-9 pr-3 text-xs text-zinc-900 focus:border-emerald-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              />
            </div>
          </div>

          {isRegister && (
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                {lang === "bn" ? "অ্যাকাউন্টের ধরন" : "Account Type"}
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 p-2 text-xs text-zinc-900 focus:border-emerald-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              >
                <option value="USER">{lang === "bn" ? "সাধারণ নাগরিক (Citizen Contributor)" : "Citizen / Contributor"}</option>
                <option value="OWNER">{lang === "bn" ? "দোকান/ব্যবসার মালিক (Shop Owner)" : "Business Owner"}</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-emerald-600 py-3 text-xs font-bold text-white shadow-md hover:bg-emerald-700 active:scale-98 transition-all disabled:opacity-50 mt-2"
          >
            {loading
              ? (lang === "bn" ? "অপেক্ষা করুন..." : "Please wait...")
              : isRegister
              ? (lang === "bn" ? "নিবন্ধন সম্পন্ন করুন" : "Register")
              : (lang === "bn" ? "লগইন করুন" : "Login")}
          </button>
        </form>

        <div className="mt-6 border-t border-zinc-100 pt-4 text-center text-xs dark:border-zinc-800">
          <button
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
            }}
            className="font-semibold text-emerald-600 hover:underline"
          >
            {isRegister
              ? (lang === "bn" ? "আগে থেকেই অ্যাকাউন্ট আছে? লগইন করুন" : "Already have an account? Login")
              : (lang === "bn" ? "নতুন ব্যবহারকারী? অ্যাকাউন্ট তৈরি করুন" : "Don't have an account? Sign up")}
          </button>
        </div>
      </div>
    </div>
  );
}
