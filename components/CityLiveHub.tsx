// components/CityLiveHub.tsx - Real-time City Pulse, 24/7 Essentials & Emergency Lifeline
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import {
  Moon,
  Car,
  Siren,
  MessageSquarePlus,
  PhoneCall,
  Clock,
  Navigation,
  Send,
  ThumbsUp,
  MapPin,
  Phone,
  ArrowRight,
  ShieldAlert,
  Flame,
  Hospital,
  ChevronRight,
  AlertTriangle,
  Search,
  ExternalLink,
  Shield,
  LifeBuoy,
  HeartPulse,
  Radio,
  Sparkles,
  Droplets,
  CheckCircle2,
  Coins,
  ShoppingCart,
  Calculator,
  Calendar,
  DollarSign,
  Fuel,
  Scale,
  TrendingUp,
  Zap,
} from "lucide-react";
import {
  BdLiveInfoPayload,
  CurrencyRate,
  FuelAndCommodityPrice,
  PublicHoliday,
  BANGLADESH_PUBLIC_HOLIDAYS_FALLBACK,
} from "@/lib/bdFreeApis";

interface RouteTraffic {
  id: string;
  roadNameBn: string;
  roadNameEn: string;
  status: "clear" | "moderate" | "heavy";
  statusTextBn: string;
  statusTextEn: string;
  updatedMinsAgo: number;
  tipBn: string;
  tipEn: string;
}

interface CommunityNotice {
  id: string;
  author: string;
  area: string;
  banglaArea: string;
  message: string;
  category: "traffic" | "electricity" | "crowd" | "offer" | "holiday";
  timeAgo: string;
  upvotes: number;
}

interface EmergencyItem {
  number: string;
  titleBn: string;
  titleEn: string;
  badgeBn: string;
  category: "police" | "medical" | "govt" | "rights" | "disaster";
  descBn: string;
  hours: string;
}

export function CityLiveHub() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<
    "night" | "utilities" | "traffic" | "gas_water" | "forex" | "gold" | "kitchen" | "fuel" | "holidays" | "emergency" | "notices" | null
  >(null);

  // =========================================================================
  // BANGLADESH CIVIC APIS STATE (FOREX, GOLD, FUEL, KITCHEN, HOLIDAYS)
  // =========================================================================
  const [bdData, setBdData] = useState<BdLiveInfoPayload | null>(null);
  const [loadingBdData, setLoadingBdData] = useState(true);

  // Currency Converter State
  const [calcAmount, setCalcAmount] = useState<number>(100);
  const [calcCurrency, setCalcCurrency] = useState<string>("USD");
  const [includeIncentive, setIncludeIncentive] = useState<boolean>(true);

  // Gold Calculator State
  const [goldWeight, setGoldWeight] = useState<number>(1);
  const [goldUnit, setGoldUnit] = useState<"bhori" | "gram">("bhori");
  const [goldCarat, setGoldCarat] = useState<"22k" | "21k" | "18k" | "traditional" | "silver">("22k");

  // Holiday Tab & Search State
  const [holidayTab, setHolidayTab] = useState<"upcoming" | "all">("upcoming");
  const [holidaySearch, setHolidaySearch] = useState<string>("");

  const toBnDigit = (n: number | string) =>
    n.toString().replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[parseInt(d, 10)]);

  const formatHolidayDateBn = (dateStr: string) => {
    if (!dateStr) return "";
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const y = parseInt(parts[0], 10);
      const m = parseInt(parts[1], 10);
      const d = parseInt(parts[2], 10);
      const monthsBn = [
        "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
        "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
      ];
      return `${toBnDigit(d)} ${monthsBn[m - 1]} ${toBnDigit(y)}`;
    }
    return dateStr;
  };

  const getHolidayShortDateBn = (dateStr: string) => {
    if (!dateStr) return "";
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const m = parseInt(parts[1], 10);
      const d = parseInt(parts[2], 10);
      const monthsBn = [
        "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
        "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
      ];
      return `${toBnDigit(d)} ${monthsBn[m - 1]}`;
    }
    return dateStr;
  };

  // Live Holiday Engine with real date comparison
  const holidaysList: PublicHoliday[] = React.useMemo(() => {
    const rawList =
      bdData?.holidays && bdData.holidays.length > 0
        ? bdData.holidays
        : BANGLADESH_PUBLIC_HOLIDAYS_FALLBACK;

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const daysOfWeek = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];

    const enriched = rawList.map((h) => {
      const hDate = new Date(h.date + "T00:00:00");
      const diffMs = hDate.getTime() - today.getTime();
      const days = Math.round(diffMs / (1000 * 60 * 60 * 24));
      const dayOfWeekBn = daysOfWeek[hDate.getDay()];

      return {
        ...h,
        dayOfWeekBn: h.dayOfWeekBn || dayOfWeekBn,
        daysRemaining: days >= 0 ? days : undefined,
        isUpcoming: days >= 0,
      };
    });

    const upcoming = enriched
      .filter((h) => h.isUpcoming)
      .sort((a, b) => (a.daysRemaining ?? 0) - (b.daysRemaining ?? 0));
    const past = enriched
      .filter((h) => !h.isUpcoming)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return [...upcoming, ...past];
  }, [bdData]);

  const upcomingHolidays = React.useMemo(
    () => holidaysList.filter((h) => h.isUpcoming),
    [holidaysList]
  );

  const nextHoliday = upcomingHolidays[0] || null;

  const loadBdData = async () => {
    try {
      setLoadingBdData(true);
      const res = await fetch("/api/bd-apis?type=all");
      const json = await res.json();
      if (json.success && json.data) {
        setBdData(json.data);
      }
    } catch (err) {
      console.warn("Failed to fetch /api/bd-apis:", err);
    } finally {
      setLoadingBdData(false);
    }
  };

  useEffect(() => {
    loadBdData();
    const interval = setInterval(loadBdData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const selectedForex: CurrencyRate | undefined =
    bdData?.currencies.find((c) => c.currencyCode === calcCurrency) || bdData?.currencies[0];

  const baseCalculatedBdt = selectedForex ? Math.round(calcAmount * selectedForex.rateInBdt) : 0;
  const incentiveBdt = includeIncentive ? Math.round(baseCalculatedBdt * 0.025) : 0;
  const totalCalculatedBdt = baseCalculatedBdt + incentiveBdt;

  const GOLD_RATES = {
    "22k": { perBhori: 138270, perGram: 11854, nameBn: "২২ ক্যারেট হলমার্ক সোনা", badge: "সর্বোচ্চ মান" },
    "21k": { perBhori: 131980, perGram: 11315, nameBn: "২১ ক্যারেট সোনা", badge: "জনপ্রিয়" },
    "18k": { perBhori: 113130, perGram: 9700, nameBn: "১৮ ক্যারেট সোনা", badge: "বাজেট ফ্রেন্ডলি" },
    "traditional": { perBhori: 92820, perGram: 7957, nameBn: "সনাতন পদ্ধতির সোনা", badge: "ঐতিহ্যবাহী" },
    "silver": { perBhori: 2100, perGram: 180, nameBn: "২২ ক্যারেট ক্যাডমিয়াম রূপা", badge: "রূপা" },
  };

  const calculatedGoldPrice = Math.round(
    goldUnit === "bhori"
      ? goldWeight * GOLD_RATES[goldCarat].perBhori
      : goldWeight * GOLD_RATES[goldCarat].perGram
  );

  const KITCHEN_COMMODITIES = [
    {
      nameBn: "সয়াবিন তেল (বোতলজাত)",
      unitBn: "লিটার",
      tcbPrice: 100,
      marketPrice: 170,
      savings: 70,
      tag: "টিসিবি ট্রাক",
    },
    {
      nameBn: "মসুর ডাল (আমদানিকৃত)",
      unitBn: "কেজি",
      tcbPrice: 60,
      marketPrice: 130,
      savings: 70,
      tag: "টিসিবি ট্রাক",
    },
    {
      nameBn: "চিনি (প্যাকেটজাত)",
      unitBn: "কেজি",
      tcbPrice: 70,
      marketPrice: 135,
      savings: 65,
      tag: "টিসিবি ট্রাক",
    },
    {
      nameBn: "চাল (ওএমএস / নাজিরশাইল)",
      unitBn: "কেজি",
      tcbPrice: 30,
      marketPrice: 75,
      savings: 45,
      tag: "ওএমএস ডিলার",
    },
    {
      nameBn: "পেঁয়াজ (দেশি / ভারতীয়)",
      unitBn: "কেজি",
      tcbPrice: 50,
      marketPrice: 110,
      savings: 60,
      tag: "টিসিবি ট্রাক",
    },
    {
      nameBn: "আলু (গ্রীষ্মকালীন / ডায়মন্ড)",
      unitBn: "কেজি",
      tcbPrice: 30,
      marketPrice: 55,
      savings: 25,
      tag: "টিসিবির ট্রাক",
    },
    {
      nameBn: "ডিম (ফার্মের লাল ডিম)",
      unitBn: "ডজন",
      tcbPrice: 130,
      marketPrice: 165,
      savings: 35,
      tag: "ন্যায্যমূল্য",
    },
    {
      nameBn: "ব্রয়লার মুরগি",
      unitBn: "কেজি",
      tcbPrice: 170,
      marketPrice: 200,
      savings: 30,
      tag: "খুচরা বাজার",
    },
  ];

  // =========================================================================
  // 2. NIGHT OWL 24/7 ESSENTIALS
  // =========================================================================
  const [gasWaterFilter, setGasWaterFilter] = useState<"all" | "electricity" | "gas" | "water">("all");

  const GAS_AND_WATER_DATA = [
    {
      id: "desco-grid",
      category: "electricity",
      agencyBn: "ডেসকো (DESCO) বিদ্যুৎ গ্রিড",
      agencyEn: "Dhaka Electric Supply Company",
      serviceType: "বিদ্যুৎ সরবরাহ (মিরপুর, উত্তরা, গুলশান)",
      statusBn: "🟢 স্বাভাবিক গ্রিড সঞ্চালন",
      statusBadge: "স্বাভাবিক",
      badgeColor: "border-emerald-200 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300",
      hotline: "16120",
      hotlineLabel: "ডেসকো অভিযোগ ও কন্ট্রোল রুম",
      noticeBn: "মিরপুর, উত্তরা, বনানী, গুলশান ও বারিধারা ফিডারে কোনো জরুরি লোডশেডিং শিডিউল নেই। গ্রিড ভোল্টেজ স্বাভাবিক রয়েছে।",
      zones: [
        { name: "মিরপুর ১, ২, ১০, ১২ ও পল্লবী", status: "normal", statusBn: "🟢 নিরবচ্ছিন্ন বিদ্যুৎ" },
        { name: "উত্তরা ১-১৮ নম্বর সেক্টর", status: "normal", statusBn: "🟢 স্বাভাবিক সরবরাহ" },
        { name: "গুলশান, বনানী ও বারিধারা", status: "normal", statusBn: "🟢 স্বাভাবিক সঞ্চালন" },
        { name: "বাড্ডা, শাহজাদপুর ও কুড়িল", status: "normal", statusBn: "🟢 বিদ্যুৎ সরবরাহ সচল" },
      ],
      tipsBn: "বৈদ্যুতিক তার ছেঁড়া বা ট্রান্সফরমার স্পার্ক দেখলে সাথে সাথে ডেসকো ১৬১২০ নম্বরে অবহিত করুন।",
    },
    {
      id: "dpdc-grid",
      category: "electricity",
      agencyBn: "ডিপিডিসি (DPDC) বিদ্যুৎ গ্রিড",
      agencyEn: "Dhaka Power Distribution Company",
      serviceType: "বিদ্যুৎ সরবরাহ (ধানমন্ডি, মতিঝিল, পুরান ঢাকা)",
      statusBn: "🟡 আংশিক মেইনটেন্যান্স ফিডার",
      statusBadge: "সতর্কবার্তা",
      badgeColor: "border-amber-200 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-300",
      hotline: "16116",
      hotlineLabel: "ডিপিডিসি কেন্দ্রীয় কলসেন্টার",
      noticeBn: "ধানমন্ডি ৮/এ ও নিউমার্কেট সাবস্টেশনে নিয়মিত রক্ষণাবেক্ষণ কাজ চলছে। অন্য সকল ফিডারে গ্রিড সঞ্চালন স্বাভাবিক।",
      zones: [
        { name: "ধানমন্ডি, কলাবাগান ও শুক্রাবাদ", status: "low", statusBn: "🟡 সাবস্টেশন সার্ভিসিং" },
        { name: "মতিঝিল, পল্টন ও দিলকুশা", status: "normal", statusBn: "🟢 স্বাভাবিক গ্রিড" },
        { name: "পুরান ঢাকা (লালবাগ, চকবাজার, ওয়ারী)", status: "normal", statusBn: "🟢 বিদ্যুৎ সরবরাহ স্বাভাবিক" },
        { name: "মোহাম্মদপুর, আদাবর ও শ্যামলী", status: "normal", statusBn: "🟢 নিরবচ্ছিন্ন বিদ্যুৎ" },
      ],
      tipsBn: "বিদ্যুৎ বিল বা মিটারের যেকোনো তথ্যের জন্য ডিপিডিসি অ্যাপ অথবা ১৬১১৬ এ যোগাযোগ করুন।",
    },
    {
      id: "titas-gas",
      category: "gas",
      agencyBn: "তিতাস গ্যাস ট্রান্সমিশন (Titas Gas)",
      agencyEn: "Titas Gas Pipeline Network",
      serviceType: "পাইপলাইন প্রাকৃতিক গ্যাস",
      statusBn: "🟡 পিক আওয়ারে কম প্রেশার সতর্কবার্তা",
      statusBadge: "সতর্কবার্তা",
      badgeColor: "border-orange-200 bg-orange-50 text-orange-800 dark:bg-orange-950/40 dark:border-orange-800 dark:text-orange-300",
      hotline: "16496",
      hotlineLabel: "জরুরি লিকেজ ও অভিযোগ",
      noticeBn: "মোহাম্মদপুর, শ্যামলী ও বাড্ডা এলাকায় দুপুরের রান্নার সময়ে পাইপলাইনে প্রেশার কিছুটা কম থাকতে পারে। তবে বড় কোনো জরুরি শাটডাউন বা সঞ্চালন বিভ্রাট নেই।",
      zones: [
        { name: "ধানমন্ডি, কলাবাগান ও গ্রিন রোড", status: "normal", statusBn: "🟢 প্রেশার স্বাভাবিক" },
        { name: "মোহাম্মদপুর, শ্যামলী ও আদাবর", status: "low", statusBn: "🟡 ১:০০-৩:৩০ কম প্রেশার" },
        { name: "মিরপুর ১, ২, ১০ ও পল্লবী", status: "normal", statusBn: "🟢 স্বাভাবিক সরবরাহ" },
        { name: "রামপুরা, বাড্ডা ও বনশ্রী", status: "low", statusBn: "🟡 বিকেল ৪টায় লো প্রেশার" },
        { name: "উত্তরা ও গুলশান-বনানী", status: "normal", statusBn: "🟢 স্বাভাবিক সঞ্চালন" },
        { name: "পুরান ঢাকা (লালবাগ ও ওয়ারী)", status: "normal", statusBn: "🟢 স্বাভাবিক প্রেশার" },
      ],
      tipsBn: "চুলা জ্বালানোর আগে ২ মিনিট রান্নাঘরের দরজা-জানালা খুলে বাতাস চলাচল স্বাভাবিক করুন। রাতে বার্নার অন রেখে রুম গরম রাখা ঝুঁকিপূর্ণ।",
    },
    {
      id: "dhaka-wasa",
      category: "water",
      agencyBn: "ঢাকা ওয়াসা (Dhaka WASA)",
      agencyEn: "Dhaka WASA Pipeline & Bowzers",
      serviceType: "পাইপলাইন পানি ও ওয়াটার বাউজার",
      statusBn: "🟢 সকল মডস পাম্প ও বাউজার সচল",
      statusBadge: "সচল",
      badgeColor: "border-sky-200 bg-sky-50 text-sky-800 dark:bg-sky-950/40 dark:border-sky-800 dark:text-sky-300",
      hotline: "16162",
      hotlineLabel: "পানির গাড়ি বুকিং ও অভিযোগ",
      noticeBn: "ঢাকা মহানগরীর ১০টি মডস জোনে সার্বক্ষণিক পাইপলাইন পানি সরবরাহ সচল রয়েছে। কোনো এলাকায় জরুরি পানির গাড়ির প্রয়োজন হলে ১৬১৬২ নম্বরে কল করে বাউজার বুক করুন।",
      zones: [
        { name: "মডস জোন ১ (মতিঝিল ও গুলিস্তান)", status: "normal", statusBn: "🟢 পাইপলাইন সচল" },
        { name: "মডস জোন ২ (ধানমন্ডি ও লালমাটিয়া)", status: "normal", statusBn: "🟢 সরবরাহ স্বাভাবিক" },
        { name: "মডস জোন ৩ (শান্তিনগর ও কাকরাইল)", status: "normal", statusBn: "🟢 স্বাভাবিক সরবরাহ" },
        { name: "মডস জোন ৪ (মিরপুর ও শেওড়াপাড়া)", status: "normal", statusBn: "🟢 স্বাভাবিক সঞ্চালন" },
        { name: "মডস জোন ৫ (ফার্মগেট ও তেজগাঁও)", status: "normal", statusBn: "🟢 স্বাভাবিক সরবরাহ" },
        { name: "মডস জোন ৬ (উত্তরা সেক্টর ১-১৮)", status: "normal", statusBn: "🟢 সচল ও স্বাভাবিক" },
        { name: "মডস জোন ৮ (পোস্তগোলা ও জুরাইন)", status: "low", statusBn: "🟡 আংশিক রক্ষণাবেক্ষণ" },
      ],
      tipsBn: "পানির গাড়ির সরকারি চার্জ: ৩,০০০ লিটার আবাসিক গাড়ি ৬০০ ৳, ৫,০০০ লিটার ৯০০ ৳। সরাসরি ১৬১৬২ হটলাইনে অর্ডার দিন।",
    },
    {
      id: "lpg-rates",
      category: "gas",
      agencyBn: "বিইআরসি নির্ধারিত এলপিজি (LPG) দর",
      agencyEn: "Official BERC Bottled LPG Rates",
      serviceType: "এলপিজি সিলিন্ডার সরকারি দর",
      statusBn: "🟢 সরকারি চলতি মাসের গ্যাজেট কার্যকর",
      statusBadge: "নির্ধারিত দর",
      badgeColor: "border-emerald-200 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300",
      hotline: "16575",
      hotlineLabel: "ভোক্তা অধিকার অভিযোগ",
      noticeBn: "বাংলাদেশ এনার্জি রেগুলেটরি কমিশন কর্তৃক গৃহস্থালি এলপিজি সিলিন্ডারের অফিশিয়াল দর নির্ধারিত। কোনো রিটেইলার বাড়তি দাম দাবি করলে ১৬৫৭৫ নম্বরে অভিযোগ জানান।",
      zones: [
        { name: "১২ কেজি স্ট্যান্ডার্ড সিলিন্ডার", status: "normal", statusBn: "১,৪৫৫ ৳ (অফিশিয়াল)" },
        { name: "৫.৫ কেজি ছোট সিলিন্ডার", status: "normal", statusBn: "৬৬৭ ৳ (অফিশিয়াল)" },
        { name: "১২.৫ কেজি সিলিন্ডার", status: "normal", statusBn: "১,৫১৫ ৳ (অফিশিয়াল)" },
        { name: "৩৫ কেজি বাণিজ্যিক সিলিন্ডার", status: "normal", statusBn: "৪,২৪৩ ৳ (অফিশিয়াল)" },
        { name: "৪৫ কেজি বাণিজ্যিক সিলিন্ডার", status: "normal", statusBn: "৫,৪৫৫ ৳ (অফিশিয়াল)" },
        { name: "অটোগ্যাস (গাড়ি ও সিএনজি)", status: "normal", statusBn: "৬৬.৭৮ ৳ / লিটার" },
      ],
      tipsBn: "সিলিন্ডার ক্রয়ের সময় ডিলারের কাছ থেকে সরকারি ক্যাশ মেমো গ্রহণ করুন। মেয়াদোত্তীর্ণ সিলিন্ডার নেওয়া থেকে বিরত থাকুন।",
    },
    {
      id: "ctg-utilities",
      category: "water",
      agencyBn: "চট্টগ্রাম ওয়াসা ও কর্ণফুলী গ্যাস",
      agencyEn: "Chattogram Water & Karnaphuli Gas",
      serviceType: "চট্টগ্রাম বিভাগীয় সরবরাহ",
      statusBn: "🟢 মোহরা ট্রিটমেন্ট ও গ্যাস সচল",
      statusBadge: "সচল",
      badgeColor: "border-teal-200 bg-teal-50 text-teal-800 dark:bg-teal-950/40 dark:border-teal-800 dark:text-teal-300",
      hotline: "16161",
      hotlineLabel: "ওয়াসা পানির গাড়ি (চট্টগ্রাম)",
      noticeBn: "বন্দরনগরী চট্টগ্রামে কর্ণফুলী ওয়াটার সাপ্লাই ফেইজ-১ ও মোহরা প্ল্যান্ট থেকে পানি সরবরাহ সচল রয়েছে। কর্ণফুলী গ্যাস জরুরি অভিযোগ নম্বর: ১৬৪৯৫।",
      zones: [
        { name: "চট্টগ্রাম ওয়াসা পানির গাড়ি", status: "normal", statusBn: "📞 ১৬১৬১ (হটলাইন)" },
        { name: "কর্ণফুলী গ্যাস (কেজিডিসিএল)", status: "normal", statusBn: "📞 ১৬৪৯৫ (গ্যাস হেল্পলাইন)" },
        { name: "হালিশহর ও পতেঙ্গা এলাকা", status: "normal", statusBn: "🟢 নিয়মিত সরবরাহ" },
        { name: "জিইসি, নাসিরাবাদ ও খুলশী", status: "normal", statusBn: "🟢 প্রেশার স্বাভাবিক" },
      ],
      tipsBn: "পানিবাহিত রোগ প্রতিরোধে সরবরাহকৃত পানি কমপক্ষে ১০ মিনিট ফুটিয়ে পান করার পরামর্শ দেওয়া হচ্ছে।",
    },
  ];

  const [nightFilter, setNightFilter] = useState<string>("all");

  const NIGHT_ITEMS = [
    {
      name: "লাজ ফার্মা কলাবাগান (মডেল ফার্মেসি)",
      nameEn: "Lazz Pharma Kalabagan",
      category: "pharmacy",
      type: "💊 ২৪/৭ ফার্মেসি",
      area: "কলাবাগান, মিরপুর রোড",
      slug: "lazz-pharma-kalabagan",
      desc: "সার্বক্ষণিক মডেল ফার্মেসি, জরুরি প্রেসক্রিপশন ও বেবি কেয়ার সামগ্রী পাওয়া যায়।",
      phone: "+880 1711-234567",
    },
    {
      name: "তামান্না ফার্মেসি মিরপুর ১০",
      nameEn: "Tamanna Pharmacy Mirpur 10",
      category: "pharmacy",
      type: "💊 ২৪/৭ ফার্মেসি",
      area: "মিরপুর ১০ গোলচত্বর",
      slug: "tamanna-pharmacy-mirpur-10",
      desc: "মিরপুর ১০ মোড়ে ২৪ ঘণ্টা খোলা শতভাগ নির্ভরযোগ্য ওষুধের দোকান।",
      phone: "+880 1711-445566",
    },
    {
      name: "আল-রাজি ফার্মেসি ফার্মগেট",
      nameEn: "Al-Razi Pharmacy Farmgate",
      category: "pharmacy",
      type: "💊 ২৪/৭ ফার্মেসি",
      area: "ফার্মগেট পুলিশ বক্স সংলগ্ন",
      slug: "al-razi-pharmacy-farmgate",
      desc: "মধ্যরাতে জরুরি ইনজেকশন, স্যালাইন ও লাইফ সেভিং মেডিসিন সেবা।",
      phone: "01712-334455",
    },
    {
      name: "ঢাকা মেডিকেল কলেজ হাসপাতাল (DMCH)",
      nameEn: "Dhaka Medical College Hospital",
      category: "hospital",
      type: "🏥 জরুরি ট্রমা কেয়ার",
      area: "বকশীবাজার, পুরান ঢাকা",
      slug: "dhaka-medical-college-hospital-dmch",
      desc: "জরুরি বিভাগ, ওটি ও ব্লাড ব্যাংক সার্বক্ষণিক চিকিৎসকদের অধীনে সচল।",
      phone: "02-55165088",
    },
    {
      name: "স্কয়ার হাসপাতাল ইমার্জেন্সি",
      nameEn: "Square Hospital Emergency",
      category: "hospital",
      type: "🏥 আইসিইউ ও ট্রমা",
      area: "পান্থপথ, ঢাকা",
      slug: "square-hospital-dhaka",
      desc: "২৪ ঘণ্টা লাইফ সাপোর্ট অ্যাম্বুলেন্স, কার্ডিয়াক ও ক্রিটিক্যাল কেয়ার ইউনিট।",
      phone: "10616",
    },
    {
      name: "হাজী বিরিয়ানি নাজিরা বাজার",
      nameEn: "Haji Biryani Nazira Bazar",
      category: "food",
      type: "🍲 গভীর রাতের খাবার",
      area: "নাজিরা বাজার, পুরান ঢাকা",
      slug: "haji-biryani-nazira-bazar",
      desc: "রাত ১:০০ থেকে ২:০০ টা পর্যন্ত খাঁটি সরিষার তেলের খাসির বিরিয়ানি।",
      phone: "01711-000000",
    },
    {
      name: "স্টার হোটেল অ্যান্ড কাবাব",
      nameEn: "Star Hotel & Kabab",
      category: "food",
      type: "🍲 গভীর রাতের খাবার",
      area: "ঠাটারী বাজার / ধানমন্ডি ২",
      slug: "star-hotel-and-kabab",
      desc: "রাত ১২:৩০ পর্যন্ত গরম নান, চাপ, কাবাব ও ফলুদা পাওয়া যায়।",
      phone: "02-9562771",
    },
    {
      name: "ট্রাস্ট ফিলিং স্টেশন ও সিএনজি",
      nameEn: "Trust Filling Station",
      category: "fuel",
      type: "⛽ ২৪/৭ পেট্রোল পাম্প",
      area: "বিমানবন্দর সড়ক, কুর্মিটোলা",
      slug: "trust-filling-station-airport",
      desc: "সারারাত অকটেন, পেট্রোল, ডিজেল ও টায়ার প্রেশার চেক পয়েন্ট সচল।",
      phone: "01713-112233",
    },
  ];

  const filteredNightItems =
    nightFilter === "all"
      ? NIGHT_ITEMS
      : NIGHT_ITEMS.filter((item) => item.category === nightFilter);

  // =========================================================================
  // 3. LIVE ROAD TRAFFIC
  // =========================================================================
  const [routes, setRoutes] = useState<RouteTraffic[]>([
    {
      id: "rt-mirpur",
      roadNameBn: "🚗 মিরপুর রোড (মিরপুর ১০ ⇋ সায়েন্সল্যাব)",
      roadNameEn: "Mirpur Road",
      status: "moderate",
      statusTextBn: "🟡 মাঝারি ট্রাফিক (ধীরগতি)",
      statusTextEn: "Moderate Slow Traffic",
      updatedMinsAgo: 5,
      tipBn: "আসাদগেট ও কলাবাগানে সিগন্যালে ৫-১০ মিনিট অপেক্ষা করতে হতে পারে।",
      tipEn: "Expect 5-10m delay at Asadgate.",
    },
    {
      id: "rt-kazi-nazrul",
      roadNameBn: "🚙 কাজী নজরুল ইসলাম এভিনিউ (বাংলামোটর ⇋ শাহবাগ)",
      roadNameEn: "Kazi Nazrul Islam Ave",
      status: "clear",
      statusTextBn: "🟢 স্বাভাবিক গতি",
      statusTextEn: "Normal Flow",
      updatedMinsAgo: 3,
      tipBn: "শাহবাগ মোড় পার হতে সময় লাগছে গড়ে ২ মিনিট।",
      tipEn: "Smooth movement near Shahbagh.",
    },
    {
      id: "rt-progoti",
      roadNameBn: "🚗 প্রগতি সরণি (কুড়িল বিশ্বরোড ⇋ রামপুরা)",
      roadNameEn: "Progoti Shoroni",
      status: "heavy",
      statusTextBn: "🔴 ভারী যানজট",
      statusTextEn: "Heavy Congestion",
      updatedMinsAgo: 7,
      tipBn: "নতুনবাজার ও বাড্ডা মোড়ে দীর্ঘ সিগন্যাল, সম্ভব হলে হাতিরঝিল ব্যবহার করুন।",
      tipEn: "Avoid Badda junction if possible.",
    },
    {
      id: "rt-mohakhali",
      roadNameBn: "🚙 মহাখালী ⇋ গুলশান ১ লিংক রোড",
      roadNameEn: "Mohakhali-Gulshan Link Road",
      status: "moderate",
      statusTextBn: "🟡 ধীরগতি চলাচল",
      statusTextEn: "Slow Moving",
      updatedMinsAgo: 4,
      tipBn: "মহাখালী আমতলী সিগন্যালে কিছুটা চাপ রয়েছে।",
      tipEn: "Moderate queue at Amtoli junction.",
    },
    {
      id: "rt-hatirjheel",
      roadNameBn: "🌊 হাতিরঝিল চক্রাকার বাস ও ওয়াটার ট্যাক্সি",
      roadNameEn: "Hatirjheel Water Taxi & Circular Bus",
      status: "clear",
      statusTextBn: "🟢 নিয়মিত সার্ভিস চালু",
      statusTextEn: "Fast & Regular Boats",
      updatedMinsAgo: 2,
      tipBn: "এফডিসি থেকে রামপুরা/বাড্ডা যেতে ওয়াটার ট্যাক্সি প্রতি ৮ মিনিটে ছাড়ছে।",
      tipEn: "Boats running every 8 minutes.",
    },
  ]);
  const [selectedRoad, setSelectedRoad] = useState("");
  const [userStatus, setUserStatus] = useState<"clear" | "moderate" | "heavy">("moderate");
  const [trafficToast, setTrafficToast] = useState(false);

  const handleReportTraffic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoad) return;

    setRoutes((prev) =>
      prev.map((r) =>
        r.id === selectedRoad
          ? {
              ...r,
              status: userStatus,
              statusTextBn:
                userStatus === "clear"
                  ? "🟢 জ্যামমুক্ত (লাইভ)"
                  : userStatus === "moderate"
                  ? "🟡 মাঝারি ট্রাফিক (লাইভ)"
                  : "🔴 ভারী যানজট (লাইভ)",
              statusTextEn: userStatus.toUpperCase(),
              updatedMinsAgo: 1,
            }
          : r
      )
    );
    setTrafficToast(true);
    setTimeout(() => setTrafficToast(false), 2500);
  };

  // =========================================================================
  // 4. EMERGENCY 999 HELPLINES
  // =========================================================================
  const EMERGENCY_HELPLINES: EmergencyItem[] = [
    {
      number: "999",
      titleBn: "জাতীয় জরুরি সেবা (পুলিশ, অ্যাম্বুলেন্স ও ফায়ার সার্ভিস)",
      titleEn: "National Emergency Service (999)",
      badgeBn: "সর্বোচ্চ অগ্রাধিকার",
      category: "police",
      descBn: "যেকোনো তাৎক্ষণিক পুলিশ সহায়তা, অগ্নিকাণ্ড ও জরুরি সরকারি অ্যাম্বুলেন্স পেতে ২৪ ঘণ্টা টোল-ফ্রি।",
      hours: "২৪ ঘণ্টা / ৭ দিন (টোল-ফ্রি)",
    },
    {
      number: "16263",
      titleBn: "স্বাস্থ্য বাতায়ন (সরকারি ফ্রি ডাক্তার পরামর্শ ও অ্যাম্বুলেন্স)",
      titleEn: "National Health Helpline (16263)",
      badgeBn: "স্বাস্থ্য অধিদপ্তর",
      category: "medical",
      descBn: "অভিজ্ঞ চিকিৎসকদের কাছ থেকে সার্বক্ষণিক ফ্রি প্রাথমিক চিকিৎসা ও প্রেসক্রিপশন গাইডলাইন।",
      hours: "২৪ ঘণ্টা / ৭ দিন (টোল-ফ্রি)",
    },
    {
      number: "333",
      titleBn: "সরকারি তথ্য ও নাগরিক সেবা হটলাইন",
      titleEn: "Government Services Hotline (333)",
      badgeBn: "এটুআই ও মন্ত্রিপরিষদ",
      category: "govt",
      descBn: "সরকারি সেবা পাওয়ার নিয়ম, জরুরি সামাজিক সমস্যা প্রতিকার ও তথ্য জানতে ডিজিটাল হটলাইন।",
      hours: "২৪ ঘণ্টা / ৭ দিন (টোল-ফ্রি)",
    },
    {
      number: "109",
      titleBn: "নারী ও শিশু নির্যাতন প্রতিরোধ সেল",
      titleEn: "Women & Child Helpline (109)",
      badgeBn: "মহিলা ও শিশু মন্ত্রণালয়",
      category: "rights",
      descBn: "নারী ও শিশুদের প্রতি সহিংসতা, বাল্যবিয়ে ও হয়রানি প্রতিরোধে তাৎক্ষণিক সহায়তা ও আইনি সেল।",
      hours: "২৪ ঘণ্টা / ৭ দিন (টোল-ফ্রি)",
    },
    {
      number: "1090",
      titleBn: "বন্যা ও দুর্যোগের আগাম সতর্কবার্তা",
      titleEn: "Disaster Early Warning (1090)",
      badgeBn: "দুর্যোগ ব্যবস্থাপনা",
      category: "disaster",
      descBn: "ঘূর্ণিঝড়, নদীভাঙন ও আবহাওয়ার জরুরি সতর্কবার্তা জানতে সরকারি ভয়েস ইনফরমেশন সিস্টেম।",
      hours: "২৪ ঘণ্টা / ৭ দিন (টোল-ফ্রি)",
    },
    {
      number: "16122",
      titleBn: "ভূমি সেবা ও খতিয়ান হেল্পলাইন",
      titleEn: "Land Services Hotline (16122)",
      badgeBn: "ভূমি মন্ত্রণালয়",
      category: "govt",
      descBn: "নামজারি, ই-পর্চা, জমির খাজনা ও নামজারি ফি সংক্রান্ত নাগরিক সহায়তা।",
      hours: "সকাল ৯:০০ - রাত ৮:০০",
    },
  ];


  // =========================================================================
  // 6. CITIZEN NOTICES
  // =========================================================================
  const [notices, setNotices] = useState<CommunityNotice[]>([]);
  const [showNoticeModal, setShowNoticeModal] = useState(false);
  const [areaInput, setAreaInput] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [authorInput, setAuthorInput] = useState("");
  const [submittingNotice, setSubmittingNotice] = useState(false);
  const [noticeToast, setNoticeToast] = useState(false);

  useEffect(() => {
    fetch("/api/notices")
      .then((res) => res.json())
      .then((data) => setNotices(data.notices || []))
      .catch((err) => console.error(err));
  }, []);

  const handlePostNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    setSubmittingNotice(true);
    try {
      const res = await fetch("/api/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          area: areaInput.trim() || "ঢাকা",
          message: messageInput.trim(),
          author: authorInput.trim() || "সচেতন নাগরিক",
          category: "crowd",
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setNotices(data.notices || []);
        setMessageInput("");
        setAreaInput("");
        setAuthorInput("");
        setShowNoticeModal(false);
        setNoticeToast(true);
        setTimeout(() => setNoticeToast(false), 2500);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingNotice(false);
    }
  };

  const handleNoticeUpvote = (id: string) => {
    setNotices((prev) =>
      prev.map((n) => (n.id === id ? { ...n, upvotes: n.upvotes + 1 } : n))
    );
  };

  return (
    <section id="city-live-hub" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
      <div className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-gradient-to-b from-white via-zinc-50/40 to-white dark:from-zinc-900 dark:via-zinc-900/90 dark:to-zinc-900 p-5 sm:p-7 shadow-xs transition-all relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-1/4 -mt-16 w-80 h-80 bg-emerald-500/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 -mb-16 w-80 h-80 bg-amber-500/8 rounded-full blur-3xl pointer-events-none" />

        {/* Header & Title */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200/70 pb-5 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-black tracking-wider uppercase text-emerald-800 bg-emerald-500/10 px-3 py-0.5 rounded-full border border-emerald-500/20 dark:bg-emerald-950/60 dark:text-emerald-300">
                {lang === "bn" ? "দৈনিক নাগরিক লাইভ হাব ও সিটি পালস" : "Daily Civic Utilities & Live City Pulse"}
              </span>
              <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-bold px-2 py-0.5 rounded-md font-mono">
                REAL-TIME TELEMETRY
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-50 mt-1.5 tracking-tight">
              {lang === "bn" ? "২৪/৭ নাগরিক সেবা, বিদ্যুৎ, গ্যাস-পানি, মুদ্রা, সোনা, ট্রাফিক ও জরুরি ৯৯৯" : "24/7 Civic Places, Electricity, Gas & Water, Forex, Gold, Traffic & 999"}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 max-w-3xl leading-relaxed">
              {lang === "bn"
                ? "মুদ্রা বিনিময় ও প্রণোদনা, বাজুস স্বর্ণদর, টিসিবি পণ্য, জ্বালানি তেল, বিদ্যুৎ গ্রিড, তিতাস গ্যাস, ওয়াসা পানি ও রাতের ফার্মেসি।"
                : "Real-time currency rates, BAJUS gold, TCB items, fuel, power grid, gas & water, night spots & emergency hotlines."}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-start md:self-auto">
            <span className="rounded-full bg-emerald-100/80 text-emerald-900 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-300/60 dark:border-emerald-800 px-3.5 py-1 text-xs font-black shadow-2xs">
              {lang === "bn" ? "মোট ১০টি লাইভ নাগরিক সেবা" : "10 Live Civic Hubs"}
            </span>
          </div>
        </div>

        {/* AT-A-GLANCE LIVE PULSE SUMMARY CARDS (ALL 10 CIVIC OPTIONS PREVIEW) */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-3 pt-5">
          {/* 1. রাত জাগা ঢাকা (Night Owl) */}
          <button
            onClick={() => setActiveTab(activeTab === "night" ? null : "night")}
            className={`p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative overflow-hidden group ${
              activeTab === "night"
                ? "border-indigo-500 bg-indigo-50/80 dark:bg-indigo-950/50 shadow-md ring-2 ring-indigo-500/20 scale-[1.02]"
                : "bg-white/80 dark:bg-zinc-850/80 border-zinc-200/80 dark:border-zinc-800 hover:border-indigo-400 hover:bg-indigo-50/30"
            }`}
          >
            <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
              <span className="h-5 w-5 rounded-lg bg-indigo-500/10 text-indigo-600 flex items-center justify-center">
                <Moon className="h-3.5 w-3.5" />
              </span>
              <span className="font-black">রাত জাগা ঢাকা</span>
            </span>
            <p className="font-bold text-sm text-zinc-900 dark:text-white mt-1.5 truncate">
              ২৪/৭ ফার্মেসি ও ফুড
            </p>
            <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold block mt-0.5">জরুরি হাসপাতাল সচল</span>
          </button>

          {/* 2. সরকারি ছুটি (Real-time Next Holiday Dynamic Countdown) */}
          <button
            onClick={() => setActiveTab(activeTab === "holidays" ? null : "holidays")}
            className={`p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative overflow-hidden group ${
              activeTab === "holidays"
                ? "border-purple-500 bg-purple-50/80 dark:bg-purple-950/50 shadow-md ring-2 ring-purple-500/20 scale-[1.02]"
                : "bg-white/80 dark:bg-zinc-850/80 border-zinc-200/80 dark:border-zinc-800 hover:border-purple-400 hover:bg-purple-50/30"
            }`}
          >
            <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
              <span className="h-5 w-5 rounded-lg bg-purple-500/10 text-purple-600 flex items-center justify-center">
                <Calendar className="h-3.5 w-3.5" />
              </span>
              <span className="font-black">সরকারি ছুটি</span>
            </span>
            <p className="font-bold text-sm text-zinc-900 dark:text-white mt-1.5 truncate">
              {nextHoliday ? getHolidayShortDateBn(nextHoliday.date) : "আসন্ন ছুটি"}
            </p>
            <span className="text-[10px] text-purple-600 dark:text-purple-400 font-bold block mt-0.5 truncate">
              {nextHoliday
                ? nextHoliday.daysRemaining === 0
                  ? "🎉 আজ সরকারি ছুটি!"
                  : nextHoliday.daysRemaining === 1
                  ? "⏰ আগামীকাল ছুটি!"
                  : `${nextHoliday.nameBn.split("(")[0].trim()} (${toBnDigit(nextHoliday.daysRemaining || 0)} দিন বাকি)`
                : "কোনো আসন্ন ছুটি নেই"}
            </span>
          </button>

          {/* 3. টিসিবি ট্রাক ও নিত্যপণ্য (TCB Truck Sales) */}
          <button
            onClick={() => setActiveTab(activeTab === "kitchen" ? null : "kitchen")}
            className={`p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative overflow-hidden group ${
              activeTab === "kitchen"
                ? "border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/50 shadow-md ring-2 ring-emerald-500/20 scale-[1.02]"
                : "bg-white/80 dark:bg-zinc-850/80 border-zinc-200/80 dark:border-zinc-800 hover:border-emerald-400 hover:bg-emerald-50/30"
            }`}
          >
            <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
              <span className="h-5 w-5 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                <ShoppingCart className="h-3.5 w-3.5" />
              </span>
              <span className="font-black">টিসিবি ট্রাক ও পণ্য</span>
            </span>
            <p className="font-mono font-black text-sm text-zinc-900 dark:text-white mt-1.5 truncate">
              সয়াবিন ১০০ ৳ • ডাল ৬০ ৳
            </p>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block mt-0.5 truncate">
              খোলা বাজার সাশ্রয় ২৫-৭০৳
            </span>
          </button>

          {/* 4. স্বর্ণের রেট (Gold Rates) */}
          <button
            onClick={() => setActiveTab(activeTab === "gold" ? null : "gold")}
            className={`p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative overflow-hidden group ${
              activeTab === "gold"
                ? "border-yellow-500 bg-yellow-50/80 dark:bg-yellow-950/50 shadow-md ring-2 ring-yellow-500/20 scale-[1.02]"
                : "bg-white/80 dark:bg-zinc-850/80 border-zinc-200/80 dark:border-zinc-800 hover:border-yellow-400 hover:bg-yellow-50/30"
            }`}
          >
            <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
              <span className="h-5 w-5 rounded-lg bg-yellow-500/10 text-yellow-600 flex items-center justify-center">
                <Coins className="h-3.5 w-3.5" />
              </span>
              <span className="font-black">২২ ক্যারেট সোনা</span>
            </span>
            <p className="font-mono font-black text-sm text-zinc-900 dark:text-white mt-1.5">
              ৳১,৩৮,২৭০
            </p>
            <span className="text-[10px] text-amber-700 dark:text-amber-400 font-bold block mt-0.5">বাজুস অফিশিয়াল/ভরি</span>
          </button>

          {/* 5. মুদ্রা ও রেমিট্যান্স (Forex Rates) */}
          <button
            onClick={() => setActiveTab(activeTab === "forex" ? null : "forex")}
            className={`p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative overflow-hidden group ${
              activeTab === "forex"
                ? "border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/50 shadow-md ring-2 ring-emerald-500/20 scale-[1.02]"
                : "bg-white/80 dark:bg-zinc-850/80 border-zinc-200/80 dark:border-zinc-800 hover:border-emerald-400 hover:bg-emerald-50/30"
            }`}
          >
            <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
              <span className="h-5 w-5 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                <DollarSign className="h-3.5 w-3.5" />
              </span>
              <span className="font-black">মুদ্রা ও রেমিট্যান্স</span>
            </span>
            <p className="font-mono font-black text-sm text-zinc-900 dark:text-white mt-1.5">
              USD ৳১২২.৫০
            </p>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block mt-0.5">+২.৫% সরকারি বোনাস</span>
          </button>

          {/* 6. বিদ্যুৎ, গ্যাস ও পানি (Civic Utilities) */}
          <button
            onClick={() => setActiveTab(activeTab === "utilities" || activeTab === "gas_water" ? null : "utilities")}
            className={`p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative overflow-hidden group ${
              activeTab === "utilities" || activeTab === "gas_water"
                ? "border-sky-500 bg-sky-50/80 dark:bg-sky-950/50 shadow-md ring-2 ring-sky-500/20 scale-[1.02]"
                : "bg-white/80 dark:bg-zinc-850/80 border-zinc-200/80 dark:border-zinc-800 hover:border-sky-400 hover:bg-sky-50/30"
            }`}
          >
            <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
              <span className="h-5 w-5 rounded-lg bg-sky-500/10 text-sky-600 flex items-center justify-center">
                <Zap className="h-3.5 w-3.5" />
              </span>
              <span className="font-black">বিদ্যুৎ, গ্যাস ও পানি</span>
            </span>
            <p className="font-bold text-sm text-zinc-900 dark:text-white mt-1.5 truncate">
              ৩-ইন-১ লাইভ রাডার
            </p>
            <span className="text-[10px] text-sky-600 dark:text-sky-400 font-bold block mt-0.5 truncate">ডেসকো • তিতাস • ওয়াসা</span>
          </button>

          {/* 7. জ্বালানি ও এলপিজি (Fuel & Gas) */}
          <button
            onClick={() => setActiveTab(activeTab === "fuel" ? null : "fuel")}
            className={`p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative overflow-hidden group ${
              activeTab === "fuel"
                ? "border-teal-500 bg-teal-50/80 dark:bg-teal-950/50 shadow-md ring-2 ring-teal-500/20 scale-[1.02]"
                : "bg-white/80 dark:bg-zinc-850/80 border-zinc-200/80 dark:border-zinc-800 hover:border-teal-400 hover:bg-teal-50/30"
            }`}
          >
            <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
              <span className="h-5 w-5 rounded-lg bg-teal-500/10 text-teal-600 flex items-center justify-center">
                <Fuel className="h-3.5 w-3.5" />
              </span>
              <span className="font-black">জ্বালানি ও এলপিজি</span>
            </span>
            <p className="font-mono font-black text-sm text-zinc-900 dark:text-white mt-1.5 truncate">
              অকটেন ১২৫ ৳ • গ্যাস ১,৪৫৫ ৳
            </p>
            <span className="text-[10px] text-teal-600 dark:text-teal-400 font-bold block mt-0.5 truncate">
              ১২ কেজি সিলিন্ডার ও বিপিসি
            </span>
          </button>

          {/* 8. লাইভ ট্রাফিক (Live Road Traffic) */}
          <button
            onClick={() => setActiveTab(activeTab === "traffic" ? null : "traffic")}
            className={`p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative overflow-hidden group ${
              activeTab === "traffic"
                ? "border-amber-500 bg-amber-50/80 dark:bg-amber-950/50 shadow-md ring-2 ring-amber-500/20 scale-[1.02]"
                : "bg-white/80 dark:bg-zinc-850/80 border-zinc-200/80 dark:border-zinc-800 hover:border-amber-400 hover:bg-amber-50/30"
            }`}
          >
            <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
              <span className="h-5 w-5 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
                <Car className="h-3.5 w-3.5" />
              </span>
              <span className="font-black">লাইভ ট্রাফিক</span>
            </span>
            <p className="font-bold text-sm text-zinc-900 dark:text-white mt-1.5 truncate">
              ৫টি রোড করিডোর
            </p>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block mt-0.5">মিনিটে হালনাগাদ</span>
          </button>

          {/* 9. জাতীয় হেল্পলাইন ৯৯৯ (National Emergency) */}
          <button
            onClick={() => setActiveTab(activeTab === "emergency" ? null : "emergency")}
            className={`p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative overflow-hidden group ${
              activeTab === "emergency"
                ? "border-rose-500 bg-rose-50/80 dark:bg-rose-950/50 shadow-md ring-2 ring-rose-500/20 scale-[1.02]"
                : "bg-rose-50/40 dark:bg-rose-950/20 border-rose-200/80 dark:border-rose-900/60 hover:border-rose-400 hover:bg-rose-50/60"
            }`}
          >
            <span className="text-[10px] font-bold text-rose-600 flex items-center gap-1.5">
              <span className="h-5 w-5 rounded-lg bg-rose-500/10 text-rose-600 flex items-center justify-center">
                <Siren className="h-3.5 w-3.5" />
              </span>
              <span className="font-black">জাতীয় হেল্পলাইন</span>
            </span>
            <p className="font-mono font-black text-sm text-rose-700 dark:text-rose-400 mt-1.5">
              কল ৯৯৯
            </p>
            <span className="text-[10px] text-rose-600 font-bold block mt-0.5">টোল-ফ্রি ২৪ ঘণ্টা</span>
          </button>

          {/* 10. নাগরিক নোটিশ (Citizen Notices) */}
          <button
            onClick={() => setActiveTab(activeTab === "notices" ? null : "notices")}
            className={`p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative overflow-hidden group ${
              activeTab === "notices"
                ? "border-blue-500 bg-blue-50/80 dark:bg-blue-950/50 shadow-md ring-2 ring-blue-500/20 scale-[1.02]"
                : "bg-white/80 dark:bg-zinc-850/80 border-zinc-200/80 dark:border-zinc-800 hover:border-blue-400 hover:bg-blue-50/30"
            }`}
          >
            <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
              <span className="h-5 w-5 rounded-lg bg-blue-500/10 text-blue-600 flex items-center justify-center">
                <MessageSquarePlus className="h-3.5 w-3.5" />
              </span>
              <span className="font-black">নাগরিক নোটিশ</span>
            </span>
            <p className="font-bold text-sm text-zinc-900 dark:text-white mt-1.5 truncate">
              লাইভ সিটি বুলেটিন
            </p>
            <span className="text-[10px] text-blue-600 dark:text-blue-400 font-bold block mt-0.5 truncate">
              নাগরিকদের সরাসরি পোস্ট
            </span>
          </button>
        </div>

        {/* PROMPT BANNER WHEN NO TAB IS SELECTED YET */}
        {activeTab === null && (
          <div className="pt-6 text-center animate-fade-in">
            <div className="rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-850/30 p-8 space-y-2 max-w-xl mx-auto">
              <Sparkles className="h-6 w-6 text-emerald-600 mx-auto" />
              <h3 className="text-sm font-black text-zinc-800 dark:text-zinc-200">
                {lang === "bn" ? "লাইভ নাগরিক সেবা ও সিটি পালস" : "Live City Pulse & Utilities"}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {lang === "bn"
                  ? "উপরের ১০টি নাগরিক সেবার যেকোনো মেনুতে ক্লিক করুন — সাথে সাথে রিয়েল-টাইম তথ্য, চার্ট ও হেল্পলাইন খুলে যাবে।"
                  : "Click on any of the 10 civic service cards above to view live information, rates and helplines."}
              </p>
            </div>
          </div>
        )}

        {/* TOP COLLAPSE CONTROL BAR WHEN A TAB IS ACTIVE */}
        {activeTab !== null && (
          <div className="pt-5 flex items-center justify-between border-b border-zinc-200/60 dark:border-zinc-800 pb-2">
            <span className="text-xs font-bold text-zinc-500 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{lang === "bn" ? "নির্বাচিত সেবার বিস্তারিত বিবরণ প্রদর্শিত হচ্ছে" : "Displaying detailed view"}</span>
            </span>
            <button
              onClick={() => setActiveTab(null)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 px-3 py-1.5 text-xs font-bold text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer"
            >
              <span>{lang === "bn" ? "✕ বন্ধ করুন" : "✕ Close Details"}</span>
            </button>
          </div>
        )}

        {/* TAB 2: NIGHT OWL & 24/7 ESSENTIALS */}
        {/* ============================================================== */}
        {activeTab === "night" && (
          <div className="pt-6 space-y-4 animate-fade-in">
            {/* Top Bar with Filter Chips & Link */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
                <button
                  onClick={() => setNightFilter("all")}
                  className={`rounded-xl px-3 py-1 text-xs font-bold whitespace-nowrap transition-all ${
                    nightFilter === "all"
                      ? "bg-indigo-600 text-white shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  সব স্থান ({NIGHT_ITEMS.length})
                </button>
                <button
                  onClick={() => setNightFilter("pharmacy")}
                  className={`rounded-xl px-3 py-1 text-xs font-bold whitespace-nowrap transition-all ${
                    nightFilter === "pharmacy"
                      ? "bg-indigo-600 text-white shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  💊 ফার্মেসি (৩)
                </button>
                <button
                  onClick={() => setNightFilter("hospital")}
                  className={`rounded-xl px-3 py-1 text-xs font-bold whitespace-nowrap transition-all ${
                    nightFilter === "hospital"
                      ? "bg-indigo-600 text-white shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  🏥 জরুরি ট্রমা কেয়ার (২)
                </button>
                <button
                  onClick={() => setNightFilter("food")}
                  className={`rounded-xl px-3 py-1 text-xs font-bold whitespace-nowrap transition-all ${
                    nightFilter === "food"
                      ? "bg-indigo-600 text-white shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  🍲 গভীর রাতের খাবার (২)
                </button>
                <button
                  onClick={() => setNightFilter("fuel")}
                  className={`rounded-xl px-3 py-1 text-xs font-bold whitespace-nowrap transition-all ${
                    nightFilter === "fuel"
                      ? "bg-indigo-600 text-white shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  ⛽ ফিলিং স্টেশন (১)
                </button>
              </div>

              <Link
                href="/search?openNow=true"
                className="text-xs font-bold text-indigo-600 hover:underline inline-flex items-center gap-1 dark:text-indigo-400 shrink-0"
              >
                <span>{lang === "bn" ? "সব ২৪/৭ স্পট দেখুন" : "View All 24/7 Spots"}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredNightItems.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-zinc-200/90 bg-zinc-50/60 p-4 flex flex-col justify-between hover:border-indigo-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-850 transition-all"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full dark:bg-indigo-950 dark:text-indigo-300">
                        {item.type}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full dark:bg-emerald-950 dark:text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span>২৪ ঘণ্টা খোলা</span>
                      </span>
                    </div>
                    <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-zinc-500 flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{item.area}</span>
                    </p>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 pt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-zinc-200/60 dark:border-zinc-750 flex items-center justify-between">
                    <a
                      href={`tel:${item.phone}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-xl transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-emerald-600" />
                      <span>{lang === "bn" ? "কল করুন" : "Call"}</span>
                    </a>
                    <Link
                      href={`/business/${item.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                    >
                      <span>{lang === "bn" ? "রুট ও দিকনির্দেশ" : "Route Guide"}</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 3: LIVE ROAD TRAFFIC & CONGESTION */}
        {/* ============================================================== */}
        {activeTab === "traffic" && (
          <div className="pt-6 space-y-4 animate-fade-in">
            <div className="flex items-center justify-between">
              <p className="text-xs text-zinc-500">
                {lang === "bn"
                  ? "ঢাকার প্রধান সড়ক করিডোরের লাইভ জ্যাম পরিস্থিতি দেখে রুট ঠিক করুন:"
                  : "Live road congestion across major Dhaka arterial roads:"}
              </p>
              <span className="text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full dark:bg-emerald-950 dark:text-emerald-400">
                প্রতি মিনিটে আপডেট
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {routes.map((r) => (
                <div
                  key={r.id}
                  className={`rounded-2xl border p-4 transition-all ${
                    r.status === "clear"
                      ? "border-emerald-200/80 bg-emerald-50/40 dark:border-emerald-900/40 dark:bg-emerald-950/20"
                      : r.status === "moderate"
                      ? "border-amber-200/80 bg-amber-50/40 dark:border-amber-900/40 dark:bg-amber-950/20"
                      : "border-rose-200/80 bg-rose-50/40 dark:border-rose-900/40 dark:bg-rose-950/20"
                  }`}
                >
                  <div className="flex items-start justify-between gap-1">
                    <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
                      {lang === "bn" ? r.roadNameBn : r.roadNameEn}
                    </h3>
                    <span className="text-[10px] text-zinc-400 whitespace-nowrap">
                      {r.updatedMinsAgo}m ago
                    </span>
                  </div>

                  <p
                    className={`mt-1.5 text-xs font-black ${
                      r.status === "clear"
                        ? "text-emerald-700 dark:text-emerald-300"
                        : r.status === "moderate"
                        ? "text-amber-700 dark:text-amber-300"
                        : "text-rose-700 dark:text-rose-300"
                    }`}
                  >
                    {r.statusTextBn}
                  </p>

                  <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed border-t border-zinc-100 dark:border-zinc-800 pt-2">
                    💡 {lang === "bn" ? r.tipBn : r.tipEn}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Report Strip */}
            <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                {lang === "bn" ? "আপনি এখন রাস্তায় আছেন? ১ ক্লিকে জ্যাম আপডেট দিন:" : "On the road? Share quick live traffic:"}
              </span>
              <form onSubmit={handleReportTraffic} className="flex flex-wrap items-center gap-2">
                <select
                  value={selectedRoad}
                  onChange={(e) => setSelectedRoad(e.target.value)}
                  className="rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-bold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                >
                  <option value="">{lang === "bn" ? "রাস্তা নির্বাচন..." : "Select Road..."}</option>
                  {routes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.roadNameBn}
                    </option>
                  ))}
                </select>

                <select
                  value={userStatus}
                  onChange={(e) => setUserStatus(e.target.value as any)}
                  className="rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-bold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                >
                  <option value="clear">🟢 জ্যামমুক্ত</option>
                  <option value="moderate">🟡 মাঝারি</option>
                  <option value="heavy">🔴 ভারী জ্যাম</option>
                </select>

                <button
                  type="submit"
                  disabled={!selectedRoad}
                  className="rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-40 transition-all shadow-xs"
                >
                  {lang === "bn" ? "আপডেট" : "Submit"}
                </button>
              </form>
            </div>
            {trafficToast && (
              <div className="rounded-xl bg-emerald-600 p-2 text-center text-xs font-bold text-white shadow-sm">
                ✓ ট্রাফিক তথ্য সফলভাবে আপডেট হয়েছে! ধন্যবাদ।
              </div>
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 2: CIVIC UTILITIES (ELECTRICITY, GAS & WATER) */}
        {/* ============================================================== */}
        {(activeTab === "utilities" || activeTab === "gas_water") && (
          <div className="pt-6 space-y-4 animate-fade-in">
            {/* Top Control Bar with Category Filters & Link to Full Page */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-amber-50 via-sky-50 to-emerald-50 p-4 rounded-2xl border border-amber-200/80 dark:border-amber-900/40 dark:from-amber-950/20 dark:to-zinc-900">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-600" />
                </span>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-amber-950 dark:text-amber-300">
                    {lang === "bn" ? "বিদ্যুৎ গ্রিড, তিতাস গ্যাস প্রেশার, এলপিজি ও ওয়াসা পানি মনিটর" : "Electricity Grid, Gas Pressure, LPG & WASA Water Monitor"}
                  </h3>
                  <span className="text-[10px] text-zinc-500">
                    {lang === "bn" ? "ডেসকো, ডিপিডিসি, তিতাস ও ওয়াসা সার্বক্ষণিক জরুরি সেবা ও জোনভিত্তিক স্ট্যাটাস" : "DESCO, DPDC, Titas & WASA 24/7 emergency hotlines & live zones"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                <button
                  onClick={() => setGasWaterFilter("all")}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-all ${
                    gasWaterFilter === "all"
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-2xs"
                      : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  সব ইউটিলিটি ({GAS_AND_WATER_DATA.length})
                </button>
                <button
                  onClick={() => setGasWaterFilter("electricity")}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-all ${
                    gasWaterFilter === "electricity"
                      ? "bg-amber-600 text-white shadow-2xs"
                      : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  ⚡ বিদ্যুৎ গ্রিড
                </button>
                <button
                  onClick={() => setGasWaterFilter("gas")}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-all ${
                    gasWaterFilter === "gas"
                      ? "bg-orange-600 text-white shadow-2xs"
                      : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  🔥 তিতাস ও এলপিজি
                </button>
                <button
                  onClick={() => setGasWaterFilter("water")}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-all ${
                    gasWaterFilter === "water"
                      ? "bg-sky-600 text-white shadow-2xs"
                      : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  🚰 ওয়াসা পানি
                </button>
              </div>
            </div>

            {/* Quick Emergency Calling Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              <a
                href="tel:16120"
                className="flex items-center gap-2 p-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 hover:border-amber-400 transition-all group"
              >
                <div className="h-7 w-7 rounded-lg bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Zap className="h-3.5 w-3.5" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] text-zinc-500 block truncate">ডেসকো বিদ্যুৎ</span>
                  <strong className="text-xs text-amber-900 dark:text-amber-300 font-mono font-black">১৬১২০</strong>
                </div>
              </a>

              <a
                href="tel:16116"
                className="flex items-center gap-2 p-2.5 rounded-2xl bg-yellow-50 dark:bg-yellow-950/40 border border-yellow-200 dark:border-yellow-800/60 hover:border-yellow-400 transition-all group"
              >
                <div className="h-7 w-7 rounded-lg bg-yellow-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Zap className="h-3.5 w-3.5" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] text-zinc-500 block truncate">ডিপিডিসি বিদ্যুৎ</span>
                  <strong className="text-xs text-yellow-900 dark:text-yellow-300 font-mono font-black">১৬১১৬</strong>
                </div>
              </a>

              <a
                href="tel:16162"
                className="flex items-center gap-2 p-2.5 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/60 hover:border-sky-400 transition-all group"
              >
                <div className="h-7 w-7 rounded-lg bg-sky-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Phone className="h-3.5 w-3.5" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] text-zinc-500 block truncate">ঢাকা ওয়াসা বাউজার</span>
                  <strong className="text-xs text-sky-900 dark:text-sky-300 font-mono font-black">১৬১৬২</strong>
                </div>
              </a>

              <a
                href="tel:16496"
                className="flex items-center gap-2 p-2.5 rounded-2xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800/60 hover:border-orange-400 transition-all group"
              >
                <div className="h-7 w-7 rounded-lg bg-orange-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Flame className="h-3.5 w-3.5" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] text-zinc-500 block truncate">তিতাস গ্যাস কন্ট্রোল</span>
                  <strong className="text-xs text-orange-900 dark:text-orange-300 font-mono font-black">১৬৪৯৬</strong>
                </div>
              </a>

              <a
                href="tel:16575"
                className="flex items-center gap-2 p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 hover:border-emerald-400 transition-all group"
              >
                <div className="h-7 w-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Phone className="h-3.5 w-3.5" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] text-zinc-500 block truncate">এলপিজি ভোক্তা অধিকার</span>
                  <strong className="text-xs text-emerald-900 dark:text-emerald-300 font-mono font-black">১৬৫৭৫</strong>
                </div>
              </a>

              <a
                href="tel:16161"
                className="flex items-center gap-2 p-2.5 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/60 hover:border-teal-400 transition-all group"
              >
                <div className="h-7 w-7 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Droplets className="h-3.5 w-3.5" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] text-zinc-500 block truncate">চট্টগ্রাম ওয়াসা</span>
                  <strong className="text-xs text-teal-900 dark:text-teal-300 font-mono font-black">১৬১৬১</strong>
                </div>
              </a>
            </div>

            {/* Utility Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {GAS_AND_WATER_DATA.filter(
                (item) => gasWaterFilter === "all" || item.category === gasWaterFilter
              ).map((u) => (
                <div
                  key={u.id}
                  className="rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-850 flex flex-col justify-between space-y-4 hover:border-sky-300 dark:hover:border-sky-800 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                      <div>
                        <span className="text-[10px] font-bold text-sky-700 bg-sky-50 dark:bg-sky-950/60 dark:text-sky-300 px-2.5 py-0.5 rounded-full">
                          {u.serviceType}
                        </span>
                        <h4 className="font-black text-base text-zinc-900 dark:text-zinc-100 mt-1">
                          {u.agencyBn}
                        </h4>
                      </div>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-xl border whitespace-nowrap ${u.badgeColor}`}>
                        {u.statusBn}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {u.noticeBn}
                    </p>

                    {/* Zone Breakdown Matrix */}
                    <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 border border-zinc-100 dark:border-zinc-800 space-y-2">
                      <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider block">
                        এলাকাভিত্তিক লাইভ স্ট্যাটাস:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                        {u.zones.map((z, zIdx) => (
                          <div
                            key={zIdx}
                            className="flex items-center justify-between p-1.5 rounded-lg bg-white dark:bg-zinc-850/80 border border-zinc-150/60 dark:border-zinc-700/60"
                          >
                            <span className="font-medium text-zinc-700 dark:text-zinc-300 truncate text-[11px]">
                              {z.name}
                            </span>
                            <span className="text-[10px] font-bold shrink-0 ml-1">
                              {z.statusBn}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="text-[11px] text-zinc-600 dark:text-zinc-400 bg-amber-50/60 dark:bg-amber-950/20 p-2.5 rounded-xl border border-amber-200/50 dark:border-amber-900/40">
                      💡 <strong>জরুরি টিপস:</strong> {u.tipsBn}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-zinc-800 text-xs">
                    <span className="text-zinc-500 font-medium">হটলাইন: {u.hotlineLabel}</span>
                    <a
                      href={`tel:${u.hotline}`}
                      className="inline-flex items-center gap-1.5 font-black text-sky-800 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 px-3.5 py-1.5 rounded-xl border border-sky-200 dark:border-sky-800 hover:bg-sky-100 transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-sky-600" />
                      <span>{u.hotline} (কল করুন)</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Portal CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl bg-sky-900 text-white p-4 shadow-sm">
              <div>
                <p className="font-bold text-sm">
                  {lang === "bn" ? "ঢাকা ওয়াসার ১০টি জোন, তিতাস গ্যাস ও এলপিজি ক্যালকুলেটরের বিস্তারিত দেখতে চান?" : "Want full details of 10 WASA zones, Titas gas and LPG calculator?"}
                </p>
                <p className="text-xs text-sky-200">
                  {lang === "bn" ? "পানির গাড়ি বুকিং নির্দেশিকা ও বিইআরসি সরকারি সিলিন্ডার রেট এক ক্লিকে জানুন।" : "Complete booking guide and official rates."}
                </p>
              </div>
              <Link
                href="/gas-water"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-black text-sky-900 hover:bg-sky-50 transition-colors shadow-xs shrink-0"
              >
                <span>{lang === "bn" ? "পূর্ণাঙ্গ গ্যাস-পানি পোর্টাল খুলুন" : "Open Gas & Water Portal"}</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* SUB-TAB 4: FOREX CURRENCY EXCHANGE RATES & REMITTANCE */}
        {/* ============================================================== */}
        {activeTab === "forex" && (
          <div className="pt-6 space-y-4 animate-fade-in">
            {/* Quick Currency Calculator Bar */}
            <div className="rounded-3xl bg-zinc-900 text-white p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm border border-zinc-800">
              <div className="space-y-1 text-center md:text-left">
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <Calculator className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-black uppercase tracking-wider text-emerald-400">
                    {lang === "bn" ? "লাইভ কারেন্সি কনভার্টার ও রেমিট্যান্স হিসাব" : "Live Currency Converter & Remittance"}
                  </span>
                </div>
                <p className="text-xs text-zinc-300">
                  {lang === "bn" ? "প্রবাসী আয় (রেমিট্যান্স) ও সরকারি ২.৫% প্রণোদনা সহ এক ক্লিকে হিসাব করুন" : "Calculate remittance with official Bangladesh 2.5% incentive bonus"}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 justify-center md:justify-end">
                <input
                  type="number"
                  min="1"
                  value={calcAmount}
                  onChange={(e) => setCalcAmount(Math.max(1, Number(e.target.value) || 1))}
                  className="w-24 rounded-xl border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-sm font-bold text-white text-center focus:outline-hidden"
                />
                <select
                  value={calcCurrency}
                  onChange={(e) => setCalcCurrency(e.target.value)}
                  className="rounded-xl border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-bold text-white focus:outline-hidden"
                >
                  {(bdData?.currencies || [
                    { currencyCode: "USD", nameBn: "মার্কিন ডলার", flag: "🇺🇸" },
                    { currencyCode: "EUR", nameBn: "ইউরো", flag: "🇪🇺" },
                    { currencyCode: "GBP", nameBn: "ব্রিটিশ পাউন্ড", flag: "🇬🇧" },
                    { currencyCode: "SAR", nameBn: "সৌদি রিয়াল", flag: "🇸🇦" },
                    { currencyCode: "AED", nameBn: "দুবাই দিরহাম", flag: "🇦🇪" },
                    { currencyCode: "MYR", nameBn: "মালয়েশিয়ান রিঙ্গিত", flag: "🇲🇾" },
                    { currencyCode: "SGD", nameBn: "সিঙ্গাপুর ডলার", flag: "🇸🇬" },
                    { currencyCode: "QAR", nameBn: "কাতারি রিয়াল", flag: "🇶🇦" },
                    { currencyCode: "KWD", nameBn: "কুয়েতি দিনার", flag: "🇰🇼" },
                    { currencyCode: "CAD", nameBn: "কানাডিয়ান ডলার", flag: "🇨🇦" },
                  ]).map((c: any) => (
                    <option key={c.currencyCode} value={c.currencyCode}>
                      {c.flag} {c.currencyCode} ({c.nameBn})
                    </option>
                  ))}
                </select>
                <span className="text-emerald-400 font-bold">=</span>
                <div className="rounded-xl bg-emerald-600/30 border border-emerald-500/40 px-3.5 py-1.5 text-sm font-black text-emerald-300 font-mono">
                  ৳ {totalCalculatedBdt.toLocaleString("bn-BD")} টাকা
                </div>

                <label className="flex items-center gap-1.5 text-[11px] text-zinc-400 cursor-pointer ml-1">
                  <input
                    type="checkbox"
                    checked={includeIncentive}
                    onChange={(e) => setIncludeIncentive(e.target.checked)}
                    className="rounded border-zinc-700 text-emerald-600 focus:ring-0"
                  />
                  <span>+২.৫% সরকারি বোনাস</span>
                </label>
              </div>
            </div>

            {/* Currency Rates Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {(bdData?.currencies || []).map((curr) => (
                <div
                  key={curr.currencyCode}
                  className="rounded-2xl border border-zinc-200/80 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-850 hover:border-emerald-300 transition-all shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xl">{curr.flag}</span>
                    <span className="text-[10px] font-black text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-md">
                      {curr.currencyCode}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 mt-2">
                    {curr.nameBn}
                  </h4>
                  <p className="text-base font-black text-zinc-900 dark:text-white mt-0.5 font-mono">
                    ৳ {curr.rateInBdt.toFixed(2)}
                  </p>
                  <span className="text-[10px] text-zinc-500 block mt-1">
                    ১ {curr.currencyCode} = {curr.rateInBdt} টাকা
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 text-xs">
              <Link
                href="/forex"
                className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400"
              >
                <span>সব ব্যাংক ও খোলা বাজারের রেমিট্যান্স রেট দেখুন</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
              <p className="text-[10px] text-zinc-500">
                উৎস: বাংলাদেশ ব্যাংক ও ER-API (ইন্টারব্যাংক এক্সচেঞ্জ রেট)
              </p>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* SUB-TAB 5: BAJUS GOLD & SILVER LIVE RATES */}
        {/* ============================================================== */}
        {activeTab === "gold" && (
          <div className="pt-6 space-y-4 animate-fade-in">
            {/* Gold Calculator Bar */}
            <div className="rounded-3xl bg-gradient-to-r from-amber-950 via-yellow-950 to-zinc-900 text-white p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm border border-yellow-800/40">
              <div className="space-y-1 text-center md:text-left">
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <Coins className="h-4 w-4 text-yellow-400" />
                  <span className="text-xs font-black uppercase tracking-wider text-yellow-400">
                    {lang === "bn" ? "বাজুস সোনা ও রূপা মূল্য ক্যালকুলেটর" : "BAJUS Gold & Silver Calculator"}
                  </span>
                </div>
                <p className="text-xs text-zinc-300">
                  {lang === "bn" ? "বাংলাদেশ জুয়েলার্স অ্যাসোসিয়েশন (বাজুস) নির্ধারিত সর্বশেষ অফিসিয়াল হিসাব" : "Official rates approved by Bangladesh Jewellers Association (BAJUS)"}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 justify-center md:justify-end">
                <input
                  type="number"
                  min="0.1"
                  step="0.5"
                  value={goldWeight}
                  onChange={(e) => setGoldWeight(Math.max(0.1, Number(e.target.value) || 0.1))}
                  className="w-20 rounded-xl border border-yellow-700/60 bg-zinc-800 px-3 py-1.5 text-sm font-bold text-white text-center focus:outline-hidden"
                />
                <select
                  value={goldUnit}
                  onChange={(e) => setGoldUnit(e.target.value as any)}
                  className="rounded-xl border border-yellow-700/60 bg-zinc-800 px-2.5 py-1.5 text-xs font-bold text-white focus:outline-hidden"
                >
                  <option value="bhori">ভরি (১১.৬৬৪ গ্রাম)</option>
                  <option value="gram">গ্রাম</option>
                </select>
                <select
                  value={goldCarat}
                  onChange={(e) => setGoldCarat(e.target.value as any)}
                  className="rounded-xl border border-yellow-700/60 bg-zinc-800 px-2.5 py-1.5 text-xs font-bold text-white focus:outline-hidden"
                >
                  <option value="22k">২২ ক্যারেট (হলমার্ক)</option>
                  <option value="21k">২১ ক্যারেট</option>
                  <option value="18k">১৮ ক্যারেট</option>
                  <option value="traditional">সনাতন পদ্ধতি</option>
                  <option value="silver">২২ ক্যারেট রূপা</option>
                </select>
                <span className="text-yellow-400 font-bold">=</span>
                <div className="rounded-xl bg-yellow-500/20 border border-yellow-400/50 px-3.5 py-1.5 text-sm font-black text-yellow-300 font-mono">
                  ৳ {calculatedGoldPrice.toLocaleString("bn-BD")} টাকা
                </div>
              </div>
            </div>

            {/* Gold Rate Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {(Object.keys(GOLD_RATES) as Array<keyof typeof GOLD_RATES>).map((key) => {
                const item = GOLD_RATES[key];
                const isSelected = goldCarat === key;
                return (
                  <div
                    key={key}
                    onClick={() => setGoldCarat(key)}
                    className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                      isSelected
                        ? "border-yellow-500 bg-yellow-50/70 dark:bg-yellow-950/30 shadow-xs ring-2 ring-yellow-400/30"
                        : "border-zinc-200/90 bg-white dark:border-zinc-800 dark:bg-zinc-850 hover:border-yellow-300 shadow-2xs"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-zinc-900 dark:text-zinc-100">
                        {item.nameBn}
                      </span>
                      <span className="text-[10px] font-bold text-yellow-800 dark:text-yellow-300 bg-yellow-100/80 dark:bg-yellow-900/60 px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    </div>

                    <p className="text-xl font-black text-yellow-900 dark:text-yellow-200 mt-2 font-mono">
                      ৳ {item.perBhori.toLocaleString("bn-BD")}
                    </p>
                    <span className="text-[11px] text-zinc-500 block mt-0.5">
                      প্রতি ভরি (১১.৬৬৪ গ্রাম)
                    </span>

                    <div className="mt-2.5 pt-2 border-t border-zinc-100 dark:border-zinc-800 text-[10px] text-zinc-600 dark:text-zinc-400 flex justify-between">
                      <span>প্রতি গ্রাম:</span>
                      <span className="font-mono font-bold">৳ {item.perGram.toLocaleString("bn-BD")}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 text-xs">
              <span className="text-xs text-yellow-800 dark:text-yellow-300 font-bold flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-yellow-600" />
                <span>হলমার্কযুক্ত স্বর্ণ ক্রয় করলে বিক্রয়ের সময় সর্বোচ্চ মূল্য ফেরত নিশ্চিত হয়।</span>
              </span>
              <p className="text-[10px] text-zinc-500">
                উৎস: বাংলাদেশ জুয়েলার্স অ্যাসোসিয়েশন (BAJUS) অফিসিয়াল প্রজ্ঞাপন
              </p>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* SUB-TAB 6: DAILY KITCHEN MARKET & TCB ESSENTIALS */}
        {/* ============================================================== */}
        {activeTab === "kitchen" && (
          <div className="pt-6 space-y-4 animate-fade-in">
            {/* TCB Truck Sale Banner */}
            <div className="rounded-3xl bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-emerald-500/30 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-emerald-200 border border-emerald-400/30">
                    টিসিবি ভর্তুকিমূল্য
                  </span>
                  <span className="text-xs text-emerald-200 font-bold">সারাদেশে ৫০+ পয়েন্ট</span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-white">
                  টিসিবির ন্যায্যমূল্যের পণ্য ও কাঁচাবাজারের দৈনিক দর
                </h3>
                <p className="text-xs text-emerald-100/90 leading-relaxed max-w-xl">
                  সাধারণ ভোক্তার সাশ্রয়ে ট্রেডিং কর্পোরেশন অব বাংলাদেশ (টিসিবি) ট্রাক সেল ও খোলা বাজারের নিত্যপণ্যের খুচরা দর।
                </p>
              </div>

              <Link
                href="/tcb-trucks"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-black text-emerald-950 shadow-md hover:bg-emerald-50 active:scale-95 transition-all"
              >
                <span>টিসিবির ট্রাক স্পট দেখুন</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Commodities Table Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {KITCHEN_COMMODITIES.map((c, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-zinc-200/90 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-850 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all flex flex-col justify-between space-y-2.5 shadow-2xs"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-xs font-black text-zinc-900 dark:text-zinc-100">
                        {c.nameBn}
                      </h4>
                      <span className="text-[10px] text-zinc-500 font-medium">প্রতি {c.unitBn}</span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md dark:text-emerald-300">
                      {c.tag}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 bg-zinc-50 dark:bg-zinc-800/60 p-2 rounded-xl text-center">
                    <div>
                      <span className="text-[9px] text-zinc-400 block font-bold">টিসিবি রেট</span>
                      <p className="text-sm font-black text-emerald-700 dark:text-emerald-400 font-mono">
                        ৳{c.tcbPrice}
                      </p>
                    </div>
                    <div className="border-l border-zinc-200 dark:border-zinc-700">
                      <span className="text-[9px] text-zinc-400 block font-bold">খুচরা বাজার</span>
                      <p className="text-sm font-black text-zinc-800 dark:text-zinc-200 font-mono">
                        ৳{c.marketPrice}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-1 border-t border-zinc-100 dark:border-zinc-800">
                    <span className="text-zinc-500">টিসিবিতে সাশ্রয়:</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                      ৳{c.savings} টাকা / {c.unitBn}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-1 text-xs">
              <span className="text-xs text-zinc-600 dark:text-zinc-400">
                ডিলারের কাছে ফ্যামিলি কার্ড দেখালে নির্ধারিত কোটায় একবারে প্যাকেজ কেনা যায়।
              </span>
              <p className="text-[10px] text-zinc-500">
                উৎস: কৃষি বিপণন অধিদপ্তর ও টিসিবি তথ্য কোষ
              </p>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* SUB-TAB 7: FUEL & LPG PRICES */}
        {/* ============================================================== */}
        {activeTab === "fuel" && (
          <div className="pt-6 space-y-4 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {(bdData?.fuelPrices || [
                { itemBn: "ডিজেল (Diesel)", price: "১০৫.৫০ ৳ / লিটার", unitBn: "লিটার", authorityBn: "বিপিসি", effectiveFrom: "১ জানুয়ারি ২০২৬" },
                { itemBn: "অকটেন (Octane)", price: "১২৫.০০ ৳ / লিটার", unitBn: "লিটার", authorityBn: "বিপিসি", effectiveFrom: "১ জানুয়ারি ২০২৬" },
                { itemBn: "পেট্রোল (Petrol)", price: "১২১.০০ ৳ / লিটার", unitBn: "লিটার", authorityBn: "বিপিসি", effectiveFrom: "১ জানুয়ারি ২০২৬" },
                { itemBn: "কেরোসিন (Kerosene)", price: "১০৫.৫০ ৳ / লিটার", unitBn: "লিটার", authorityBn: "বিপিসি", effectiveFrom: "১ জানুয়ারি ২০২৬" },
                { itemBn: "এলপিজি সিলিন্ডার (১২ কেজি)", price: "১,৪৫৫.০০ ৳ / বোতল", unitBn: "১২ কেজি বোতল", authorityBn: "বিইআরসি", effectiveFrom: "চলতি মাস" },
                { itemBn: "অটোগ্যাস (সিএনজি বিকল্প)", price: "৬৬.৬৫ ৳ / লিটার", unitBn: "লিটার", authorityBn: "বিইআরসি", effectiveFrom: "চলতি মাস" },
              ]).map((fp: any, i: number) => (
                <div
                  key={i}
                  className="rounded-2xl border border-teal-200/80 bg-teal-50/40 p-4 dark:border-teal-900/50 dark:bg-teal-950/20 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-teal-900 dark:text-teal-200">
                        {fp.itemBn}
                      </span>
                      <span className="text-[10px] text-teal-700 dark:text-teal-300 font-bold bg-white dark:bg-zinc-800 px-2.5 py-0.5 rounded-full border border-teal-200 dark:border-teal-800">
                        {fp.unitBn}
                      </span>
                    </div>
                    <p className="text-2xl font-black text-zinc-950 dark:text-zinc-50 mt-2 font-mono">
                      {fp.price}
                    </p>
                  </div>
                  <div className="mt-3 text-[10px] text-zinc-500 space-y-0.5 border-t border-teal-100 dark:border-teal-900/40 pt-2">
                    <p>• {fp.effectiveFrom}</p>
                    <p>• কর্তৃপক্ষ: {fp.authorityBn}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CNG Rationing Alert Note */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 rounded-2xl bg-teal-50 p-3 text-xs text-teal-950 dark:bg-teal-950/30 dark:text-teal-200 border border-teal-200/80 dark:border-teal-900/40">
              <div className="flex items-center gap-2">
                <span className="font-black text-sm">⏱️</span>
                <span>
                  <strong>সিএনজি গ্যাস রেশনিং নোটিশ:</strong> প্রতিদিন বিকেল ৫:০০ টা থেকে রাত ৯:০০ টা পর্যন্ত সিএনজি পাম্পে গ্যাস সরবরাহ বন্ধ থাকে।
                </span>
              </div>
              <Link
                href="/gas-water"
                className="text-teal-700 hover:text-teal-800 dark:text-teal-300 font-bold text-[11px] underline shrink-0"
              >
                লাইভ গ্যাস প্রেশার ট্র্যাকার →
              </Link>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* SUB-TAB 8: PUBLIC HOLIDAYS CALENDAR & GAZETTE COUNTDOWN */}
        {/* ============================================================== */}
        {activeTab === "holidays" && (
          <div className="pt-6 space-y-5 animate-fade-in">
            {/* Top Announcement Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-3xl bg-linear-to-r from-purple-900 via-indigo-900 to-purple-950 text-white p-4 sm:p-5 shadow-sm">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-800/80 border border-purple-700 shadow-inner">
                  <Calendar className="h-6 w-6 text-purple-200" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs uppercase font-extrabold tracking-wider text-purple-300">
                      {lang === "bn" ? "জনপ্রশাসন মন্ত্রণালয় সরকারি গ্যাজেট" : "MoPA Official Gazette"}
                    </span>
                    <span className="rounded-full bg-purple-500/30 px-2.5 py-0.5 text-[10px] font-bold text-purple-200 border border-purple-400/30">
                      লাইভ কাউন্টডাউন
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-black text-white mt-0.5">
                    {lang === "bn" ? "বাংলাদেশ সরকারি ও জাতীয় ছুটির তালিকা" : "Bangladesh Public Holidays & Gazette"}
                  </p>
                </div>
              </div>

              <Link
                href="/market-holidays"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-purple-950 hover:bg-purple-50 shadow-xs transition-colors self-start sm:self-auto shrink-0"
              >
                <span>{lang === "bn" ? "মার্কেট ও সাপ্তাহিক ছুটির দিন" : "Market Weekly Holidays"}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* UPCOMING NEXT HOLIDAY HERO HIGHLIGHT */}
            {nextHoliday && (
              <div className="rounded-3xl border border-purple-300/80 dark:border-purple-800/80 bg-linear-to-br from-purple-50 via-white to-indigo-50/50 dark:from-purple-950/40 dark:via-zinc-900 dark:to-indigo-950/30 p-5 sm:p-6 shadow-md relative overflow-hidden">
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-600 text-white px-3 py-1 text-xs font-black shadow-xs">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>পরবর্তী সরকারি ছুটি</span>
                      </span>
                      <span className="rounded-full bg-purple-100 text-purple-800 dark:bg-purple-900/60 dark:text-purple-300 border border-purple-300 dark:border-purple-800 px-2.5 py-0.5 text-xs font-bold">
                        {nextHoliday.typeBn || "সাধারণ ছুটি"}
                      </span>
                      {nextHoliday.dayOfWeekBn && (
                        <span className="text-xs text-zinc-600 dark:text-zinc-400 font-bold">
                          • {nextHoliday.dayOfWeekBn}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                      {nextHoliday.nameBn}
                    </h3>

                    <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-bold">
                      <Calendar className="h-4 w-4 text-purple-600" />
                      <span>{formatHolidayDateBn(nextHoliday.date)}</span>
                      <span className="text-zinc-400 dark:text-zinc-500 font-normal">({nextHoliday.nameEn})</span>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 bg-white/80 dark:bg-zinc-800/80 p-3 rounded-2xl border border-purple-100 dark:border-purple-900/40">
                      🏛️ <strong>প্রভাব ও সেবা:</strong> {nextHoliday.affectedServices}
                    </p>
                  </div>

                  {/* Countdown Card */}
                  <div className="shrink-0 flex md:flex-col items-center justify-center bg-purple-600 text-white rounded-3xl p-5 sm:p-6 shadow-lg min-w-[170px] text-center">
                    {nextHoliday.daysRemaining === 0 ? (
                      <div>
                        <span className="text-4xl">🎉</span>
                        <p className="text-base font-black mt-1">আজকে ছুটি!</p>
                        <span className="text-[11px] text-purple-200 block">সকল অফিস ও ব্যাংক বন্ধ</span>
                      </div>
                    ) : nextHoliday.daysRemaining === 1 ? (
                      <div>
                        <span className="text-4xl">⏰</span>
                        <p className="text-base font-black mt-1">আগামীকাল ছুটি!</p>
                        <span className="text-[11px] text-purple-200 block">১ দিন বাকি</span>
                      </div>
                    ) : (
                      <div>
                        <span className="text-[11px] text-purple-200 uppercase tracking-widest font-black block">
                          কাউন্টডাউন
                        </span>
                        <p className="text-4xl sm:text-5xl font-black font-mono mt-0.5">
                          {toBnDigit(nextHoliday.daysRemaining || 0)}
                        </p>
                        <p className="text-xs font-bold text-purple-100 mt-0.5">দিন বাকি</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Filter and Search Navigation */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto scrollbar-none pb-1">
                <button
                  onClick={() => setHolidayTab("upcoming")}
                  className={`rounded-2xl px-4 py-2 text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    holidayTab === "upcoming"
                      ? "bg-purple-600 text-white shadow-xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  ✨ আসন্ন ছুটি ({toBnDigit(upcomingHolidays.length)}টি)
                </button>
                <button
                  onClick={() => setHolidayTab("all")}
                  className={`rounded-2xl px-4 py-2 text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    holidayTab === "all"
                      ? "bg-purple-600 text-white shadow-xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  📅 সম্পূর্ণ ক্যালেন্ডার ({toBnDigit(holidaysList.length)}টি)
                </button>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-400" />
                <input
                  type="text"
                  value={holidaySearch}
                  onChange={(e) => setHolidaySearch(e.target.value)}
                  placeholder="ছুটির নাম খুঁজুন..."
                  className="w-full rounded-2xl border border-zinc-200 bg-white py-1.5 pl-8 pr-3 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden"
                />
              </div>
            </div>

            {/* Holidays Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {holidaysList
                .filter((h) => {
                  if (holidayTab === "upcoming" && !h.isUpcoming) return false;
                  if (holidaySearch.trim()) {
                    const q = holidaySearch.toLowerCase();
                    return (
                      h.nameBn.toLowerCase().includes(q) ||
                      h.nameEn.toLowerCase().includes(q) ||
                      h.date.toLowerCase().includes(q)
                    );
                  }
                  return true;
                })
                .map((h, i) => (
                  <div
                    key={i}
                    className={`rounded-2xl border p-4 transition-all flex flex-col justify-between ${
                      h.isUpcoming
                        ? "border-purple-300 bg-purple-50/40 dark:border-purple-900/60 dark:bg-purple-950/20 shadow-xs"
                        : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-850 opacity-75"
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-base font-bold ${
                            h.isUpcoming
                              ? "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300"
                              : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
                          }`}>
                            📅
                          </span>
                          <div>
                            <h4 className="text-sm font-black text-zinc-900 dark:text-zinc-100 leading-snug">
                              {lang === "bn" ? h.nameBn : h.nameEn}
                            </h4>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className="text-xs font-bold text-purple-700 dark:text-purple-400">
                                {formatHolidayDateBn(h.date)}
                              </span>
                              {h.dayOfWeekBn && (
                                <span className="text-[11px] text-zinc-500 font-semibold">
                                  ({h.dayOfWeekBn})
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {h.isUpcoming ? (
                          <span className="rounded-full bg-purple-600 text-white text-[10px] font-black px-2.5 py-1 whitespace-nowrap shadow-2xs">
                            {h.daysRemaining === 0
                              ? "আজকে ছুটি!"
                              : h.daysRemaining === 1
                              ? "আগামীকাল"
                              : `${toBnDigit(h.daysRemaining || 0)} দিন বাকি`}
                          </span>
                        ) : (
                          <span className="rounded-full bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400 text-[10px] font-bold px-2 py-0.5 whitespace-nowrap">
                            ✓ সম্পন্ন
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-zinc-600 dark:text-zinc-400 bg-white/70 dark:bg-zinc-800/70 p-2.5 rounded-xl border border-zinc-100 dark:border-zinc-750">
                        🏛️ <strong>{lang === "bn" ? "প্রভাব:" : "Impact:"}</strong> {h.affectedServices}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 9: CONSOLIDATED EMERGENCY 999 & LIFELINE HELPLINES */}
        {/* ============================================================== */}
        {activeTab === "emergency" && (
          <div className="pt-6 space-y-5 animate-fade-in">
            {/* National 999 Hero Banner */}
            <div className="rounded-3xl bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 text-white p-5 sm:p-6 shadow-md relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative z-10">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-white/20 px-3 py-0.5 text-[11px] font-black uppercase tracking-wider text-rose-100 backdrop-blur-md">
                      টোল-ফ্রি জাতীয় হেল্পলাইন
                    </span>
                    <span className="text-xs text-rose-100 font-bold">২৪ ঘণ্টা / ৭ দিন</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    জরুরি পুলিশ, ফায়ার সার্ভিস বা অ্যাম্বুলেন্স: ৯৯৯
                  </h3>
                  <p className="text-xs sm:text-sm text-rose-100 leading-relaxed max-w-2xl">
                    যেকোনো মোবাইল অপারেটর থেকে কোনো ব্যালেন্স ছাড়াই কল করা যায়। যেকোনো জীবনরক্ষাকারী বিপদে তাৎক্ষণিক কল করুন।
                  </p>
                </div>

                <a
                  href="tel:999"
                  className="shrink-0 inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-3.5 text-base font-black text-rose-600 shadow-xl hover:bg-rose-50 active:scale-95 transition-all"
                >
                  <PhoneCall className="h-5 w-5 text-rose-600 animate-pulse" />
                  <span>কল করুন: ৯৯৯</span>
                </a>
              </div>
            </div>

            {/* Essential National Helplines Grid */}
            <div className="space-y-2">
              <h4 className="text-xs font-black uppercase tracking-wider text-zinc-500">
                সরকারি জরুরি ও নাগরিক সহায়তা হটলাইনসমূহ:
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {EMERGENCY_HELPLINES.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-zinc-200/90 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-850 flex flex-col justify-between hover:border-rose-300 dark:hover:border-rose-900/60 transition-all space-y-3"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-black text-rose-600 dark:text-rose-400 font-mono">
                          📞 {item.number}
                        </span>
                        <span className="rounded-full bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300 text-[10px] font-bold px-2.5 py-0.5 border border-rose-200 dark:border-rose-900">
                          {item.badgeBn}
                        </span>
                      </div>
                      <h4 className="text-xs font-black text-zinc-900 dark:text-zinc-100 mt-2">
                        {item.titleBn}
                      </h4>
                      <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                        {item.descBn}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2.5 border-t border-zinc-100 dark:border-zinc-800">
                      <span className="text-[10px] text-zinc-500 font-medium">{item.hours}</span>
                      <a
                        href={`tel:${item.number}`}
                        className="inline-flex items-center gap-1 rounded-full bg-rose-600 hover:bg-rose-700 px-3.5 py-1 text-xs font-bold text-white shadow-2xs transition-colors"
                      >
                        <PhoneCall className="h-3 w-3" />
                        <span>কল করুন</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Emergency Department Navigators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <Link
                href="/blood"
                className="rounded-2xl border border-zinc-200/90 bg-white p-4 hover:border-rose-300 dark:border-zinc-800 dark:bg-zinc-850 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center dark:bg-rose-950/50">
                    <HeartPulse className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">
                      জরুরি রক্তের রিকুয়েস্ট বোর্ড
                    </h4>
                    <p className="text-[11px] text-zinc-500">লাইভ ডোনার ও রক্তের প্রয়োজন</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:text-rose-600 transition-colors" />
              </Link>

              <Link
                href="/ambulance"
                className="rounded-2xl border border-zinc-200/90 bg-white p-4 hover:border-emerald-300 dark:border-zinc-800 dark:bg-zinc-850 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center dark:bg-emerald-950/50">
                    <Hospital className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">
                      লাইভ অ্যাম্বুলেন্স ট্র্যাকার
                    </h4>
                    <p className="text-[11px] text-zinc-500">আইসিইউ, কার্ডিয়াক ও লাশবাহী ফ্লীট</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:text-emerald-600 transition-colors" />
              </Link>

              <Link
                href="/search?category=police"
                className="rounded-2xl border border-zinc-200/90 bg-white p-4 hover:border-blue-300 dark:border-zinc-800 dark:bg-zinc-850 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center dark:bg-blue-950/50">
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">
                      থানা ও পুলিশ ফাঁড়ি
                    </h4>
                    <p className="text-[11px] text-zinc-500">ডিউটি অফিসার ও ওসি নম্বর</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:text-blue-600 transition-colors" />
              </Link>
            </div>
          </div>
        )}

        {/* TAB 6: LIVE CITIZEN NOTICES (GROUND BULLETINS) */}
        {/* ============================================================== */}
        {activeTab === "notices" && (
          <div className="pt-6 space-y-4 animate-fade-in">
            <div className="flex items-center justify-between">
              <p className="text-xs text-zinc-500">
                {lang === "bn"
                  ? "সাধারণ নাগরিকদের সরাসরি মাঠ পর্যায়ের আপডেট ও নোটিশ (লগইন ছাড়াই পোস্ট করুন):"
                  : "Ground updates & alerts submitted directly by local citizens:"}
              </p>
              <button
                onClick={() => setShowNoticeModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-blue-700 transition-all"
              >
                <MessageSquarePlus className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "নোটিশ পোস্ট করুন" : "Post Notice"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {notices.map((n) => (
                <div
                  key={n.id}
                  className="rounded-2xl border border-zinc-200/90 bg-zinc-50/60 p-4 flex flex-col justify-between hover:border-blue-300 dark:border-zinc-800 dark:bg-zinc-850 transition-all"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full dark:bg-blue-950 dark:text-blue-300">
                        📍 {n.banglaArea || n.area}
                      </span>
                      <span className="text-[10px] text-zinc-400">{n.timeAgo}</span>
                    </div>
                    <p className="text-xs text-zinc-800 dark:text-zinc-200 font-medium leading-relaxed pt-1">
                      {n.message}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-zinc-200/60 dark:border-zinc-750 flex items-center justify-between text-[11px] text-zinc-500">
                    <span>পোস্টকারী: {n.author}</span>
                    <button
                      onClick={() => handleNoticeUpvote(n.id)}
                      className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-bold dark:text-blue-400 transition-colors"
                    >
                      <ThumbsUp className="h-3 w-3" />
                      <span>{n.upvotes} সহায়ক</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {noticeToast && (
              <div className="rounded-xl bg-blue-600 p-2 text-center text-xs font-bold text-white shadow-xs">
                ✓ আপনার নোটিশ লাইভ পোস্ট হয়েছে! ধন্যবাদ।
              </div>
            )}
          </div>
        )}
      </div>

      {/* Notice Submission Modal */}
      {showNoticeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fade-in">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "এলাকার লাইভ আপডেট পোস্ট করুন" : "Post Local Live Update"}
              </h3>
              <button
                onClick={() => setShowNoticeModal(false)}
                className="rounded-full p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handlePostNotice} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                  এলাকা বা স্থান (উদা: ধানমন্ডি ২৭, মিরপুর ১০)
                </label>
                <input
                  type="text"
                  required
                  value={areaInput}
                  onChange={(e) => setAreaInput(e.target.value)}
                  placeholder="যেমন: কারওয়ান বাজার মোড়"
                  className="w-full rounded-xl border border-zinc-200 p-2.5 bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                  আপনার বার্তা বা নোটিশ
                </label>
                <textarea
                  required
                  rows={3}
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="যেমন: বিদ্যুৎ এসেছে, দোকানপাট ও লিফট খোলা আছে..."
                  className="w-full rounded-xl border border-zinc-200 p-2.5 bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                  আপনার নাম (ঐচ্ছিক)
                </label>
                <input
                  type="text"
                  value={authorInput}
                  onChange={(e) => setAuthorInput(e.target.value)}
                  placeholder="উদা: সাজিদ"
                  className="w-full rounded-xl border border-zinc-200 p-2.5 bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNoticeModal(false)}
                  className="rounded-xl border px-4 py-2 font-bold text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={submittingNotice || !messageInput.trim()}
                  className="rounded-xl bg-blue-600 px-5 py-2 font-bold text-white hover:bg-blue-700 disabled:opacity-50 transition-colors"
                >
                  {submittingNotice ? "পোস্ট হচ্ছে..." : "পোস্ট করুন"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
