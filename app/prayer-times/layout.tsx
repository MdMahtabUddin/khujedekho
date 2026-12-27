import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "আজকের নামাজের সময়সূচি, সেহরি-ইফতার ও বাংলা ক্যালেন্ডার ২০২৬",
  description:
    "ঢাকাসহ সব বিভাগের আজকের নামাজের সময়সূচি (ফজর, যোহর, আসর, মাগরিব, এশা), সেহরি-ইফতারের সময় ও বাংলা ক্যালেন্ডার।",
  keywords: [
    "আজকের নামাজের সময়সূচি",
    "ঢাকা নামাজের সময় ২০২৬",
    "ফজর যোহর আসর মাগরিব এশা সময়",
    "আজকের সেহরি ও ইফতারের সময়",
    "বাংলা ক্যালেন্ডার ১৪৩৩",
    "ইসলামিক ফাউন্ডেশন নামাজের সময়",
    "Dhaka prayer time today",
    "Bangladesh namaz time",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/prayer-times",
    languages: {
      "bn-BD": "https://khujedekho.xyz/prayer-times",
      en: "https://khujedekho.xyz/en/prayer-times",
      "x-default": "https://khujedekho.xyz/prayer-times",
    },
  },
  openGraph: {
    title: "আজকের নামাজের সময়সূচি ও বাংলা ক্যালেন্ডার | KhujeDekho",
    description:
      "বাংলাদেশের সব বিভাগের লাইভ নামাজের সময়সূচি, পরবর্তী ওয়াক্তের কাউন্টডাউন, সেহরি-ইফতারের সময় ও বঙ্গাব্দ দিনপঞ্জি।",
    url: "https://khujedekho.xyz/prayer-times",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "KhujeDekho - আজকের নামাজের সময়সূচি",
      },
    ],
  },
};

const prayerTimesJsonLd = {
  "@context": "https://schema.org",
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
      name: "নামাজের সময়সূচি",
      item: "https://khujedekho.xyz/prayer-times",
    },
  ],
};

export default function PrayerTimesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(prayerTimesJsonLd) }}
      />
      {children}
    </>
  );
}
