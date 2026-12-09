import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";
import KagojpotroHub from "@/components/KagojpotroHub";

// app/gov_services/page.tsx - Portal landing ("কাগজপত্র") for the Bangladesh
// National Govt & Citizen Services hub. Renders the Kagojpotro landing layer
// (components/KagojpotroHub.tsx: hero, document-service grid, personalised
// checklist, passport fee calculator, expiry reminder, mistakes & steps)
// above the same portal as the gov-services-* module pages, opening on the
// portal default module (passport). Canonical home of the hub;
// /gov-services-jobs remains the standalone government-jobs module page.

const GOV_SERVICES_URL = "https://khujedekho.xyz/gov_services";
const GOV_SERVICES_TITLE =
  "কাগজপত্র ও সরকারি সেবা — পাসপোর্ট, এনআইডি, জন্ম নিবন্ধন ও নাগরিক সেবা পোর্টাল";
const GOV_SERVICES_DESCRIPTION =
  "ই-পাসপোর্ট, জাতীয় পরিচয়পত্র (NID), জন্ম নিবন্ধন (BDRIS), ড্রাইভিং লাইসেন্স, ভূমি ই-নামজারি, প্রাইজবন্ডসহ বাংলাদেশের সরকারি ও নাগরিক সেবার (কাগজপত্র) সরকারি ফি, প্রয়োজনীয় কাগজপত্র ও ধাপে ধাপে আবেদনের নির্দেশিকা এক পোর্টালে।";

export const metadata: Metadata = {
  title: GOV_SERVICES_TITLE,
  description: GOV_SERVICES_DESCRIPTION,
  keywords: [
    "কাগজপত্র",
    "সরকারি সেবা",
    "নাগরিক সেবা পোর্টাল",
    "ই পাসপোর্ট কাগজপত্র",
    "এনআইডি কাগজপত্র",
    "জন্ম নিবন্ধন কাগজপত্র",
    "সরকারি সেবার ফি তালিকা",
    "govt services bangladesh",
    "khujedekho gov services",
  ],
  alternates: {
    canonical: GOV_SERVICES_URL,
  },
  openGraph: {
    title: `${GOV_SERVICES_TITLE} | KhujeDekho (খুঁজে দেখো)`,
    description: GOV_SERVICES_DESCRIPTION,
    url: GOV_SERVICES_URL,
    siteName: "KhujeDekho (খুঁজে দেখো)",
    locale: "bn_BD",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "কাগজপত্র ও সরকারি সেবা পোর্টাল - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `কাগজপত্র ও সরকারি সেবা পোর্টাল | KhujeDekho`,
    description: GOV_SERVICES_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

const jsonLd = {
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
          name: "কাগজপত্র ও সরকারি সেবা",
          item: GOV_SERVICES_URL,
        },
      ],
    },
    {
      "@type": "GovernmentService",
      name: "কাগজপত্র ও সরকারি নাগরিক সেবা পোর্টাল",
      description: GOV_SERVICES_DESCRIPTION,
      url: GOV_SERVICES_URL,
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

export default function GovServicesHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <KagojpotroHub />
      <div id="gov-portal" className="scroll-mt-24">
        <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
          <GovServicesContent initialTab="passport" hideNavigator />
        </Suspense>
      </div>
    </>
  );
}
