// app/add-business/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/LanguageContext";
import { useAuth } from "@/components/AuthContext";
import { PlusCircle, CheckCircle, Clock, MapPin, Building, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AddBusinessPage() {
  const { lang, t } = useLanguage();
  const { user } = useAuth();
  const router = useRouter();

  const [categories, setCategories] = useState<any[]>([]);
  const [divisions, setDivisions] = useState<any[]>([]);
  const [districts, setDistricts] = useState<any[]>([]);
  const [areas, setAreas] = useState<any[]>([]);

  // Form states
  const [name, setName] = useState("");
  const [banglaName, setBanglaName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [divisionId, setDivisionId] = useState("div-dhaka");
  const [districtId, setDistrictId] = useState("dist-dhaka");
  const [areaId, setAreaId] = useState("");
  const [address, setAddress] = useState("");
  const [banglaAddress, setBanglaAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");

  // Default hours
  const [openTime, setOpenTime] = useState("10:00");
  const [closeTime, setCloseTime] = useState("20:00");
  const [fridayClosed, setFridayClosed] = useState(false);
  const [fridayOpenTime, setFridayOpenTime] = useState("15:00");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successResult, setSuccessResult] = useState<any>(null);

  useEffect(() => {
    async function loadMeta() {
      try {
        const [catRes, locRes] = await Promise.all([
          fetch("/api/categories"),
          fetch("/api/locations"),
        ]);
        if (catRes.ok) {
          const d = await catRes.json();
          setCategories(d.categories || []);
          if (d.categories?.length > 0) setCategoryId(d.categories[0].id);
        }
        if (locRes.ok) {
          const d = await locRes.json();
          setDivisions(d.divisions || []);
          setDistricts(d.districts || []);
          setAreas(d.areas || []);
          const firstArea = d.areas?.find((a: any) => a.districtId === "dist-dhaka");
          if (firstArea) setAreaId(firstArea.id);
        }
      } catch (err) {
        console.error(err);
      }
    }
    loadMeta();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !categoryId || !districtId || !areaId || !address.trim()) {
      setError(lang === "bn" ? "দয়া করে সকল প্রয়োজনীয় তথ্য পূরণ করুন।" : "Please complete all required fields.");
      return;
    }

    setLoading(true);
    setError("");

    // Build weekly hours
    const weeklyHours = [0, 1, 2, 3, 4, 5, 6].map((day) => {
      if (day === 5) {
        return {
          dayOfWeek: 5,
          isClosed: fridayClosed,
          openTime: fridayClosed ? undefined : fridayOpenTime,
          closeTime: fridayClosed ? undefined : closeTime,
          slotNumber: 1,
          note: fridayClosed ? "Friday closed" : "Friday Jummah schedule",
        };
      }
      return {
        dayOfWeek: day,
        isClosed: false,
        openTime,
        closeTime,
        slotNumber: 1,
      };
    });

    try {
      const res = await fetch("/api/businesses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          banglaName: banglaName.trim() || name.trim(),
          categoryId,
          divisionId,
          districtId,
          areaId,
          address: address.trim(),
          banglaAddress: banglaAddress.trim() || address.trim(),
          phone: phone.trim() || undefined,
          description: description.trim() || undefined,
          openingHours: weeklyHours,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");

      setSuccessResult(data.business);
    } catch (err: any) {
      setError(err.message || "Failed to add business");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 hover:text-emerald-600 mb-4"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{lang === "bn" ? "হোম পেজে ফিরুন" : "Back to Home"}</span>
      </Link>

      <div className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center gap-2.5 text-emerald-600">
          <PlusCircle className="h-6 w-6" />
          <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-50 font-sans">
            {t.suggestBusiness}
          </h1>
        </div>
        <p className="mt-1 text-xs text-zinc-500">
          {lang === "bn"
            ? "আপনার পরিচিত দোকান বা ব্যবসার খোলার সময়সূচী যুক্ত করুন। যাচাইয়ের পর অবিলম্বে প্রকাশ করা হবে।"
            : "Suggest a local shop or business with opening hours to help your neighborhood."}
        </p>

        {error && (
          <div className="mt-4 rounded-xl bg-rose-50 p-3 text-xs text-rose-700 border border-rose-200">
            {error}
          </div>
        )}

        {successResult ? (
          <div className="mt-6 rounded-2xl bg-emerald-50 p-6 text-center border border-emerald-200 space-y-3">
            <CheckCircle className="h-10 w-10 text-emerald-600 mx-auto" />
            <h3 className="text-base font-bold text-emerald-900">
              {lang === "bn" ? "দোকান সফলভাবে যুক্ত হয়েছে!" : "Business Successfully Added!"}
            </h3>
            <p className="text-xs text-emerald-800">
              {lang === "bn"
                ? `${successResult.name} এর তথ্য ডাটাবেজে সংরক্ষণ করা হয়েছে।`
                : `${successResult.name} has been saved to the database.`}
            </p>
            <div className="pt-2">
              <Link
                href={`/business/${successResult.slug}`}
                className="inline-flex rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-emerald-700"
              >
                {lang === "bn" ? "দোকানের বিস্তারিত পাতা দেখুন" : "View Business Page"}
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Names */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  {lang === "bn" ? "দোকানের নাম (English) *" : "Business Name (English) *"}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Al-Madina Pharmacy"
                  className="w-full rounded-xl border border-zinc-200 p-2.5 text-xs text-zinc-900 focus:border-emerald-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  {lang === "bn" ? "দোকানের নাম (বাংলা)" : "Bangla Name"}
                </label>
                <input
                  type="text"
                  value={banglaName}
                  onChange={(e) => setBanglaName(e.target.value)}
                  placeholder="যেমন: আল-মদিনা ফার্মেসি"
                  className="w-full rounded-xl border border-zinc-200 p-2.5 text-xs text-zinc-900 focus:border-emerald-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                {lang === "bn" ? "ক্যাটাগরি নির্বাচন করুন *" : "Category *"}
              </label>
              <select
                required
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 p-2.5 text-xs text-zinc-900 focus:border-emerald-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {lang === "bn" ? c.banglaName : c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* District & Area */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  {lang === "bn" ? "জেলা *" : "District *"}
                </label>
                <select
                  required
                  value={districtId}
                  onChange={(e) => {
                    const selDistId = e.target.value;
                    setDistrictId(selDistId);
                    const matchingDist = districts.find((d) => d.id === selDistId);
                    if (matchingDist?.divisionId) setDivisionId(matchingDist.divisionId);
                    const matchingAreas = areas.filter((a) => a.districtId === selDistId);
                    if (matchingAreas.length > 0) setAreaId(matchingAreas[0].id);
                  }}
                  className="w-full rounded-xl border border-zinc-200 p-2.5 text-xs text-zinc-900 focus:border-emerald-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                >
                  {districts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {lang === "bn" ? d.banglaName : d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  {lang === "bn" ? "এলাকা *" : "Area *"}
                </label>
                <select
                  required
                  value={areaId}
                  onChange={(e) => setAreaId(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 p-2.5 text-xs text-zinc-900 focus:border-emerald-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                >
                  {areas
                    .filter((a) => !districtId || a.districtId === districtId)
                    .map((a) => (
                      <option key={a.id} value={a.id}>
                        {lang === "bn" ? a.banglaName : a.name}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                {lang === "bn" ? "পূর্ণ ঠিকানা *" : "Full Address *"}
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g., Road 27, Dhanmondi, Dhaka"
                className="w-full rounded-xl border border-zinc-200 p-2.5 text-xs text-zinc-900 focus:border-emerald-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                {lang === "bn" ? "ফোন নম্বর" : "Phone Number"}
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="017xxxxxxxx"
                className="w-full rounded-xl border border-zinc-200 p-2.5 text-xs text-zinc-900 focus:border-emerald-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              />
            </div>

            {/* Opening Hours Schedule */}
            <div className="rounded-2xl border border-zinc-200 p-4 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/40 space-y-3">
              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-emerald-600" />
                <span>{lang === "bn" ? "সাধারণ খোলার সময়সূচী" : "Standard Opening Hours"}</span>
              </h4>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                    {lang === "bn" ? "খোলার সময়" : "Opens At"}
                  </label>
                  <input
                    type="time"
                    value={openTime}
                    onChange={(e) => setOpenTime(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 p-2 text-xs bg-white dark:bg-zinc-800 dark:border-zinc-700"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                    {lang === "bn" ? "বন্ধের সময়" : "Closes At"}
                  </label>
                  <input
                    type="time"
                    value={closeTime}
                    onChange={(e) => setCloseTime(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 p-2 text-xs bg-white dark:bg-zinc-800 dark:border-zinc-700"
                  />
                </div>
              </div>

              {/* Friday Special Option */}
              <div className="border-t border-zinc-200 pt-2 dark:border-zinc-700">
                <label className="flex items-center gap-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  <input
                    type="checkbox"
                    checked={fridayClosed}
                    onChange={(e) => setFridayClosed(e.target.checked)}
                    className="h-4 w-4 rounded text-emerald-600"
                  />
                  <span>{lang === "bn" ? "শুক্রবার সম্পূর্ণ বন্ধ থাকে" : "Closed all day on Friday"}</span>
                </label>

                {!fridayClosed && (
                  <div className="mt-2 flex items-center gap-2 text-xs">
                    <span className="text-zinc-500">{lang === "bn" ? "শুক্রবার খোলে:" : "Friday opens:"}</span>
                    <input
                      type="time"
                      value={fridayOpenTime}
                      onChange={(e) => setFridayOpenTime(e.target.value)}
                      className="rounded-lg border border-zinc-200 p-1.5 text-xs bg-white dark:bg-zinc-800 dark:border-zinc-700"
                    />
                    <span className="text-[11px] text-zinc-400">({lang === "bn" ? "জুমার নামাজের পর" : "After Jummah"})</span>
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-emerald-600 py-3 text-xs font-bold text-white shadow-md hover:bg-emerald-700 active:scale-98 transition-all disabled:opacity-50"
            >
              {loading
                ? (lang === "bn" ? "সংরক্ষণ করা হচ্ছে..." : "Saving...")
                : (lang === "bn" ? "দোকান যুক্ত করুন" : "Submit Business")}
            </button>
          </form>
        )}

        {/* Helpful SEO & Listing Guide */}
        <section className="mt-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 space-y-4">
          <h2 className="text-base font-bold text-zinc-900 dark:text-white">
            {lang === "bn"
              ? "কেন আপনার প্রতিষ্ঠান KhujeDekho (খুঁজে দেখো)-তে যুক্ত করবেন?"
              : "Why list your business on KhujeDekho?"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-zinc-600 dark:text-zinc-400">
            <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-3.5 space-y-1">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "১০০% ফ্রি ও ভেরিফাইড লিস্টিং" : "100% Free & Verified Listing"}
              </div>
              <p>
                {lang === "bn"
                  ? "কোনো ফি ছাড়াই আপনার দোকান, ফার্মেসি, হাসপাতাল, ব্যাংক, রেস্তোরাঁ বা অফিসের তথ্য যুক্ত করুন।"
                  : "List your shop, pharmacy, hospital, bank, restaurant, or office completely free of charge."}
              </p>
            </div>
            <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-3.5 space-y-1">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "লাইভ খোলা/বন্ধ স্ট্যাটাস" : "Live Open/Closed Status"}
              </div>
              <p>
                {lang === "bn"
                  ? "গ্রাহকেরা রিয়েল-টাইমে দেখতে পারবেন আপনার প্রতিষ্ঠান এখন খোলা আছে কি না এবং শুক্রবারের সময়সূচি।"
                  : "Customers instantly see whether you are open right now, including Friday Jummah schedules."}
              </p>
            </div>
            <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-3.5 space-y-1">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "গুগল সার্চ ও লোকাল ডিরেক্টরি" : "Google Search & Local Visibility"}
              </div>
              <p>
                {lang === "bn"
                  ? "সঠিক ঠিকানা, ফোন নম্বর ও ক্যাটাগরি যুক্ত থাকলে বাংলাদেশের ৬৪ জেলা থেকে গ্রাহকেরা সহজেই খুঁজে পাবেন।"
                  : "Accurate address, phone, and category details help customers across all 64 districts find you."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
