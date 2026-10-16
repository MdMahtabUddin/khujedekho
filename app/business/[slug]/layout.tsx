// app/buses/layout.tsx - SEO Layout for Bangladesh Buses & Tolls Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ঢাকা ও বাংলাদেশ বাস রুট, লাইভ ট্র্যাকিং, হাফ পাস ও টোল তালিকা",
  description:
    "ঢাকার সকল লোকাল ও সিটিং বাসের পূর্ণাঙ্গ রুট ও স্টপেজ তালিকা। ঢাকা এলিভেটেড এক্সপ্রেসওয়ে ও পদ্মা সেতুর লাইভ টোল রেট। দূরপাল্লার আন্তঃজেলা এসি/নন-এসি বাস ট্র্যাকিং ও বিআরটিএ হাফ পাস নির্দেশিকা।",
  keywords: [
    "ঢাকা বাস রুট",
    "Dhaka bus route",
    "ঢাকা বাসের স্টপেজ তালিকা",
    "Dhaka bus stop list",
    "বাস লাইভ ট্র্যাকিং ঢাকা",
    "Dhaka bus live tracking",
    "বিআরটিএ বাস ভাড়া চার্ট ২০২৬",
    "BRTA bus fare chart",
    "শিক্ষার্থীদের হাফ পাস নিয়ম",
    "student half pass dhaka",
    "ঢাকা এলিভেটেড এক্সপ্রেসওয়ে টোল",
    "Dhaka elevated expressway toll",
    "পদ্মা সেতু টোল প্লাজা লাইভ কিউ",
    "Padma bridge toll plaza live queue",
    "যমুনা সেতু টোল",
    "দূরপাল্লার বাস টিকিট ও কাউন্টার",
    "green line paribahan",
    "shyamoli paribahan",
    "ena paribahan",
    "hanif enterprise",
    "মিরপুর টু মতিঝিল বাস",
    "উত্তরা টু মতিঝিল বাস রুট",
    "গাবতলী বাস টার্মিনাল",
    "মহাখালী বাস টার্মিনাল",
    "সায়েদাবাদ বাস টার্মিনাল",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/buses",
  },
  openGraph: {
    title: "ঢাকা ও বাংলাদেশ বাস রুট, লাইভ ট্র্যাকিং ও এক্সপ্রেসওয়ে টোল | KhujeDekho",
    description:
      "ঢাকার প্রতিটি লোকাল বাস রুট, স্টপেজ, রিয়েল-টাইম ট্রাফিক জ্যাম, বিআরটিএ সরকারি বাস ভাড়া তালিকা ও এক্সপ্রেসওয়ে টোল রেট।",
    url: "https://khujedekho.vercel.app/buses",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ঢাকা ও বাংলাদেশ বাস রুট, লাইভ ট্র্যাকিং ও টোল | KhujeDekho",
    description: "ঢাকার সব লোকাল বাসের রুট, বাস ভাড়া, হাফ পাস ও এক্সপ্রেসওয়ে টোল রেট।",
  },
};

const busJsonLd = {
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
          "name": "বাস ও টোল হাব",
          "item": "https://khujedekho.vercel.app/buses",
        },
      ],
    },
    {
      "@type": "CivicService",
      "name": "ঢাকা ও বাংলাদেশ বাস ট্রানজিট ও টোল তথ্য সেবা",
      "serviceType": "Public Transit & Highway Toll Information",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.vercel.app",
      },
      "areaServed": "Bangladesh",
      "description": "ঢাকা সিটি বাস রুট, লাইভ ট্র্যাকিং, স্টুডেন্ট হাফ পাস ও এক্সপ্রেসওয়ে টোল চার্ট",
    },
  ],
};

export default function BusesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(busJsonLd) }}
      />
      {children}
    </>
  );
}
