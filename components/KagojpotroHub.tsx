"use client";

// components/KagojpotroHub.tsx - "কাগজপত্র (Kagojpotro)" landing layer for the
// /gov_services route ONLY. Rendered above <GovServicesContent/> by
// app/gov_services/page.tsx; the individual /gov-services-* module pages do
// not include it.
//
// Data sources (all from this repo, nothing invented):
// - Passport fees:          lib/govCitizenServicesData.ts -> ePassportFeeList
// - NID docs & fees:        lib/govCitizenServicesData.ts -> nidServiceFeeList (requiredDocsBn)
// - Birth reg docs & fees:  lib/govCitizenServicesData.ts -> BDRIS_FEE_LIST (requiredDocsBn)
// - Driving licence docs:   lib/brtaGuideData.ts -> BRTA_LICENSE_STEPS + brtaFeeList notes/fees
// - Passport checklist & the mistakes/timeline copy are labelled
//   "সাধারণ নির্দেশনা" (general guidance) where the repo has no official list.

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BellRing,
  Briefcase,
  Calculator,
  CalendarClock,
  Car,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  FileText,
  Globe,
  Landmark,
  ListChecks,
  Plane,
  Receipt,
  Scale,
  ShieldCheck,
  TriangleAlert,
  Wallet,
} from "lucide-react";
import {
  ePassportFeeList,
  nidServiceFeeList,
  brtaFeeList,
  BDRIS_FEE_LIST,
} from "@/lib/govCitizenServicesData";
import { BRTA_LICENSE_STEPS } from "@/lib/brtaGuideData";
import { AnimatedBrandLink } from "@/components/AnimatedBrandLink";

/* ------------------------------------------------------------------ */
/* Shared premium section styling (emerald accent, mirrors /blood)     */
/* ------------------------------------------------------------------ */
const sectionCls =
  "scroll-mt-24 rounded-[1.75rem] border border-zinc-200/80 bg-white p-6 shadow-[0_10px_40px_-16px_rgba(0,0,0,0.14)] ring-1 ring-zinc-950/[0.02] transition-shadow duration-300 hover:shadow-[0_16px_48px_-16px_rgba(0,0,0,0.16)] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40 dark:ring-white/[0.03] sm:p-8";
const eyebrowCls =
  "text-[11px] font-black uppercase tracking-[0.18em] text-emerald-600/90 dark:text-emerald-400";
const inputCls =
  "w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-3.5 py-2.5 text-sm font-bold text-zinc-800 shadow-[inset_0_1px_3px_rgba(0,0,0,0.05)] transition-all duration-300 hover:border-zinc-300 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/15 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-100 dark:hover:border-zinc-600 dark:focus:border-emerald-500 dark:focus:bg-zinc-900";
const primaryBtnCls =
  "inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-black text-white shadow-lg shadow-emerald-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-600/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/40 active:translate-y-0";
const secondaryBtnCls =
  "inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white/90 px-6 py-3 text-sm font-black text-zinc-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/25 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-emerald-900 dark:hover:bg-emerald-950/30 dark:hover:text-emerald-300";

export function SectionHeader({
  icon: Icon,
  eyebrow,
  title,
  desc,
}: {
  icon: React.ElementType;
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-600/[0.08] text-emerald-600 ring-1 ring-inset ring-emerald-600/15 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className={eyebrowCls}>{eyebrow}</p>
        <h2 className="mt-1 text-xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">
          {title}
        </h2>
        {desc && (
          <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">
            {desc}
          </p>
        )}
      </div>
    </div>
  );
}

function PillGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <span className="mb-1.5 block text-xs font-black text-zinc-600 dark:text-zinc-300">{label}</span>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={`rounded-full px-3.5 py-2 text-xs font-black transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30 ${
              value === o.value
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25"
                : "border border-zinc-200 bg-white text-zinc-600 hover:border-emerald-200 hover:text-emerald-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-emerald-900 dark:hover:text-emerald-300"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Split a repo requiredDocsBn string ("ক, খ, গ ও ঘ") into checklist items. */
function splitDocs(docsBn: string): string[] {
  return docsBn
    .split(/[,،]/)
    .flatMap((part) => part.split(/\s+ও\s+/))
    .map((s) => s.trim())
    .filter(Boolean);
}

/* ------------------------------------------------------------------ */
/* Document service quick grid (module keys -> real portal routes).    */
/* Exported: the homepage সরকারি সেবা tab panel renders these same     */
/* cards from this single source (app/page.tsx).                        */
/* ------------------------------------------------------------------ */
export const DOC_SERVICES = [
  {
    key: "passport",
    href: "/gov-services-passport",
    icon: Plane,
    tint: "bg-emerald-50 text-emerald-600 ring-emerald-600/15 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20",
    title: "ই-পাসপোর্ট",
    desc: "৪৮/৬৪ পৃষ্ঠা ও ৫/১০ বছর মেয়াদ — সরকারি ফি ক্যালকুলেটর, ই-চালান ও পুলিশ ভেরিফিকেশন গাইড।",
    badge: "ফি ক্যালকুলেটরসহ",
  },
  {
    key: "nid",
    href: "/gov-services-nid",
    icon: CreditCard,
    tint: "bg-teal-50 text-teal-600 ring-teal-600/15 dark:bg-teal-500/10 dark:text-teal-400 dark:ring-teal-500/20",
    title: "জাতীয় পরিচয়পত্র (Smart NID)",
    desc: "নতুন ভোটার নিবন্ধন, নাম-জন্মতারিখ সংশোধন ও রি-ইস্যু — ফি চার্ট ও প্রয়োজনীয় কাগজপত্র।",
    badge: "হটলাইন ১০৫",
  },
  {
    key: "bdris",
    href: "/gov-services-bdris",
    icon: FileText,
    tint: "bg-cyan-50 text-cyan-600 ring-cyan-600/15 dark:bg-cyan-500/10 dark:text-cyan-400 dark:ring-cyan-500/20",
    title: "জন্ম ও মৃত্যু নিবন্ধন (BDRIS)",
    desc: "১৭ ডিজিটের অনলাইন জন্ম সনদ যাচাই, নতুন নিবন্ধন ও সংশোধনের ফি ও নিয়ম।",
    badge: "ফ্রি — ৳১০০",
  },
  {
    key: "brta",
    href: "/gov-services-brta",
    icon: Car,
    tint: "bg-sky-50 text-sky-600 ring-sky-600/15 dark:bg-sky-500/10 dark:text-sky-400 dark:ring-sky-500/20",
    title: "ড্রাইভিং লাইসেন্স (BRTA)",
    desc: "লার্নার থেকে স্মার্ট কার্ড পর্যন্ত ৫ ধাপ, BSP পোর্টাল, ফি ও ট্রাফিক সাইন গাইড।",
    badge: "BSP পোর্টাল",
  },
  {
    key: "land_mutation",
    href: "/gov-services-land_mutation",
    icon: Landmark,
    tint: "bg-amber-50 text-amber-600 ring-amber-600/15 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20",
    title: "ভূমি ই-নামজারি ও খতিয়ান",
    desc: "দালাল ছাড়া নির্দিষ্ট সরকারি ফি ৳১,১৭০-এ ই-নামজারি, খতিয়ান পর্চা ও খাজনা পরিশোধ।",
    badge: "হটলাইন ১৬১২২",
  },
  {
    key: "public_demanded",
    href: "/gov-services-public_demanded",
    icon: Briefcase,
    tint: "bg-violet-50 text-violet-600 ring-violet-600/15 dark:bg-violet-500/10 dark:text-violet-400 dark:ring-violet-500/20",
    title: "ই-টিন, ট্রেড লাইসেন্স ও PSR",
    desc: "ফ্রি ই-টিন, জিরো রিটার্ন (PSR), ই-ট্রেড লাইসেন্স ও ওয়ারিশ সনদের ধাপে ধাপে গাইড।",
    badge: "জনপ্রিয় সেবা",
  },
] as const;

/* ------------------------------------------------------------------ */
/* More gov services — revealed by the hero "সব সরকারি সেবা দেখুন"    */
/* toggle. These modules live outside the portal switcher below —     */
/* mostly on their own detail routes; the GD card points to           */
/* /gov-services-police-services, which now hosts the merged online-GD guide.      */
/* Icons/tints mirror the portal's SERVICE_MODULES definitions in     */
/* GovServicesClient.                                                 */
/* ------------------------------------------------------------------ */
const MORE_SERVICES = [
  {
    key: "prizebond",
    href: "/gov-services-prizebond",
    icon: Award,
    tint: "bg-amber-50 text-amber-600 ring-amber-600/15 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20",
    title: "প্রাইজবন্ড ড্র ও চেকার",
    desc: "১০০ টাকা বন্ডের ফলাফল ও নম্বর যাচাই — সর্বশেষ ড্রয়ে পুরস্কার জিতেছেন কি না ১ ক্লিকে দেখুন।",
    badge: "১১৭তম ড্র",
  },
  {
    key: "smart_tools",
    href: "/gov-services-smart_tools",
    icon: Calculator,
    tint: "bg-violet-50 text-violet-600 ring-violet-600/15 dark:bg-violet-500/10 dark:text-violet-400 dark:ring-violet-500/20",
    title: "স্মার্ট নাগরিক ক্যালকুলেটর",
    desc: "বিদ্যুৎ বিল, জমির মাপ, যাকাত ও বয়স হিসাব — ৪টি দরকারি ক্যালকুলেটর এক জায়গায়।",
    badge: "৪টি টুল",
  },
  {
    key: "tax_bills",
    href: "/gov-services-tax_bills",
    icon: Receipt,
    tint: "bg-teal-50 text-teal-600 ring-teal-600/15 dark:bg-teal-500/10 dark:text-teal-400 dark:ring-teal-500/20",
    title: "আয়কর ও ইউটিলিটি বিল",
    desc: "NBR ই-রিটার্ন কর স্ল্যাব ও বিল গাইড — আয় অনুযায়ী প্রদেয় কর হিসাব করুন।",
    badge: "e-Return",
  },
  {
    key: "gd_police",
    href: "/gov-services-police-services",
    icon: ShieldCheck,
    tint: "bg-blue-50 text-blue-600 ring-blue-600/15 dark:bg-blue-500/10 dark:text-blue-400 dark:ring-blue-500/20",
    title: "অনলাইন জিডি ও পুলিশ ক্লিয়ারেন্স",
    desc: "জিডি দরখাস্ত, এফআইআর ও ক্লিয়ারেন্স সনদ — ধাপে ধাপে পূর্ণ গাইড।",
    badge: "১০০% ফ্রি / ৳৫০০",
  },
  {
    key: "dncrp",
    href: "/gov-services-dncrp",
    icon: Scale,
    tint: "bg-rose-50 text-rose-600 ring-rose-600/15 dark:bg-rose-500/10 dark:text-rose-400 dark:ring-rose-500/20",
    title: "ভোক্তা অধিকার (২৫%) ও লিগ্যাল এইড",
    desc: "১৬১২১ অভিযোগ ও ১৬৪৩০ ফ্রি আইনি সেবা — ভেজাল ও অতিরিক্ত দামের বিরুদ্ধে অভিযোগ করুন।",
    badge: "নাগরিক অধিকার",
  },
  {
    key: "bmet",
    href: "/gov-services-bmet",
    icon: Globe,
    tint: "bg-indigo-50 text-indigo-600 ring-indigo-600/15 dark:bg-indigo-500/10 dark:text-indigo-400 dark:ring-indigo-500/20",
    title: "প্রবাসী কল্যাণ ও BMET কার্ড",
    desc: "আমি প্রবাসী, স্মার্ট কার্ড ও প্রবাসী বাতায়ন — বিদেশগামীদের পূর্ণ গাইড।",
    badge: "প্রবাসী বন্ধু",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Personalised checklist                                              */
/* ------------------------------------------------------------------ */
type ChecklistServiceId =
  | "passport_new"
  | "passport_renew"
  | "nid_new"
  | "nid_fix"
  | "birth_reg"
  | "driving";

const CHECKLIST_SERVICES: { id: ChecklistServiceId; label: string }[] = [
  { id: "passport_new", label: "পাসপোর্ট — নতুন" },
  { id: "passport_renew", label: "পাসপোর্ট — রিনিউ" },
  { id: "nid_new", label: "NID — নতুন ভোটার" },
  { id: "nid_fix", label: "NID — সংশোধন" },
  { id: "birth_reg", label: "জন্ম নিবন্ধন" },
  { id: "driving", label: "ড্রাইভিং লাইসেন্স" },
];

interface ChecklistResult {
  items: string[];
  feeNote?: string;
  sourceNote: string;
}

function buildChecklist(
  service: ChecklistServiceId,
  a: Record<string, string>
): ChecklistResult {
  switch (service) {
    case "passport_new": {
      const items: string[] = [
        "epassport.gov.bd-তে পূরণ করা অনলাইন আবেদন ফরমের প্রিন্ট কপি ও অ্যাপয়েন্টমেন্ট স্লিপ",
      ];
      if (a.age === "under18") {
        items.push(
          "অনলাইন (ডিজিটাল) জন্ম নিবন্ধন সনদ",
          "পিতা ও মাতার NID কার্ডের কপি",
          "আবেদনের সময় পিতা-মাতা/অভিভাবকের উপস্থিতি ও সম্মতি"
        );
      } else {
        items.push("জাতীয় পরিচয়পত্র (NID) কার্ড ও তার ফটোকপি");
      }
      items.push(
        "সরকারি ফি পরিশোধের ই-চালান / অনলাইন পেমেন্ট রসিদ (নিচের ফি ক্যালকুলেটর থেকে হিসাব করুন)",
        "বর্তমান ঠিকানার প্রমাণ — ইউটিলিটি বিলের সাম্প্রতিক কপি",
        "বায়োমেট্রিক, ছবি ও স্বাক্ষরের জন্য নির্ধারিত পাসপোর্ট অফিসে সশরীরে উপস্থিতি"
      );
      if (a.profession === "student") {
        items.push("শিক্ষাপ্রতিষ্ঠানের পরিচয়পত্র / সর্বশেষ শিক্ষাগত সনদের কপি");
      } else if (a.profession === "govt") {
        items.push("সরকারি চাকরিজীবীদের জন্য কর্তৃপক্ষের অনাপত্তিপত্র (NOC) / সরকারি আদেশ (GO)");
      } else if (a.profession === "private") {
        items.push("পেশার প্রমাণপত্র (চাকরির পরিচয়পত্র / ব্যবসার ট্রেড লাইসেন্সের কপি)");
      }
      return {
        items,
        sourceNote:
          "সাধারণ নির্দেশনা — পাসপোর্টের অফিসিয়াল কাগজপত্রের তালিকা এই পোর্টালে নেই, তাই চূড়ান্ত যাচাইয়ের জন্য epassport.gov.bd দেখুন। ফি এই পোর্টালের সরকারি ফি চার্ট থেকে নেওয়া।",
      };
    }
    case "passport_renew": {
      const items: string[] = [
        "পুরনো পাসপোর্ট (মূল কপি সঙ্গে রাখুন, ফটোকপি জমা দিন)",
        "জাতীয় পরিচয়পত্র (NID) কার্ডের কপি",
        "অনলাইন রিনিউ আবেদন ফরমের প্রিন্ট কপি",
        "সরকারি ফি পরিশোধের ই-চালান / অনলাইন পেমেন্ট রসিদ",
      ];
      if (a.change === "yes") {
        items.push(
          "তথ্য পরিবর্তনের দালিলিক প্রমাণ (সংশোধিত NID / কাবিননামা / শিক্ষাগত সনদ — যেটি প্রযোজ্য)"
        );
      }
      if (a.expired === "yes") {
        items.push("মেয়াদ শেষ হয়ে গেলেও একই প্রক্রিয়ায় রি-ইস্যু হয় — পুরনো পাসপোর্টটি অবশ্যই সঙ্গে নিন");
      }
      return {
        items,
        sourceNote:
          "সাধারণ নির্দেশনা — অফিসিয়াল যাচাইয়ের জন্য epassport.gov.bd দেখুন। ফি এই পোর্টালের সরকারি ফি চার্ট থেকে নেওয়া।",
      };
    }
    case "nid_new": {
      const row = nidServiceFeeList[0];
      let items = splitDocs(row.requiredDocsBn);
      if (a.digitalBirth === "no") {
        items = [
          "সবার আগে অনলাইন (ডিজিটাল) জন্ম নিবন্ধন সম্পন্ন করুন — নিচের BDRIS সেবা থেকে",
          ...items,
        ];
      }
      if (a.ssc === "no") {
        items = items.filter((i) => !i.includes("এসএসসি"));
        items.push("শিক্ষাগত সনদ না থাকলে প্রাথমিক শিক্ষা সনদ / বয়সের অন্য দালিলিক প্রমাণ (সাধারণ নির্দেশনা)");
      }
      return {
        items,
        feeNote: `সরকারি ফি: ${row.totalFee === 0 ? "সম্পূর্ণ ফ্রি" : `৳ ${row.totalFee.toLocaleString("bn-BD")}`} • সময়: ${row.deliveryTimeBn}`,
        sourceNote: "তথ্যসূত্র: এই পোর্টালের NID মডিউলের নির্বাচন কমিশন ফি চার্ট (lib/govCitizenServicesData.ts)।",
      };
    }
    case "nid_fix": {
      const row = a.fixType === "other" ? nidServiceFeeList[2] : nidServiceFeeList[1];
      return {
        items: splitDocs(row.requiredDocsBn),
        feeNote: `সরকারি ফি: ৳ ${row.totalFee.toLocaleString("bn-BD")} (ভ্যাটসহ) • সময়: ${row.deliveryTimeBn}`,
        sourceNote: "তথ্যসূত্র: এই পোর্টালের NID মডিউলের নির্বাচন কমিশন ফি চার্ট (lib/govCitizenServicesData.ts)।",
      };
    }
    case "birth_reg": {
      const idx = a.when === "late" ? 2 : a.when === "within5" ? 1 : 0;
      const row = BDRIS_FEE_LIST[idx];
      return {
        items: splitDocs(row.requiredDocsBn),
        feeNote: `সরকারি ফি: ${row.bdFeeTk === 0 ? "সম্পূর্ণ ফ্রি" : `৳ ${row.bdFeeTk.toLocaleString("bn-BD")}`} • সময়: ${row.timelineBn}`,
        sourceNote: "তথ্যসূত্র: এই পোর্টালের BDRIS মডিউলের ফি তালিকা (lib/govCitizenServicesData.ts)।",
      };
    }
    case "driving": {
      const learner =
        a.category === "both" ? brtaFeeList[1] : brtaFeeList[0];
      const items: string[] = [
        "BSP পোর্টালে (bsp.brta.gov.bd) NID নম্বর ও সক্রিয় মোবাইল দিয়ে অ্যাকাউন্ট",
        ...splitDocs("রেজিস্টার্ড চিকিৎসকের মেডিকেল সার্টিফিকেট (ফর্ম 'গ'), NID স্ক্যান কপি ও পাসপোর্ট সাইজ ছবি"),
        `লার্নার লাইসেন্স ফি ৳ ${learner.feeAmount.toLocaleString("bn-BD")} অনলাইনে পরিশোধ (${learner.categoryBn.includes("২ ক্যাটাগরি") ? "২ ক্যাটাগরি" : "১ ক্যাটাগরি"})`,
      ];
      if (a.pro === "yes") {
        const dope = brtaFeeList.find((f) => f.categoryBn.includes("ডোপ টেস্ট"));
        if (dope) {
          items.push(
            `পেশাদার লাইসেন্সের জন্য সরকারি হাসপাতালের ডোপ টেস্ট রিপোর্ট (ফি ৳ ${dope.feeAmount.toLocaleString("bn-BD")})`
          );
        }
      }
      return {
        items,
        feeNote: `লার্নার ফি: ৳ ${learner.feeAmount.toLocaleString("bn-BD")} (${learner.validityBn}) • ধাপ: ${BRTA_LICENSE_STEPS.length}টি`,
        sourceNote: "তথ্যসূত্র: এই পোর্টালের BRTA মডিউল (lib/brtaGuideData.ts ও lib/govCitizenServicesData.ts)।",
      };
    }
  }
}

/* ------------------------------------------------------------------ */
/* Common mistakes + step timelines                                    */
/* ------------------------------------------------------------------ */
const GUIDE_TABS = [
  {
    id: "passport",
    label: "ই-পাসপোর্ট",
    mistakes: [
      "NID/জন্ম সনদের নাম ও জন্মতারিখের বানান আবেদন ফরমের সঙ্গে হুবহু না মেলা — সবচেয়ে বেশি আবেদন আটকায় এখানেই।",
      "স্থায়ী/বর্তমান ঠিকানা ও সংশ্লিষ্ট থানার নামে গরমিল — পুলিশ ভেরিফিকেশনে বিলম্ব বা নেতিবাচক প্রতিবেদনের কারণ হয়।",
      "ভুল পৃষ্ঠা/মেয়াদ বেছে নিয়ে ফি জমা দেওয়া — জমা হওয়া ফি সাধারণত ফেরত বা সমন্বয় করা যায় না।",
      "পুরনো পাসপোর্ট বা আগের আবেদনের তথ্য গোপন করা।",
    ],
    steps: [
      { title: "অনলাইন আবেদন", desc: "epassport.gov.bd-তে ফরম পূরণ ও অ্যাপয়েন্টমেন্ট নিন।" },
      { title: "সরকারি ফি পরিশোধ", desc: "ই-চালান/অনলাইনে ফি জমা দিন (নিচের ক্যালকুলেটরে হিসাব দেখুন)।" },
      { title: "বায়োমেট্রিক ও ছবি", desc: "নির্ধারিত তারিখে পাসপোর্ট অফিসে ছবি, আঙুলের ছাপ ও স্বাক্ষর দিন।" },
      { title: "পুলিশ ভেরিফিকেশন", desc: "স্থায়ী ও বর্তমান — দুই ঠিকানাতেই যাচাই হতে পারে।" },
      { title: "পাসপোর্ট সংগ্রহ", desc: "SMS পেলে ডেলিভারি স্লিপ ও পুরনো পাসপোর্টসহ সংগ্রহ করুন।" },
    ],
  },
  {
    id: "nid",
    label: "Smart NID",
    mistakes: [
      "জন্ম সনদ ও শিক্ষাগত সনদে নামের বানান (বাংলা/ইংরেজি) ভিন্ন থাকা — সংশোধন আবেদন ঝুলে যায়।",
      "সংশোধনের দাবির পক্ষে কোনো দালিলিক প্রমাণ (সনদ/এফিডেভিট) সংযুক্ত না করা।",
      "ঠিকানা পরিবর্তনে হোল্ডিং ট্যাক্স/ইউটিলিটি বিলের কপি না দেওয়া।",
      "অন্যের মোবাইল নম্বর দিয়ে আবেদন — OTP ও SMS নোটিফিকেশন পেতে নিজের সক্রিয় নম্বর দিন।",
    ],
    steps: [
      { title: "অনলাইন আবেদন", desc: "services.nidw.gov.bd-তে অ্যাকাউন্ট খুলে নতুন নিবন্ধন/সংশোধন আবেদন করুন।" },
      { title: "ফি পরিশোধ", desc: "প্রযোজ্য ক্ষেত্রে নির্ধারিত সরকারি ফি (সংশোধন ৳১১৫–৳৩৪৫, ভ্যাটসহ) পরিশোধ করুন।" },
      { title: "বায়োমেট্রিক প্রদান", desc: "নতুন ভোটারদের উপজেলা/থানা নির্বাচন অফিসে ছবি ও আঙুলের ছাপ দিতে হয়।" },
      { title: "যাচাই ও অনুমোদন", desc: "তথ্য যাচাই শেষে SMS-এ জানানো হয়; হটলাইন ১০৫-এ খোঁজ নেওয়া যায়।" },
      { title: "কার্ড সংগ্রহ/ডাউনলোড", desc: "অনলাইন কপি ডাউনলোড বা নির্ধারিত অফিস থেকে স্মার্ট কার্ড সংগ্রহ করুন।" },
    ],
  },
  {
    id: "bdris",
    label: "জন্ম নিবন্ধন",
    mistakes: [
      "হাসপাতালের ছাড়পত্র/টিকা কার্ডে শিশুর নামের বানান ভুল থাকা — সনদেও সেই ভুলই ওঠে।",
      "৪৫ দিন পার করে ফেলা — সময় গড়ালে ফি ও প্রয়োজনীয় প্রমাণ বদলে যায় (৪৫ দিনের মধ্যে ফ্রি)।",
      "ইংরেজি বানান যাচাই না করা — পাসপোর্ট ও ভিসার কাজে বাংলা-ইংরেজি মিল থাকা জরুরি।",
      "পিতা-মাতার জন্ম সনদ/NID-এর তথ্যের সঙ্গে সন্তানের সনদে গরমিল রাখা।",
    ],
    steps: [
      { title: "অনলাইন আবেদন", desc: "bdris.gov.bd-তে জন্ম নিবন্ধনের আবেদন ফরম পূরণ করুন।" },
      { title: "প্রমাণ প্রস্তুত", desc: "ছাড়পত্র/টিকা কার্ড ও পিতা-মাতার সনদ- NID সংগ্রহ করুন (চেকলিস্ট দেখুন)।" },
      { title: "অফিসে যাচাই", desc: "ইউনিয়ন পরিষদ/পৌরসভা/সিটি কর্পোরেশন অফিসে আবেদন নম্বরসহ যাচাই করান।" },
      { title: "ফি পরিশোধ", desc: "প্রযোজ্য ক্ষেত্রে নির্ধারিত ফি (সর্বোচ্চ ৳১০০ পর্যন্ত সংশোধন ফি) জমা দিন।" },
      { title: "সনদ সংগ্রহ", desc: "১৭ ডিজিট নম্বরসহ ডিজিটাল জন্ম সনদ সংগ্রহ ও অনলাইনে যাচাই করুন।" },
    ],
  },
] as const;

const EXPIRY_TYPES = [
  { id: "passport", label: "ই-পাসপোর্ট", href: "/gov-services-passport", cta: "পাসপোর্ট রিনিউ গাইড ও ফি" },
  { id: "driving", label: "ড্রাইভিং লাইসেন্স", href: "/gov-services-brta", cta: "লাইসেন্স নবায়ন গাইড ও ফি" },
  { id: "trade", label: "ট্রেড লাইসেন্স", href: "/gov-services-public_demanded", cta: "ট্রেড লাইসেন্স নবায়ন গাইড" },
  { id: "vehicle", label: "যানবাহনের ট্যাক্স টোকেন/ফিটনেস", href: "/gov-services-brta", cta: "যানবাহন ফি ও নবায়ন গাইড" },
] as const;

/* ------------------------------------------------------------------ */
/* Main component                                                      */
/* ------------------------------------------------------------------ */
export default function KagojpotroHub() {
  /* Checklist state */
  const [service, setService] = useState<ChecklistServiceId>("passport_new");
  const [age, setAge] = useState("adult");
  const [profession, setProfession] = useState("general");
  const [expired, setExpired] = useState("no");
  const [change, setChange] = useState("no");
  const [digitalBirth, setDigitalBirth] = useState("yes");
  const [ssc, setSsc] = useState("yes");
  const [fixType, setFixType] = useState("basic");
  const [when, setWhen] = useState("within45");
  const [category, setCategory] = useState("one");
  const [pro, setPro] = useState("no");
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const answers: Record<string, string> = {
    age,
    profession,
    expired,
    change,
    digitalBirth,
    ssc,
    fixType,
    when,
    category,
    pro,
  };
  const result = useMemo(() => buildChecklist(service, answers), [service, age, profession, expired, change, digitalBirth, ssc, fixType, when, category, pro]); // eslint-disable-line react-hooks/exhaustive-deps
  const checkedCount = result.items.filter((_, i) => checked[`${service}-${i}`]).length;

  const pickService = (id: ChecklistServiceId) => {
    setService(id);
    setChecked({});
  };

  /* Passport fee calculator state (data: ePassportFeeList) */
  const [feePages, setFeePages] = useState<48 | 64>(48);
  const [feeYears, setFeeYears] = useState<5 | 10>(10);
  const [feeDelivery, setFeeDelivery] = useState<"regular" | "express" | "super">("regular");
  const feePkg =
    ePassportFeeList.find((p) => p.pages === feePages && p.validityYears === feeYears) ||
    ePassportFeeList[1];
  const feeAmount =
    feeDelivery === "regular"
      ? feePkg.regularFee
      : feeDelivery === "express"
        ? feePkg.expressFee
        : feePkg.superExpressFee;
  const feeDays =
    feeDelivery === "regular"
      ? feePkg.regularDays
      : feeDelivery === "express"
        ? feePkg.expressDays
        : feePkg.superExpressDays;

  /* Expiry helper state */
  const [expiryType, setExpiryType] = useState<(typeof EXPIRY_TYPES)[number]>(EXPIRY_TYPES[0]);
  const [expiryDate, setExpiryDate] = useState("");
  const expiryInfo = useMemo(() => {
    if (!expiryDate) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const exp = new Date(`${expiryDate}T00:00:00`);
    if (Number.isNaN(exp.getTime())) return null;
    const days = Math.round((exp.getTime() - today.getTime()) / 86400000);
    return { days };
  }, [expiryDate]);

  /* Hero "সব সরকারি সেবা দেখুন" reveal panel */
  const [showMoreServices, setShowMoreServices] = useState(false);

  /* Guide tabs */
  const [guideTab, setGuideTab] = useState<(typeof GUIDE_TABS)[number]>(GUIDE_TABS[0]);

  return (
    <div className="bg-zinc-50/60 px-3 pb-2 pt-6 dark:bg-zinc-950 sm:px-6 sm:pt-10 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8 sm:space-y-12">
        {/* ============================ HERO ============================ */}
        <section className="relative overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white px-6 py-10 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.18)] ring-1 ring-zinc-950/[0.02] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40 sm:px-10 sm:py-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/[0.07] blur-3xl dark:bg-emerald-500/[0.06]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-teal-400/[0.06] blur-3xl dark:bg-teal-500/[0.05]"
          />
          <div className="relative">
            <div className="flex flex-wrap items-center gap-3">
              <Image
                src="/kagojpotro-icon.svg"
                alt="কাগজপত্র • Kagojpotro লোগো"
                width={1024}
                height={1024}
                preload
                className="h-14 w-14 shrink-0"
              />
              <div>
                <p className="text-xl font-black leading-tight tracking-tight text-zinc-900 dark:text-white sm:text-2xl">
                  কাগজপত্র <span className="text-emerald-500">•</span>{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">Kagojpotro</span>
                </p>
                <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
                  <AnimatedBrandLink /> নাগরিক ডকুমেন্ট হাব
                </p>
              </div>
              <span className="ml-auto inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-black text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                সরকারি ফি ও অফিসিয়াল পোর্টাল
              </span>
            </div>

            <h2 className="mt-6 max-w-3xl text-3xl font-black leading-tight tracking-tight text-zinc-900 dark:text-white sm:text-5xl sm:leading-[1.15]">
              দালাল ছাড়াই নিজের{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent dark:from-emerald-400 dark:to-teal-400">
                কাগজপত্র
              </span>{" "}
              নিজে করুন
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 sm:text-base">
              পাসপোর্ট, জাতীয় পরিচয়পত্র (NID), জন্ম নিবন্ধন আর ড্রাইভিং লাইসেন্স — কোন সেবায়
              ঠিক কোন কাগজ লাগবে, সরকারি ফি কত, আর ধাপে ধাপে কীভাবে করবেন, সব এক জায়গায়।
              আগে নিজের চেকলিস্ট তৈরি করুন, তারপর নিচের পোর্টাল থেকে সেবায় যান।
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#kagoj-checklist" className={primaryBtnCls}>
                <ListChecks className="h-4 w-4" />
                আমার চেকলিস্ট তৈরি করুন
              </a>
              <button
                type="button"
                onClick={() => setShowMoreServices((v) => !v)}
                aria-expanded={showMoreServices}
                aria-controls="kagoj-more-services"
                className={secondaryBtnCls}
              >
                {showMoreServices ? "কম দেখুন" : "সব সরকারি সেবা দেখুন"}
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${showMoreServices ? "rotate-180" : ""}`}
                />
              </button>
            </div>

            {/* আরও সরকারি সেবা — hero toggle দিয়ে খোলে (আলাদা ডিটেইল পেজে যায়) */}
            <div
              id="kagoj-more-services"
              aria-hidden={!showMoreServices}
              className={`grid transition-all duration-500 ease-in-out ${
                showMoreServices
                  ? "visible mt-7 grid-rows-[1fr] opacity-100"
                  : "invisible grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className={eyebrowCls}>আরও সরকারি সেবা</p>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                  {MORE_SERVICES.map((s) => (
                    <Link
                      key={s.key}
                      href={s.href}
                      tabIndex={showMoreServices ? undefined : -1}
                      className="group flex h-full cursor-pointer flex-col rounded-3xl border border-zinc-200/80 bg-zinc-50/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:bg-white hover:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.18)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30 dark:border-zinc-800 dark:bg-zinc-800/40 dark:hover:border-emerald-900 dark:hover:bg-zinc-900 sm:p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ring-1 ring-inset ${s.tint}`}>
                          <s.icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                        </span>
                        <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-black text-zinc-500 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:ring-zinc-700">
                          {s.badge}
                        </span>
                      </div>
                      <h3 className="mt-4 text-sm font-black text-zinc-900 dark:text-zinc-100 sm:text-base">{s.title}</h3>
                      <p className="mt-1.5 flex-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 sm:text-[13px]">{s.desc}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-black text-emerald-600 dark:text-emerald-400">
                        বিস্তারিত দেখুন
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { icon: ListChecks, value: "৬টি", label: "ডকুমেন্ট সেবার পূর্ণ গাইড" },
                { icon: Wallet, value: "১০০%", label: "সরকারি ফি — দালালের অতিরিক্ত খরচ ছাড়া" },
                { icon: ShieldCheck, value: "ধাপে ধাপে", label: "আবেদন থেকে সনদ সংগ্রহ পর্যন্ত" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="flex items-center gap-3.5 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-800/50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600/[0.08] text-emerald-600 ring-1 ring-inset ring-emerald-600/15 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-base font-black text-zinc-900 dark:text-zinc-100">{s.value}</span>
                    <span className="block text-[11px] font-bold leading-snug text-zinc-500 dark:text-zinc-400">{s.label}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== DOCUMENT SERVICES GRID ===================== */}
        <section id="kagoj-services" className={sectionCls}>
          <SectionHeader
            icon={FileText}
            eyebrow="ডকুমেন্ট সেবা"
            title="কোন কাগজের কাজ, কোথায় যাবেন"
            desc="প্রতিটি কার্ড সংশ্লিষ্ট সেবার পূর্ণ মডিউলে নিয়ে যাবে — সেখানে ফি চার্ট, ধাপ ও অফিসিয়াল পোর্টালের লিংক পাবেন।"
          />
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DOC_SERVICES.map((s) => (
              <Link
                key={s.key}
                href={s.href}
                className="group flex h-full cursor-pointer flex-col rounded-3xl border border-zinc-200/80 bg-zinc-50/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:bg-white hover:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.18)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30 dark:border-zinc-800 dark:bg-zinc-800/40 dark:hover:border-emerald-900 dark:hover:bg-zinc-900"
              >
                <div className="flex items-center justify-between">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ring-inset ${s.tint}`}>
                    <s.icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-black text-zinc-500 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:ring-zinc-700">
                    {s.badge}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-black text-zinc-900 dark:text-zinc-100">{s.title}</h3>
                <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">{s.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-black text-emerald-600 dark:text-emerald-400">
                  কী কী লাগবে দেখুন
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ===================== PERSONALISED CHECKLIST ===================== */}
        <section id="kagoj-checklist" className={sectionCls}>
          <SectionHeader
            icon={ListChecks}
            eyebrow="ব্যক্তিগত চেকলিস্ট"
            title="আপনার জন্য ঠিক কোন কোন কাগজ লাগবে"
            desc="সেবা বেছে নিন, ২–৩টি সহজ প্রশ্নের উত্তর দিন — আপনার পরিস্থিতি অনুযায়ী টিক দেওয়ার মতো চেকলিস্ট তৈরি হয়ে যাবে।"
          />

          <div className="mt-7 flex flex-wrap gap-2">
            {CHECKLIST_SERVICES.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={service === s.id}
                onClick={() => pickService(s.id)}
                className={`rounded-full px-4 py-2.5 text-[13px] font-black transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30 ${
                  service === s.id
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-600/25"
                    : "border border-zinc-200 bg-white text-zinc-600 hover:border-emerald-200 hover:text-emerald-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-emerald-900 dark:hover:text-emerald-300"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              {service === "passport_new" && (
                <>
                  <PillGroup
                    label="আবেদনকারীর বয়স"
                    value={age}
                    onChange={setAge}
                    options={[
                      { value: "adult", label: "১৮ বছর বা বেশি" },
                      { value: "under18", label: "১৮ বছরের নিচে" },
                    ]}
                  />
                  <PillGroup
                    label="পেশা"
                    value={profession}
                    onChange={setProfession}
                    options={[
                      { value: "general", label: "সাধারণ / অন্যান্য" },
                      { value: "student", label: "ছাত্র" },
                      { value: "govt", label: "সরকারি চাকরিজীবী" },
                      { value: "private", label: "বেসরকারি চাকরি / ব্যবসা" },
                    ]}
                  />
                </>
              )}
              {service === "passport_renew" && (
                <>
                  <PillGroup
                    label="পুরনো পাসপোর্টের মেয়াদ কি শেষ?"
                    value={expired}
                    onChange={setExpired}
                    options={[
                      { value: "no", label: "না, মেয়াদ আছে" },
                      { value: "yes", label: "হ্যাঁ, শেষ হয়ে গেছে" },
                    ]}
                  />
                  <PillGroup
                    label="নাম/তথ্যে কোনো পরিবর্তন চান?"
                    value={change}
                    onChange={setChange}
                    options={[
                      { value: "no", label: "না" },
                      { value: "yes", label: "হ্যাঁ" },
                    ]}
                  />
                </>
              )}
              {service === "nid_new" && (
                <>
                  <PillGroup
                    label="অনলাইন (ডিজিটাল) জন্ম নিবন্ধন করা আছে?"
                    value={digitalBirth}
                    onChange={setDigitalBirth}
                    options={[
                      { value: "yes", label: "হ্যাঁ, আছে" },
                      { value: "no", label: "না, নেই" },
                    ]}
                  />
                  <PillGroup
                    label="এসএসসি/সমমান সনদ আছে?"
                    value={ssc}
                    onChange={setSsc}
                    options={[
                      { value: "yes", label: "হ্যাঁ, আছে" },
                      { value: "no", label: "না, নেই" },
                    ]}
                  />
                </>
              )}
              {service === "nid_fix" && (
                <PillGroup
                  label="কী সংশোধন করতে চান?"
                  value={fixType}
                  onChange={setFixType}
                  options={[
                    { value: "basic", label: "নাম / জন্মতারিখ / রক্তের গ্রুপ" },
                    { value: "other", label: "ঠিকানা / পেশা / বৈবাহিক অবস্থা" },
                  ]}
                />
              )}
              {service === "birth_reg" && (
                <PillGroup
                  label="জন্মের কতদিন পর নিবন্ধন করছেন?"
                  value={when}
                  onChange={setWhen}
                  options={[
                    { value: "within45", label: "৪৫ দিনের মধ্যে" },
                    { value: "within5", label: "৪৫ দিন — ৫ বছর" },
                    { value: "late", label: "৫ বছরের বেশি" },
                  ]}
                />
              )}
              {service === "driving" && (
                <>
                  <PillGroup
                    label="কোন যানের লাইসেন্স?"
                    value={category}
                    onChange={setCategory}
                    options={[
                      { value: "one", label: "মোটরসাইকেল অথবা হালকা যান (১টি)" },
                      { value: "both", label: "মোটরসাইকেল + হালকা যান (২টি)" },
                    ]}
                  />
                  <PillGroup
                    label="পেশাদার (বাণিজ্যিক) লাইসেন্স?"
                    value={pro}
                    onChange={setPro}
                    options={[
                      { value: "no", label: "না, অপেশাদার" },
                      { value: "yes", label: "হ্যাঁ, পেশাদার" },
                    ]}
                  />
                </>
              )}

              {result.feeNote && (
                <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/70 px-4 py-3 text-[13px] font-bold text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200">
                  {result.feeNote}
                </div>
              )}
              <p className="text-[11px] leading-relaxed text-zinc-400 dark:text-zinc-500">
                {result.sourceNote}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-zinc-200/80 bg-zinc-50/60 p-5 dark:border-zinc-800 dark:bg-zinc-800/40 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-black text-zinc-900 dark:text-zinc-100">
                    আপনার কাগজপত্রের তালিকা
                  </h3>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-black ${
                      checkedCount === result.items.length
                        ? "bg-emerald-600 text-white"
                        : "bg-white text-zinc-500 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:ring-zinc-700"
                    }`}
                  >
                    {checkedCount.toLocaleString("bn-BD")} / {result.items.length.toLocaleString("bn-BD")}টি প্রস্তুত
                  </span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-200/80 dark:bg-zinc-700/60">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
                    style={{
                      width: `${result.items.length ? (checkedCount / result.items.length) * 100 : 0}%`,
                    }}
                  />
                </div>
                <ul className="mt-5 space-y-2.5">
                  {result.items.map((item, i) => {
                    const key = `${service}-${i}`;
                    const done = !!checked[key];
                    return (
                      <li key={key}>
                        <label
                          className={`flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 transition-all duration-300 ${
                            done
                              ? "border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30"
                              : "border-zinc-200/80 bg-white hover:border-emerald-200 dark:border-zinc-700/70 dark:bg-zinc-900 dark:hover:border-emerald-900"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={done}
                            onChange={(e) =>
                              setChecked((prev) => ({ ...prev, [key]: e.target.checked }))
                            }
                            className="mt-0.5 h-4.5 w-4.5 shrink-0 accent-emerald-600"
                          />
                          <span
                            className={`text-[13px] font-bold leading-relaxed ${
                              done
                                ? "text-zinc-400 line-through dark:text-zinc-500"
                                : "text-zinc-700 dark:text-zinc-200"
                            }`}
                          >
                            {item}
                          </span>
                          {done && (
                            <CheckCircle2 className="ml-auto h-4 w-4 shrink-0 text-emerald-500" />
                          )}
                        </label>
                      </li>
                    );
                  })}
                </ul>
                {checkedCount === result.items.length && result.items.length > 0 && (
                  <p className="mt-4 flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3 text-[13px] font-black text-white">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    সব কাগজ প্রস্তুত! এবার নিচের পোর্টাল থেকে সংশ্লিষ্ট সেবায় গিয়ে আবেদন করুন।
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ===================== FEE CALCULATOR + EXPIRY ===================== */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <section className={sectionCls}>
            <SectionHeader
              icon={Calculator}
              eyebrow="ফি ক্যালকুলেটর"
              title="ই-পাসপোর্ট সরকারি ফি"
              desc="পোর্টালের অফিসিয়াল ফি চার্ট (১৫% ভ্যাটসহ) থেকে সরাসরি হিসাব।"
            />
            <div className="mt-6 space-y-4">
              <div>
                <span className="mb-1.5 block text-xs font-black text-zinc-600 dark:text-zinc-300">পৃষ্ঠা সংখ্যা</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {([48, 64] as const).map((pg) => (
                    <button
                      key={pg}
                      type="button"
                      aria-pressed={feePages === pg}
                      onClick={() => setFeePages(pg)}
                      className={`rounded-xl py-2.5 text-sm font-black transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30 ${
                        feePages === pg
                          ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25"
                          : "border border-zinc-200 bg-white text-zinc-600 hover:border-emerald-200 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      }`}
                    >
                      {pg.toLocaleString("bn-BD")} পৃষ্ঠা
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <span className="mb-1.5 block text-xs font-black text-zinc-600 dark:text-zinc-300">মেয়াদ</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {([5, 10] as const).map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      aria-pressed={feeYears === yr}
                      onClick={() => setFeeYears(yr)}
                      className={`rounded-xl py-2.5 text-sm font-black transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30 ${
                        feeYears === yr
                          ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25"
                          : "border border-zinc-200 bg-white text-zinc-600 hover:border-emerald-200 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      }`}
                    >
                      {yr.toLocaleString("bn-BD")} বছর
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label htmlFor="kagoj-delivery" className="mb-1.5 block text-xs font-black text-zinc-600 dark:text-zinc-300">
                  ডেলিভারির ধরন
                </label>
                <select
                  id="kagoj-delivery"
                  value={feeDelivery}
                  onChange={(e) => setFeeDelivery(e.target.value as typeof feeDelivery)}
                  className={inputCls}
                >
                  <option value="regular">রেগুলার</option>
                  <option value="express">এক্সপ্রেস (জরুরি)</option>
                  <option value="super">সুপার এক্সপ্রেস (অতীব জরুরি)</option>
                </select>
              </div>
              <div className="rounded-3xl bg-emerald-600 p-5 text-center text-white shadow-lg shadow-emerald-600/25">
                <span className="text-[11px] font-bold text-emerald-100">
                  নির্ধারিত সরকারি ফি (১৫% ভ্যাটসহ)
                </span>
                <p className="mt-1 text-3xl font-black sm:text-4xl">
                  ৳ {feeAmount.toLocaleString("bn-BD")}
                </p>
                <span className="mt-1 block text-[11px] text-emerald-100">
                  {feePages.toLocaleString("bn-BD")} পৃষ্ঠা • {feeYears.toLocaleString("bn-BD")} বছর • আনুমানিক সময়: {feeDays}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed text-zinc-400 dark:text-zinc-500">{feePkg.noteBn}</p>
              <Link
                href="/gov-services-passport"
                className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-600 transition-colors hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30 dark:text-emerald-400"
              >
                পূর্ণ ফি চার্ট ও আবেদনের ধাপ — পাসপোর্ট মডিউলে
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </section>

          <section className={sectionCls}>
            <SectionHeader
              icon={BellRing}
              eyebrow="মেয়াদ রিমাইন্ডার"
              title="কাগজের মেয়াদ শেষ হতে কতদিন বাকি?"
              desc="ডকুমেন্টের মেয়াদ শেষের তারিখ দিন — কতদিন বাকি আছে আর কখন রিনিউ শুরু করা উচিত জানিয়ে দিচ্ছি।"
            />
            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="kagoj-expiry-type" className="mb-1.5 block text-xs font-black text-zinc-600 dark:text-zinc-300">
                  ডকুমেন্টের ধরন
                </label>
                <select
                  id="kagoj-expiry-type"
                  value={expiryType.id}
                  onChange={(e) =>
                    setExpiryType(EXPIRY_TYPES.find((t) => t.id === e.target.value) || EXPIRY_TYPES[0])
                  }
                  className={inputCls}
                >
                  {EXPIRY_TYPES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="kagoj-expiry-date" className="mb-1.5 block text-xs font-black text-zinc-600 dark:text-zinc-300">
                  মেয়াদ শেষের তারিখ
                </label>
                <input
                  id="kagoj-expiry-date"
                  type="date"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  className={inputCls}
                />
              </div>

              {expiryInfo ? (
                <div
                  className={`rounded-3xl border p-5 ${
                    expiryInfo.days < 0
                      ? "border-red-200 bg-red-50/80 dark:border-red-900/60 dark:bg-red-950/30"
                      : expiryInfo.days <= 90
                        ? "border-amber-200 bg-amber-50/80 dark:border-amber-900/60 dark:bg-amber-950/30"
                        : "border-emerald-200 bg-emerald-50/80 dark:border-emerald-900/60 dark:bg-emerald-950/30"
                  }`}
                >
                  <p className="flex items-center gap-2 text-sm font-black text-zinc-900 dark:text-zinc-100">
                    <CalendarClock
                      className={`h-5 w-5 ${
                        expiryInfo.days < 0
                          ? "text-red-500"
                          : expiryInfo.days <= 90
                            ? "text-amber-500"
                            : "text-emerald-500"
                      }`}
                    />
                    {expiryInfo.days < 0
                      ? `মেয়াদ শেষ হয়ে গেছে ${Math.abs(expiryInfo.days).toLocaleString("bn-BD")} দিন আগে!`
                      : expiryInfo.days === 0
                        ? "আজই মেয়াদ শেষ হচ্ছে!"
                        : `আর ${expiryInfo.days.toLocaleString("bn-BD")} দিন বাকি আছে`}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {expiryInfo.days < 0
                      ? "দেরি না করে এখনই নবায়ন/রি-ইস্যুর আবেদন করুন — মেয়াদোত্তীর্ণ কাগজে অনেক সেবা আটকে যায়।"
                      : expiryInfo.days <= 90
                        ? "হাতে সময় কম — এখনই রিনিউয়ের কাগজপত্র গুছিয়ে আবেদন শুরু করে দিন।"
                        : "হাতে যথেষ্ট সময় আছে। মেয়াদ শেষের অন্তত ১–২ মাস আগে রিনিউ শুরু করলেই নিশ্চিন্ত।"}
                  </p>
                  <Link
                    href={expiryType.href}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-2 text-xs font-black text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30 dark:bg-white dark:text-zinc-900"
                  >
                    {expiryType.cta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <p className="rounded-2xl border border-dashed border-zinc-300 px-4 py-5 text-center text-[13px] font-bold text-zinc-400 dark:border-zinc-700 dark:text-zinc-500">
                  তারিখ বেছে নিলেই এখানে রিমাইন্ডার দেখাবে
                </p>
              )}
              <p className="text-[11px] leading-relaxed text-zinc-400 dark:text-zinc-500">
                এই হিসাব শুধু আপনার ব্রাউজারেই হয় — কোনো তথ্য কোথাও সংরক্ষিত হয় না।
              </p>
            </div>
          </section>
        </div>

        {/* ===================== MISTAKES + TIMELINE ===================== */}
        <section className={sectionCls}>
          <SectionHeader
            icon={TriangleAlert}
            eyebrow="ভুল এড়ান • ধাপ জানুন"
            title="সাধারণ ভুল ও ধাপে ধাপে প্রক্রিয়া"
            desc="যেসব ছোট ভুলে আবেদন সবচেয়ে বেশি আটকায়, আর শুরু থেকে শেষ পর্যন্ত ধাপগুলো — এক নজরে। (সাধারণ নির্দেশনা; অফিসিয়াল নিয়ম সংশ্লিষ্ট পোর্টালে যাচাই করুন।)"
          />
          <div className="mt-6 flex flex-wrap gap-2">
            {GUIDE_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={guideTab.id === t.id}
                onClick={() => setGuideTab(t)}
                className={`rounded-full px-4 py-2.5 text-[13px] font-black transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30 ${
                  guideTab.id === t.id
                    ? "bg-zinc-900 text-white shadow-md dark:bg-white dark:text-zinc-900"
                    : "border border-zinc-200 bg-white text-zinc-600 hover:border-emerald-200 hover:text-emerald-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-black text-zinc-900 dark:text-zinc-100">
                <TriangleAlert className="h-4 w-4 text-amber-500" />
                যেসব ভুলে আবেদন আটকায়
              </h3>
              <ul className="mt-4 space-y-3">
                {guideTab.mistakes.map((m, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-2xl border border-amber-200/70 bg-amber-50/60 px-4 py-3 text-[13px] font-bold leading-relaxed text-zinc-700 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-zinc-200"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500 text-[10px] font-black text-white">
                      {(i + 1).toLocaleString("bn-BD")}
                    </span>
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="flex items-center gap-2 text-sm font-black text-zinc-900 dark:text-zinc-100">
                <ListChecks className="h-4 w-4 text-emerald-500" />
                ধাপে ধাপে প্রক্রিয়া
              </h3>
              <ol className="mt-4 space-y-0">
                {guideTab.steps.map((s, i) => (
                  <li key={i} className="relative flex gap-4 pb-5 last:pb-0">
                    {i < guideTab.steps.length - 1 && (
                      <span
                        aria-hidden
                        className="absolute left-[15px] top-9 h-[calc(100%-2rem)] w-px bg-zinc-200 dark:bg-zinc-700"
                      />
                    )}
                    <span className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-black text-white shadow-md shadow-emerald-600/25">
                      {(i + 1).toLocaleString("bn-BD")}
                    </span>
                    <div className="pt-1">
                      <h4 className="text-[13px] font-black text-zinc-900 dark:text-zinc-100">{s.title}</h4>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
