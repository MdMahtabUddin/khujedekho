import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KhujeDekho মোবাইল অ্যাপ ইনস্টল (Android ও iOS)",
  description:
    "কোনো প্লে স্টোর বা অ্যাপ স্টোর ছাড়াই সরাসরি Android, iPhone ও ডেস্কটপে KhujeDekho মোবাইল অ্যাপ ইনস্টল করুন—দ্রুত, হালকা (২ MB) ও অফলাইন সাপোর্টসহ।",
  alternates: {
    canonical: "https://khujedekho.xyz/app",
  },
  openGraph: {
    title: "KhujeDekho মোবাইল অ্যাপ ইনস্টল (Android ও iOS) | KhujeDekho",
    description: "কোনো প্লে স্টোর বা অ্যাপ স্টোর ছাড়াই সরাসরি Android, iPhone ও ডেস্কটপে KhujeDekho মোবাইল অ্যাপ ইনস্টল করুন—দ্রুত, হালকা (২ MB) ও অফলাইন সাপোর্টসহ।",
    url: "https://khujedekho.xyz/app",
    siteName: "KhujeDekho (খুঁজে দেখো)",
    locale: "bn_BD",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "KhujeDekho মোবাইল অ্যাপ ইনস্টল - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KhujeDekho মোবাইল অ্যাপ ইনস্টল (Android ও iOS) | KhujeDekho",
    description: "সরাসরি Android, iPhone ও ডেস্কটপে KhujeDekho মোবাইল অ্যাপ ইনস্টল করুন।",
    images: ["/opengraph-image"],
  },
};

const appJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "হোম (Home)", "item": "https://khujedekho.xyz" },
        { "@type": "ListItem", "position": 2, "name": "মোবাইল অ্যাপ", "item": "https://khujedekho.xyz/app" },
      ],
    },
    {
      "@type": "MobileApplication",
      "name": "KhujeDekho (খুঁজে দেখো)",
      "operatingSystem": "Android, iOS",
      "applicationCategory": "UtilitiesApplication",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "BDT" },
      "url": "https://khujedekho.xyz/app",
    },
  ],
};

export default function AppInstallLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
      {children}
    </>
  );
}
