// app/business/[slug]/layout.tsx - Dynamic SEO Layout & Schema.org for Businesses
import type { Metadata } from "next";
import { db } from "@/lib/db";

export const dynamic = "force-static";
export const dynamicParams = true;
export const revalidate = 600;

interface Props {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const business = db.getBusinessBySlug(decodeURIComponent(slug));

  if (!business) {
    return {
      title: "প্রতিষ্ঠান বিবরণী",
      description: "বাংলাদেশের নির্ভরযোগ্য প্রতিষ্ঠান, হাসপাতাল, ফার্মেসি ও নাগরিক ডিরেক্টরি।",
      robots: { index: false, follow: true },
    };
  }

  const nameBn = business.banglaName || business.name;
  const nameEn = business.name;
  const address = business.banglaAddress || business.address;
  const rawDesc =
    business.banglaDescription || business.description || "বাংলাদেশের নির্ভরযোগ্য প্রতিষ্ঠান ও জরুরি নাগরিক সেবা।";
  const url = `https://khujedekho.xyz/business/${business.slug}`;

  let compactTitle =
    nameBn.length + nameEn.length <= 32 && nameBn !== nameEn
      ? `${nameBn} (${nameEn}) — সময়সূচি ও ঠিকানা`
      : nameBn.length <= 38
      ? `${nameBn} — সময়সূচি ও ঠিকানা`
      : nameBn.length <= 48
      ? `${nameBn} — সময়সূচি`
      : nameBn;
  if (compactTitle.length > 58) {
    compactTitle = `${compactTitle.slice(0, 55).trim()}...`;
  }

  const phoneBit = business.phone ? ` ফোন: ${business.phone}।` : "";
  const fullDesc = `${rawDesc} ঠিকানা: ${address}।${phoneBit} লাইভ খোলা/বন্ধ স্ট্যাটাস দেখুন।`;
  const compactDesc = fullDesc.length > 158 ? `${fullDesc.slice(0, 155).trim()}...` : fullDesc;

  return {
    title: compactTitle,
    description: compactDesc,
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
      title: `${nameBn} | KhujeDekho`,
      description: compactDesc,
      url: url,
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${nameBn} - KhujeDekho`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${nameBn} | KhujeDekho`,
      description: compactDesc,
      images: ["/opengraph-image"],
    },
  };
}

export default async function BusinessLayout({ params, children }: Props) {
  const { slug } = await params;
  const business = db.getBusinessBySlug(decodeURIComponent(slug));

  let jsonLd = null;
  if (business) {
    const name = business.banglaName || business.name;
    const url = `https://khujedekho.xyz/business/${business.slug}`;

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
              "item": "https://khujedekho.xyz",
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "ডিরেক্টরি",
              "item": "https://khujedekho.xyz/search",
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
