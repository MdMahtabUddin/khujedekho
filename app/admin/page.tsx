// app/admin/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/components/LanguageContext";
import { useAuth } from "@/components/AuthContext";
import {
  ShieldCheck,
  Building2,
  Users,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Trash2,
  Calendar,
  Sparkles,
  ExternalLink,
  Store,
  Clock,
  Lock,
} from "lucide-react";
import Link from "next/link";

export default function AdminPage() {
  const { lang, t } = useLanguage();
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState<"stats" | "businesses" | "claims" | "reports" | "holidays">("stats");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [actionMsg, setActionMsg] = useState("");

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/stats");
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === "ADMIN") {
      loadAdminData();
    } else {
      setLoading(false);
    }
  }, [user]);

  if (!user || user.role !== "ADMIN") {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950 dark:text-rose-400 mb-4">
          <Lock className="h-7 w-7" />
        </div>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
          {lang === "bn" ? "অ্যাডমিন অ্যাক্সেস প্রয়োজন" : "Admin Authorization Required"}
        </h2>
        <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
          {lang === "bn"
            ? "এই ড্যাশবোর্ডটি শুধুমাত্র KholaAche অ্যাডমিনদের জন্য।"
            : "This administrative panel requires an authorized administrator account."}
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex rounded-xl bg-emerald-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 shadow-md"
        >
          {lang === "bn" ? "অ্যাডমিন হিসেবে লগইন করুন" : "Log in as Admin"}
        </Link>
      </div>
    );
  }

  // Business Action handlers
  const handleUpdateBusinessStatus = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/admin/businesses/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setActionMsg(`Business status set to ${status}`);
        loadAdminData();
        setTimeout(() => setActionMsg(""), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleVerified = async (id: string, current: boolean) => {
    try {
      const res = await fetch(`/api/admin/businesses/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ verified: !current }),
      });
      if (res.ok) {
        setActionMsg("Verification badge updated");
        loadAdminData();
        setTimeout(() => setActionMsg(""), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteBusiness = async (id: string) => {
    if (!confirm("Are you sure you want to delete this business?")) return;
    try {
      const res = await fetch(`/api/admin/businesses/${id}`, { method: "DELETE" });
      if (res.ok) {
        setActionMsg("Business deleted");
        loadAdminData();
        setTimeout(() => setActionMsg(""), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Claim actions
  const handleClaimAction = async (claimId: string, status: "APPROVED" | "REJECTED") => {
    try {
      const res = await fetch(`/api/admin/claims/${claimId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, reviewNote: `Processed by Admin on ${new Date().toLocaleDateString()}` }),
      });
      if (res.ok) {
        setActionMsg(`Claim ${status.toLowerCase()} successfully`);
        loadAdminData();
        setTimeout(() => setActionMsg(""), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Report actions
  const handleReportAction = async (reportId: string, status: "RESOLVED" | "DISMISSED") => {
    try {
      const res = await fetch(`/api/admin/reports/${reportId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setActionMsg(`Report marked as ${status.toLowerCase()}`);
        loadAdminData();
        setTimeout(() => setActionMsg(""), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200/80 pb-5 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
            <ShieldCheck className="h-6 w-6" />
            <h1 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 font-sans">
              {lang === "bn" ? "খোলা আছে অ্যাডমিন প্যানেল" : "KholaAche Admin Dashboard"}
            </h1>
          </div>
          <p className="mt-1 text-xs text-zinc-500">
            {lang === "bn"
              ? "বাংলাদেশের সকল দোকান, কমিউনিটি রিপোর্ট ও মালিকানা দাবি অনুমোদন কেন্দ্র।"
              : "Platform administration, community reports, owner claims, and verification."}
          </p>
        </div>

        {actionMsg && (
          <div className="rounded-xl bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-800 border border-emerald-200 animate-fade-in">
            ✓ {actionMsg}
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-zinc-200 dark:border-zinc-800 pb-2 scrollbar-none">
        <button
          onClick={() => setActiveTab("stats")}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
            activeTab === "stats"
              ? "bg-emerald-600 text-white shadow-xs"
              : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300"
          }`}
        >
          📊 {lang === "bn" ? "পরিসংখ্যান" : "Dashboard Overview"}
        </button>
        <button
          onClick={() => setActiveTab("businesses")}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
            activeTab === "businesses"
              ? "bg-emerald-600 text-white shadow-xs"
              : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300"
          }`}
        >
          🏬 {lang === "bn" ? "দোকান তালিকা" : "Businesses"} ({data?.stats?.totalBusinesses || 0})
        </button>
        <button
          onClick={() => setActiveTab("claims")}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
            activeTab === "claims"
              ? "bg-emerald-600 text-white shadow-xs"
              : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300"
          }`}
        >
          🛡️ {lang === "bn" ? "মালিকানা দাবি" : "Owner Claims"} ({data?.stats?.pendingClaims || 0})
        </button>
        <button
          onClick={() => setActiveTab("reports")}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
            activeTab === "reports"
              ? "bg-emerald-600 text-white shadow-xs"
              : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300"
          }`}
        >
          ⚠️ {lang === "bn" ? "ভুল তথ্য রিপোর্ট" : "Reports"} ({data?.stats?.pendingReports || 0})
        </button>
        <button
          onClick={() => setActiveTab("holidays")}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
            activeTab === "holidays"
              ? "bg-emerald-600 text-white shadow-xs"
              : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300"
          }`}
        >
          🗓️ {lang === "bn" ? "সরকারি ছুটি ক্যালেন্ডার" : "Holiday Calendar"}
        </button>
      </div>

      {loading ? (
        <div className="h-64 rounded-3xl bg-zinc-100 animate-pulse dark:bg-zinc-800" />
      ) : (
        <>
          {/* TAB 1: OVERVIEW STATS */}
          {activeTab === "stats" && data && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
                  <span className="text-xs font-semibold text-zinc-500">Total Businesses</span>
                  <p className="mt-1 text-3xl font-black text-zinc-900 dark:text-zinc-50">{data.stats.totalBusinesses}</p>
                </div>
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 shadow-xs dark:border-emerald-900/40 dark:bg-emerald-950/20">
                  <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">Verified Places</span>
                  <p className="mt-1 text-3xl font-black text-emerald-800 dark:text-emerald-400">{data.stats.verifiedBusinesses}</p>
                </div>
                <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 shadow-xs dark:border-amber-900/40 dark:bg-amber-950/20">
                  <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">Pending Owner Claims</span>
                  <p className="mt-1 text-3xl font-black text-amber-800 dark:text-amber-400">{data.stats.pendingClaims}</p>
                </div>
                <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-5 shadow-xs dark:border-rose-900/40 dark:bg-rose-950/20">
                  <span className="text-xs font-semibold text-rose-700 dark:text-rose-300">Unresolved Reports</span>
                  <p className="mt-1 text-3xl font-black text-rose-800 dark:text-rose-400">{data.stats.pendingReports}</p>
                </div>
              </div>

              {/* Recent Pending Queue Summary */}
              <div className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-emerald-600" />
                  <span>Platform Health & Quick Actions</span>
                </h3>
                <p className="text-xs text-zinc-500">
                  All 50+ businesses have real-time opening hours active in Asia/Dhaka time. Community verification engine weight calculations and owner verification workflows are operational.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={() => setActiveTab("claims")}
                    className="rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-700"
                  >
                    Review Owner Claims ({data.stats.pendingClaims})
                  </button>
                  <button
                    onClick={() => setActiveTab("reports")}
                    className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700"
                  >
                    Review Incorrect Info Reports ({data.stats.pendingReports})
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: BUSINESSES TABLE */}
          {activeTab === "businesses" && data && (
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-zinc-700 dark:text-zinc-300">
                  <thead className="border-b border-zinc-200 bg-zinc-50 text-[11px] font-bold uppercase text-zinc-500 dark:border-zinc-800 dark:bg-zinc-800/50">
                    <tr>
                      <th className="p-3.5">Business Name</th>
                      <th className="p-3.5">Address</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5">Verified</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {data.businesses.map((b: any) => (
                      <tr key={b.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30">
                        <td className="p-3.5 font-bold text-zinc-900 dark:text-zinc-100">
                          <div>
                            <Link href={`/business/${b.slug}`} className="hover:text-emerald-600 inline-flex items-center gap-1">
                              <span>{b.name}</span>
                              <ExternalLink className="h-3 w-3 text-zinc-400" />
                            </Link>
                            <p className="text-[10px] text-zinc-500 font-normal">{b.banglaName}</p>
                          </div>
                        </td>
                        <td className="p-3.5 max-w-[200px] truncate text-zinc-500">{b.address}</td>
                        <td className="p-3.5">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              b.status === "ACTIVE"
                                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                                : b.status === "SUSPENDED"
                                ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                                : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                            }`}
                          >
                            {b.status}
                          </span>
                        </td>
                        <td className="p-3.5">
                          <button
                            onClick={() => handleToggleVerified(b.id, b.verified)}
                            className={`rounded-lg px-2 py-1 text-[10px] font-bold border transition-colors ${
                              b.verified || b.ownerVerified
                                ? "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                                : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
                            }`}
                          >
                            {b.ownerVerified ? "✓ Owner Verified" : b.verified ? "✓ Verified" : "Unverified"}
                          </button>
                        </td>
                        <td className="p-3.5 text-right space-x-1.5">
                          {b.status === "ACTIVE" ? (
                            <button
                              onClick={() => handleUpdateBusinessStatus(b.id, "SUSPENDED")}
                              className="rounded-lg bg-amber-50 px-2 py-1 text-[10px] font-bold text-amber-700 hover:bg-amber-100"
                            >
                              Suspend
                            </button>
                          ) : (
                            <button
                              onClick={() => handleUpdateBusinessStatus(b.id, "ACTIVE")}
                              className="rounded-lg bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700 hover:bg-emerald-100"
                            >
                              Activate
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteBusiness(b.id)}
                            className="rounded-lg bg-rose-50 p-1 text-rose-600 hover:bg-rose-100"
                            title="Delete"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: OWNER CLAIMS */}
          {activeTab === "claims" && data && (
            <div className="space-y-4">
              {data.claims.length > 0 ? (
                data.claims.map((c: any) => {
                  const biz = data.businesses.find((b: any) => b.id === c.businessId);
                  return (
                    <div
                      key={c.id}
                      className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-3"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                            Status: {c.status}
                          </span>
                          <h4 className="mt-1 text-base font-bold text-zinc-900 dark:text-zinc-50">
                            Claim for: {biz?.name || c.businessId}
                          </h4>
                          <p className="text-xs text-zinc-500">Applicant: {c.applicantName} ({c.applicantPhone})</p>
                          <p className="text-xs text-zinc-500">Business Email: {c.businessEmail || "N/A"}</p>
                        </div>

                        {c.status === "PENDING" && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleClaimAction(c.id, "APPROVED")}
                              className="rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                            >
                              ✓ Approve Claim
                            </button>
                            <button
                              onClick={() => handleClaimAction(c.id, "REJECTED")}
                              className="rounded-xl bg-rose-50 px-3.5 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                            >
                              ✕ Reject
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="rounded-xl bg-zinc-50 p-3 text-xs text-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-300">
                        <strong className="block text-[11px] text-zinc-500 mb-1">Proof Provided:</strong>
                        {c.proofDescription}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="p-8 text-center text-xs text-zinc-500">No owner claims pending.</div>
              )}
            </div>
          )}

          {/* TAB 4: REPORTS */}
          {activeTab === "reports" && data && (
            <div className="space-y-4">
              {data.reports.length > 0 ? (
                data.reports.map((r: any) => {
                  const biz = data.businesses.find((b: any) => b.id === r.businessId);
                  return (
                    <div
                      key={r.id}
                      className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-3"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
                            {r.reportType} · Status: {r.status}
                          </span>
                          <h4 className="mt-1 text-base font-bold text-zinc-900 dark:text-zinc-50">
                            {biz?.name || r.businessId}
                          </h4>
                          <p className="text-xs text-zinc-500">Reported by: {r.userEmail || "Anonymous"}</p>
                        </div>

                        {r.status === "PENDING" && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleReportAction(r.id, "RESOLVED")}
                              className="rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                            >
                              ✓ Resolve
                            </button>
                            <button
                              onClick={() => handleReportAction(r.id, "DISMISSED")}
                              className="rounded-xl bg-zinc-100 px-3.5 py-1.5 text-xs font-bold text-zinc-700 hover:bg-zinc-200"
                            >
                              Dismiss
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="rounded-xl bg-zinc-50 p-3 text-xs text-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-300">
                        {r.details}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="p-8 text-center text-xs text-zinc-500">No reports filed.</div>
              )}
            </div>
          )}

          {/* TAB 5: HOLIDAYS */}
          {activeTab === "holidays" && (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-purple-600" />
                <span>Bangladesh National Holiday Schedule (2026)</span>
              </h3>
              <p className="text-xs text-zinc-500">
                These dates are automatically referenced by the opening-hours engine to notify users when businesses observe special public holiday closures.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  { nameBn: "পহেলা বৈশাখ", nameEn: "Pohela Boishakh", date: "14 April 2026" },
                  { nameBn: "ঈদুল ফিতর (১ম দিন)", nameEn: "Eid-ul-Fitr (Day 1)", date: "21 March 2026" },
                  { nameBn: "ঈদুল ফিতর (২য় দিন)", nameEn: "Eid-ul-Fitr (Day 2)", date: "22 March 2026" },
                  { nameBn: "ঈদুল ফিতর (৩য় দিন)", nameEn: "Eid-ul-Fitr (Day 3)", date: "23 March 2026" },
                  { nameBn: "স্বাধীনতা দিবস", nameEn: "Independence Day", date: "26 March 2026" },
                  { nameBn: "ঈদুল আজহা", nameEn: "Eid-ul-Adha", date: "27 May 2026" },
                  { nameBn: "বিজয় দিবস", nameEn: "Victory Day", date: "16 December 2026" },
                  { nameBn: "আন্তর্জাতিক মাতৃভাষা দিবস", nameEn: "Shahid Dibosh", date: "21 February 2026" },
                ].map((h) => (
                  <div key={h.nameEn} className="rounded-xl border border-purple-100 bg-purple-50/40 p-3 text-xs dark:border-purple-900/40 dark:bg-purple-950/20">
                    <p className="font-bold text-purple-900 dark:text-purple-200">{h.nameBn} ({h.nameEn})</p>
                    <p className="text-zinc-500 mt-0.5">{h.date}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
