// app/business/[slug]/layout.tsx - Dynamic SEO Layout & Schema.org for Businesses
import type { Metadata } from "next";
import { db } from "@/lib/db";

interface Props {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const business = db.getBusinessBySlug(slug);

  if (!business) {
    return {
      title: "প্রতিষ্ঠান বিবরণী | KhujeDekho (খুঁজে দেখো)",
      description: "বাংলাদেশের নির্ভরযোগ্য প্রতিষ্ঠান, হাসপাতাল, ফার্মেসি ও নাগরিক ডিরেক্টরি।",
      robots: { index: false, follow: true },
    };
  }

  const nameBn = business.banglaName || business.name;
  const nameEn = business.name;
  const address = business.banglaAddress || business.address;
  const desc = business.banglaDescription || business.description || "বাংলাদেশের সেরা প্রতিষ্ঠান ও জরুরি নাগরিক সেবা।";
  const url = `https://khujedekho.vercel.app/business/${business.slug}`;

  return {
    title: `${nameBn} (${nameEn}) - সময়সূচি, সঠিক ঠিকানা ও হেল্পলাইন`,
    description: `${desc} ঠিকানা: ${address}। জরুরি ফোন: ${business.phone || "উপলব্ধ নয়"}। KhujeDekho তে লাইভ খোলা/বন্ধ স্ট্যাটাস ও ট্রানজিট রুট দেখুন।`,
    keywords: [
      nameBn,
      nameEn,
      address,
      "খোলা আছে কি না",
      "দোকান খোলার সময়",
      "জরুরি ফোন নম্বর",
      "KhujeDekho",
      "খুঁজে দেখো",
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${nameBn} | KhujeDekho (খুঁজে দেখো)`,
      description: `${desc} ঠিকানা: ${address}`,
      url: url,
      type: "website",
      images: [
        {
          url: "/logo-app-icon.jpg",
          width: 1200,
          height: 1200,
          alt: `${nameBn} - KhujeDekho`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${nameBn} | KhujeDekho`,
      description: `${desc} ঠিকানা: ${address}`,
      images: ["/logo-app-icon.jpg"],
    },
  };
}

export default async function BusinessLayout({ params, children }: Props) {
  const { slug } = await params;
  const business = db.getBusinessBySlug(slug);

  let jsonLd = null;
  if (business) {
    const name = business.banglaName || business.name;
    const url = `https://khujedekho.vercel.app/business/${business.slug}`;

    jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "হোম (Home)",
              "item": "https://khujedekho.vercel.app",
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "ডিরেক্টরি",
              "item": "https://khujedekho.vercel.app/search",
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": name,
              "item": url,
            },
          ],
        },
        {
          "@type": "LocalBusiness",
          "name": business.name,
          "alternateName": business.banglaName,
          "url": url,
          "description": business.banglaDescription || business.description,
          "telephone": business.phone,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": business.address,
            "addressCountry": "BD",
          },
          ...(business.latitude && business.longitude
            ? {
                "geo": {
                  "@type": "GeoCoordinates",
                  "latitude": business.latitude,
                  "longitude": business.longitude,
                },
              }
            : {}),
        },
      ],
    };
  }

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      {children}
    </>
  );
}
