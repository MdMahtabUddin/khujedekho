// lib/govServicesSeo.ts - Comprehensive SEO Metadata & Structured Data for 17 Bangladesh Govt & Civic Service Hubs
import type { Metadata } from "next";

export interface GovServiceSeoItem {
  tab: string;
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  serviceNameBn: string;
}

export const GOV_SERVICES_SEO: Record<string, GovServiceSeoItem> = {
  jobs: {
    tab: "jobs",
    slug: "gov-services-jobs",
    title: "চলমান সরকারি চাকরির সার্কুলার, বিসিএস ও ব্যাংক নিয়োগ বিজ্ঞপ্তি ২০২৬",
    description:
      "বাংলাদেশের সকল মন্ত্রণালয়, অধিদপ্তর, বিসিএস (BPSC), সরকারি ব্যাংক, প্রাথমিক শিক্ষক ও টেলিটক (alljobs.teletalk.com.bd) অনলাইন চাকরির সর্বশেষ নিয়োগ বিজ্ঞপ্তি ও আবেদনের শেষ তারিখ।",
    keywords: [
      "সরকারি চাকরির সার্কুলার ২০২৬",
      "আজকের সরকারি চাকরির খবর",
      "govt job circular 2026 bangladesh",
      "teletalk job apply",
      "বিসিএস সার্কুলার",
      "প্রাইমারি শিক্ষক নিয়োগ",
      "khujedekho jobs",
    ],
    serviceNameBn: "সরকারি চাকরি ও নিয়োগ বিজ্ঞপ্তি",
  },
  education: {
    tab: "education",
    slug: "gov-services-education",
    title: "শিক্ষা বোর্ড ফলাফল (SSC/HSC), জাতীয় বিশ্ববিদ্যালয় ও পাবলিক বিশ্ববিদ্যালয় ভর্তি গাইড",
    description:
      "এসএসসি, এইচএসসি ও সমমান পরীক্ষার ফলাফল দেখার নিয়ম, একাদশ শ্রেণি ভর্তি, ঢাবি, বুয়েট, মেডিকেল (DGME) ও জিএসটি গুচ্ছ বিশ্ববিদ্যালয় ভর্তি সার্কুলার ও সময়সূচী।",
    keywords: [
      "শিক্ষা বোর্ড ফলাফল",
      "ssc hsc result bd",
      "পাবলিক বিশ্ববিদ্যালয় ভর্তি ২০২৬",
      "জিএসটি গুচ্ছ ভর্তি",
      "মেডিকেল ভর্তি বিজ্ঞপ্তি",
      "educationboardresults gov bd",
    ],
    serviceNameBn: "শিক্ষা বোর্ড ফলাফল ও বিশ্ববিদ্যালয় ভর্তি",
  },
  prizebond: {
    tab: "prizebond",
    slug: "gov-services-prizebond",
    title: "১০০ টাকা প্রাইজবন্ড ড্র ফলাফল ও অনলাইন নম্বর চেকার (বাংলাদেশ ব্যাংক)",
    description:
      "বাংলাদেশ ব্যাংকের ১০০ টাকা মূল্যমানের প্রাইজবন্ড ড্রয়ের সর্বশেষ ফলাফল, বিজয়ী নম্বর মেলানোর অটোমেটিক চেকার এবং পুরস্কারের অর্থ দাবির নিয়মাবলী।",
    keywords: [
      "প্রাইজবন্ড ফলাফল",
      "prize bond result bangladesh",
      "১০০ টাকার প্রাইজবন্ড ড্র",
      "প্রাইজবন্ড চেকার",
      "bangladesh bank prize bond draw",
    ],
    serviceNameBn: "প্রাইজবন্ড ড্র ফলাফল ও চেকার",
  },
  smart_tools: {
    tab: "smart_tools",
    slug: "gov-services-smart_tools",
    title: "জমি পরিমাপ (শতাংশ-কাঠা-বিঘা), বিদ্যুৎ বিল, যাকাত ও বয়স ক্যালকুলেটর",
    description:
      "শতাংশ, কাঠা, বিঘা ও বর্গফুট জমি পরিমাপ ক্যালকুলেটর, বিইআরসি (BERC) স্ল্যাব অনুযায়ী আবাসিক বিদ্যুৎ বিল হিসাব, স্বর্ণ-রূপার নিসাব অনুযায়ী যাকাত ও নিখুঁত বয়স ক্যালকুলেটর।",
    keywords: [
      "জমি মাপার ক্যালকুলেটর",
      "land calculator bangladesh",
      "শতাংশ কাঠা বিঘা হিসাব",
      "বিদ্যুৎ বিল ক্যালকুলেটর",
      "যাকাত ক্যালকুলেটর বাংলাদেশ",
      "বয়স ক্যালকুলেটর",
    ],
    serviceNameBn: "স্মার্ট নাগরিক ক্যালকুলেটর ও টুলস",
  },
  share_market: {
    tab: "share_market",
    slug: "gov-services-share_market",
    title: "ঢাকা স্টক এক্সচেঞ্জ (DSE) শেয়ার বাজার সূচক, টপ গেইনার ও বিও অ্যাকাউন্ট গাইড",
    description:
      "ঢাকা স্টক এক্সচেঞ্জ (DSE) ও চট্টগ্রাম স্টক এক্সচেঞ্জ (CSE) লাইভ সূচক (DSEX), আজকের শীর্ষ লেনদেনকৃত শেয়ার, আইপিও (IPO) আবেদন ও বিও (BO) অ্যাকাউন্ট খোলার নিয়ম।",
    keywords: [
      "শেয়ার বাজার আজকের খবর",
      "dhaka stock exchange live",
      "dse share price today",
      "ডিএসই সূচক লাইভ",
      "বিও অ্যাকাউন্ট খোলার নিয়ম",
    ],
    serviceNameBn: "শেয়ার বাজার ও ডিএসই আপডেট",
  },
  tax_bills: {
    tab: "tax_bills",
    slug: "gov-services-tax_bills",
    title: "ই-রিটার্ন আয়কর হিসাব, ই-টিন (e-TIN) ও ইউটিলিটি বিল পরিশোধ নির্দেশিকা",
    description:
      "জাতীয় রাজস্ব বোর্ড (NBR) অনলাইন ই-রিটার্ন দাখিল, করমুক্ত আয়ের সীমা, ই-টিন সনদ, ভ্যাট চালান কোড এবং গ্যাস-পানি-বিদ্যুৎ বিল পরিশোধের সরকারি নিয়মাবলী।",
    keywords: [
      "ই রিটার্ন দাখিল নিয়ম",
      "income tax return bangladesh",
      "e-tin registration bd",
      "আয়কর ক্যালকুলেটর বাংলাদেশ",
      "nbr etax service",
    ],
    serviceNameBn: "আয়কর, ই-রিটার্ন ও ইউটিলিটি বিল গাইড",
  },
  health_vaccine: {
    tab: "health_vaccine",
    slug: "gov-services-health_vaccine",
    title: "সরকারি ইপিআই (EPI) টিকাদান সময়সূচী, সুরক্ষা ও জরায়ুমুখ ক্যান্সার (HPV) ভ্যাকসিন",
    description:
      "নবজাতক ও শিশুদের সরকারি বিনামূল্যে ইপিআই (EPI) টিকার পূর্ণাঙ্গ চার্ট, ভ্যাকসিন রেজিস্ট্রেশন (vaxepi.gov.bd), এইচপিভি টিকা ও সরকারি স্বাস্থ্যসেবা নির্দেশিকা।",
    keywords: [
      "শিশুদের টিকার তালিকা",
      "epi vaccination schedule bangladesh",
      "vaxepi নিবন্ধন",
      "hpv vaccine bangladesh",
      "সরকারি টিকা কার্ড ডাউনলোড",
    ],
    serviceNameBn: "সরকারি টিকাদান ও স্বাস্থ্যসেবা",
  },
  nid: {
    tab: "nid",
    slug: "gov-services-nid",
    title: "নতুন ভোটার নিবন্ধন, এনআইডি (NID) সংশোধন, স্মার্ট কার্ড স্ট্যাটাস ও ফি তালিকা",
    description:
      "জাতীয় পরিচয়পত্র (services.nidw.gov.bd) অনলাইন ডাউনলোড, ভুল সংশোধন ফি, হারানো এনআইডি উত্তোলন, নতুন ভোটার হতে প্রয়োজনীয় কাগজপত্র ও স্মার্ট কার্ড চেক করার নিয়ম।",
    keywords: [
      "এনআইডি সংশোধন নিয়ম",
      "nid card download bd",
      "স্মার্ট কার্ড স্ট্যাটাস চেক",
      "নতুন ভোটার নিবন্ধন কাগজপত্র",
      "nid correction fee bangladesh",
    ],
    serviceNameBn: "জাতীয় পরিচয়পত্র (NID) ও স্মার্ট কার্ড সেবা",
  },
  brta: {
    tab: "brta",
    slug: "gov-services-brta",
    title: "বিআরটিএ (BRTA) ড্রাইভিং লাইসেন্স আবেদন, নবায়ন ফি ও গাড়ি রেজিস্ট্রেশন সেবা",
    description:
      "বিআরটিএ সার্ভিস পোর্টাল (BSP) লার্নার ও স্মার্ট কার্ড ড্রাইভিং লাইসেন্স করার নিয়ম, সরকারি ফি তালিকা, ডিজিটাল নাম্বার প্লেট, ট্যাক্স টোকেন ও ফিটনেস নবায়ন গাইড।",
    keywords: [
      "ড্রাইভিং লাইসেন্স করার নিয়ম",
      "brta driving license fee 2026",
      "bsp brta gov bd",
      "লার্নার ড্রাইভিং লাইসেন্স আবেদন",
      "গাড়ির ট্যাক্স টোকেন ফি",
    ],
    serviceNameBn: "বিআরটিএ ড্রাইভিং লাইসেন্স ও মোটরযান সেবা",
  },
  passport: {
    tab: "passport",
    slug: "gov-services-passport",
    title: "ই-পাসপোর্ট (e-Passport) অনলাইন আবেদন, সরকারি ফি চার্ট ও স্ট্যাটাস চেক",
    description:
      "৪৮ ও ৬৪ পৃষ্ঠার ৫ ও ১০ বছর মেয়াদি ই-পাসপোর্ট (epassport.gov.bd) রেগুলার, এক্সপ্রেস ও সুপার এক্সপ্রেস সরকারি ফি, প্রয়োজনীয় কাগজপত্র, ই-চালান ও পুলিশ ভেরিফিকেশন গাইড।",
    keywords: [
      "ই পাসপোর্ট করার নিয়ম ও খরচ",
      "e passport fee bangladesh 2026",
      "epassport status check online",
      "পাসপোর্ট রিনিউ করার নিয়ম",
      "৬৪ পৃষ্ঠা ১০ বছর পাসপোর্ট ফি",
    ],
    serviceNameBn: "ই-পাসপোর্ট আবেদন, স্ট্যাটাস চেক ও ফি",
  },
  gd_police: {
    tab: "gd_police",
    slug: "gov-services-gd_police",
    title: "অনলাইন জিডি (Online GD) করার নিয়ম ও পুলিশ ক্লিয়ারেন্স সার্টিফিকেট আবেদন",
    description:
      "বাংলাদেশ পুলিশ অনলাইন জিডি পোর্টালে (gd.police.gov.bd) হারানো ও সাধারণ ডায়েরি করার ধাপ এবং বিদেশগামীদের অনলাইন পুলিশ ক্লিয়ারেন্স (pcc.police.gov.bd) ফি ও কাগজপত্র।",
    keywords: [
      "অনলাইন জিডি করার নিয়ম",
      "online gd bangladesh police",
      "পুলিশ ক্লিয়ারেন্স সার্টিফিকেট আবেদন",
      "police clearance fee bd",
      "pcc police gov bd",
    ],
    serviceNameBn: "অনলাইন জিডি ও পুলিশ ক্লিয়ারেন্স সেবা",
  },
  land_mutation: {
    tab: "land_mutation",
    slug: "gov-services-land_mutation",
    title: "ভূমি ই-নামজারি (Mutation), অনলাইন খতিয়ান (পর্চা) ও ভূমি উন্নয়ন কর (খাজনা)",
    description:
      "ভূমি মন্ত্রণালয়ের স্মার্ট ভূমি সেবা (land.gov.bd) — ১,১৭০ টাকা সরকারি ফিতে ই-নামজারি আবেদন, আরএস/বিএস/সিএস খতিয়ান বা পর্চা যাচাই এবং অনলাইনে জমির খাজনা পরিশোধের নিয়ম।",
    keywords: [
      "ই নামজারি করার নিয়ম ও খরচ",
      "অনলাইন খতিয়ান যাচাই",
      "land mutation fee bangladesh",
      "eporcha gov bd",
      "জমির খাজনা দেওয়ার নিয়ম",
    ],
    serviceNameBn: "ই-নামজারি, খতিয়ান ও স্মার্ট ভূমি সেবা",
  },
  bdris: {
    tab: "bdris",
    slug: "gov-services-bdris",
    title: "অনলাইন জন্ম ও মৃত্যু নিবন্ধন আবেদন, যাচাই ও সংশোধন নিয়ম (BDRIS)",
    description:
      "জন্ম ও মৃত্যু নিবন্ধন পোর্টালে (bdris.gov.bd) নতুন জন্ম নিবন্ধন সনদ আবেদন, ১৭ ডিজিট নম্বর দিয়ে অনলাইন যাচাই, নামের বানান বা জন্মতারিখ সংশোধন ও সরকারি ফি তালিকা।",
    keywords: [
      "জন্ম নিবন্ধন যাচাই অনলাইন",
      "birth certificate check bd",
      "bdris gov bd apply",
      "জন্ম নিবন্ধন সংশোধন করার নিয়ম",
      "নতুন জন্ম নিবন্ধন কাগজপত্র",
    ],
    serviceNameBn: "জন্ম ও মৃত্যু নিবন্ধন (BDRIS) সেবা",
  },
  public_demanded: {
    tab: "public_demanded",
    slug: "gov-services-public_demanded",
    title: "ট্রেড লাইসেন্স, চারিত্রিক সনদ, ওয়ারিশ সনদ ও সর্বাধিক ব্যবহৃত নাগরিক সেবা",
    description:
      "সিটি কর্পোরেশন ও ইউনিয়ন পরিষদের ট্রেড লাইসেন্স করার নিয়ম ও ফি, নাগরিকত্ব ও ওয়ারিশ সনদ, পারিবারিক সনদ এবং দৈনন্দিন জরুরি সরকারি সেবাসমূহের একীভূত নির্দেশিকা।",
    keywords: [
      "ট্রেড লাইসেন্স করার নিয়ম ও খরচ",
      "trade license fee dhaka",
      "ওয়ারিশ সনদ পাওয়ার নিয়ম",
      "নাগরিকত্ব সনদ আবেদন",
      "জরুরি সরকারি সেবা বাংলাদেশ",
    ],
    serviceNameBn: "ট্রেড লাইসেন্স ও জরুরি নাগরিক সনদ সেবা",
  },
  dncrp: {
    tab: "dncrp",
    slug: "gov-services-dncrp",
    title: "ভোক্তা অধিকার সংরক্ষণ অধিদপ্তরে (DNCRP) অনলাইন অভিযোগ ও হটলাইন ১৬১২১",
    description:
      "পণ্যে ভেজাল, অতিরিক্ত মূল্য আদায়, ওজনে কারচুপি বা অনলাইন কেনাকাটায় প্রতারিত হলে জাতীয় ভোক্তা অধিকার সংরক্ষণ অধিদপ্তরে (১৬১২১ / dncrp.gov.bd) অভিযোগ ও জরিমানার ২৫% প্রাপ্যতার নিয়ম।",
    keywords: [
      "ভোক্তা অধিকার অভিযোগ করার নিয়ম",
      "dncrp complaint online",
      "১৬১২১ হটলাইন",
      "অনলাইন প্রতারণা অভিযোগ বাংলাদেশ",
      "ভোক্তা অধিকার আইন",
    ],
    serviceNameBn: "ভোক্তা অধিকার অভিযোগ (DNCRP) নির্দেশিকা",
  },
  bmet: {
    tab: "bmet",
    slug: "gov-services-bmet",
    title: "বিএমইটি (BMET) রেজিস্ট্রেশন, আমি প্রবাসী ক্লিয়ারেন্স ও প্রবাসী কল্যাণ সেবা",
    description:
      "বিদেশগামী কর্মীদের বিএমইটি (BMET) ডাটাবেজ নিবন্ধন, আমি প্রবাসী (Ami Probashi) ম্যানপাওয়ার ক্লিয়ারেন্স স্মার্ট কার্ড, পিডিও ট্রেনিং ও প্রবাসী কল্যাণ ব্যাংকের ঋণ সুবিধা।",
    keywords: [
      "বিএমইটি রেজিস্ট্রেশন চেক",
      "bmet clearance card download",
      "আমি প্রবাসী অ্যাপ রেজিস্ট্রেশন",
      "প্রবাসী কল্যাণ ব্যাংক লোন",
      "বিদেশ যাওয়ার সরকারি নিয়ম",
    ],
    serviceNameBn: "বিএমইটি ও প্রবাসী কর্মসংস্থান সেবা",
  },
  citizen_fees: {
    tab: "citizen_fees",
    slug: "gov-services-citizen_fees",
    title: "সকল সরকারি সেবার নির্ধারিত ফি তালিকা ২০২৬ (পাসপোর্ট, এনআইডি, বিআরটিএ ও ভূমি)",
    description:
      "বাংলাদেশ সরকারের নির্ধারিত অফিসিয়াল ফি চার্ট — ই-পাসপোর্ট, জাতীয় পরিচয়পত্র (NID), ড্রাইভিং লাইসেন্স, ভূমি ই-নামজারি, জন্ম নিবন্ধন ও পুলিশ ক্লিয়ারেন্সের প্রকৃত সরকারি ফি তালিকা।",
    keywords: [
      "সরকারি সেবার ফি তালিকা",
      "ই পাসপোর্ট সরকারি ফি",
      "এনআইডি সংশোধন ফি কত",
      "ই নামজারি সরকারি ফি ১১৭০ টাকা",
      "government service fee chart bangladesh",
    ],
    serviceNameBn: "সকল সরকারি ফি ও নাগরিক সেবা চার্ট",
  },
};

export function buildGovServiceMetadata(tabKey: keyof typeof GOV_SERVICES_SEO): Metadata {
  const info = GOV_SERVICES_SEO[tabKey];
  const url = `https://khujedekho.xyz/${info.slug}`;
  return {
    title: info.title,
    description: info.description,
    keywords: info.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${info.title} | KhujeDekho (খুঁজে দেখো)`,
      description: info.description,
      url,
      siteName: "KhujeDekho (খুঁজে দেখো)",
      locale: "bn_BD",
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${info.serviceNameBn} - KhujeDekho`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${info.serviceNameBn} | KhujeDekho`,
      description: info.description,
      images: ["/opengraph-image"],
    },
  };
}

export function buildGovServiceJsonLd(tabKey: keyof typeof GOV_SERVICES_SEO) {
  const info = GOV_SERVICES_SEO[tabKey];
  const url = `https://khujedekho.xyz/${info.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "হোম (KhujeDekho)",
            item: "https://khujedekho.xyz",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "সরকারি ও নাগরিক সেবা",
            item: "https://khujedekho.xyz/gov-services-jobs",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: info.serviceNameBn,
            item: url,
          },
        ],
      },
      {
        "@type": "GovernmentService",
        name: info.serviceNameBn,
        description: info.description,
        url,
        areaServed: {
          "@type": "Country",
          name: "Bangladesh",
        },
        availableLanguage: ["bn", "en"],
        provider: {
          "@type": "Organization",
          name: "KhujeDekho Civic Information Directory",
          url: "https://khujedekho.xyz",
        },
      },
    ],
  };
}
