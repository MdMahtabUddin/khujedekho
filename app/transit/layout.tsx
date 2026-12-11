import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বাংলাদেশ যাতায়াত ও ট্রানজিট হাব (মেট্রোরেল, বাস, ট্রেন, লঞ্চ ও ফ্লাইট)",
  description:
    "ঢাকা মেট্রোরেল (MRT-6), লোকাল বাস রুট ও ভাড়া, আন্তঃনগর ট্রেন শিডিউল, সদরঘাট লঞ্চ সময়সূচি এবং বিমানবন্দর ফ্লাইট তথ্য এক পেজে — KhujeDekho।",
  keywords: [
    "dhaka metro rail schedule",
    "dhaka local bus route",
    "bangladesh railway train schedule",
    "sadarghat launch schedule",
    "মেট্রোরেল সময়সূচি",
    "ঢাকা বাস রুট",
    "ট্রেন ও লঞ্চ শিডিউল",
    "khujedekho transit",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/transit",
  },
  openGraph: {
    title: "বাংলাদেশ যাতায়াত ও ট্রানজিট হাব | KhujeDekho",
    description: "মেট্রোরেল, বাস, আন্তঃনগর ট্রেন, সদরঘাট লঞ্চ ও ফ্লাইটের লাইভ সময়সূচি।",
    url: "https://khujedekho.xyz/transit",
    siteName: "KhujeDekho (খুঁজে দেখো)",
    type: "website",
    locale: "bn_BD",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Safarnama Transit Hub - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "বাংলাদেশ যাতায়াত ও ট্রানজিট হাব | KhujeDekho",
    description: "মেট্রোরেল, বাস, আন্তঃনগর ট্রেন, সদরঘাট লঞ্চ ও ফ্লাইটের লাইভ সময়সূচি।",
    images: ["/opengraph-image"],
  },
};

const transitJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "হোম (Home)",
          item: "https://khujedekho.xyz",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "বাংলাদেশ যাতায়াত ও ট্রানজিট হাব | KhujeDekho",
          item: "https://khujedekho.xyz/transit",
        },
      ],
    },
  ],
};

export default function TransitLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(transitJsonLd) }}
      />
      {children}
    </>
  );
}
