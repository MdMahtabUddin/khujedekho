// components/BusDetailsModal.tsx - Comprehensive Dhaka Bus Route & Fare Details Modal
"use client";

import React, { useEffect, useState } from "react";
import {
  X,
  Clock,
  Timer,
  GraduationCap,
  Ticket,
  Phone,
  Copy,
  Check,
  ExternalLink,
  ShieldAlert,
  ArrowRight,
  Info,
  Navigation,
} from "lucide-react";
import { LocalBus } from "@/lib/dhakaCityBusesData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

interface BusDetailsModalProps {
  bus: LocalBus | null;
  onClose: () => void;
  userOrigin?: string;
  userDestination?: string;
}

export function BusDetailsModal({
  bus,
  onClose,
  userOrigin,
  userDestination,
}: BusDetailsModalProps) {
  const [copied, setCopied] = useState(false);

  // Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (bus) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [bus]);

  if (!bus) return null;

  // Copy bus route summary to clipboard
  const handleCopyRoute = async () => {
    const textToCopy = `🚌 ${bus.nameBn} (${bus.nameEn})\n📍 রুট: ${bus.originBn} ➔ ${bus.destinationBn}\n💰 ভাড়া (সংগৃহীত আনুমানিক): ${bus.fareMinMaxBn}\n🕒 চলাচল (আনুমানিক): ${bus.operatingHoursBn || "তথ্য নেই — কাউন্টারে যাচাই করুন"}\n🎓 হাফ পাস: ${bus.studentHalfPassBn || "আইডি কার্ডে সিটি সার্ভিসে বহাল"}\n🛑 সকল স্টপেজ:\n${bus.stopsBn.map((s, idx) => `${toBnDigit(idx + 1)}. ${s}`).join(" ➔ ")}\n\nতথ্যসূত্র: খুঁজে দেখো (https://khujedekho.xyz)`;

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = textToCopy;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (e) {
      console.error("Failed to copy:", e);
    }
  };

  const isOriginStop = (stop: string) => {
    if (!userOrigin) return false;
    return stop.toLowerCase().includes(userOrigin.toLowerCase()) || userOrigin.toLowerCase().includes(stop.toLowerCase());
  };

  const isDestinationStop = (stop: string) => {
    if (!userDestination) return false;
    return stop.toLowerCase().includes(userDestination.toLowerCase()) || userDestination.toLowerCase().includes(stop.toLowerCase());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl z-10 flex flex-col my-auto text-zinc-900 dark:text-zinc-100">
        
        {/* Top Accent Gradient Bar */}
        <div className="h-2 w-full bg-gradient-to-r from-sky-500 via-emerald-500 to-indigo-600 rounded-t-3xl" />

        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-zinc-150 dark:border-zinc-800 flex items-start justify-between gap-4 sticky top-0 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md z-20">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-black shadow-xs ${bus.colorClass || "bg-sky-600 text-white"}`}>
                {bus.nameBn}
              </span>
              <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
                {bus.nameEn}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                {bus.serviceTypeBn}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2 mt-1">
              <span>{bus.nameBn} — বাসের পূর্ণাঙ্গ তথ্য ও ভাড়া</span>
            </h3>

            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {bus.originBn} থেকে {bus.destinationBn} রুটের সম্পূর্ণ বিবরণ
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-full p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-6 overflow-y-auto">

          {/* Route Origin & Destination Visual Banner */}
          <div className="rounded-2xl border border-sky-150 dark:border-sky-900/40 bg-gradient-to-br from-sky-50/80 to-emerald-50/40 dark:from-sky-950/30 dark:to-emerald-950/20 p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="h-7 w-7 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-black">
                  ১
                </span>
                <div>
                  <span className="text-[10px] font-bold text-zinc-500 uppercase">যাত্রার শুরু (Origin)</span>
                  <p className="text-sm font-black text-zinc-900 dark:text-white">{bus.originBn}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-center sm:self-auto text-sky-600 dark:text-sky-400">
                <ArrowRight className="h-5 w-5 hidden sm:block" />
                <span className="text-xs font-bold bg-white dark:bg-zinc-800 px-3 py-1 rounded-full border border-sky-200 dark:border-sky-800 shadow-2xs">
                  ভাড়া: <strong className="text-emerald-600 dark:text-emerald-400">{bus.fareMinMaxBn}</strong>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="h-7 w-7 rounded-full bg-rose-500 text-white flex items-center justify-center text-xs font-black">
                  ২
                </span>
                <div>
                  <span className="text-[10px] font-bold text-zinc-500 uppercase">গন্তব্য (Destination)</span>
                  <p className="text-sm font-black text-zinc-900 dark:text-white">{bus.destinationBn}</p>
                </div>
              </div>
            </div>

            {/* Specialty Tip if present */}
            {bus.specialtyBn && (
              <div className="mt-2 pt-2.5 border-t border-sky-200/60 dark:border-sky-900/40 flex items-start gap-2 text-xs text-sky-900 dark:text-sky-300">
                <Info className="h-4 w-4 shrink-0 text-sky-600 mt-0.5" />
                <span>
                  <strong>রুট বৈশিষ্ট্য:</strong> {bus.specialtyBn}
                </span>
              </div>
            )}
          </div>

          {/* Collected info grid (approximate, not live) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3 bg-zinc-50/70 dark:bg-zinc-850 space-y-1">
              <span className="text-zinc-500 flex items-center gap-1 text-[11px] font-bold">
                <Clock className="h-3.5 w-3.5 text-sky-500" />
                <span>চলাচল (আনুমানিক)</span>
              </span>
              <p className="text-xs font-black text-zinc-900 dark:text-zinc-100">
                {bus.operatingHoursBn || "তথ্য নেই"}
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3 bg-zinc-50/70 dark:bg-zinc-850 space-y-1">
              <span className="text-zinc-500 flex items-center gap-1 text-[11px] font-bold">
                <Timer className="h-3.5 w-3.5 text-amber-500" />
                <span>ট্রিপ-ব্যবধান (আনুমানিক)</span>
              </span>
              <p className="text-xs font-black text-zinc-900 dark:text-zinc-100">
                {bus.frequencyBn || "তথ্য নেই"}
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3 bg-zinc-50/70 dark:bg-zinc-850 space-y-1">
              <span className="text-zinc-500 flex items-center gap-1 text-[11px] font-bold">
                <GraduationCap className="h-3.5 w-3.5 text-emerald-500" />
                <span>হাফ পাস (Student)</span>
              </span>
              <p className="text-xs font-black text-emerald-700 dark:text-emerald-400">
                {bus.studentHalfPassBn || "আইডি কার্ডে বহাল"}
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3 bg-zinc-50/70 dark:bg-zinc-850 space-y-1">
              <span className="text-zinc-500 flex items-center gap-1 text-[11px] font-bold">
                <Ticket className="h-3.5 w-3.5 text-purple-500" />
                <span>টিকেট ব্যবস্থা</span>
              </span>
              <p className="text-xs font-black text-zinc-900 dark:text-zinc-100">
                {bus.ticketingSystemBn || "তথ্য নেই"}
              </p>
            </div>
          </div>

          {/* Full Stoppages Sequence */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Navigation className="h-4 w-4 text-emerald-600" />
                <h4 className="text-sm font-black text-zinc-900 dark:text-white">
                  সম্পূর্ণ স্টপেজ তালিকা ({toBnDigit(bus.stopsBn.length)}টি স্টপ)
                </h4>
              </div>
              <span className="text-[11px] text-zinc-500">ক্রমানুসারে সাজানো</span>
            </div>

            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 bg-zinc-50/40 dark:bg-zinc-900/40">
              <div className="flex flex-wrap gap-2">
                {bus.stopsBn.map((stop, index) => {
                  const isOrigin = isOriginStop(stop);
                  const isDest = isDestinationStop(stop);

                  return (
                    <div
                      key={stop + index}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        isOrigin
                          ? "bg-emerald-600 text-white ring-2 ring-emerald-400 shadow-md scale-105"
                          : isDest
                          ? "bg-rose-600 text-white ring-2 ring-rose-400 shadow-md scale-105"
                          : "bg-white dark:bg-zinc-800 text-zinc-750 dark:text-zinc-250 border border-zinc-200 dark:border-zinc-700 hover:border-sky-400"
                      }`}
                    >
                      <span className={`text-[10px] font-black rounded-full px-1.5 py-0.2 ${isOrigin || isDest ? "bg-white/20" : "bg-zinc-100 dark:bg-zinc-700 text-zinc-500 dark:text-zinc-400"}`}>
                        {toBnDigit(index + 1)}
                      </span>
                      <span>{stop}</span>
                      {isOrigin && (
                        <span className="text-[9px] bg-white text-emerald-800 px-1 rounded-sm font-black">
                          শুরু
                        </span>
                      )}
                      {isDest && (
                        <span className="text-[9px] bg-white text-rose-800 px-1 rounded-sm font-black">
                          গন্তব্য
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Via Text */}
              <div className="mt-3 pt-3 border-t border-zinc-200 dark:border-zinc-800">
                <span className="text-[11px] font-bold text-zinc-500 block mb-1">
                  রুট লাইন (Via Route):
                </span>
                <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">
                  {bus.routeViaBn}
                </p>
              </div>
            </div>
          </div>

          {/* BRTA Official Fare Rules & Student Discount Note */}
          <div className="rounded-2xl border border-amber-200 dark:border-amber-900/40 bg-amber-50/60 dark:bg-amber-950/20 p-4 space-y-2">
            <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 text-xs font-black">
              <ShieldAlert className="h-4 w-4 text-amber-600" />
              <span>বিআরটিএ (BRTA) নির্ধারিত ঢাকা বাস ভাড়া ও হাফ পাস নীতিমালা</span>
            </div>
            <ul className="text-xs text-amber-950 dark:text-amber-200/90 space-y-1 list-disc list-inside font-medium leading-relaxed">
              <li>ঢাকা মহানগরে বাসের সর্বনিম্ন ভাড়া <strong>১০ টাকা</strong> (মিনিবাসে ৮ টাকা)।</li>
              <li>কিলোমিটার প্রতি সাধারণ ভাড়া হার <strong>২.১৫ টাকা</strong>।</li>
              <li>
                <strong>শিক্ষার্থীদের হাফ পাস:</strong> ইউনিফর্ম পরিহিত বা বৈধ স্টুডেন্ট আইডি কার্ড প্রদর্শন সাপেক্ষে সকল সিটিং ও নন-এসি বাসে ৫০% ভাড়া প্রযোজ্য।
              </li>
              <li>অতিরিক্ত ভাড়া দাবি করলে বা হাফ পাস নিতে অস্বীকার করলে অভিযোগ করুন।</li>
            </ul>
          </div>

          {/* Emergency & Complaint Helpline */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 bg-zinc-50/60 dark:bg-zinc-850 space-y-3">
            <span className="text-xs font-black text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-rose-500" />
              <span>অভিযোগ ও নাগরিক হেল্পলাইন (সরাসরি কল)</span>
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <a
                href="tel:16107"
                className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:border-emerald-500 transition-colors"
              >
                <div>
                  <span className="text-[10px] text-zinc-500 block font-bold">বিআরটিএ হটলাইন</span>
                  <strong className="text-xs text-emerald-600 font-mono">১৬১০৭</strong>
                </div>
                <Phone className="h-3.5 w-3.5 text-emerald-600" />
              </a>

              <a
                href="tel:02223381111"
                className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:border-sky-500 transition-colors"
              >
                <div>
                  <span className="text-[10px] text-zinc-500 block font-bold">ডিএমপি ট্রাফিক কন্ট্রোল</span>
                  <strong className="text-xs text-sky-600 font-mono">০২-২২৩৩৮১১১১</strong>
                </div>
                <Phone className="h-3.5 w-3.5 text-sky-600" />
              </a>

              <a
                href="tel:999"
                className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:border-rose-500 transition-colors"
              >
                <div>
                  <span className="text-[10px] text-zinc-500 block font-bold">জাতীয় জরুরি সেবা</span>
                  <strong className="text-xs text-rose-600 font-mono">৯৯৯</strong>
                </div>
                <Phone className="h-3.5 w-3.5 text-rose-600" />
              </a>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-zinc-150 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 bg-zinc-50/80 dark:bg-zinc-900/80 rounded-b-3xl">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleCopyRoute}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-750 transition-colors cursor-pointer shadow-2xs"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" />
                  <span className="text-emerald-600">কপি হয়েছে!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-zinc-600 dark:text-zinc-300" />
                  <span>রুট কপি করুন</span>
                </>
              )}
            </button>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${bus.nameBn} ${bus.originBn} to ${bus.destinationBn} Dhaka bus`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 hover:bg-sky-100 transition-colors cursor-pointer shadow-2xs"
            >
              <ExternalLink className="h-4 w-4" />
              <span>গুগল ম্যাপে দেখুন</span>
            </a>
          </div>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-black bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:opacity-90 transition-opacity cursor-pointer shadow-sm"
          >
            বন্ধ করুন (Close)
          </button>
        </div>

      </div>
    </div>
  );
}
