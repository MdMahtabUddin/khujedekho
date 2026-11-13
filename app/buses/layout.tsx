// app/buses/layout.tsx - SEO Layout for Bangladesh Buses & Tolls Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ঢাকা লোকাল বাস রুট ও ভাড়া ফাইন্ডার, বাংলাদেশ এক্সপ্রেস বাস লাইভ শিডিউল ও টোল প্লাজা",
  description:
    "ঢাকা সিটির সব লোকাল বাসের রুট ও স্টপেজ, বিআরটিএ সরকারি ও হাফ পাস ভাড়া ক্যালকুলেটর। গ্রিন লাইন, হানিফ, সোহাগ, শ্যামলী, এনা সহ আন্তঃজেলা বাস ট্র্যাকিং, পদ্মা সেতু ও এক্সপ্রেসওয়ে টোল রাডার।",
  keywords: [
    "ঢাকা লোকাল বাসের রুট ও স্টপেজ",
    "ঢাকা বাসের লাইভ ভাড়া ফাইন্ডার",
    "Dhaka city local bus routes",
    "শিক্ষার্থী হাফ পাস বাস ঢাকা",
    "ঢাকা চাকা এসি বাস রুট",
    "গুলশান চাকা বাস",
    "হাতিরঝিল চক্রাকার বাস",
    "বিকল্প অটো সার্ভিস মিরপুর মতিঝিল",
    "মিরপুর লিঙ্ক পরিবহন",
    "বিআরটিএ ঢাকা বাস ভাড়া চার্ট",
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
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "ঢাকা থেকে কক্সবাজার, চট্টগ্রাম ও সিলেটের বাস ভাড়া কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "সাধারণ নন-এসি চেয়ার কোচে ভাড়া ৮০০-৯৫০ টাকা, বিজনেস ক্লাস হুন্দাই/ম্যান এসি বাসে ১৫০০-১৮০০ টাকা এবং প্রিমিয়াম মাল্টি-এক্সেল স্লিপার কোচে ২০০০-২৫০০ টাকা।",
          },
        },
        {
          "@type": "Question",
          "name": "বাসের লাইভ অবস্থান ও রানিং স্ট্যাটাস কীভাবে ট্র্যাক করব?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KhujeDekho-এর বাসেস পেজে বাংলাদেশ সময় (BST) অনুযায়ী প্রতিটি শিডিউল বাসের লাইভ স্পিড (km/h), বর্তমান হাইওয়ে লোকেশন, পরবর্তী স্টপ ও পৌঁছানোর সময় (ETA) রিয়েল-টাইমে ট্র্যাক করা যায়।",
          },
        },
        {
          "@type": "Question",
          "name": "ঢাকা এলিভেটেড এক্সপ্রেসওয়ে ও পদ্মা সেতুতে বাস টোল কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ঢাকা এলিভেটেড এক্সপ্রেসওয়েতে বাসের টোল ১৬০ টাকা। পদ্মা বহুমুখী সেতুতে ছোট বাসের টোল ১৪০০ টাকা, মাঝারি বাসের ২০০০ টাকা এবং ৩ এক্সেল বড় বাসের টোল ২৪০০ টাকা।",
          },
        },
      ],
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
