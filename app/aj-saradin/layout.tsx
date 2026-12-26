import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "আজ সারাদিন — বাংলাদেশের ব্রেকিং নিউজ ও শিরোনাম",
  description:
    "আজ সারাদিনের বাংলাদেশের সর্বশেষ ব্রেকিং নিউজ, জাতীয়, অর্থনীতি, খেলাধুলা, প্রযুক্তি ও জরুরি সংবাদের লাইভ নিউজরুম — KhujeDekho (খুঁজে দেখো)।",
  keywords: [
    "আজ সারাদিন",
    "aj saradin",
    "বাংলাদেশ লাইভ নিউজ",
    "আজকের খবর",
    "ব্রেকিং নিউজ বাংলাদেশ",
    "khujedekho news",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/aj-saradin",
  },
  openGraph: {
    title: "আজ সারাদিন - বাংলাদেশের লাইভ ব্রেকিং নিউজ | KhujeDekho",
    description: "বাংলাদেশের সর্বশেষ ব্রেকিং নিউজ ও সারাদিনের গুরুত্বপূর্ণ সংবাদ শিরোনাম।",
    url: "https://khujedekho.xyz/aj-saradin",
    type: "website",
    locale: "bn_BD",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "আজ সারাদিন - বাংলাদেশের লাইভ ব্রেকিং নিউজ - KhujeDekho",
      },
    ],
  },
};

const ajSaradinJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "হোম (Home)", "item": "https://khujedekho.xyz" },
        { "@type": "ListItem", "position": 2, "name": "আজ সারাদিন", "item": "https://khujedekho.xyz/aj-saradin" },
      ],
    },
    {
      "@type": "CollectionPage",
      "name": "আজ সারাদিন — বাংলাদেশের ব্রেকিং নিউজ ও শিরোনাম",
      "url": "https://khujedekho.xyz/aj-saradin",
      "inLanguage": "bn-BD",
      "publisher": { "@type": "Organization", "name": "KhujeDekho", "url": "https://khujedekho.xyz" },
    },
  ],
};

export default function AjSaradinLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ajSaradinJsonLd) }}
      />
      {children}
    </>
  );
}
