// app/business/[slug]/layout.tsx - Dynamic SEO Layout with JSON-LD LocalBusiness Schema
import type { Metadata } from "next";
import { db } from "@/lib/db";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const b = db.getBusinessBySlug(slug);

  if (!b) {
    return {
      title: "প্রতিষ্ঠান পাওয়া যায়নি | KhujeDekho",
      description: "অনুরোধকৃত প্রতিষ্ঠানটি ডাটাবেজে পাওয়া যায়নি।",
    };
  }

  const nameBn = b.banglaName || b.name;
  const address = b.banglaAddress || b.address || "বাংলাদেশ";
  const title = `${nameBn} (${b.name}) - খোলার সময়, ফোন নম্বর ও রুট`;
  const description = `${nameBn} - ${address}। রিয়েল-টাইম খোলার সময়সূচি, আজকের খোলা বা বন্ধ স্ট্যাটাস, মোবাইল নম্বর, জিপিএস লোকেশন ও বাস যাতায়াত নির্দেশিকা। যাওয়ার আগে দেখে নিন।`;

  return {
    title,
    description,
    keywords: [
      b.name,
      nameBn,
      `${nameBn} খোলার সময়`,
      `${nameBn} ফোন নম্বর`,
      `${nameBn} বন্ধের দিন`,
      `${b.name} opening hours`,
      `${b.name} contact number`,
      `${nameBn} ঠিকানা ও রুট`,
      address,
      "সঠিক সময়ে সঠিক ঠিকানায়",
      "KhujeDekho",
    ],
    alternates: {
      canonical: `https://khujedekho.com/business/${b.slug}`,
    },
    openGraph: {
      title: `${title} | KhujeDekho`,
      description,
      url: `https://khujedekho.com/business/${b.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | KhujeDekho`,
      description,
    },
  };
}

export default async function BusinessDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const b = db.getBusinessBySlug(slug);

  let jsonLd = null;
  if (b) {
    const nameBn = b.banglaName || b.name;
    const address = b.banglaAddress || b.address || "Bangladesh";

    const schemaType = b.categoryId?.includes("hospital")
      ? "Hospital"
      : b.categoryId?.includes("pharmacy")
      ? "Pharmacy"
      : "LocalBusiness";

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
              "item": "https://khujedekho.com",
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": b.name,
              "item": `https://khujedekho.com/business/${b.slug}`,
            },
          ],
        },
        {
          "@type": schemaType,
          "name": nameBn,
          "alternateName": b.name,
          "description":
            b.banglaDescription ||
            b.description ||
            `${nameBn} এর বিস্তারিত তথ্য ও খোলার সময়সূচী`,
          "url": `https://khujedekho.com/business/${b.slug}`,
          "telephone": b.phone || "+880-999",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": address,
            "addressCountry": "BD",
          },
          ...(b.latitude && b.longitude
            ? {
                "geo": {
                  "@type": "GeoCoordinates",
                  "latitude": b.latitude,
                  "longitude": b.longitude,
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
