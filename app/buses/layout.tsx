// app/buses/layout.tsx - SEO Layout for Bangladesh Buses & Tolls Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বাংলাদেশ এক্সপ্রেস ও আন্তঃজেলা বাস লাইভ শিডিউল, হাইওয়ে ট্র্যাকিং ও টোল প্লাজা",
  description:
    "গ্রিন লাইন, হানিফ, সোহাগ, শ্যামলী, এনা সহ শীর্ষ বাস অপারেটরের লাইভ শিডিউল, হাইওয়ে ট্র্যাকিং (আপ ও ডাউন ট্রিপ), বিআরটিএ বাস ভাড়া ও পদ্মা সেতু-এক্সপ্রেসওয়ে টোল প্লাজা কিউ।",
  keywords: [
    "বাংলাদেশ বাস লাইভ ট্র্যাকিং",
    "Bangladesh intercity bus live tracking",
    "দূরপাল্লার বাস টিকিট ও কাউন্টার",
    "গ্রিন লাইন পরিবহন শিডিউল",
    "Green Line Paribahan schedule",
    "হানিফ এন্টারপ্রাইজ বাস",
    "Hanif Enterprise ticket counter",
    "সোহাগ পরিবহন ঢাকা কক্সবাজার",
    "Shohagh Paribahan",
    "শ্যামলী এন আর ট্রাভেলস",
    "Shyamoli NR Travels",
    "এনা ট্রান্সপোর্ট ঢাকা সিলেট",
    "Ena Transport Sylhet bus",
    "সেন্টমার্টিন ট্রাভেলস",
    "Saintmartin Travels Cox's Bazar",
    "লন্ডন এক্সপ্রেস টিকিট",
    "London Express bus",
    "দেশ ট্রাভেলস",
    "নাবিল পরিবহন",
    "তুবা লাইন",
    "ঢাকা টু কক্সবাজার বাস শিডিউল",
    "Dhaka to Cox's Bazar bus timing",
    "ঢাকা টু সিলেট বাস",
    "ঢাকা টু চট্টগ্রাম বাস",
    "ঢাকা টু রাজশাহী বাস",
    "বিআরটিএ বাস ভাড়া চার্ট ২০২৬",
    "BRTA intercity bus fare",
    "ঢাকা এলিভেটেড এক্সপ্রেসওয়ে টোল",
    "পদ্মা সেতু টোল প্লাজা লাইভ কিউ",
    "গাবতলী বাস টার্মিনাল",
    "মহাখালী বাস টার্মিনাল",
    "সায়েদাবাদ বাস টার্মিনাল",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/buses",
  },
  openGraph: {
    title: "বাংলাদেশ এক্সপ্রেস বাস লাইভ ট্র্যাকিং ও আন্তঃজেলা শিডিউল | KhujeDekho",
    description:
      "গ্রিন লাইন, হানিফ, সোহাগ সহ সকল আন্তঃজেলা বাসের আপ-ডাউন লাইভ শিডিউল, হাইওয়ে স্পিড রাডার ও টোল প্লাজা কিউ।",
    url: "https://khujedekho.vercel.app/buses",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "বাংলাদেশ এক্সপ্রেস বাস লাইভ ট্র্যাকিং ও আন্তঃজেলা শিডিউল | KhujeDekho",
    description: "শীর্ষ অপারেটরদের বাস লাইভ ট্র্যাকিং, সময়সূচি ও এক্সপ্রেসওয়ে টোল রেট।",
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
