// app/blood/page.tsx - Blood Donation Hub: donor search & registration (local, on-device),
// emergency blood requests, compatibility chart, eligibility checker, blood bank directory & FAQ
"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageContext";
import { AnimatedBrandLink } from "@/components/AnimatedBrandLink";
import { EMERGENCY_BLOOD_BANKS } from "@/lib/extraCivicData";
import { DISTRICT_GEO_META } from "@/lib/districtCoords";
import {
  ArrowLeft,
  HeartHandshake,
  PhoneCall,
  MapPin,
  Search,
  CheckCircle2,
  Droplets,
  AlertTriangle,
  Users,
  CalendarCheck2,
  ShieldCheck,
  Trash2,
  Info,
  Clock3,
  ArrowRight,
  HeartPulse,
} from "lucide-react";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"] as const;
type BloodGroup = (typeof BLOOD_GROUPS)[number];

/** Red-cell compatibility: who each group can donate to (factually standard). */
const CAN_DONATE_TO: Record<BloodGroup, BloodGroup[]> = {
  "O-": ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
  "O+": ["O+", "A+", "B+", "AB+"],
  "A-": ["A-", "A+", "AB-", "AB+"],
  "A+": ["A+", "AB+"],
  "B-": ["B-", "B+", "AB-", "AB+"],
  "B+": ["B+", "AB+"],
  "AB-": ["AB-", "AB+"],
  "AB+": ["AB+"],
};
const CAN_RECEIVE_FROM: Record<BloodGroup, BloodGroup[]> = Object.fromEntries(
  BLOOD_GROUPS.map((g) => [g, BLOOD_GROUPS.filter((d) => CAN_DONATE_TO[d].includes(g))])
) as Record<BloodGroup, BloodGroup[]>;

const DISTRICTS = Object.keys(DISTRICT_GEO_META);
const RARE_GROUPS: BloodGroup[] = ["O-", "A-", "B-", "AB-"];

interface Donor {
  id: string;
  name: string;
  bloodGroup: BloodGroup;
  district: string;
  area: string;
  phone: string;
  lastDonationDate: string; // "" = never donated
  available: boolean;
  createdAt: number;
}

interface BloodRequestLocal {
  id: string;
  patientName: string;
  bloodGroup: BloodGroup;
  bagsNeeded: number;
  hospital: string;
  district: string;
  reason: string;
  phone: string;
  neededBy: string;
  createdAt: number;
}

const DONOR_KEY = "khujedekho_blood_donors_v2";
const REQUEST_KEY = "khujedekho_blood_requests_v2";

function addMonths(date: Date, months: number) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}
function fmtBn(date: Date) {
  return date.toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric" });
}
/** Donor is eligible again 3 months after last donation (or if never donated). */
function donorEligibility(lastDonationDate: string): { eligible: boolean; nextDate: Date | null } {
  if (!lastDonationDate) return { eligible: true, nextDate: null };
  const last = new Date(`${lastDonationDate}T00:00:00`);
  if (Number.isNaN(last.getTime())) return { eligible: true, nextDate: null };
  const next = addMonths(last, 3);
  return { eligible: new Date() >= next, nextDate: next };
}

const inputCls =
  "w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-3.5 py-2.5 text-sm font-semibold text-zinc-900 shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)] transition placeholder:font-medium placeholder:text-zinc-400 hover:border-zinc-300 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-500/10 dark:border-zinc-700 dark:bg-zinc-800/70 dark:text-white dark:hover:border-zinc-600 dark:focus:bg-zinc-800";
const labelCls = "block text-xs font-bold tracking-wide text-zinc-600 dark:text-zinc-300 mb-1.5";
const sectionCls =
  "scroll-mt-24 rounded-[1.75rem] border border-zinc-200/80 bg-white p-6 shadow-[0_10px_40px_-16px_rgba(0,0,0,0.14)] ring-1 ring-zinc-950/[0.02] transition-shadow duration-300 hover:shadow-[0_16px_48px_-16px_rgba(0,0,0,0.16)] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40 dark:ring-white/[0.03] sm:p-8";
const eyebrowCls =
  "text-[11px] font-black uppercase tracking-[0.18em] text-red-600/90 dark:text-red-400";
const primaryBtnCls =
  "group inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-black text-white shadow-lg shadow-red-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-xl hover:shadow-red-600/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/40 active:translate-y-0";
const secondaryBtnCls =
  "inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white/90 px-6 py-3 text-sm font-black text-zinc-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-red-200 hover:bg-red-50 hover:text-red-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/25 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-red-900 dark:hover:bg-red-950/30 dark:hover:text-red-300";

function SectionHeader({ icon: Icon, eyebrow, title, desc }: { icon: React.ElementType; eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-600/[0.08] text-red-600 ring-1 ring-inset ring-red-600/15 dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className={eyebrowCls}>{eyebrow}</p>
        <h2 className="mt-1 text-xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">{title}</h2>
        {desc && <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">{desc}</p>}
      </div>
    </div>
  );
}

const FAQS = [
  {
    q: "কে রক্ত দিতে পারবেন?",
    a: "সাধারণ নির্দেশনা অনুযায়ী ১৮–৬৫ বছর বয়সী, কমপক্ষে ৫০ কেজি ওজনের সুস্থ ব্যক্তি রক্ত দিতে পারেন। চূড়ান্ত সিদ্ধান্ত ব্লাড ব্যাংক বা হাসপাতালের স্ক্রিনিংয়ের পরই হয় — জ্বর, অ্যান্টিবায়োটিক সেবন, সাম্প্রতিক অপারেশন বা কিছু রোগ থাকলে সাময়িকভাবে রক্ত দেওয়া যায় না।",
  },
  {
    q: "কতদিন পর আবার রক্ত দেওয়া যায়?",
    a: "সম্পূর্ণ রক্ত (whole blood) দেওয়ার পর সাধারণত কমপক্ষে ৩ মাস অপেক্ষা করা উচিত। এই পেজের যোগ্যতা যাচাই টুলটি সেই ৩ মাসের হিসাবেই আপনার পরবর্তী সম্ভাব্য তারিখ দেখায়।",
  },
  {
    q: "O- গ্রুপকে কেন সার্বজনীন দাতা বলা হয়?",
    a: "O- রক্তে A, B অ্যান্টিজেন ও Rh ফ্যাক্টর কোনোটিই থাকে না, তাই জরুরি অবস্থায় যেকোনো গ্রুপের রোগীকে O- রক্ত দেওয়া যায়। এজন্যই O- ডোনার সবচেয়ে মূল্যবান — তবে O- ডোনার নিজে শুধু O- গ্রুপের কাছ থেকেই রক্ত নিতে পারেন।",
  },
  {
    q: "AB+ গ্রুপ কেন সার্বজনীন গ্রহীতা?",
    a: "AB+ রক্তে সব অ্যান্টিজেন থাকায় এই গ্রুপের রোগী সব গ্রুপের কাছ থেকেই লাল রক্তকণিকা নিতে পারেন। তবে AB+ ডোনার শুধু AB+ রোগীকেই রক্ত দিতে পারেন।",
  },
  {
    q: "এই পেজে ডোনার রেজিস্ট্রেশন করলে তথ্য কোথায় থাকে?",
    a: "এই প্রোটোটাইপে আপনার দেওয়া তথ্য শুধু আপনার নিজের ডিভাইসের ব্রাউজারেই (localStorage) সংরক্ষিত থাকে — কোনো সার্ভারে পাঠানো হয় না। তাই ডোনার তালিকায় শুধু এই ডিভাইসে রেজিস্টার করা ডোনাররাই দেখা যাবে। জরুরি প্রয়োজনে নিচের যাচাইকৃত ব্লাড ব্যাংকগুলোতে সরাসরি ফোন করুন।",
  },
  {
    q: "নেগেটিভ গ্রুপের রক্ত পাওয়া কঠিন কেন?",
    a: "বাংলাদেশে নেগেটিভ গ্রুপ (যেমন O-, B-, AB-) ধারণকারী মানুষের সংখ্যা তুলনামূলক কম, তাই এই গ্রুপগুলোর চাহিদা মেটানো কঠিন হয়। নেগেটিভ গ্রুপের ডোনারদের নিয়মিত রক্তদানে এগিয়ে আসা বিশেষভাবে জরুরি।",
  },
];

export default function BloodDonationPage() {
  const { lang } = useLanguage();

  // ---- local donors & requests ----
  const [donors, setDonors] = useState<Donor[]>([]);
  const [requests, setRequests] = useState<BloodRequestLocal[]>([]);
  const [, setLoaded] = useState(false);
  useEffect(() => {
    // Hydration-safe localStorage load (server render has no localStorage)
    /* eslint-disable react-hooks/set-state-in-effect */
    try {
      const d = localStorage.getItem(DONOR_KEY);
      if (d) setDonors(JSON.parse(d));
      const r = localStorage.getItem(REQUEST_KEY);
      if (r) setRequests(JSON.parse(r));
    } catch { /* ignore */ }
    setLoaded(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);
  const saveDonors = (list: Donor[]) => {
    setDonors(list);
    try { localStorage.setItem(DONOR_KEY, JSON.stringify(list)); } catch { /* ignore */ }
  };
  const saveRequests = (list: BloodRequestLocal[]) => {
    setRequests(list);
    try { localStorage.setItem(REQUEST_KEY, JSON.stringify(list)); } catch { /* ignore */ }
  };

  // ---- donor search ----
  const [donorGroup, setDonorGroup] = useState<string>("ALL");
  const [donorDistrict, setDonorDistrict] = useState<string>("ALL");
  const [donorQuery, setDonorQuery] = useState("");
  const filteredDonors = useMemo(() => donors.filter((d) => {
    if (donorGroup !== "ALL") {
      // Show donors who can actually donate to the needed group when a group is chosen as "needed"
      if (d.bloodGroup !== donorGroup && !CAN_DONATE_TO[d.bloodGroup].includes(donorGroup as BloodGroup)) return false;
    }
    if (donorDistrict !== "ALL" && d.district !== donorDistrict) return false;
    const q = donorQuery.trim().toLowerCase();
    if (q && !`${d.name} ${d.area} ${d.district}`.toLowerCase().includes(q)) return false;
    return true;
  }), [donors, donorGroup, donorDistrict, donorQuery]);

  // ---- donor registration form ----
  const [dName, setDName] = useState("");
  const [dGroup, setDGroup] = useState<BloodGroup>("O+");
  const [dDistrict, setDDistrict] = useState(DISTRICTS[0] ?? "ঢাকা");
  const [dArea, setDArea] = useState("");
  const [dPhone, setDPhone] = useState("");
  const [dLast, setDLast] = useState("");
  const [dAvailable, setDAvailable] = useState(true);
  const [donorMsg, setDonorMsg] = useState("");
  const handleRegisterDonor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dName.trim() || !dPhone.trim()) return;
    const donor: Donor = {
      id: `donor-${Date.now()}`, name: dName.trim(), bloodGroup: dGroup, district: dDistrict,
      area: dArea.trim(), phone: dPhone.trim(), lastDonationDate: dLast, available: dAvailable, createdAt: Date.now(),
    };
    saveDonors([donor, ...donors]);
    setDonorMsg("ধন্যবাদ! আপনি ডোনার হিসেবে এই ডিভাইসে রেজিস্টার হয়েছেন।");
    setDName(""); setDArea(""); setDPhone(""); setDLast(""); setDAvailable(true);
  };

  // ---- emergency request form ----
  const [rPatient, setRPatient] = useState("");
  const [rGroup, setRGroup] = useState<BloodGroup>("A+");
  const [rBags, setRBags] = useState(1);
  const [rHospital, setRHospital] = useState("");
  const [rDistrict, setRDistrict] = useState(DISTRICTS[0] ?? "ঢাকা");
  const [rReason, setRReason] = useState("");
  const [rPhone, setRPhone] = useState("");
  const [rNeededBy, setRNeededBy] = useState("");
  const [requestMsg, setRequestMsg] = useState("");
  const handlePostRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rHospital.trim() || !rPhone.trim()) return;
    const req: BloodRequestLocal = {
      id: `req-${Date.now()}`, patientName: rPatient.trim(), bloodGroup: rGroup, bagsNeeded: rBags,
      hospital: rHospital.trim(), district: rDistrict, reason: rReason.trim(), phone: rPhone.trim(),
      neededBy: rNeededBy.trim(), createdAt: Date.now(),
    };
    saveRequests([req, ...requests]);
    setRequestMsg("আপনার আবেদনটি এই ডিভাইসে পোস্ট হয়েছে। জরুরি প্রয়োজনে ব্লাড ব্যাংকগুলোতেও সরাসরি ফোন করুন।");
    setRPatient(""); setRHospital(""); setRReason(""); setRPhone(""); setRNeededBy(""); setRBags(1);
  };

  // ---- compatibility explorer ----
  const [compatGroup, setCompatGroup] = useState<BloodGroup>("O-");

  // ---- eligibility checker ----
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [lastDate, setLastDate] = useState("");
  const [neverDonated, setNeverDonated] = useState(false);
  const eligibility = useMemo(() => {
    if (!age && !weight && !lastDate && !neverDonated) return null;
    const reasons: string[] = [];
    const ageN = Number(age); const weightN = Number(weight);
    if (!age || ageN < 18 || ageN > 65) reasons.push("বয়স ১৮–৬৫ বছরের মধ্যে হতে হবে (সাধারণ নির্দেশনা)।");
    if (!weight || weightN < 50) reasons.push("ওজন কমপক্ষে ৫০ কেজি হতে হবে (সাধারণ নির্দেশনা)।");
    let nextDate: Date | null = null;
    if (!neverDonated && lastDate) {
      const res = donorEligibility(lastDate);
      nextDate = res.nextDate;
      if (!res.eligible) reasons.push(`শেষ রক্তদানের ৩ মাস পূর্ণ হয়নি — আবার দিতে পারবেন ${nextDate ? fmtBn(nextDate) : ""} থেকে।`);
    }
    return { eligible: reasons.length === 0, reasons, nextDate };
  }, [age, weight, lastDate, neverDonated]);

  // ---- blood bank directory ----
  const [bankSearch, setBankSearch] = useState("");
  const [bankGroup, setBankGroup] = useState<string>("ALL");
  const filteredBanks = EMERGENCY_BLOOD_BANKS.filter((b) => {
    const matchesGroup = bankGroup === "ALL" || b.availableGroups.includes(bankGroup);
    const q = bankSearch.trim().toLowerCase();
    const matchesSearch = !q || b.nameBn.toLowerCase().includes(q) || b.areaBn.toLowerCase().includes(q) || b.addressBn.toLowerCase().includes(q);
    return matchesGroup && matchesSearch;
  });

  const availableDonorCount = donors.filter((d) => d.available && donorEligibility(d.lastDonationDate).eligible).length;

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 font-sans dark:bg-zinc-950">
      {/* ================= HERO ================= */}
      <div className="px-3 pt-6 sm:px-6 sm:pt-10 lg:px-8">
        <section className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white shadow-[0_18px_50px_-20px_rgba(0,0,0,0.18)] ring-1 ring-zinc-950/[0.02] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -top-40 right-[-6rem] h-[26rem] w-[26rem] rounded-full bg-red-500/[0.07] blur-3xl dark:bg-red-500/[0.09]" />
            <div className="absolute -bottom-48 left-[-4rem] h-[22rem] w-[22rem] rounded-full bg-rose-400/[0.06] blur-3xl dark:bg-rose-500/[0.07]" />
          </div>
          <div className="relative px-6 py-10 sm:px-10 sm:py-14">
          <Link href="/" className="group inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 transition-all duration-300 hover:text-red-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/25 dark:text-zinc-400 dark:hover:text-red-300">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
            <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
          </Link>
          <div className="mt-6 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <Image
                  src="/jibonrekha-icon.svg"
                  alt="জীবনরেখা • JibonRekha লোগো"
                  width={1024}
                  height={1024}
                  preload
                  className="h-14 w-14 shrink-0"
                />
                <div>
                  <p className="text-xl font-black leading-tight tracking-tight text-zinc-900 dark:text-white sm:text-2xl">
                    জীবনরেখা <span className="text-red-500">•</span>{" "}
                    <span className="text-red-600 dark:text-red-400">JibonRekha</span>
                  </p>
                  <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
                    <AnimatedBrandLink />-এর ব্লাড ডোনেশন সাব-ব্র্যান্ড
                  </p>
                </div>
                <span className="ml-auto inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[11px] font-black text-red-700 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
                  </span>
                  ডোনার খুঁজুন ও রক্তের অনুরোধ
                </span>
              </div>
              <h1 className="mt-6 text-4xl font-black leading-[1.1] tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl lg:text-[3.4rem]">
                রক্তদাতা খুঁজুন, রক্ত দিন,{" "}
                <span className="bg-gradient-to-r from-red-600 to-rose-500 bg-clip-text text-transparent">জীবন বাঁচান</span>
              </h1>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                ব্লাড গ্রুপ ও জেলা দিয়ে ডোনার খুঁজুন, নিজে ডোনার হিসেবে রেজিস্টার করুন, জরুরি রক্তের আবেদন পোস্ট করুন —
                সঙ্গে সামঞ্জস্য চার্ট, যোগ্যতা যাচাই আর যাচাইকৃত ব্লাড ব্যাংকের হটলাইন।
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#donor-search" className={primaryBtnCls}>ডোনার খুঁজুন <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" /></a>
                <a href="#donor-register" className={secondaryBtnCls}>ডোনার হোন</a>
                <a href="#emergency-request" className={secondaryBtnCls}>জরুরি আবেদন</a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:w-[440px]">
              {[
                { icon: Droplets, n: "৮", l: "ব্লাড গ্রুপ" },
                { icon: MapPin, n: `${DISTRICTS.length}`, l: "জেলায় সার্চ" },
                { icon: HeartPulse, n: `${EMERGENCY_BLOOD_BANKS.length}`, l: "ব্লাড ব্যাংক" },
                { icon: Users, n: `${availableDonorCount}`, l: "ডোনার (এই ডিভাইসে)" },
              ].map((s) => (
                <div key={s.l} className="group rounded-3xl border border-zinc-200/80 bg-zinc-50/70 p-4 shadow-sm ring-1 ring-zinc-950/[0.02] transition-all duration-300 hover:-translate-y-0.5 hover:border-red-200 hover:bg-white hover:shadow-md dark:border-zinc-800 dark:bg-zinc-800/50 dark:hover:border-red-900/60 dark:hover:bg-zinc-800 sm:p-5">
                  <s.icon className="h-4 w-4 text-red-500/80 transition-colors group-hover:text-red-600" />
                  <div className="mt-2.5 text-[1.7rem] font-black leading-none tracking-tight text-zinc-900 dark:text-zinc-50">{s.n}</div>
                  <div className="mt-1.5 text-[11px] font-bold leading-snug text-zinc-500 dark:text-zinc-400">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3.5 rounded-3xl border border-amber-200/80 bg-amber-50/80 p-5 text-[13px] leading-relaxed text-amber-900 shadow-sm dark:border-amber-900/40 dark:bg-amber-950/25 dark:text-amber-200">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 ring-1 ring-inset ring-amber-200 dark:bg-amber-900/40 dark:text-amber-300 dark:ring-amber-800">
              <AlertTriangle className="h-4.5 w-4.5" />
            </span>
            <p>
              <strong>দুর্লভ নেগেটিভ গ্রুপ:</strong> O-, A-, B- ও AB- গ্রুপের ডোনার সংখ্যায় কম — এই গ্রুপের হলে নিয়মিত রক্তদানে এগিয়ে আসুন।
              জরুরি মুহূর্তে এই পেজের ব্লাড ব্যাংক হটলাইনগুলোতে সরাসরি ফোন করাই সবচেয়ে দ্রুত উপায়। ডোনার তালিকা ও আবেদন
              <strong> শুধু আপনার এই ডিভাইসেই</strong> সংরক্ষিত থাকে (কোনো সার্ভারে পাঠানো হয় না)।
            </p>
          </div>
          </div>
        </section>
      </div>

      <main className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        {/* ================= DONOR SEARCH ================= */}
        <section id="donor-search" className={sectionCls}>
          <SectionHeader icon={Users} eyebrow="Donor Search" title="রক্তদাতা খুঁজুন" desc="প্রয়োজনীয় গ্রুপ বেছে নিলে যারা সেই গ্রুপে রক্ত দিতে পারবেন (সামঞ্জস্য অনুযায়ী), তাদের দেখানো হবে।" />
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div>
              <label className={labelCls}>প্রয়োজনীয় ব্লাড গ্রুপ</label>
              <select value={donorGroup} onChange={(e) => setDonorGroup(e.target.value)} className={inputCls}>
                <option value="ALL">সব গ্রুপ</option>
                {BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls}>জেলা</label>
              <select value={donorDistrict} onChange={(e) => setDonorDistrict(e.target.value)} className={inputCls}>
                <option value="ALL">সব জেলা</option>
                {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls}>নাম / এলাকা দিয়ে খুঁজুন</label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-zinc-400" />
                <input value={donorQuery} onChange={(e) => setDonorQuery(e.target.value)} placeholder="উদা: মিরপুর" className={`${inputCls} pl-9`} />
              </div>
            </div>
          </div>

          {filteredDonors.length === 0 ? (
            <div className="mt-6 rounded-3xl border border-dashed border-zinc-300/90 bg-zinc-50/70 p-10 text-center dark:border-zinc-700 dark:bg-zinc-800/40">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-600/[0.08] text-red-500 ring-1 ring-inset ring-red-600/10"><HeartHandshake className="h-7 w-7" /></span>
              <p className="mt-2 text-sm font-black text-zinc-800 dark:text-zinc-100">এই ডিভাইসে এখনো কোনো মিলে-যাওয়া ডোনার নেই</p>
              <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-zinc-500">
                ডোনার তালিকা এই ডিভাইসে রেজিস্টার করা ডোনারদের নিয়েই তৈরি হয়। আপনি বা আপনার পরিচিত কেউ রক্ত দিতে চাইলে নিচে রেজিস্টার করুন —
                আর জরুরি প্রয়োজনে নিচের ব্লাড ব্যাংকগুলোতে সরাসরি ফোন করুন।
              </p>
            </div>
          ) : (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDonors.map((d) => {
                const el = donorEligibility(d.lastDonationDate);
                const canDonate = d.available && el.eligible;
                return (
                  <div key={d.id} className="group flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white p-5 shadow-sm ring-1 ring-zinc-950/[0.02] transition-all duration-300 hover:-translate-y-0.5 hover:border-red-200 hover:shadow-lg hover:shadow-red-600/[0.06] dark:border-zinc-800 dark:bg-zinc-800/40 dark:hover:border-red-900/60">
                    <div>
                      <div className="flex items-start justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-red-700 font-mono text-base font-black text-white shadow-md shadow-red-600/25 ring-1 ring-white/25 ring-inset">{d.bloodGroup}</span>
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-black ring-1 ring-inset ${canDonate ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-300" : "bg-zinc-100 text-zinc-500 ring-zinc-500/10 dark:bg-zinc-800 dark:text-zinc-400"}`}>
                          {canDonate ? "এখন দিতে পারবেন" : el.nextDate ? `${fmtBn(el.nextDate)} থেকে পারবেন` : "এখন উপলব্ধ নন"}
                        </span>
                      </div>
                      <h3 className="mt-3 text-sm font-black text-zinc-900 dark:text-zinc-100">{d.name}</h3>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-zinc-500"><MapPin className="h-3.5 w-3.5" />{[d.area, d.district].filter(Boolean).join(", ")}</p>
                      {RARE_GROUPS.includes(d.bloodGroup) && <p className="mt-1 text-[11px] font-bold text-red-600">দুর্লভ নেগেটিভ গ্রুপের ডোনার</p>}
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <a href={`tel:${d.phone}`} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-600 px-3 py-2.5 text-xs font-black text-white shadow-md shadow-red-600/20 transition-all duration-300 hover:bg-red-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/30"><PhoneCall className="h-3.5 w-3.5" /> কল করুন</a>
                      <button onClick={() => saveDonors(donors.filter((x) => x.id !== d.id))} title="এই ডিভাইস থেকে সরান" className="rounded-xl border border-zinc-200 p-2.5 text-zinc-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/25 dark:border-zinc-700 dark:hover:bg-red-950/30"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* ================= DONOR REGISTRATION ================= */}
        <section id="donor-register" className={sectionCls}>
          <SectionHeader icon={HeartHandshake} eyebrow="Become a Donor" title="ডোনার হিসেবে রেজিস্টার করুন" />
          <p className="mt-3 flex items-start gap-1.5 rounded-2xl bg-zinc-50 px-4 py-3 text-xs leading-relaxed text-zinc-500 ring-1 ring-inset ring-zinc-950/[0.03] dark:bg-zinc-800/50 dark:text-zinc-400"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-500" /> তথ্য শুধু এই ডিভাইসের ব্রাউজারেই থাকে — সার্ভারে পাঠানো হয় না।</p>
          <form onSubmit={handleRegisterDonor} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div><label className={labelCls}>আপনার নাম *</label><input required value={dName} onChange={(e) => setDName(e.target.value)} placeholder="উদা: মোঃ আরিফ হোসেন" className={inputCls} /></div>
            <div><label className={labelCls}>ব্লাড গ্রুপ *</label><select value={dGroup} onChange={(e) => setDGroup(e.target.value as BloodGroup)} className={inputCls}>{BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}</select></div>
            <div><label className={labelCls}>জেলা *</label><select value={dDistrict} onChange={(e) => setDDistrict(e.target.value)} className={inputCls}>{DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}</select></div>
            <div><label className={labelCls}>এলাকা / উপজেলা</label><input value={dArea} onChange={(e) => setDArea(e.target.value)} placeholder="উদা: মিরপুর ১০" className={inputCls} /></div>
            <div><label className={labelCls}>মোবাইল নম্বর *</label><input required type="tel" value={dPhone} onChange={(e) => setDPhone(e.target.value)} placeholder="01xxxxxxxxx" className={inputCls} /></div>
            <div><label className={labelCls}>শেষ রক্তদানের তারিখ (না দিয়ে থাকলে খালি রাখুন)</label><input type="date" value={dLast} onChange={(e) => setDLast(e.target.value)} className={inputCls} /></div>
            <div className="flex items-center justify-between gap-4 rounded-2xl bg-zinc-50 px-4 py-3.5 ring-1 ring-inset ring-zinc-950/[0.03] dark:bg-zinc-800/50 sm:col-span-2 lg:col-span-3">
              <span className="text-sm font-bold text-zinc-700 dark:text-zinc-200">আমি এখন রক্ত দিতে উপলব্ধ আছি</span>
              <button type="button" role="switch" aria-checked={dAvailable} aria-label="রক্ত দিতে উপলব্ধ আছি" onClick={() => setDAvailable(!dAvailable)} className={`relative h-7 w-12 shrink-0 rounded-full shadow-inner transition-colors duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/30 ${dAvailable ? "bg-red-600" : "bg-zinc-300 dark:bg-zinc-600"}`}>
                <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all duration-300 ${dAvailable ? "left-[1.375rem]" : "left-0.5"}`} />
              </button>
            </div>
            <div className="sm:col-span-2 lg:col-span-3">
              <button type="submit" className={primaryBtnCls}>রেজিস্টার করুন</button>
              {donorMsg && <p className="mt-3 flex items-center gap-1.5 text-sm font-bold text-emerald-600"><CheckCircle2 className="h-4 w-4" />{donorMsg}</p>}
            </div>
          </form>
        </section>

        {/* ================= EMERGENCY REQUEST ================= */}
        <section id="emergency-request" className={`${sectionCls} border-red-200/90 ring-red-600/[0.04] dark:border-red-900/40`}>
          <SectionHeader icon={Clock3} eyebrow="Emergency" title="জরুরি রক্তের আবেদন" desc="ফর্মে আবেদন পোস্ট করুন — এটি এই ডিভাইসের বোর্ডে সঙ্গে সঙ্গে দেখা যাবে।" />
          <div className="mt-7 grid gap-8 lg:grid-cols-2">
            <form onSubmit={handlePostRequest} className="grid gap-4 sm:grid-cols-2">
              <div><label className={labelCls}>রোগীর নাম</label><input value={rPatient} onChange={(e) => setRPatient(e.target.value)} placeholder="উদা: তাসলিমা আক্তার" className={inputCls} /></div>
              <div><label className={labelCls}>ব্লাড গ্রুপ *</label><select value={rGroup} onChange={(e) => setRGroup(e.target.value as BloodGroup)} className={inputCls}>{BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}</select></div>
              <div><label className={labelCls}>কত ব্যাগ *</label><input type="number" min={1} max={10} value={rBags} onChange={(e) => setRBags(Number(e.target.value))} className={inputCls} /></div>
              <div><label className={labelCls}>কখন লাগবে</label><input value={rNeededBy} onChange={(e) => setRNeededBy(e.target.value)} placeholder="উদা: আজ বিকাল ৪টার মধ্যে" className={inputCls} /></div>
              <div className="sm:col-span-2"><label className={labelCls}>হাসপাতালের নাম ও ঠিকানা *</label><input required value={rHospital} onChange={(e) => setRHospital(e.target.value)} placeholder="উদা: ঢাকা মেডিকেল কলেজ হাসপাতাল" className={inputCls} /></div>
              <div><label className={labelCls}>জেলা *</label><select value={rDistrict} onChange={(e) => setRDistrict(e.target.value)} className={inputCls}>{DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}</select></div>
              <div><label className={labelCls}>যোগাযোগের মোবাইল *</label><input required type="tel" value={rPhone} onChange={(e) => setRPhone(e.target.value)} placeholder="01xxxxxxxxx" className={inputCls} /></div>
              <div className="sm:col-span-2"><label className={labelCls}>কারণ / সমস্যা</label><input value={rReason} onChange={(e) => setRReason(e.target.value)} placeholder="উদা: অপারেশন / ডেঙ্গু / দুর্ঘটনা" className={inputCls} /></div>
              <div className="sm:col-span-2">
                <button type="submit" className={primaryBtnCls}>আবেদন পোস্ট করুন</button>
                {requestMsg && <p className="mt-3 flex items-center gap-1.5 text-sm font-bold text-emerald-600"><CheckCircle2 className="h-4 w-4" />{requestMsg}</p>}
              </div>
            </form>

            <div className="space-y-3">
              <h3 className="text-sm font-black text-zinc-800 dark:text-zinc-100">এই ডিভাইসে পোস্ট করা আবেদন ({requests.length})</h3>
              {requests.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center text-xs leading-relaxed text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800/50">
                  এখনো কোনো আবেদন পোস্ট করা হয়নি। বাম পাশের ফর্মে আবেদন করলে তা এখানে দেখা যাবে এবং এই ডিভাইসেই সংরক্ষিত থাকবে।
                </div>
              ) : requests.map((r) => (
                <div key={r.id} className="rounded-3xl border border-red-200/80 bg-gradient-to-b from-red-50/80 to-white p-5 shadow-sm ring-1 ring-red-600/[0.03] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-red-600/[0.07] dark:border-red-900/40 dark:from-red-950/25 dark:to-zinc-900">
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-red-700 font-mono text-base font-black text-white shadow-md shadow-red-600/25 ring-1 ring-white/25 ring-inset">{r.bloodGroup}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 text-[10px] font-black text-white shadow-md shadow-red-600/25"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />{r.bagsNeeded} ব্যাগ প্রয়োজন</span>
                  </div>
                  <p className="mt-2 text-sm font-black text-zinc-900 dark:text-zinc-100">{r.patientName || "রোগী"}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-zinc-600 dark:text-zinc-300"><MapPin className="h-3.5 w-3.5" />{r.hospital} — {r.district}</p>
                  {r.reason && <p className="mt-1 text-xs text-zinc-500">কারণ: {r.reason}</p>}
                  <div className="mt-3 flex items-center justify-between border-t border-red-200/60 pt-3 dark:border-zinc-800">
                    <span className="text-[11px] font-bold text-red-700 dark:text-red-300">{r.neededBy || "যত দ্রুত সম্ভব"}</span>
                    <span className="flex items-center gap-2">
                      <a href={`tel:${r.phone}`} className="inline-flex items-center gap-1 rounded-xl bg-red-600 px-3 py-2 text-xs font-black text-white shadow-md shadow-red-600/20 transition-all duration-300 hover:bg-red-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/30"><PhoneCall className="h-3 w-3" /> কল দিন</a>
                      <button onClick={() => saveRequests(requests.filter((x) => x.id !== r.id))} title="সরান" className="rounded-xl border border-zinc-200 bg-white p-1.5 text-zinc-400 hover:text-red-600 dark:bg-zinc-900"><Trash2 className="h-4 w-4" /></button>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= COMPATIBILITY ================= */}
        <section className={sectionCls}>
          <SectionHeader icon={Droplets} eyebrow="Compatibility" title="ব্লাড গ্রুপ সামঞ্জস্য চার্ট" desc="একটি গ্রুপ বেছে নিন — কাদের দিতে পারবেন ও কাদের কাছ থেকে নিতে পারবেন দেখুন। O- সার্বজনীন দাতা, AB+ সার্বজনীন গ্রহীতা।" />
          <div className="mt-6 flex flex-wrap gap-2.5">
            {BLOOD_GROUPS.map((g) => (
              <button key={g} onClick={() => setCompatGroup(g)} className={`rounded-2xl border px-4 py-2.5 font-mono text-base font-black transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/30 ${compatGroup === g ? "scale-[1.04] border-red-600 bg-gradient-to-b from-red-500 to-red-600 text-white shadow-lg shadow-red-600/30 ring-1 ring-white/25 ring-inset" : "border-zinc-200 bg-white text-zinc-600 shadow-sm hover:-translate-y-0.5 hover:border-red-300 hover:text-red-600 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:border-red-800"}`}>{g}</button>
            ))}
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-red-50/80 p-5 ring-1 ring-inset ring-red-600/[0.06] dark:bg-red-950/20">
              <p className="text-xs font-black text-red-700 dark:text-red-300">{compatGroup} দিতে পারবে যাদের</p>
              <div className="mt-2 flex flex-wrap gap-1.5">{CAN_DONATE_TO[compatGroup].map((g) => <span key={g} className="rounded-lg bg-white px-2.5 py-1 font-mono text-sm font-black text-red-600 ring-1 ring-red-200 dark:bg-zinc-900">{g}</span>)}</div>
            </div>
            <div className="rounded-3xl bg-zinc-50 p-5 ring-1 ring-inset ring-zinc-950/[0.04] dark:bg-zinc-800/60">
              <p className="text-xs font-black text-zinc-700 dark:text-zinc-200">{compatGroup} নিতে পারবে যাদের কাছ থেকে</p>
              <div className="mt-2 flex flex-wrap gap-1.5">{CAN_RECEIVE_FROM[compatGroup].map((g) => <span key={g} className="rounded-lg bg-white px-2.5 py-1 font-mono text-sm font-black text-zinc-800 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-100">{g}</span>)}</div>
            </div>
          </div>
          <div className="mt-6 overflow-x-auto rounded-3xl ring-1 ring-zinc-200/90 dark:ring-zinc-800">
            <table className="w-full min-w-[560px] border-collapse overflow-hidden text-center text-xs">
              <thead>
                <tr>
                  <th className="border border-zinc-200/80 bg-zinc-100/80 p-3 font-black tracking-wide dark:border-zinc-700 dark:bg-zinc-800">দাতা \ গ্রহীতা</th>
                  {BLOOD_GROUPS.map((g) => <th key={g} className={`border border-zinc-200/80 p-3 font-mono font-black transition-colors dark:border-zinc-700 ${g === compatGroup ? "bg-red-600 text-white" : "bg-zinc-50 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"}`}>{g}</th>)}
                </tr>
              </thead>
              <tbody>
                {BLOOD_GROUPS.map((donor) => (
                  <tr key={donor}>
                    <th className={`border border-zinc-200/80 p-3 font-mono font-black transition-colors dark:border-zinc-700 ${donor === compatGroup ? "bg-red-600 text-white" : "bg-zinc-50 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"}`}>{donor}</th>
                    {BLOOD_GROUPS.map((recipient) => {
                      const ok = CAN_DONATE_TO[donor].includes(recipient);
                      const highlight = donor === compatGroup || recipient === compatGroup;
                      return <td key={recipient} className={`border border-zinc-200/70 p-3 transition-colors dark:border-zinc-700/70 ${ok ? (highlight ? "bg-red-100 font-black text-red-700 dark:bg-red-950/60 dark:text-red-300" : "bg-red-50/60 text-red-500 dark:bg-red-950/20") : "text-zinc-300 dark:text-zinc-700"}`}>{ok ? "✓" : "—"}</td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ================= ELIGIBILITY + TIPS ================= */}
        <div className="grid gap-6 lg:grid-cols-2">
          <section className={sectionCls}>
            <SectionHeader icon={CalendarCheck2} eyebrow="Eligibility" title="আপনি কি রক্ত দিতে পারবেন?" desc="সাধারণ নির্দেশনা অনুযায়ী যাচাই — চূড়ান্ত সিদ্ধান্ত ব্লাড ব্যাংকের স্ক্রিনিংয়ে হয়।" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div><label className={labelCls}>বয়স (বছর)</label><input type="number" min={1} max={120} value={age} onChange={(e) => setAge(e.target.value)} placeholder="উদা: ২৫" className={inputCls} /></div>
              <div><label className={labelCls}>ওজন (কেজি)</label><input type="number" min={1} max={300} value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="উদা: ৬০" className={inputCls} /></div>
              <div className="sm:col-span-2">
                <label className={labelCls}>শেষ রক্তদানের তারিখ</label>
                <input type="date" disabled={neverDonated} value={lastDate} onChange={(e) => setLastDate(e.target.value)} className={`${inputCls} disabled:opacity-50`} />
                <label className="mt-2 flex items-center gap-2 text-sm font-bold text-zinc-700 dark:text-zinc-200">
                  <input type="checkbox" checked={neverDonated} onChange={(e) => setNeverDonated(e.target.checked)} className="h-4 w-4 accent-red-600" /> আমি আগে কখনো রক্ত দিইনি
                </label>
              </div>
            </div>
            {eligibility && (
              <div className={`mt-5 rounded-3xl p-5 text-sm shadow-sm ring-1 ring-inset ${eligibility.eligible ? "bg-emerald-50 text-emerald-900 ring-emerald-600/15 dark:bg-emerald-950/30 dark:text-emerald-200" : "bg-red-50 text-red-900 ring-red-600/15 dark:bg-red-950/30 dark:text-red-200"}`}>
                <p className="flex items-center gap-2 font-black">{eligibility.eligible ? <><CheckCircle2 className="h-5 w-5" /> সাধারণ নির্দেশনা অনুযায়ী আপনি এখন রক্ত দিতে পারবেন।</> : <><AlertTriangle className="h-5 w-5" /> এখনই রক্ত দেওয়া যাচ্ছে না:</>}</p>
                {!eligibility.eligible && <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed">{eligibility.reasons.map((r) => <li key={r}>{r}</li>)}</ul>}
                {eligibility.eligible && eligibility.nextDate && <p className="mt-1 text-xs">শেষ দানের ৩ মাস পূর্ণ হয়েছে ({fmtBn(eligibility.nextDate)} থেকে যোগ্য)।</p>}
              </div>
            )}
          </section>

          <section className={sectionCls}>
            <SectionHeader icon={ShieldCheck} eyebrow="Donor Care" title="রক্তদানের আগে ও পরে" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                { t: "আগের রাতে", d: "পর্যাপ্ত ঘুমান (অন্তত ৬–৮ ঘণ্টা) ও স্বাভাবিক খাবার খান।" },
                { t: "দেওয়ার আগে", d: "ভালো করে পানি পান করুন, খালি পেটে রক্ত দেবেন না, পরিচয়পত্র সঙ্গে রাখুন।" },
                { t: "দেওয়ার পরে", d: "১০–১৫ মিনিট বিশ্রাম নিন, বেশি করে তরল খাবার ও পানি পান করুন।" },
                { t: "সেদিন যা এড়াবেন", d: "ভারী ব্যায়াম, ধূমপান ও অ্যালকোহল এড়িয়ে চলুন; ব্যান্ডেজ কয়েক ঘণ্টা রাখুন।" },
              ].map((tip) => (
                <div key={tip.t} className="rounded-3xl bg-zinc-50 p-5 ring-1 ring-inset ring-zinc-950/[0.03] transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-50/60 hover:shadow-md dark:bg-zinc-800/60 dark:hover:bg-red-950/20">
                  <p className="text-sm font-black text-zinc-900 dark:text-zinc-100">{tip.t}</p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">{tip.d}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[11px] leading-relaxed text-zinc-400">দ্রষ্টব্য: এগুলো সাধারণ তথ্য, চিকিৎসা পরামর্শ নয়। অসুস্থ বোধ করলে বা ওষুধ সেবনরত থাকলে রক্ত দেওয়ার আগে ব্লাড ব্যাংককে জানান।</p>
          </section>
        </div>

        {/* ================= BLOOD BANKS ================= */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className={eyebrowCls}>Blood Banks</p>
              <h2 className="mt-1 text-xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">যাচাইকৃত ব্লাড ব্যাংক ও স্বেচ্ছাসেবী সংগঠন ({filteredBanks.length})</h2>
              <p className="mt-1.5 text-[13px] text-zinc-500 dark:text-zinc-400">কোয়ান্টাম, রেড ক্রিসেন্ট, সন্ধানী, বাঁধনসহ — সরাসরি কল করুন।</p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-3 h-4 w-4 text-zinc-400" />
              <input value={bankSearch} onChange={(e) => setBankSearch(e.target.value)} placeholder="ব্লাড ব্যাংক বা এলাকা খুঁজুন..." className={`${inputCls} pl-9`} />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {["ALL", ...BLOOD_GROUPS].map((g) => (
              <button key={g} onClick={() => setBankGroup(g)} className={`rounded-full border px-4 py-2 text-xs font-black transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/25 ${bankGroup === g ? "border-red-600 bg-red-600 text-white shadow-md shadow-red-600/25" : "border-zinc-200 bg-white text-zinc-600 shadow-sm hover:-translate-y-0.5 hover:border-red-200 hover:text-red-700 hover:shadow dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-red-300"}`}>{g === "ALL" ? "সব গ্রুপ" : g}</button>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {filteredBanks.map((bank) => (
              <div key={bank.id} className="flex flex-col justify-between space-y-4 rounded-[1.75rem] border border-zinc-200/80 bg-white p-6 shadow-[0_10px_40px_-16px_rgba(0,0,0,0.12)] ring-1 ring-zinc-950/[0.02] transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_20px_48px_-16px_rgba(220,38,38,0.18)] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40 dark:hover:border-red-900/60 sm:p-7">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-black text-red-700 dark:bg-red-950/40 dark:text-red-300">{bank.areaBn}</span>
                    <span className="text-[11px] font-bold text-zinc-500">{bank.hours}</span>
                  </div>
                  <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100">{bank.nameBn}</h3>
                  <p className="flex items-start gap-1.5 text-xs text-zinc-600 dark:text-zinc-400"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" /><span>{bank.addressBn}</span></p>
                  <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{bank.notesBn}</p>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-zinc-100 pt-3 dark:border-zinc-800">
                  <div>
                    <span className="block text-[10px] font-bold text-zinc-400">জরুরি মোবাইল / হটলাইন</span>
                    <span className="font-mono text-sm font-black text-zinc-900 dark:text-white">{bank.mobile}</span>
                  </div>
                  <a href={`tel:${bank.mobile}`} className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-2.5 text-xs font-black text-white shadow-md shadow-red-600/25 transition-all duration-300 hover:bg-red-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/30"><PhoneCall className="h-3.5 w-3.5" /> সরাসরি কল দিন</a>
                </div>
              </div>
            ))}
          </div>
          {filteredBanks.length === 0 && <p className="rounded-2xl bg-white p-6 text-center text-sm font-bold text-zinc-500 dark:bg-zinc-900">কোনো ব্লাড ব্যাংক মেলেনি — ফিল্টার বদলে আবার চেষ্টা করুন।</p>}
        </section>

        {/* ================= FAQ ================= */}
        <section className={sectionCls}>
          <SectionHeader icon={Info} eyebrow="FAQ" title="সাধারণ জিজ্ঞাসা" />
          <div className="mt-5 divide-y divide-zinc-100 dark:divide-zinc-800">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="cursor-pointer list-none rounded-lg text-sm font-black text-zinc-800 transition-colors hover:text-red-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/25 marker:hidden dark:text-zinc-100 dark:hover:text-red-300">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-4 text-xs text-zinc-400">আরও জরুরি সহায়তা: <Link href="/emergency-helpline" className="font-bold text-red-600 hover:underline">জরুরি হেল্পলাইন</Link> · <Link href="/health_info" className="font-bold text-red-600 hover:underline">হাসপাতাল ডিরেক্টরি</Link> · <Link href="/health_info" className="font-bold text-red-600 hover:underline">অ্যাম্বুলেন্স</Link></p>
        </section>
      </main>
    </div>
  );
}
