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
} from "lucide-react";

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
    "night" | "traffic" | "gas_water" | "emergency" | "notices"
  >("night");

  // =========================================================================
  // 2. NIGHT OWL 24/7 ESSENTIALS
  // =========================================================================
    const [gasWaterFilter, setGasWaterFilter] = useState<"all" | "gas" | "water">("all");

  const GAS_AND_WATER_DATA = [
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
      <div className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-7 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 transition-all">
        {/* Header & Clean Segmented Control */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 pb-5 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-black tracking-wider uppercase text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full dark:bg-emerald-950 dark:text-emerald-300">
                {lang === "bn" ? "লাইভ সিটি পালস ও নাগরিক লাইফলাইন" : "Live City Pulse & Essentials"}
              </span>
            </div>
            <h2 className="text-lg sm:text-2xl font-black text-zinc-900 dark:text-zinc-50 mt-1">
              {lang === "bn" ? "২৪/৭ জরুরি সেবা, গ্যাস-পানি, ট্রাফিক ও নাগরিক ৯৯৯" : "24/7 Places, Gas & Water, Traffic & Emergency 999"}
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
              {lang === "bn"
                ? "তিতাস গ্যাস প্রেশার, ওয়াসা পানি ও পানির গাড়ি, রাতের ফার্মেসি-হাসপাতাল এবং লাইভ ট্রাফিক।"
                : "Late-night spots, road conditions & essential urban lifeline."}
            </p>
          </div>

          {/* Clean Segmented Tab Bar (5 Distinct Tabs) */}
          <div className="flex items-center gap-1 bg-zinc-100 p-1.5 rounded-2xl dark:bg-zinc-800 overflow-x-auto scrollbar-none self-start md:self-auto shadow-inner">
            <button
              onClick={() => setActiveTab("night")}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === "night"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <Moon className="h-3.5 w-3.5 text-indigo-500" />
              <span>{lang === "bn" ? "🌙 রাত জাগা ঢাকা (২৪/৭)" : "Night 24/7"}</span>
            </button>

            <button
              onClick={() => setActiveTab("traffic")}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === "traffic"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <Car className="h-3.5 w-3.5 text-amber-500" />
              <span>{lang === "bn" ? "🚦 লাইভ রোড ট্রাফিক" : "Live Traffic"}</span>
            </button>

            <button
              onClick={() => setActiveTab("gas_water")}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === "gas_water"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <Droplets className="h-3.5 w-3.5 text-sky-500" />
              <span>{lang === "bn" ? "🚰 গ্যাস ও পানি লাইভ" : "Gas & Water"}</span>
            </button>

            <button
              onClick={() => setActiveTab("emergency")}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === "emergency"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <Siren className="h-3.5 w-3.5 text-rose-500" />
              <span>{lang === "bn" ? "🚨 জরুরি ৯৯৯ ও রক্ত" : "Emergency 999"}</span>
            </button>

            <button
              onClick={() => setActiveTab("notices")}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === "notices"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <MessageSquarePlus className="h-3.5 w-3.5 text-blue-500" />
              <span>{lang === "bn" ? "📢 নাগরিক লাইভ নোটিশ" : "Live Notices"}</span>
            </button>
          </div>
        </div>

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
        {/* TAB 3.5: GAS & WATER LIVE UPDATES (TITAS & WASA) */}
        {/* ============================================================== */}
        {activeTab === "gas_water" && (
          <div className="pt-6 space-y-4 animate-fade-in">
            {/* Top Control Bar with Category Filters & Link to Full Page */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-sky-50 via-teal-50 to-orange-50 p-4 rounded-2xl border border-sky-200/80 dark:border-sky-900/40 dark:from-sky-950/30 dark:to-zinc-900">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-600" />
                </span>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-sky-900 dark:text-sky-300">
                    {lang === "bn" ? "তিতাস গ্যাস প্রেশার, এলপিজি ও ওয়াসা পানি লাইভ মনিটর" : "Titas Gas Pressure, LPG & WASA Water Monitor"}
                  </h3>
                  <span className="text-[10px] text-zinc-500">
                    {lang === "bn" ? "জরুরি পানির গাড়ি ও গ্যাস লিকেজ সরাসরি হটলাইন" : "Direct hotlines for water bowzers & gas leaks"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                <button
                  onClick={() => setGasWaterFilter("all")}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-all ${
                    gasWaterFilter === "all"
                      ? "bg-sky-600 text-white shadow-2xs"
                      : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  সব ({GAS_AND_WATER_DATA.length})
                </button>
                <button
                  onClick={() => setGasWaterFilter("gas")}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-all ${
                    gasWaterFilter === "gas"
                      ? "bg-sky-600 text-white shadow-2xs"
                      : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  🔥 তিতাস ও এলপিজি গ্যাস
                </button>
                <button
                  onClick={() => setGasWaterFilter("water")}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-all ${
                    gasWaterFilter === "water"
                      ? "bg-sky-600 text-white shadow-2xs"
                      : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  🚰 ওয়াসা পানি ও বাউজার
                </button>
              </div>
            </div>

            {/* Quick Emergency Calling Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <a
                href="tel:16162"
                className="flex items-center gap-2 p-3 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/60 hover:border-sky-400 transition-all group"
              >
                <div className="h-8 w-8 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Phone className="h-4 w-4" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] text-zinc-500 block truncate">ওয়াসা পানির গাড়ি</span>
                  <strong className="text-xs text-sky-900 dark:text-sky-300 font-mono font-black">১৬১৬২</strong>
                </div>
              </a>

              <a
                href="tel:16496"
                className="flex items-center gap-2 p-3 rounded-2xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800/60 hover:border-orange-400 transition-all group"
              >
                <div className="h-8 w-8 rounded-xl bg-orange-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Flame className="h-4 w-4" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] text-zinc-500 block truncate">তিতাস গ্যাস কন্ট্রোল</span>
                  <strong className="text-xs text-orange-900 dark:text-orange-300 font-mono font-black">১৬৪৯৬</strong>
                </div>
              </a>

              <a
                href="tel:16575"
                className="flex items-center gap-2 p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 hover:border-emerald-400 transition-all group"
              >
                <div className="h-8 w-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Phone className="h-4 w-4" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] text-zinc-500 block truncate">এলপিজি ভোক্তা অধিকার</span>
                  <strong className="text-xs text-emerald-900 dark:text-emerald-300 font-mono font-black">১৬৫৭৫</strong>
                </div>
              </a>

              <a
                href="tel:16161"
                className="flex items-center gap-2 p-3 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/60 hover:border-teal-400 transition-all group"
              >
                <div className="h-8 w-8 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Droplets className="h-4 w-4" />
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
        {/* TAB 4: CONSOLIDATED EMERGENCY 999 & LIFELINE HELPLINES */}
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
