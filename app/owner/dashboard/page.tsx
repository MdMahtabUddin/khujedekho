// app/owner/dashboard/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/components/LanguageContext";
import { useAuth } from "@/components/AuthContext";
import {
  Store,
  Clock,
  Calendar,
  BarChart3,
  CheckCircle,
  AlertTriangle,
  Lock,
  PlusCircle,
  Save,
  ArrowRight,
  TrendingUp,
  MapPin,
  Phone,
  Eye,
  Navigation,
} from "lucide-react";
import Link from "next/link";

export default function OwnerDashboardPage() {
  const { lang, t } = useLanguage();
  const { user } = useAuth();

  const [businesses, setBusinesses] = useState<any[]>([]);
  const [selectedBiz, setSelectedBiz] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Edit hours state
  const [hours, setHours] = useState<any[]>([]);
  const [specialHours, setSpecialHours] = useState<any[]>([]);
  const [saveMsg, setSaveMsg] = useState("");

  // New special hour form
  const [showAddSpecial, setShowAddSpecial] = useState(false);
  const [spTitle, setSpTitle] = useState("");
  const [spStart, setSpStart] = useState("");
  const [spEnd, setSpEnd] = useState("");
  const [spClosed, setSpClosed] = useState(true);
  const [spOpen, setSpOpen] = useState("");
  const [spClose, setSpClose] = useState("");
  const [spReason, setSpReason] = useState("EID");

  const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const DAY_NAMES_BN = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];

  const loadOwnerBusinesses = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/owner/businesses");
      if (res.ok) {
        const json = await res.json();
        setBusinesses(json.businesses || []);
        if (json.businesses?.length > 0) {
          setSelectedBiz(json.businesses[0]);
          setHours(json.businesses[0].openingHours || []);
          setSpecialHours(json.businesses[0].specialHours || []);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadOwnerBusinesses();
    } else {
      setLoading(false);
    }
  }, [user]);

  if (!user || (user.role !== "OWNER" && user.role !== "ADMIN")) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400 mb-4">
          <Store className="h-7 w-7" />
        </div>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
          {lang === "bn" ? "দোকান মালিক পোর্টাল" : "Business Owner Portal"}
        </h2>
        <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
          {lang === "bn"
            ? "আপনার দোকানের সময়সূচী ও স্পেশাল আওয়ার্স নিয়ন্ত্রণ করতে মালিক অ্যাকাউন্টে লগইন করুন।"
            : "Log in with a verified owner account to manage your business hours."}
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex rounded-xl bg-emerald-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 shadow-md"
        >
          {lang === "bn" ? "মালিক হিসেবে লগইন করুন" : "Log in as Owner"}
        </Link>
      </div>
    );
  }

  const handleHourChange = (dayIndex: number, field: string, val: any) => {
    const updated = [...hours];
    const item = updated.find((h) => h.dayOfWeek === dayIndex);
    if (item) {
      item[field] = val;
      setHours(updated);
    }
  };

  const handleSaveHours = async () => {
    if (!selectedBiz) return;
    try {
      const res = await fetch("/api/owner/hours", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessId: selectedBiz.id,
          openingHours: hours,
        }),
      });
      if (res.ok) {
        setSaveMsg(lang === "bn" ? "খোলার সময়সূচী সফলভাবে সংরক্ষিত হয়েছে!" : "Opening hours updated successfully!");
        setTimeout(() => setSaveMsg(""), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddSpecialHour = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBiz || !spTitle || !spStart || !spEnd) return;

    try {
      const res = await fetch("/api/owner/hours", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessId: selectedBiz.id,
          specialHour: {
            title: spTitle,
            startDate: spStart,
            endDate: spEnd,
            isClosed: spClosed,
            openTime: spClosed ? undefined : spOpen,
            closeTime: spClosed ? undefined : spClose,
            reasonType: spReason,
          },
        }),
      });
      if (res.ok) {
        const json = await res.json();
        setSpecialHours(json.specialHours);
        setShowAddSpecial(false);
        setSpTitle("");
        setSaveMsg("Special holiday schedule added!");
        setTimeout(() => setSaveMsg(""), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteSpecial = async (id: string) => {
    if (!selectedBiz) return;
    try {
      const res = await fetch("/api/owner/hours", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessId: selectedBiz.id,
          deleteSpecialHourId: id,
        }),
      });
      if (res.ok) {
        const json = await res.json();
        setSpecialHours(json.specialHours);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200/80 pb-5 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <Store className="h-6 w-6" />
            <h1 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 font-sans">
              {lang === "bn" ? "দোকান মালিক পোর্টাল" : "Business Owner Dashboard"}
            </h1>
          </div>
          <p className="mt-1 text-xs text-zinc-500">
            {lang === "bn"
              ? "আপনার ব্যবসার রিয়েল-টাইম খোলার সময়, ছুটির দিন এবং এনালিটিক্স পরিচালনা করুন।"
              : "Manage weekly hours, temporary closures, holiday schedules, and view visitor analytics."}
          </p>
        </div>

        {saveMsg && (
          <div className="rounded-xl bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-800 border border-emerald-200">
            ✓ {saveMsg}
          </div>
        )}
      </div>

      {loading ? (
        <div className="h-64 rounded-3xl bg-zinc-100 animate-pulse dark:bg-zinc-800" />
      ) : selectedBiz ? (
        <div className="space-y-6">
          {/* Business Summary Card */}
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                ✓ Verified Business Listing
              </span>
              <h2 className="mt-2 text-2xl font-black text-zinc-900 dark:text-zinc-50 font-sans">
                {selectedBiz.name}
              </h2>
              <p className="text-xs text-zinc-500">{selectedBiz.address}</p>
            </div>

            <Link
              href={`/business/${selectedBiz.slug}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 px-4 py-2 text-xs font-bold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300"
            >
              <span>{lang === "bn" ? "লাইভ পেজ দেখুন" : "View Live Page"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Analytics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <span className="text-xs font-semibold text-zinc-500 flex items-center gap-1">
                <Eye className="h-3.5 w-3.5 text-emerald-600" />
                <span>Page Views</span>
              </span>
              <p className="mt-1 text-2xl font-black text-zinc-900 dark:text-zinc-50">1,480</p>
              <span className="text-[10px] text-emerald-600 font-semibold">+18% this week</span>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <span className="text-xs font-semibold text-zinc-500 flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5 text-blue-600" />
                <span>Search Impressions</span>
              </span>
              <p className="mt-1 text-2xl font-black text-zinc-900 dark:text-zinc-50">3,850</p>
              <span className="text-[10px] text-blue-600 font-semibold">Peak on Fridays</span>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <span className="text-xs font-semibold text-zinc-500 flex items-center gap-1">
                <Navigation className="h-3.5 w-3.5 text-purple-600" />
                <span>Direction Clicks</span>
              </span>
              <p className="mt-1 text-2xl font-black text-zinc-900 dark:text-zinc-50">142</p>
              <span className="text-[10px] text-purple-600 font-semibold">Via Google / OSM</span>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <span className="text-xs font-semibold text-zinc-500 flex items-center gap-1">
                <Phone className="h-3.5 w-3.5 text-amber-600" />
                <span>Phone Call Clicks</span>
              </span>
              <p className="mt-1 text-2xl font-black text-zinc-900 dark:text-zinc-50">89</p>
              <span className="text-[10px] text-amber-600 font-semibold">Verified customers</span>
            </div>
          </div>

          {/* EDIT WEEKLY OPENING HOURS */}
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
              <div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-emerald-600" />
                  <span>{lang === "bn" ? "সাপ্তাহিক নিয়মিত খোলার সময়" : "Weekly Opening Schedule"}</span>
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Set your exact opening and closing hours for each day of the week.
                </p>
              </div>

              <button
                onClick={handleSaveHours}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-emerald-700 active:scale-95"
              >
                <Save className="h-4 w-4" />
                <span>{lang === "bn" ? "সময়সূচী সংরক্ষণ করুন" : "Save Hours"}</span>
              </button>
            </div>

            <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {[0, 1, 2, 3, 4, 5, 6].map((dayIdx) => {
                const item = hours.find((h) => h.dayOfWeek === dayIdx) || {
                  dayOfWeek: dayIdx,
                  isClosed: false,
                  openTime: "10:00",
                  closeTime: "20:00",
                };

                return (
                  <div key={dayIdx} className="grid grid-cols-1 sm:grid-cols-12 items-center gap-3 py-3 text-xs">
                    <span className="sm:col-span-3 font-bold text-zinc-900 dark:text-zinc-100">
                      {lang === "bn" ? DAY_NAMES_BN[dayIdx] : DAY_NAMES[dayIdx]}
                    </span>

                    <div className="sm:col-span-3 flex items-center gap-2">
                      <label className="flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300">
                        <input
                          type="checkbox"
                          checked={item.isClosed}
                          onChange={(e) => handleHourChange(dayIdx, "isClosed", e.target.checked)}
                          className="h-4 w-4 rounded text-emerald-600"
                        />
                        <span>{lang === "bn" ? "বন্ধ (Closed)" : "Closed"}</span>
                      </label>
                    </div>

                    {!item.isClosed ? (
                      <div className="sm:col-span-6 flex items-center gap-2">
                        <input
                          type="time"
                          value={item.openTime || "10:00"}
                          onChange={(e) => handleHourChange(dayIdx, "openTime", e.target.value)}
                          className="rounded-lg border border-zinc-200 p-1.5 text-xs bg-zinc-50 dark:bg-zinc-800"
                        />
                        <span className="text-zinc-400">to</span>
                        <input
                          type="time"
                          value={item.closeTime || "20:00"}
                          onChange={(e) => handleHourChange(dayIdx, "closeTime", e.target.value)}
                          className="rounded-lg border border-zinc-200 p-1.5 text-xs bg-zinc-50 dark:bg-zinc-800"
                        />
                        {dayIdx === 5 && (
                          <span className="text-[10px] text-zinc-400 italic">(Friday)</span>
                        )}
                      </div>
                    ) : (
                      <div className="sm:col-span-6 text-rose-600 font-semibold text-[11px]">
                        Marked as closed
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* SPECIAL HOURS & TEMPORARY CLOSURES */}
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
              <div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-purple-600" />
                  <span>{lang === "bn" ? "বিশেষ সময়সূচী ও ছুটি (Holiday & Special Hours)" : "Special Hours & Closures"}</span>
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Define Eid schedules, renovation closures, or emergency notices.
                </p>
              </div>

              <button
                onClick={() => setShowAddSpecial(!showAddSpecial)}
                className="inline-flex items-center gap-1 rounded-xl bg-purple-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-purple-700 shadow-xs"
              >
                <PlusCircle className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "নতুন নোটিশ যোগ করুন" : "Add Special Notice"}</span>
              </button>
            </div>

            {/* Add Special Notice Form */}
            {showAddSpecial && (
              <form onSubmit={handleAddSpecialHour} className="rounded-2xl bg-purple-50/50 p-4 border border-purple-200 dark:bg-purple-950/20 space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">Title (e.g., Eid-ul-Fitr Day 1)</label>
                    <input
                      type="text"
                      required
                      value={spTitle}
                      onChange={(e) => setSpTitle(e.target.value)}
                      placeholder="e.g. Eid-ul-Fitr Closed"
                      className="w-full rounded-xl border border-zinc-200 p-2 text-xs bg-white dark:bg-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1">Reason Type</label>
                    <select
                      value={spReason}
                      onChange={(e) => setSpReason(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 p-2 text-xs bg-white dark:bg-zinc-800"
                    >
                      <option value="EID">Eid / Religious</option>
                      <option value="HOLIDAY">National Holiday</option>
                      <option value="RENOVATION">Renovation / Maintenance</option>
                      <option value="EMERGENCY">Emergency Closure</option>
                      <option value="CUSTOM">Custom Extended Hours</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">Start Date</label>
                    <input
                      type="date"
                      required
                      value={spStart}
                      onChange={(e) => setSpStart(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 p-2 text-xs bg-white dark:bg-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1">End Date</label>
                    <input
                      type="date"
                      required
                      value={spEnd}
                      onChange={(e) => setSpEnd(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 p-2 text-xs bg-white dark:bg-zinc-800"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    checked={spClosed}
                    onChange={(e) => setSpClosed(e.target.checked)}
                    className="h-4 w-4 rounded text-purple-600"
                  />
                  <span className="font-bold">Completely closed during this period</span>
                </div>

                {!spClosed && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold mb-1">Special Open Time</label>
                      <input
                        type="time"
                        value={spOpen}
                        onChange={(e) => setSpOpen(e.target.value)}
                        className="w-full rounded-xl border border-zinc-200 p-2 text-xs bg-white dark:bg-zinc-800"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Special Close Time</label>
                      <input
                        type="time"
                        value={spClose}
                        onChange={(e) => setSpClose(e.target.value)}
                        className="w-full rounded-xl border border-zinc-200 p-2 text-xs bg-white dark:bg-zinc-800"
                      />
                    </div>
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="rounded-xl bg-purple-600 px-4 py-2 text-xs font-bold text-white hover:bg-purple-700"
                  >
                    Save Notice
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddSpecial(false)}
                    className="rounded-xl border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-700"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Existing special hours list */}
            <div className="space-y-2">
              {specialHours.length > 0 ? (
                specialHours.map((sh) => (
                  <div
                    key={sh.id}
                    className="flex items-center justify-between rounded-xl border border-purple-200 bg-purple-50/40 p-3 text-xs dark:bg-purple-950/20"
                  >
                    <div>
                      <p className="font-bold text-purple-900 dark:text-purple-200">{sh.title}</p>
                      <p className="text-[11px] text-zinc-500">
                        {sh.startDate} to {sh.endDate} · {sh.isClosed ? "Closed all day" : `${sh.openTime} - ${sh.closeTime}`}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteSpecial(sh.id)}
                      className="text-xs text-rose-600 hover:underline font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-xs text-zinc-500 py-2">No special hours defined yet.</p>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-zinc-300 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <Store className="h-10 w-10 text-zinc-400 mx-auto mb-3" />
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
            {lang === "bn" ? "কোনো দোকান যুক্ত করা নেই" : "No Claimed Businesses"}
          </h3>
          <p className="mt-1 text-xs text-zinc-500">
            {lang === "bn"
              ? "দোকানের পাতার 'আপনি কি মালিক?' বাটনে ক্লিক করে দাবি জমা দিন অথবা নতুন দোকান যুক্ত করুন।"
              : "Claim your business from its page or suggest a new listing."}
          </p>
        </div>
      )}
    </div>
  );
}
