import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "জরুরি স্বাস্থ্য, হাসপাতাল, অ্যাম্বুলেন্স ও ব্লাড ব্যাংক গাইড",
  description:
    "বাংলাদেশের ৬৪ জেলার সরকারি মেডিকেল কলেজ হাসপাতাল, ওপিডি টিকিট সময়সূচি, ২৪/৭ অ্যাম্বুলেন্স, রক্তদান ও ব্লাড ব্যাংক এবং প্রাইভেট ডায়াগনস্টিক টেস্ট ফি।",
  keywords: [
    "জরুরি স্বাস্থ্য বাংলাদেশ",
    "সরকারি হাসপাতাল ওপিডি সময়সূচি",
    "২৪ ঘণ্টা অ্যাম্বুলেন্স ঢাকা",
    "ব্লাড ব্যাংক বাংলাদেশ",
    "মেডিকেল টেস্ট ফি",
    "স্বাস্থ্য বাতায়ন ১৬২৬৩",
    // Folded in from the former /hospitals page (merged into this hub)
    "জরুরি হাসপাতাল ঢাকা",
    "Dhaka emergency hospital list",
    "ঢাকা মেডিকেল কলেজ হাসপাতাল ফোন নম্বর",
    "আইসিইউ বেড হেল্পলাইন ঢাকা",
    "ICU bed helpline bangladesh",
    "চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল",
    "সিলেট এম এ জি ওসমানী মেডিকেল",
    "জাতীয় জরুরি হেল্পলাইন ৯৯৯",
    "সরকারি হাসপাতাল তালিকা",
    "dhaka 24/7 hospital emergency number",
    // Folded in from the former /ambulance page (merged into this hub)
    "জরুরি অ্যাম্বুলেন্স সার্ভিস ঢাকা",
    "Ambulance service Dhaka 24/7",
    "আইসিইউ অ্যাম্বুলেন্স ফোন নম্বর",
    "ICU ambulance bangladesh",
    "ফ্রিজার অ্যাম্বুলেন্স ঢাকা",
    "ধানমন্ডি অ্যাম্বুলেন্স সার্ভিস",
    "উত্তরা অ্যাম্বুলেন্স নম্বর",
    "মিরপুর অ্যাম্বুলেন্স সার্ভিস",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/health_info",
  },
  openGraph: {
    title: "জরুরি স্বাস্থ্য, হাসপাতাল ও ব্লাড ব্যাংক | KhujeDekho",
    description:
      "৬৪ জেলার সরকারি হাসপাতাল, ২৪/৭ অ্যাম্বুলেন্স, ব্লাড ব্যাংক ও মেডিকেল টেস্ট ফি।",
    url: "https://khujedekho.xyz/health_info",
    siteName: "KhujeDekho (খুঁজে দেখো)",
    locale: "bn_BD",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "স্বাস্থ্যবন্ধু • ShasthoBondhu — জরুরি স্বাস্থ্য ও হাসপাতাল গাইড - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "জরুরি স্বাস্থ্য, হাসপাতাল ও ব্লাড ব্যাংক | KhujeDekho",
    description:
      "৬৪ জেলার সরকারি হাসপাতাল, ২৪/৭ অ্যাম্বুলেন্স, ব্লাড ব্যাংক ও মেডিকেল টেস্ট ফি।",
    images: ["/opengraph-image"],
  },
};

const healthJsonLd = {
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
          name: "স্বাস্থ্যবন্ধু — জরুরি স্বাস্থ্য ও হাসপাতাল",
          item: "https://khujedekho.xyz/health_info",
        },
      ],
    },
    {
      "@type": "Service",
      name: "স্বাস্থ্যবন্ধু • ShasthoBondhu — জরুরি স্বাস্থ্য, হাসপাতাল, অ্যাম্বুলেন্স ও ব্লাড ব্যাংক গাইড",
      description:
        "বাংলাদেশের ৬৪ জেলার সরকারি মেডিকেল কলেজ হাসপাতাল, ওপিডি টিকিট সময়সূচি, ২৪/৭ অ্যাম্বুলেন্স, রক্তদান ও ব্লাড ব্যাংক এবং প্রাইভেট ডায়াগনস্টিক টেস্ট ফি।",
      url: "https://khujedekho.xyz/health_info",
      areaServed: {
        "@type": "Country",
        name: "Bangladesh",
      },
      availableLanguage: ["bn", "en"],
      provider: {
        "@id": "https://khujedekho.xyz/#organization",
      },
    },
  ],
};

export default function HealthInfoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(healthJsonLd) }}
      />
      {children}
    </>
  );
}
